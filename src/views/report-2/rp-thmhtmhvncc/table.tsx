import GridTableTemplate from "@components/grid-table-template-2"
import { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import {
  Button,
  Card,
  CardBody,
  Spinner
} from "reactstrap"
import { RpThmhtmhvnccContext } from "./useContext"
import * as Icon from "becoxy-icons"
import { useDebounce } from "@src/utility/hooks/useDebounce"
import { CanPer } from "@utils/context/Can"
import { userAction, userSubject } from "@configs/acl/ability"
import { headerColumns } from "./columns"
import { useReport } from "../hooks"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { connectString } from '@src/utility/context/map-object'
import { convertToLocalDate, formatDateTime, typeDecimal } from "@src/utility/Utils"
import { renderFilter } from "@src/utility/Common"
import { getListHeader, onLoadData_2 } from "../component"
import { IGridColumns } from "@src/domain/interfaces/IGridColumns"
import { IColumnsAggregate } from "@src/domain/models/ITableGrid"
import { IExportFooterColumn, IExportHeaderColumn } from "@src/domain/models/IReport"
import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import { getFirstDayOfMonth } from "@src/utility/hooks/getFirstDayOfMonth"
import { getLastDayOfMonth } from "@src/utility/hooks/getLastDayOfMonth"
import { DateRangePickerComponent } from "@syncfusion/ej2-react-calendars"
import { notificationError } from "@components/notifications"
import { sumValue } from "@src/utility/hooks/sumValue"
import { SelectTable } from "react-table-edit"
import { columnsSelectTable_Img_Code_Name } from "@src/utility/selectTable"
import { getProductData, getVendorData } from "../component/getData"
import { useProduct } from "@src/redux/pim/hook/product"
import { useObject } from "@src/views/object/hook"

const Table = () => {
  const { t } = useTranslation()
  const { getReportByIdApi, rp_ExportExcelApi, loadReportNowApi, getReportDetailPagingApi } = useReport()
  const { getProductPagingApi } = useProduct()
  const { getObjectPagingApi } = useObject()

  const { windowSize } = useContext(RpThmhtmhvnccContext)

  // ** States
  const [searchTerm, setSearchTerm] = useState("")
  const [totalCount, setTotalCount] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(50)
  const [data, setData] = useState<any>({})
  const [dataTable, setDataTable] = useState([])
  const [queryFilter, setQueryFilter] = useState([])
  const [optionVendor, setOptionVendor] = useState<any[]>([])
  const [optionProduct, setOptionProduct] = useState<any[]>([])
  const [product, setProduct] = useState<any[]>([])
  const [vendor, setVendor] = useState<any[]>([])
  const [queryOrder, setQueryOrder] = useState('sortOrder;asc')
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [date, setDate] = useState([getFirstDayOfMonth(), getLastDayOfMonth()])

  // ** Effect
  const reportId = '26C67E53-656F-44B8-A7FF-8DD0A850D6E4'
  const typeRp = 'THMHTMHVNCC'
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
          <div style={{ width: '170px' }}>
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
          <div style={{ width: '350px' }}>
            <SelectTable
              value={optionProduct.filter((x: any) => product.some((y: any) => x.id === y.id))}
              onChange={(val: any) => {
                setProduct(val?.map((item: any) => ({
                  id: item.id, code: item.code, name: item.name
                })) ?? [])
              }}
              placeholder={t('Product')}
              columns={columnsSelectTable_Img_Code_Name}
              options={optionProduct}
              isMulti
              isClearable
            />
          </div>
        )
      }
    },
    {
      template: () => {
        return (
          <div style={{ width: '350px' }}>
            <SelectTable
              value={optionVendor.filter((x: any) => vendor.some((y: any) => x.id === y.id))}
              onChange={(val: any) => {
                setVendor(val?.map((item: any) => ({
                  id: item.id, code: item.code, name: item.name
                })) ?? [])
              }}
              placeholder={t('Vendor')}
              columns={columnsSelectTable_Img_Code_Name}
              options={optionVendor}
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
  }, [searchQuery, currentPage, rowsPerPage, queryFilter, queryOrder])

  
  const listKeyOr: any[] = ['paymentStatus']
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
      Order: queryOrder === '' ? 'sortOrder;asc' : queryOrder,
      Footer: footerList,
      Keyword: searchTerm,
      Header: headerList,
      Id: reportId,
      TypeReport: typeRp
    }).unwrap()
      .then((rs: any) => {
        const url = window.URL.createObjectURL(new Blob([rs]))
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', `${data?.name ?? t('BCTHMHTMHVNCC')}.xlsx`)
        document.body.appendChild(link)
        link.click()
      })
  }

  useEffect(() => {
    getReportByIdApi(reportId)
      .unwrap()
      .then((rs: any) => {
        setData(rs)
        getProductData(rs, setOptionProduct, t, getProductPagingApi, '')
        getVendorData(rs, setOptionVendor, t, getObjectPagingApi, '')
      })
  }, [])

  const submit = () => {
    setIsLoading(true)
    loadReportNowApi({
      TypeReport: typeRp,
      ReportId: reportId,
      ReportTypeId: reportId,
      FromDate: convertToLocalDate(date?.[0]),
      ToDate: convertToLocalDate(date?.[1]),
      Product: JSON.stringify(product ?? []),
      Vendor: JSON.stringify(vendor ?? [])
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
                <BreadCrumbsNotLink breadCrumbActive={`${connectString(t, ['THMHTMHVNCC'])} : ${!isNullOrUndefined(data?.loadDate) ? `Ngày tải: ${formatDateTime(data?.loadDate)}` : ''}`} breadCrumbParent={[{ title: t("Report"), link: '/report' }]} />
              </div>
              <div className='bar__action-right d-flex'>
                <CanPer I={userAction.ADD} a={userSubject.RpTHMHTMHVNCC}>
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
          toolbarTemplate={toolbarTemplate}
        />
      </div>
    </Fragment>
  )
}

export default Table