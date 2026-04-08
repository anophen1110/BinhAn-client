import GridTableTemplate from "@components/grid-table-template-2"
import React, { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import {
  Button,
  Card,
  CardBody
} from "reactstrap"
import Swal from "sweetalert2"
import withReactContent from "sweetalert2-react-content"
import { RpBCTDMHDetailContext } from "./useContext"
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
import { getListHeader, handleUpdate } from "../../component"
import { renderFilter } from "@src/utility/Common"
import { IGridColumns } from "@src/domain/interfaces/IGridColumns"
import { IColumnsAggregate } from "@src/domain/models/ITableGrid"
import { sumValue } from "@src/utility/hooks/sumValue"
import { IExportFooterColumn, IExportHeaderColumn } from "@src/domain/models/IReport"
import { getOption } from "@src/utility/stores/getOption"

const MySwal = withReactContent(Swal)

const Table = () => {
  const { t } = useTranslation()
  const { getReportByIdApi, getReportDetailPagingApi, updateReportDetailApi, rp_ExportExcelApi } = useReport()

  const { windowSize } = useContext(RpBCTDMHDetailContext)

  // ** States
  const [searchTerm, setSearchTerm] = useState("")
  const [totalCount, setTotalCount] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(20)
  const [data, setData] = useState<any>({})
  const [dataTable, setDataTable] = useState([])
  const [queryFilter, setQueryFilter] = useState([])
  const [queryOrder, setQueryOrder] = useState('purchaseOrderDate;desc')
  const { state } = useLocation()
  // ** Effect
  const searchQuery = useDebounce(searchTerm, 500)

  const quantity = sumValue(dataTable, 'quantity', 0)
  const quantityRequest = sumValue(dataTable, 'quantityRequest', 0)
  const quantityImport = sumValue(dataTable, 'quantityImport', 0)

  const columnsAggregate: IColumnsAggregate[] = [
    { field: 'quantity', value: quantity, type: 'Sum', currency: { currencyCode: '', decimalNumber: 2 } },
    { field: 'quantityRequest', value: quantityRequest, type: 'Sum', currency: { currencyCode: '', decimalNumber: 2 } },
    { field: 'quantityImport', value: quantityImport, type: 'Sum', currency: { currencyCode: '', decimalNumber: 2 } }
  ]
  const ReceiptStatus = getOption({ name: 'TRANG_THAI_NHAN_HANG' })
  const actionUpdate = () => {
    handleUpdate(updateReportDetailApi, getReportByIdApi, dataToRender, state?.data.id, 'TDMH', setData, t)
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

  const typeRp = 'TDMH'

  const listKeyOr: any[] = ['importStatus']
  const listDateRange: any[] = headerColumns.filter((a: IGridColumns) => a?.typeFilter === 'DateRange').map((a: IGridColumns) => a?.field ?? '')
  const dataToRender = () => {
    const querySelect: any[] = [{ key: 'reportId', value: state?.data.id, ope: '==', predicate: ';' }]
    const filter = renderFilter(queryFilter, querySelect, listKeyOr, listDateRange)
    getReportDetailPagingApi({
      PageNumber: currentPage,
      PageSize: rowsPerPage,
      Filter: filter,
      Order: queryOrder === '' ? 'purchaseOrderDate;desc' : queryOrder,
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
      Order: queryOrder === '' ? 'purchaseOrderDate;desc' : queryOrder,
      Keyword: searchTerm,
      Header: headerList,
      Footer: footerList,
      Id: state?.data.id,
      TypeReport: typeRp
    }).unwrap()
      .then((rs: any) => {
        const url = window.URL.createObjectURL(new Blob([rs]))
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', `${data?.name ?? t('BCTDMH')}.xlsx`)
        document.body.appendChild(link)
        link.click()
      })
  }

  const dataSourceFilter = [
    {
      key: 'importStatus',
      data: ReceiptStatus.map((a: any) => ({ ...a, label: t(a.label) }))
    }
  ]

  //view
  return (
    <Fragment>
      <div className="table-toolbar">
        <Card className="table-bar bar__action">
          <CardBody>
            <div className='d-flex justify-content-between align-items-center w-100'>
              <div className="d-flex">
                <Link className="me-50 ms-1" to={'/report/rp-bctdmh'}>
                  <Icon.ArrowLeft fontSize={20} color="#eb4619" className="cursor-pointer" />
                </Link>
                <div className='bar__action-left'>
                  <span className="fw-bold">{connectString(t, ['Report', '-', 'TDMH'])}</span>: {data?.name ?? ''} {!isNullOrUndefined(data?.loadDate) ? ` - Ngày tải: ${formatDateTime(data?.loadDate)}` : ''}
                </div>
              </div>
              <div className='bar__action-right d-flex'>
                <CanPer I={userAction.ADD} a={userSubject.RpBCTLDM}>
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
          height={windowSize.innerHeight - 355}
          columnsAggregate={columnsAggregate}
          dataTable={dataTable}
          columns={headerColumns ?? []}
          showToolbar={true}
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
          dataSourceFilter={dataSourceFilter}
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
