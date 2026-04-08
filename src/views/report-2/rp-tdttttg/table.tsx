import { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import {
  Button,
  Card,
  CardBody,
  Spinner
} from "reactstrap"
import { RpTDTTTTGContext } from "./useContext"
import * as Icon from "becoxy-icons"
import { useDebounce } from "@src/utility/hooks/useDebounce"
import { CanPer } from "@utils/context/Can"
import { userAction, userSubject } from "@configs/acl/ability"
import { headerColumns } from "./columns"
import { useReport } from "../hooks"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { connectString } from '@src/utility/context/map-object'
import { configNumber, convertToLocalDate, formatDateTime, lang, localeLanguage, typeDecimal } from "@src/utility/Utils"
import { convertDateTimeRangeToString, renderFilter } from "@src/utility/Common"
import { getListHeader, onLoadData_2 } from "../component"
import { IColumnsAggregate } from "@src/domain/models/ITableGrid"
import { IExportFooterColumn, IExportHeaderColumn } from "@src/domain/models/IReport"
import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import { getFirstDayOfMonth } from "@src/utility/hooks/getFirstDayOfMonth"
import { getLastDayOfMonth } from "@src/utility/hooks/getLastDayOfMonth"
import { DateRangePickerComponent } from "@syncfusion/ej2-react-calendars"
import { notificationError } from "@components/notifications"
import { sumValue } from "@src/utility/hooks/sumValue"
import themeConfig from "@src/configs/themeConfig"
import { ColumnsTable, ColumnTable, GridComponent } from "es-grid-template"
import TextInputNoCtrl from "@components/input-no-control/input-text"
import { operator, predicate } from "@src/domain/constants/constantOperator"
import { SelectTable } from "react-table-edit"
import { columnsSelectTable_Code_Name } from "@src/utility/selectTable"
import { getPurchaseTypePaging } from "@src/views/shared-modal/function/getData"
import { OrderApprovedStatus } from "@src/views/purchase-order/columns"
import moment from "moment"

const Table = () => {
  const { t } = useTranslation()
  const { getReportByIdApi, rp_ExportExcelApi, loadReportNowApi, getReportDetailPagingApi } = useReport()

  const { windowSize } = useContext(RpTDTTTTGContext)

  // ** States
  const [searchTerm, setSearchTerm] = useState("")
  const [totalCount, setTotalCount] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(50)
  const [data, setData] = useState<any>({})
  const [dataTable, setDataTable] = useState([])
  const [queryFilter, setQueryFilter] = useState([])
  const [queryOrder, setQueryOrder] = useState('sortOrder;asc')
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [date, setDate] = useState([getFirstDayOfMonth(), getLastDayOfMonth()])
  const [status, setStatus] = useState<any>(null)
  const [purchaseTypeId, setPurchaseTypeId] = useState<any[]>([])
  const [optionPurchaseType, setOptionPurchaseType] = useState<any[]>([])
  const [columnAuto, setColumnAuto] = useState<ColumnsTable>([])

  const cbxOrderApprovedStatus = OrderApprovedStatus.map((a: any) => ({ value: a.value, label: t(a.label) }))
  // ** Effect
  const reportId = '7F389EEE-FC52-4F67-95A5-4E4F74986ED7'
  const typeRp = 'TDTTTTG'
  const columnsAggregate: IColumnsAggregate[] = headerColumns.filter((a: any) => a?.haveSum === true).map((a: any) => (
    {
      field: a.field,
      value: sumValue(dataTable, a.field, 0),
      type: 'Sum',
      currency: { currencyCode: '', decimalNumber: typeDecimal(a.typeDecimal ?? 'quantity') }
    }))
  const searchQuery = useDebounce(searchTerm, 500)

  const searchInput = () => {
    return {
      template: (<TextInputNoCtrl
        callback={(val: any) => {
          setSearchTerm(val ?? '')
        }}
        placeholder={t('Search')}
        isChangeValueOnEnter
      />),
      position: 'left'
    }
  }
  const toolbarTopOptions: any[] = [
    searchInput(),
    {
      template: () => {
        return (
          <div style={{ width: '250px' }}>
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
              format={themeConfig.system.dateFormat}
            />
          </div>
        )
      },
      position: 'left'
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
      },
      position: 'left'
    },
    {
      template: () => {
        return (
          <div style={{ width: '200px' }}>
            <SelectTable
              value={!isNullOrUndefined(status) ? cbxOrderApprovedStatus.find((val: any) => val.value === status) : null}
              onChange={(val: any) => {
                if (val?.value !== status) {
                  setStatus(val?.value ?? null)
                }
              }}
              placeholder={t('Status')}
              options={cbxOrderApprovedStatus}
              isMulti={true}
              isDisabled={false}
              isClearable={true}
            />
          </div>
        )
      },
      position: 'left'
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
      },
      position: 'left'
    }
  ]
  useEffect(() => {
    dataToRender()
  }, [searchQuery, currentPage, rowsPerPage, queryFilter, queryOrder])

  useEffect(() => {
    if (date?.length > 0) {        
      type typeRs = {
        field: string
        headerText: string
        child: {
          start: string
          end: string
          text: string
          field: string
          label: string
        }[]
      }
      const getWeeklyRanges = (startDate: Date, endDate: Date) => {
        const result: typeRs[] = []
      
        let current = startDate
      
        while (current <= endDate) {
          const __: typeRs = {
            field: '',
            headerText: '',
            child: []
          }
          const year = current.getFullYear()
          const month = current.getMonth() // 0-based
          const monthField = `M${month + 1}`
          const monthLabel = `Tháng ${month + 1}`
          __.field = monthField
          __.headerText = monthLabel
          const monthStart = new Date(year, month, 1)
          const monthEnd = new Date(year, month + 1, 0)
          
          let week = 1
          let day = new Date(monthStart)
      
          while (day <= monthEnd) {
            const weekStart = new Date(day)
            const weekEnd = new Date(Math.min(new Date(day.getTime() + (6 * 86400000)).getTime(), monthEnd.getTime()))
      
            // Kiểm tra xem tuần có nằm trong khoảng yêu cầu không
            if (weekEnd >= startDate && weekStart <= endDate) {
              const weekLabel = `M${month + 1}W${week}`
      
              const start = moment(weekStart).format('DD/MM/yyyy')
              const end = moment(weekEnd).format('DD/MM/yyyy')
              __.child.push({
                field: weekLabel,
                start,
                end,
                label: `Tuần ${week}`,
                text: `${start} -> ${end}`
              })
            }
      
            day = new Date(weekEnd.getTime() + 86400000) // sang ngày tiếp theo
            week++
          }
          result.push(__)
          current = new Date(year, month + 1, 1) // chuyển sang tháng kế
        }
      
        return result
      }
      
      // Sử dụng
      const data: typeRs[] = getWeeklyRanges(date[0], date[1])    
      const _: ColumnsTable = data.map((a: typeRs) => {
        const column: ColumnTable = {
          field: a.field,
          headerText: a.headerText
        }
        column.field = a.field
        column.headerText = a.headerText
        column.children = a.child.map((b) => {
          const columnChild: any = {}
          columnChild.field = b.field
          columnChild.headerText = b.label
          columnChild.type = 'number'
          columnChild.typeFilter = 'Number'
          columnChild.textAlign = 'right'
          columnChild.width = 170 
          columnChild.maxWidth = 170
          columnChild.minWidth = 170
          columnChild.format = {
            decimalScale: typeDecimal('overseaMoney')
          }
          return columnChild
        })
        return column
      })
      setColumnAuto(_)
    } else {
      setColumnAuto([])
    }
  }, [date])
  
  
  const listKeyOr: any[] = ['paymentStatus']
  const listDateRange: any[] = headerColumns.filter((a: ColumnTable) => a?.typeFilter === 'DateRange').map((a: ColumnTable) => a?.field ?? '')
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
            const _r = rs.items?.map((a: any) => {
              const _:any[] = a?.paymentValue?.split('>')
              _?.forEach((b: any) => {
                const __ = b.split(':')
                if (__?.length > 0) {
                  const field = __[0]
                  const value = __[1]
                  a[field] = Number(value) ?? 0
                }
              })
              return a
            })
            setDataTable(_r)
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
        link.setAttribute('download', `${data?.name ?? t('BCTDTTTTG')}.xlsx`)
        document.body.appendChild(link)
        link.click()
      })
  }

  useEffect(() => {
    getPurchaseTypePaging(setOptionPurchaseType)
    getReportByIdApi(reportId)
      .unwrap()
      .then((rs: any) => {
        setData(rs)
        setDate([
          rs?.fromDate ? new Date(rs?.fromDate) : getFirstDayOfMonth(),
          rs?.toDate ? new Date(rs?.toDate) : getLastDayOfMonth()
        ])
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
  const sort: any = {
    ascend: 'asc',
    descend: 'desc',
    asc: 'asc',
    desc: 'desc'
  }
  //view
  return (
    <Fragment>
      <div className="table-toolbar">
        <Card className="table-bar bar__action">
          <CardBody>
            <div className='d-flex justify-content-between align-items-center w-100'>
              <div className='bar__action-left'>
                <BreadCrumbsNotLink breadCrumbActive={`${connectString(t, ['TDTTTTG'])} : ${!isNullOrUndefined(data?.loadDate) ? `Ngày tải: ${formatDateTime(data?.loadDate)}` : ''}`} breadCrumbParent={[{ title: t("Report"), link: '/report' }]} />
              </div>
              <div className='bar__action-right d-flex'>
                <CanPer I={userAction.ADD} a={userSubject.RpTDTTTTG}>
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
        <GridComponent
          id={'rp'}
          lang={lang}
          locale={localeLanguage?.gridTable?.table}
          rowKey="id"
          showToolbar={true}
          columns={[...headerColumns, ...columnAuto]}
          dataSource={dataTable}
          height={windowSize.innerHeight - 275}
          pagination={{
            total: totalCount,
            pageSize: rowsPerPage,
            pageSizeOptions: themeConfig.system.pageSizes,
            onChange: (page: number, pagerSize: number) => {
              setCurrentPage(page)
              setRowsPerPage(pagerSize)
            },
            locale: localeLanguage?.gridTable.pager,
            showTotal: (total: any, range: any) => `${range[0]}-${range[1]} / ${total} ${t ? t(localeLanguage?.gridTable?.pager?.items ?? 'items') : 'items'}`
          }}
          // scroll={{ y: windowSize.innerHeight - 395 }} // scroll height auto, không quá  window.innerHeight - 250 px
          toolbarItems={toolbarTopOptions}
          format={{
            decimalSeparator: configNumber.decimalSeparatorDisplay,
            thousandSeparator: configNumber.thousandSeparatorDisplay,
            decimalScale: typeDecimal('quantity')
          }}
          allowResizing={true}
          summary={true}
          showColumnChoose={true}
          onFilter={(a: any) => {
            const remap = a?.map((item: any) => {
              if (headerColumns.some((x) => x.field === item.field && (x.type === 'date' || x.type === 'datetime'))) {
                item.value = convertDateTimeRangeToString(item.value, operator[item.operator])
              }
              return {
                key: item.field,
                keyCode: item.field,
                value: item.value,
                ope: operator[item.operator],
                predicate: predicate[item.predicate]
              }
            }) ?? []
            setQueryFilter(remap)
          }}
          onSorter={(a: any) => {
            let _: any[] = []
            if (Array.isArray(a)) {
              _ = a
            } else if (isNullOrUndefined(a?.field)) {
              _ = []
            } else {
              _ = [a]
            }
            const order = _?.map((b: any) => `${b.field};${sort[b.order as any]}`).join('>')
            setQueryOrder(order)
          }}
          editAble={false}
          t={t}
        />
      </div>
    </Fragment>
  )
}

export default Table