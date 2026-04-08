import GridTableTemplate from "@components/grid-table-template-2"
import { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import {
  Button,
  Card,
  CardBody,
  Form,
  Spinner
} from "reactstrap"
import { RpThdntutdContext } from "./useContext"
import * as Icon from "becoxy-icons"
import { useDebounce } from "@src/utility/hooks/useDebounce"
import { CanPer } from "@utils/context/Can"
import { userAction, userSubject } from "@configs/acl/ability"
import { headerColumns } from "./columns"
import { useReport } from "../hooks"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { connectString } from '@src/utility/context/map-object'
import { formatDateTime } from "@src/utility/Utils"
import { renderFilter } from "@src/utility/Common"
import { getListHeader, handleUpdate } from "../component"
import { IGridColumns } from "@src/domain/interfaces/IGridColumns"
import { IColumnsAggregate } from "@src/domain/models/ITableGrid"
import { IExportFooterColumn, IExportHeaderColumn } from "@src/domain/models/IReport"
import { sumValue } from "@src/utility/hooks/sumValue"
import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import { useForm } from "react-hook-form"
import { getFirstDayOfMonth } from "@src/utility/hooks/getFirstDayOfMonth"
import { getLastDayOfMonth } from "@src/utility/hooks/getLastDayOfMonth"

const Table = () => {
  const { t } = useTranslation()
  const { getReportByIdApi, getReportDetailPagingApi, updateReportDetailApi, rp_ExportExcelApi } = useReport()

  const { windowSize } = useContext(RpThdntutdContext)

  // ** States
  const [searchTerm, setSearchTerm] = useState("")
  const [totalCount, setTotalCount] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(50)
  const [data, setData] = useState<any>({})
  const [dataTable, setDataTable] = useState([])
  const [queryFilter, setQueryFilter] = useState([])
  const [queryOrder, setQueryOrder] = useState('requestDate;desc')
  const [isLoading, setIsLoading] = useState<boolean>(false)

  // ** Effect
  const reportId = 'THDNTUTDH'
  const typeRp = 'THDNTUTDH'
  const listSum = ['orderAmount', 'discountAmount', 'returnAmount', 'totalAmount', 'advanceAmount', 'remainingAmount']
  const columnsAggregate: IColumnsAggregate[] = listSum.map((fieldName: any) => (
    {
      field: fieldName,
      value: sumValue(dataTable, fieldName, 0),
      type: 'Sum',
      currency: { currencyCode: '', decimalNumber: 2 }
    }))
  const searchQuery = useDebounce(searchTerm, 500)


  const actionUpdate = () => {
    handleUpdate(updateReportDetailApi, getReportByIdApi, dataToRender, reportId, 'THDNTUTDH', setData, t)
  }

  useEffect(() => {
    if (reportId) {
      actionUpdate()
    }
  }, [reportId])

  useEffect(() => {
    dataToRender()
  }, [searchQuery, currentPage, rowsPerPage, queryFilter, queryOrder])

  
  const listKeyOr: any[] = []
  const listDateRange: any[] = headerColumns.filter((a: IGridColumns) => a?.typeFilter === 'DateRange').map((a: IGridColumns) => a?.field ?? '')
  const dataToRender = () => {
    const querySelect: any[] = [{ key: 'reportId', value: reportId, ope: '==', predicate: ';' }]
    
    const filter = renderFilter(queryFilter, querySelect, listKeyOr, listDateRange)
    getReportDetailPagingApi({
      PageNumber: currentPage,
      PageSize: rowsPerPage,
      Filter: filter,
      Order: queryOrder === '' ? 'requestDate;desc' : queryOrder,
      Keyword: searchTerm,
      TypeReport: typeRp
    })
      .unwrap()
      .then((rs: any) => {
        if (rs?.items) {
          setTimeout(() => {
            setDataTable(rs.items)
            setTotalCount(rs.totalCount)
          }, 100)
        }
      })
      .catch((ex: any) => {
        console.log(ex)
      })
  }

  const handlePrint = () => {
    const headerList: IExportHeaderColumn[] = getListHeader(headerColumns, t)
    const footerList: IExportFooterColumn[] = columnsAggregate.map((a: IColumnsAggregate) => ({ field: a.field, type: a.type }))
    const querySelect: any[] = [{ key: 'reportId', value: reportId, ope: '==', predicate: ';' }]
    
    const filter = renderFilter(queryFilter, querySelect, listKeyOr, listDateRange)
    rp_ExportExcelApi({
      PageNumber: 1,
      PageSize: 9999999,
      Filter: filter,
      Order: queryOrder === '' ? 'requestDate;desc' : queryOrder,
      Keyword: searchTerm,
      Header: headerList,
      Footer: footerList,
      Id: reportId,
      TypeReport: typeRp
    }).unwrap()
      .then((rs: any) => {
        const url = window.URL.createObjectURL(new Blob([rs]))
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', `${data?.name ?? t('THDNTUTDH')}.xlsx`)
        document.body.appendChild(link)
        link.click()
      })
  }

  const rowDataBound = (args: any) => {
    if (args.row) {
      // const disableSelect = getValue('status', args.data)
      // if (disableSelect === 0) {
      //   args.row.classList.add('bg-danger')
      // }
    }
  }

  const {
    handleSubmit
  } = useForm<any>({
    mode: 'onChange',
    defaultValues: {
      fromDate: getFirstDayOfMonth(),
      toDate: getLastDayOfMonth()
    }
  })

  const submit = (data: any) => {
    setIsLoading(true)
    console.log(data)
    // loadReportNowApi({
    //   TypeReport: typeRp,
    //   ReportId: reportId,
    //   WarehouseId: store?.warehouse?.id,
    //   FromDate: convertToLocalDate(data?.fromDate),
    //   ToDate: convertToLocalDate(data?.toDate)
    // }).unwrap()
    //   .then((rs: any) => {
    //     if (rs?.isValid) {
    //       onLoadData_2({
    //         dataToRender, reportid: reportId, setData, t, getByIdApi: getReportByIdApi, setIsLoading
    //       })
    //     } else {
    //       notificationError(rs?.errorMessage)
    //     }
    //   })
  }

  //view
  return (
    <Fragment>
      <div className="table-toolbar">
        <Card className="table-bar bar__action">
          <CardBody>
            <div className='d-flex justify-content-between align-items-center w-100'>
              <div className='bar__action-left'>
                <BreadCrumbsNotLink breadCrumbActive={`${connectString(t, ['Report', '-', 'THDNTUTDH'])} : ${!isNullOrUndefined(data?.loadDate) ? `Ngày tải: ${formatDateTime(data?.loadDate)}` : ''}`} breadCrumbParent={[{ title: t("Report"), link: '/report' }]} />
              </div>
              <div className='bar__action-right d-flex'>
                <CanPer I={userAction.ADD} a={userSubject.RpTHDNTUTD}>
                  <Button color='primary' onClick={handlePrint} className='me-1 d-flex'>
                    <Icon.Excel fontSize={14} className='me-50' />
                    {t('ExportReport')}
                  </Button>
                </CanPer>
              </div>
            </div>
          </CardBody>
        </Card>
        <Card className="table-bar bar__action">
          <CardBody>
            <div className='d-flex'>
              <Form
                id='form-modal-tenants'
                className='todo-modal'
                onSubmit={handleSubmit(submit)}
              >
                <div className="d-flex">
                  <Button disabled={isLoading} color='primary' className='ms-1 d-flex'>
                    {isLoading ? <div className='loader me-50'><Spinner style={{
                      width: '14px', height: '14px', borderWidth: '2px'
                    }} color={'light'} /></div> : <Icon.RefreshCw fontSize={14} className='me-50' />}
                    {t('LoadData')}
                  </Button>
                </div>
              </Form>
            </div>
          </CardBody>
        </Card>
      </div>
      <div className="table-edit header-break" style={{ height: `${windowSize.innerHeight - 220}px` }}>
        <GridTableTemplate
          idTable="rp"
          height={windowSize.innerHeight - 355}
          dataTable={dataTable}
          columns={headerColumns}
          showToolbar={true}
          columnsAggregate={columnsAggregate}
          allowFilter={true}
          allowSort={true}
          allowPaging={true}
          setCurrentPage={setCurrentPage}
          pageSize={rowsPerPage}
          setPageSize={setRowsPerPage}
          totalItem={totalCount}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          queryFilter={queryFilter}
          setQueryFilter={setQueryFilter}
          listDateRange={listDateRange}
          allowResizing={true}
          queryOrder={queryOrder}
          setQueryOrder={setQueryOrder}
          enablePersistence={false}
          rowDataBound={rowDataBound}
        />
      </div>
    </Fragment>
  )
}

export default Table