import GridTableTemplate from "@components/grid-table-template-2"
import React, { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import {
  Button,
  Card,
  CardBody
} from "reactstrap"
import { RpTDDMHDetailContext } from "./useContext"
import * as Icon from "becoxy-icons"
import { useDebounce } from "@src/utility/hooks/useDebounce"
import { CanPer } from "@utils/context/Can"
import { userAction, userSubject } from "@configs/acl/ability"
import { detailColumns, headerColumns } from "./columns"
import { useReport } from "../../hooks"
import { useLocation, Link } from "react-router-dom"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { connectString } from '@src/utility/context/map-object'
import { formatDateTime, isObjEmpty } from "@src/utility/Utils"
import { getListHeader, handleUpdate } from "../../component"
import classNames from "classnames"
import { usePurchaseOrder } from "@src/views/purchase-order/hooks"
import { IColumnsAggregate, IRowSelected } from "@src/domain/models/ITableGrid"
import { IGridColumns } from "@src/domain/interfaces/IGridColumns"
import { renderFilter } from "@src/utility/Common"
import { sumValue } from "@src/utility/hooks/sumValue"
import { IExportFooterColumn, IExportHeaderColumn } from "@src/domain/models/IReport"

const Table = () => {
  const { t } = useTranslation()
  const { state } = useLocation()
  const { getReportByIdApi, getReportDetailPagingApi, updateReportDetailApi, rp_ExportExcelApi } = useReport()
  const { getPagingExpectedDeliveryApi } = usePurchaseOrder()

  const { windowSize } = useContext(RpTDDMHDetailContext)

  // ** States
  const [searchTerm, setSearchTerm] = useState("")
  const [totalCount, setTotalCount] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(20)
  const [rowsPerPageDetail, setRowsPerPageDetail] = useState(20)
  const [data, setData] = useState<any>({})
  const [dataTable, setDataTable] = useState([])
  const [dataDetail, setDataDetail] = useState([])
  const [queryFilter, setQueryFilter] = useState([])
  const [queryOrder, setQueryOrder] = useState('purchaseOrderDate;desc')
  const [dataSelected, setDataSelected] = useState<any>({})
  const [sizes, setSizes] = useState<any[]>([windowSize.innerHeight - 355, 0])
  const [openDetail, setOpenDetail] = useState<boolean>(false)
  // ** Effect
  const searchQuery = useDebounce(searchTerm, 500)

  const listSum = ['quantity', 'quantityRequest', 'quantityImport', 'totalAmount']
  const columnsAggregate: IColumnsAggregate[] = listSum.map((fieldName: any) => (
    {
      field: fieldName,
      value: sumValue(dataTable, fieldName, 0),
      type: 'Sum',
      currency: { currencyCode: '', decimalNumber: 2 }
    }))

  const rowSelected = (args: IRowSelected) => {
    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected)
    }
  }
  const handleCloseDetail = () => {
    setOpenDetail(false)
    setSizes([windowSize.innerHeight - 355, 0])
    setDataSelected({})
  }


  useEffect(() => {
    if (!isObjEmpty(dataSelected)) {
      setOpenDetail(true)
      if (!openDetail) {
        setSizes([windowSize.innerHeight - 515, 350])
      }
      const render = async () => {
        getPagingExpectedDeliveryApi({
          Order: 'expectedDate;asc',
          Filter: `purchaseProductId==${dataSelected.purchaseProductId}`,
          PageSize: 100,
          PageNumber: 1
        }).unwrap()
          .then((rs: any) => {
            if (rs?.items) {
              setTimeout(() => {
                setDataDetail(rs.items?.map((a: any) => ({ ...a, productCode: dataSelected.productCode, productName: dataSelected.productName })))
              }, 100)
            }
          })
      }
      render()
    } else {
      setOpenDetail(false)
      setSizes([windowSize.innerHeight - 314, 0])
    }
  }, [dataSelected])

  const actionUpdate = () => {
    handleUpdate(updateReportDetailApi, getReportByIdApi, dataToRender, state?.data.id, 'TDDMH', setData, t)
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

  const typeRp = 'TDDMH'

  const listKeyOr: any[] = ['paymentStatus']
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
        link.setAttribute('download', `${data?.name ?? t('BCTDDMH')}.xlsx`)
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
                <Link className="me-50 ms-1" to={'/report/rp-bctddmh'}>
                  <Icon.ArrowLeft fontSize={20} color="#eb4619" className="cursor-pointer" />
                </Link>
                <div className='bar__action-left'>
                  <span className="fw-bold">{connectString(t, ['Report', '-', 'TDDMH'])}</span>: {data?.name ?? ''} {!isNullOrUndefined(data?.loadDate) ? ` - Ngày tải: ${formatDateTime(data?.loadDate)}` : ''}
                </div>
              </div>
              <div className='bar__action-right d-flex'>
                <CanPer I={userAction.ADD} a={userSubject.RpBCTDDMH}>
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
          height={openDetail ? windowSize.innerHeight - 355 - sizes[1] : windowSize.innerHeight - 355}
          dataTable={dataTable}
          columnsAggregate={columnsAggregate}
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
          listDateRange={listDateRange}
          allowResizing={true}
          queryOrder={queryOrder}
          setQueryOrder={setQueryOrder}
          enablePersistence={false}
          rowSelected={rowSelected}
          dataSelected={dataSelected}
        />
        <Card>
          <div className={classNames('bg-white p-50')} style={{ border: '1px solid #e0e0e0' }}>
            <div style={{ marginTop: "5px", marginBottom: "5px" }} className="d-flex justify-content-between align-items-center">
              <h4 className="m-0">{t('ShipmentDetails')}</h4>
              <span><Icon.X style={{ marginRight: 5 }} fontSize={24} onClick={handleCloseDetail} className='cursor-pointer' /></span>
            </div>
            <GridTableTemplate
              idTable='detail'
              allowResizing
              height={sizes[1] - 100}
              dataTable={dataDetail}
              columns={detailColumns}
              setCurrentPage={setCurrentPage}
              pageSize={rowsPerPageDetail}
              setPageSize={setRowsPerPageDetail}
            />
          </div>
        </Card>
      </div>
    </Fragment>
  )
}

export default Table
