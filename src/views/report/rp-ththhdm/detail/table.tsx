import GridTableTemplate from "@components/grid-table-template-2"
import React, { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import {
  Button,
  Card,
  CardBody
} from "reactstrap"
import { RpThthhdmDetailContext } from "./useContext"
import * as Icon from "becoxy-icons"
import { useDebounce } from "@src/utility/hooks/useDebounce"
import { CanPer } from "@utils/context/Can"
import { userAction, userSubject } from "@configs/acl/ability"
import { headerColumns } from "./columns"
import { useReport } from "../../hooks"
import { useLocation, Link } from "react-router-dom"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { connectString } from '@src/utility/context/map-object'
import { formatDateTime } from "@src/utility/Utils"
import {  renderFilter } from "@src/utility/Common"
import { getListHeader, handleUpdate } from "../../component"
import { IGridColumns } from "@src/domain/interfaces/IGridColumns"
import { IColumnsAggregate } from "@src/domain/models/ITableGrid"
import { sumValue } from "@src/utility/hooks/sumValue"
import { IExportFooterColumn, IExportHeaderColumn } from "@src/domain/models/IReport"

const Table = () => {
  const { t } = useTranslation()
  const { getReportByIdApi, getReportDetailPagingApi, updateReportDetailApi, rp_ExportExcelApi } = useReport()

  const { windowSize } = useContext(RpThthhdmDetailContext)

  // ** States
  const [searchTerm, setSearchTerm] = useState("")
  const [totalCount, setTotalCount] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(20)
  const [data, setData] = useState<any>({})
  const [dataTable, setDataTable] = useState([])
  const [queryFilter, setQueryFilter] = useState([])
  const [queryOrder, setQueryOrder] = useState('ContractDate;desc')

  const { state } = useLocation()

  const columnsAggregate: IColumnsAggregate[] = headerColumns.filter((a:any) => a?.haveSum === true).map((a:any) => (
    {field: a.field,
      value: sumValue(dataTable, a.field, 0), 
      type: 'Sum',
      currency: { currencyCode: '', decimalNumber: 2 }}))

  const searchQuery = useDebounce(searchTerm, 500)


  const optionStatus: any = [
    {
      value: 1,
      label: `${t("Still valid")}`
    },
    {
      value: 0,
      label: `${t("Expires")}`
    }
  ]

  const dataSourceFilter = [
    {
      key: 'validityStatus',
      data: optionStatus
    }
  ]
  const actionUpdate = () => {
    handleUpdate(updateReportDetailApi, getReportByIdApi, dataToRender, state?.data.id, 'THTHHDM', setData, t)
  }

  useEffect(() => {    
    if (state?.data.id) {
      setData(state.data)
      actionUpdate()
    }
  }, [state?.data.id])

  useEffect(() => {
    dataToRender()
  }, [searchQuery, currentPage, rowsPerPage, queryFilter, queryOrder])
  
  const typeRp = 'THTHHDM'
  
  const listKeyOr: any[] = []
  const listDateRange: any[] = headerColumns.filter((a:IGridColumns) => a?.typeFilter === 'DateRange').map((a:IGridColumns) => a?.field ?? '')
  const dataToRender = () => {
    const querySelect: any[] = [{ key: 'reportId', value: state?.data.id, ope: '==', predicate: ';' }]
    const filter = renderFilter(queryFilter, querySelect, listKeyOr, listDateRange)
    getReportDetailPagingApi({
      PageNumber: currentPage,
      PageSize: rowsPerPage,
      Filter: filter,
      Order: queryOrder === '' ? 'ContractDate;desc' : queryOrder,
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
    const querySelect: any[] = [{ key: 'reportId', value: state?.data.id, ope: '==', predicate: ';' }]
    const filter = renderFilter(queryFilter, querySelect, listKeyOr, listDateRange)
    rp_ExportExcelApi({
      PageNumber: 1,
      PageSize: 9999999,
      Filter: filter,
      Order: queryOrder === '' ? 'ContractDate;desc' : queryOrder,
      Keyword: searchTerm,
      Footer: footerList,
      Header: headerList,
      Id: state?.data.id,
      TypeReport: typeRp
    }).unwrap()
      .then((rs: any) => {
        const url = window.URL.createObjectURL(new Blob([rs]))
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', `${data?.name ?? t('THTHHDM')}.xlsx`)
        document.body.appendChild(link)
        link.click()
      })
  }

  //view
  return (
    <Fragment>
      <div className="table-toolbar">
        <Card className="table-bar bar__action">
          <CardBody>
            <div className='d-flex justify-content-between align-items-center w-100'>
              <div className="d-flex">
                <Link className="me-50 ms-1" to={'/report/rp-ththhdm'}>
                  <Icon.ArrowLeft fontSize={20} color="#eb4619" className="cursor-pointer" />
                </Link>
                <div className='bar__action-left'>
                  <span className="fw-bold">{connectString(t, ['Report', '-', 'THTHHDM'])}</span>: {data?.name ?? ''} {!isNullOrUndefined(data?.loadDate) ? ` - Ngày tải: ${formatDateTime(data?.loadDate)}` : ''}
                </div>
              </div>
              <div className='bar__action-right d-flex'>
                <CanPer I={userAction.ADD} a={userSubject.RpTHTHHDM}>
                  <Button color='primary' onClick={actionUpdate} className='me-1 d-flex'>
                    <Icon.RefreshCw fontSize={14} className='me-50' />
                    {t('LoadData')}
                  </Button>
                  <Button color='primary' onClick={handlePrint} className='me-1 d-flex'> 
                    <Icon.ExportFile fontSize={14} className='me-50' />
                    {t('ExportReport')}
                  </Button>
                </CanPer>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
      <div className="table-edit header-break" style={{ height: `${windowSize.innerHeight - 180}px` }}>
        <GridTableTemplate
          idTable="rp"
          height={windowSize.innerHeight - 345}
          dataTable={dataTable}
          columns={headerColumns ?? []}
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
          dataSourceFilter={dataSourceFilter}
          setQueryFilter={setQueryFilter}
          listDateRange={listDateRange}
          allowResizing={true}
          queryOrder={queryOrder}
          setQueryOrder={setQueryOrder}
          enablePersistence={false}
        />
      </div>

    </Fragment>
  )
}

export default Table
