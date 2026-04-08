import GridTableTemplate from "@components/grid-table-template-2"
import { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import {
  Button,
  Card,
  CardBody,
  Spinner
} from "reactstrap"
import { RpThmhtldmContext } from "./useContext"
import * as Icon from "becoxy-icons"
import { useDebounce } from "@src/utility/hooks/useDebounce"
import { CanPer } from "@utils/context/Can"
import { userAction, userSubject } from "@configs/acl/ability"
import { headerColumns } from "./columns"
import { useReport } from "../hooks"
import { renderFilter } from "@src/utility/Common"
import { getListHeader, onLoadData_2 } from "../component"
import { IGridColumns } from "@src/domain/interfaces/IGridColumns"
import { sumValue } from "@src/utility/hooks/sumValue"
import { IColumnsAggregate } from "@src/domain/models/ITableGrid"
import { IExportFooterColumn, IExportHeaderColumn } from "@src/domain/models/IReport"
import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import { connectString } from '@src/utility/context/map-object'
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { convertToLocalDate, formatDateTime, typeDecimal } from "@src/utility/Utils"
import { notificationError } from "@components/notifications"
import { DateRangePickerComponent } from "@syncfusion/ej2-react-calendars"
import { getFirstDayOfMonth } from "@src/utility/hooks/getFirstDayOfMonth"
import { getLastDayOfMonth } from "@src/utility/hooks/getLastDayOfMonth"
import { SelectTable } from "react-table-edit"
import { columnsSelectTable_Code_Name } from "@src/utility/selectTable"
import { getPurchaseTypePaging } from "@src/views/shared-modal/function/getData"

const Table = () => {
  const { t } = useTranslation()
  const { getReportByIdApi, getReportDetailPagingApi, rp_ExportExcelApi, loadReportNowApi } = useReport()

  const { windowSize } = useContext(RpThmhtldmContext)

  // ** States
  const [searchTerm, setSearchTerm] = useState("")
  const [totalCount, setTotalCount] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(50)
  const [data, setData] = useState<any>({})
  const [dataTable, setDataTable] = useState([])
  const [date, setDate] = useState([getFirstDayOfMonth(), getLastDayOfMonth()])
  const [queryFilter, setQueryFilter] = useState([])
  const [queryOrder, setQueryOrder] = useState('sortOrder;asc')
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [purchaseTypeId, setPurchaseTypeId] = useState<any[]>([])
  const [optionPurchaseType, setOptionPurchaseType] = useState<any[]>([])

  // ** Effect
  const typeReport = 'MHTLD'
  const reportId = 'E42B4C7A-11CE-4F0C-A5C2-6289B0BBE078'
  const columnsAggregate: IColumnsAggregate[] = headerColumns.filter((a: any) => a?.haveSum === true).map((a: any) => (
    {
      field: a.field,
      value: sumValue(dataTable, a.field, 0),
      type: 'Sum',
      currency: { currencyCode: '', decimalNumber: typeDecimal(a.typeDecimal ?? 'quantity') }
    }))
  const searchQuery = useDebounce(searchTerm, 500)

  const toolbarTemplate = [
    {
      template: () => {
        return (
          <div style={{ width: '200px' }}>
            <DateRangePickerComponent
              cssClass='sync-datepicker'
              id="daterangepicker"
              placeholder={t('PurchaseDate')}
              startDate={!isNullOrUndefined(date) && date?.length > 0 ? date[0] : undefined}
              endDate={!isNullOrUndefined(date) && date?.length > 0 ? date[1] : undefined}
              onChange={(val: any) => {
                if (!isNullOrUndefined(val.target?.value)) {
                  setDate(val.target?.value)
                } else {
                  setDate([])
                }
              }}
            />
          </div>
        )
      }
    },
    {
      template: () => {
        return (
          <div style={{ width: '200px' }}>
            <SelectTable
              value={optionPurchaseType.filter((x: any) => Array.isArray(purchaseTypeId) && purchaseTypeId.some((y: any) => x.value === y))}
              onChange={(val: any) => {
                setPurchaseTypeId(val?.map((item: any) => item.value) ?? [])
              }}
              placeholder={t('PurchaseType')}
              columns={columnsSelectTable_Code_Name}
              options={optionPurchaseType}
              isMulti
              isClearable
            />
          </div>
        )
      }
    },
    {
      template: () => {
        return <div className="d-flex">
          <Button disabled={isLoading} color='primary' onClick={submit} className='d-flex'>
            {isLoading ? <div className='loader me-50'><Spinner style={{
              width: '14px', height: '14px', borderWidth: '2px'
            }} color={'light'} /></div> : <Icon.RefreshCw fontSize={14} className='me-50' />}
            {t('LoadData')}
          </Button>
        </div>
      }
    }
  ]
  useEffect(() => {
    dataToRender()
  }, [searchQuery, currentPage, rowsPerPage, queryFilter, queryOrder, purchaseTypeId])

  
  const listKeyOr: any[] = []
  const listDateRange: any[] = headerColumns.filter((a: IGridColumns) => a?.typeFilter === 'DateRange').map((a: IGridColumns) => a?.field ?? '')

  const dataToRender = () => {
    const querySelect: any[] = [{ key: 'reportId', value: reportId, ope: '==', predicate: ';' }]

    const filter = renderFilter(queryFilter, querySelect, listKeyOr, listDateRange)
    getReportDetailPagingApi({
      PageNumber: currentPage,
      PageSize: rowsPerPage,
      Filter: filter,
      Order: queryOrder === '' ? 'sortOrder;asc' : queryOrder,
      Keyword: searchTerm,
      TypeReport: typeReport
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
      Order: queryOrder === '' ? 'sortOrder;asc' : queryOrder,
      Keyword: searchTerm,
      Header: headerList,
      Footer: footerList,
      Id: reportId,
      TypeReport: typeReport
    }).unwrap()
      .then((rs: any) => {
        const url = window.URL.createObjectURL(new Blob([rs]))
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', `${data?.name ?? t('MHTLD')}.xlsx`)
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

  useEffect(() => {
    getPurchaseTypePaging(setOptionPurchaseType)
    getReportByIdApi(reportId)
      .unwrap()
      .then((rs: any) => setData(rs))
  }, [])
  
  const submit = () => {
    setIsLoading(true)
    loadReportNowApi({
      TypeReport: typeReport,
      ReportId: reportId,
      ReportTypeId: reportId,
      FromDate: convertToLocalDate(date?.[0]),
      ToDate: convertToLocalDate(date?.[1]),
      PurchaseType: purchaseTypeId.join()
    }).unwrap()
      .then((rs: any) => {
        if (rs?.isValid) {
          onLoadData_2({
            t, getByIdApi: getReportByIdApi, reportid: reportId, setData, dataToRender, setIsLoading
          })
        } else {
          notificationError(rs?.errorMessage)
        }
      })
  }

  //view
  return (
    <Fragment>
      <div className="table-toolbar">
        <Card className="table-bar bar__action">
          <CardBody>
            <div className='d-flex justify-content-between align-items-center w-100'>
              <div className='bar__action-left'>
                <BreadCrumbsNotLink breadCrumbActive={`${connectString(t, ['MHTLD'])} : ${!isNullOrUndefined(data?.loadDate) ? `Ngày tải: ${formatDateTime(data?.loadDate)}` : ''}`} breadCrumbParent={[{ title: t("Report"), link: '/report' }]} />
              </div>
              <div className='bar__action-right d-flex'>
                <CanPer I={userAction.ADD} a={userSubject.RpPurchaseDetail}>
                  <Button color='primary' onClick={handlePrint} className='me-1 d-flex'>
                    <Icon.Excel fontSize={14} className='me-50' />
                    {t('ExportReport')}
                  </Button>
                </CanPer>
              </div>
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
          toolbarTemplate={toolbarTemplate}
        />
      </div>
    </Fragment>
  )
}

export default Table