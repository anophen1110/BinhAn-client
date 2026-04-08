import GridTableTemplate from "@components/grid-table-template-2"
import { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import {
  Badge,
  Button,
  Card,
  CardBody,
  Spinner
} from "reactstrap"
import * as Icon from "becoxy-icons"
import { useDebounce } from "@src/utility/hooks/useDebounce"
import { CanPer } from "@utils/context/Can"
import { userAction, userSubject } from "@configs/acl/ability"
import { useReport } from "../hooks"
import { dateTimeTemplate, headerTemplate, renderFilter } from "@src/utility/Common"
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
import { RpBCTDMHContext } from "./useContext"
import { SelectTable } from "react-table-edit"
import { columnsSelectTable_Code_Name } from "@src/utility/selectTable"
import { getPurchaseTypePaging } from "@src/views/shared-modal/function/getData"
import { statusObjApproved } from "@src/domain/constants/constantSelect"
import { getOption } from "@src/utility/stores/getOption"
import { dateTemplate, numberQuantityTemplate } from "@src/utility/tableTemplate"

const Table = () => {
  const { t } = useTranslation()
  const { getReportByIdApi, getReportDetailPagingApi, rp_ExportExcelApi, loadReportNowApi } = useReport()

  const { windowSize } = useContext(RpBCTDMHContext)

  // ** States
  const [searchTerm, setSearchTerm] = useState("")
  const [totalCount, setTotalCount] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(50)
  const [data, setData] = useState<any>({})
  const [dataTable, setDataTable] = useState([])
  const [date, setDate] = useState([getFirstDayOfMonth(), getLastDayOfMonth()])
  const [queryFilter, setQueryFilter] = useState([])
  const [queryOrder, setQueryOrder] = useState('PurchaseOrderDate;asc')
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [purchaseTypeId, setPurchaseTypeId] = useState<any[]>([])
  const [optionPurchaseType, setOptionPurchaseType] = useState<any[]>([])

  const ReceiptStatus = getOption({ name: 'TRANG_THAI_NHAN_HANG' })
  const receiptStatusTemplate = (props: any) => {
    const { t } = useTranslation()
    return (
      <Badge className='text-capitalize' color={statusObjApproved[props[props.column.field]]} pill>
        {t(ReceiptStatus.find((a: any) => a.value === props[props.column.field])?.label ?? '')}
      </Badge>
    )
  }

  const filterOptions = { operator: 'contains', mode: 'Immediate' }

  const headerColumns: IGridColumns[] = [
    {
      isPrimaryKey: true,
      field: 'purchaseOrderCode',
      headerText: "PON",
      visible: true,
      width: 150,
      maxWidth: 150,
      minWidth: 150,
      template: (props: any) => <u className='text-primary cursor-pointer' onClick={() => window.open('/purchase-order', props.purchaseOrderId)}>
        {props.purchaseOrderCode}
      </u>,
      type: 'string',
      filter: filterOptions,
      freeze: "Left"
    },
    {
      field: 'productCode',
      headerText: "itemCode",
      clipMode: 'EllipsisWithTooltip',
      visible: true,
      width: 150,
      maxWidth: 150,
      minWidth: 150,
      freeze: "Left"
    },
    {
      field: 'productName',
      headerText: "itemName",
      clipMode: 'EllipsisWithTooltip',
      visible: true,
      width: 350,
      maxWidth: 400,
      minWidth: 300,
      headerTemplate,
      freeze: "Left"
    },
    {
      field: 'unitName',
      headerText: "Unit",
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      headerTemplate
    },
    {
      field: 'purchaseTypeName',
      headerText: "PurchaseType",
      visible: true,
      width: 150,
      maxWidth: 150,
      minWidth: 150,
      headerTemplate
    },
    {
      field: 'textField2',
      headerText: "ProjectWorkorder",
      width: 200,
      maxWidth: 600,
      minWidth: 100,
      type: 'string'
    },
    {
      field: 'textField3',
      headerText: "OrderNumber",
      width: 200,
      maxWidth: 600,
      minWidth: 100,
      type: 'string'
    },
    {
      field: 'textField4',
      headerText: "Work Order",
      width: 200,
      maxWidth: 600,
      minWidth: 100,
      type: 'string'
    },
    {
      field: 'currencyCode',
      headerText: "Currency",
      visible: true,
      width: 150,
      maxWidth: 150,
      minWidth: 150,
      headerTemplate
    },
    {
      field: 'employeeName',
      headerText: "OrderEmployee",
      visible: true,
      width: 200,
      minWidth: 200,
      maxWidth: 200,
      headerTemplate
    },
    {
      field: 'purchaseOrderDate',
      headerText: "orderDate",
      visible: true,
      width: 150,
      maxWidth: 150,
      minWidth: 150,
      headerTemplate,
      template: dateTimeTemplate,
      typeExport: 'datetime',
      type: 'string',
      typeFilter: 'DateRange',
      hideOperator: true,
      textAlign: 'center'

    },
    {
      field: 'expectedDate',
      headerText: "expectedDate",
      clipMode: 'EllipsisWithTooltip',
      visible: true,
      width: 150,
      maxWidth: 150,
      minWidth: 150,
      headerTemplate,
      template: dateTemplate,
      typeExport: 'date',
      textAlign: 'center',
      type: 'string',
      typeFilter: 'DateRange',
      hideOperator: true
    },
    {
      field: 'importDate',
      headerText: "ReceiveDate",
      clipMode: 'EllipsisWithTooltip',
      visible: true,
      width: 150,
      maxWidth: 150,
      minWidth: 150,
      textAlign: 'center',
      headerTemplate,
      template: dateTemplate,
      typeExport: 'date',
      type: 'string',
      typeFilter: 'DateRange',
      hideOperator: true
    },
    {
      field: 'quantity',
      headerText: "QtyPO",
      visible: true,
      width: 150,
      maxWidth: 150,
      minWidth: 150,
      headerTemplate,
      textAlign: 'Right',
      typeFilter: 'Number',
      template: numberQuantityTemplate,
      haveSum: true,
      typdeDecimal: 'quantity'
    },
    {
      field: 'quantityRequest',
      headerText: "QtyRequest",
      visible: true,
      width: 150,
      maxWidth: 150,
      minWidth: 150,
      headerTemplate,
      textAlign: 'Right',
      typeFilter: 'Number',
      template: numberQuantityTemplate,
      haveSum: true,
      typdeDecimal: 'quantity'
    },
    {
      field: 'quantityImport',
      headerText: "QtyImport",
      visible: true,
      width: 150,
      maxWidth: 150,
      minWidth: 150,
      headerTemplate,
      textAlign: 'Right',
      typeFilter: 'Number',
      template: numberQuantityTemplate,
      haveSum: true,
      typdeDecimal: 'quantity'
    },
    {
      field: 'importStatus',
      headerText: "ReceiveStatus",
      clipMode: 'EllipsisWithTooltip',
      visible: true,
      width: 170,
      maxWidth: 170,
      minWidth: 170,
      headerTemplate,
      template: receiptStatusTemplate,
      allowFiltering: true,
      typeFilter: "Checkbox",
      hideOperator: true,
      typeExport: 'option',
      source: ReceiptStatus
    }
  ]
  // ** Effect
  const typeReport = 'TDMH'
  const reportId = '66105F6D-59BB-480C-B4E7-F771EC5D1809'
  const columnsAggregate: IColumnsAggregate[] = headerColumns.filter((a: any) => a?.haveSum === true).map((a: any) => (
    {
      field: a.field,
      value: sumValue(dataTable, a.field, 0),
      type: 'Sum',
      currency: { currencyCode: '', decimalNumber: typeDecimal(a.typdeDecimal ?? 'quantity') }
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
                if (val?.value !== purchaseTypeId) {
                  setPurchaseTypeId(val?.map((item: any) => item.value) ?? [])
                }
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
      Order: queryOrder === '' ? 'PurchaseOrderDate;desc' : queryOrder,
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
      Order: queryOrder === '' ? 'PurchaseOrderDate;desc' : queryOrder,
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
        link.setAttribute('download', `${data?.name ?? t('SCTMH')}.xlsx`)
        document.body.appendChild(link)
        link.click()
      })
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
                <BreadCrumbsNotLink breadCrumbActive={`${connectString(t, ['TDMH'])} : ${!isNullOrUndefined(data?.loadDate) ? `Ngày tải: ${formatDateTime(data?.loadDate)}` : ''}`} breadCrumbParent={[{ title: t("Report"), link: '/report' }]} />
              </div>
              <div className='bar__action-right d-flex'>
                <CanPer I={userAction.ADD} a={userSubject.RpTDTDTTDH}>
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