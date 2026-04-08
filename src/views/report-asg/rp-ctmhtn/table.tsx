import { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import {
  Card,
  CardBody
} from "reactstrap"
import { userSubject } from "@configs/acl/ability"
import { apiExternalInterface, renderFilter } from "@src/utility/Common"
import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { formatDateTime, getCurrentOrganizationId, localeLanguage, typeDecimal } from "@src/utility/Utils"
import { notificationError } from "@components/notifications"
import { ExternalInterface, ToolbarTemplate } from "@esvndev/es-react-table-interface"
import { IQueryFilter } from "@src/domain/models/IModel"
import { useReport } from "../hooks"
import { RpCtmhtnContext } from "./useContext"
import { buttonLoadData, onLoadData_2 } from "../component"
import { ColumnsTable } from "es-grid-template"
import { headerColumns, headerColumns2, headerColumns2Export } from "./columns"
import initAbility from "@src/configs/acl/initialAbility"

const Table = () => {
  const { t } = useTranslation()
  const { getReportDetailPagingApi, getReportByIdApi, loadReportNowApi } = useReport()

  const { windowSize } = useContext(RpCtmhtnContext)

  // ** States
  const [data, setData] = useState<any>({})
  const [dataTable, setDataTable] = useState<any>([])
  const [totalCount, setTotalCount] = useState<any>(0)
  const [searchTerm, setSearchTerm] = useState<any>("")
  const [currentPage, setCurrentPage] = useState<any>(1)
  const [rowsPerPage, setRowsPerPage] = useState<any>(100)
  const [queryFilter, setQueryFilter] = useState<any>([])
  const [queryOrder, setQueryOrder] = useState<any>('sectorCode;desc')
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [para, setPara] = useState<{
    month: any
    year: any
  }>({
    month: [new Date().getMonth() + 1],
    year: new Date().getFullYear()
  })
  const [columnAuto, setColumnAuto] = useState<ColumnsTable>([])
  const [columnAutoExport, setColumnAutoExport] = useState<ColumnsTable>([])
  const [paraExport, setParaExport] = useState<any>({})
  // ** Effect
  const typeReport = 'CTMHTN'
  const reportId = '128B0287-7CC2-4E62-3203-F8AA8A20C794'
  const reportTypeId = '0ECAFC44-B3f6-4A59-377B-6A895CB90898'
  const stateId = userSubject.RpCTMHTN
  const querySelectDefault: IQueryFilter[] = [{ key: 'reportId', ope: '==', value: reportId, predicate: ';' }]

  useEffect(() => {
    dataToRender()
  }, [searchTerm, currentPage, rowsPerPage, queryFilter, queryOrder])

  const dataToRender = () => {
    const querySelect: any[] = [{ key: 'reportId', value: reportId, ope: '==', predicate: ';' }]

    const filter = renderFilter(queryFilter, querySelect, [], [])
    setParaExport({
      PageNumber: currentPage,
      PageSize: rowsPerPage,
      Filter: filter,
      Order: queryOrder === '' ? 'sectorCode;desc' : queryOrder,
      Keyword: searchTerm,
      TypeReport: typeReport
    })
    getReportDetailPagingApi({
      PageNumber: currentPage,
      PageSize: rowsPerPage,
      Filter: filter,
      Order: queryOrder === '' ? 'sectorCode;desc' : queryOrder,
      Keyword: searchTerm,
      TypeReport: typeReport
    })
      .unwrap()
      .then((rs: any) => {
        if (rs?.items) {
          setTimeout(() => {
            const _r = rs.items?.map((a: any) => {
              const parsedValues = a?.stringValue ? JSON.parse(a?.stringValue) : {}

              const dynamicData = para.month.reduce((acc: any, m: any) => {
                const monthValue = typeof m === 'object' ? m.value : m
                const fieldPrefix = `M${monthValue}`

                acc[`amount_${fieldPrefix}`] = parsedValues[`Amount_${fieldPrefix}`] || 0
                acc[`amountQd_${fieldPrefix}`] = parsedValues[`AmountQd_${fieldPrefix}`] || 0
                acc[`rate_${fieldPrefix}`] = parsedValues[`Rate_${fieldPrefix}`] || 0

                return acc
              }, {})

              const totalAmount = parsedValues['TotalAmount'] || 0
              const totalAmountQd = parsedValues['TotalAmountQd'] || 0
              const totalRate = parsedValues['TotalRate'] || 0

              const totalData = {
                totalAmount,
                totalAmountQd,
                totalRate
              }

              return {
                ...a,
                ...dynamicData,
                ...totalData
              }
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

  const submit = () => {
    setIsLoading(true)
    setColumnAuto(generateColumnsByMonth(para.month))
    setColumnAutoExport(generateColumnsByMonth_2(para.month))
    loadReportNowApi({
      OrganizationId: getCurrentOrganizationId(),
      TypeReport: typeReport,
      ReportId: reportId,
      ReportTypeId: reportTypeId,
      Year: para.year,
      Months: para.month.join()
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

  const optionMonth: any = [
    { value: 0, label: "Chọn tất cả" },
    { value: 1, label: "Tháng 1" },
    { value: 2, label: "Tháng 2" },
    { value: 3, label: "Tháng 3" },
    { value: 4, label: "Tháng 4" },
    { value: 5, label: "Tháng 5" },
    { value: 6, label: "Tháng 6" },
    { value: 7, label: "Tháng 7" },
    { value: 8, label: "Tháng 8" },
    { value: 9, label: "Tháng 9" },
    { value: 10, label: "Tháng 10" },
    { value: 11, label: "Tháng 11" },
    { value: 12, label: "Tháng 12" }
  ]

  const optionYear = Array.from({ length: 10 }, (_, i) => {
    const year = new Date().getFullYear() - 5 + i
    return { value: year, label: `Năm ${year}` }
  })

  const paramToolbar: any[] = [
    {
      width: 200,
      type: 'select',
      placeholder: 'Month',
      data: para.month,
      setData: (a: any) => {
        const values = a.map((x: any) => (typeof x === 'object' ? x.value : x))

        if (values.includes(0)) {
          const allMonthValues = optionMonth.filter((m: any) => m.value !== 0).map((m: any) => m.value)
          const isAllSelected = allMonthValues.every((m: any) => values.includes(m))

          if (isAllSelected) {
            setPara({ ...para, month: [] })
          } else {
            setPara({ ...para, month: allMonthValues })
          }
        } else {
          setPara({ ...para, month: values })
        }
      },
      option: optionMonth,
      keyCode: 'month',
      t,
      isMulti: true
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'Year',
      data: para.year,
      setData: (a: any) => setPara({ ...para, year: a }),
      option: optionYear,
      keyCode: 'year',
      t
    },
    {
      template: buttonLoadData({ isLoading, submit, t })
    }
  ]

  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  useEffect(() => {
    getReportByIdApi(reportId)
      .unwrap()
      .then((rs: any) => setData(rs))

    setColumnAuto(generateColumnsByMonth(para.month))
    setColumnAutoExport(generateColumnsByMonth_2(para.month))
  }, [])

  const generateColumnsByMonth = (months: any[]): ColumnsTable => {
    if (!months || months.length === 0) { return [] }

    const sortedMonth = [...months].sort((a: any, b: any) => {
      const valA = typeof a === 'object' ? a.value : a
      const valB = typeof b === 'object' ? b.value : b
      return valA - valB
    })
    const rs1: any = sortedMonth.map((m: any) => {
      const monthValue = typeof m === 'object' ? m.value : m
      const monthLabel = `Tháng ${monthValue}`
      const fieldPrefix = `M${monthValue}`
      return {
        field: fieldPrefix,
        headerText: monthLabel,
        children: [
          {
            field: `amount_${fieldPrefix}`,
            headerText: 'Tổng tiền',
            type: 'number',
            typeFilter: 'Number',
            textAlign: 'right',
            allowFiltering: false,
            sorter: false,
            width: 200,
            minWidth: 250,
            maxWidth: 150,
            format: { decimalScale: typeDecimal('overseaMoney') }
          },
          {
            field: `amountQd_${fieldPrefix}`,
            headerText: 'Tổng tiền QĐ',
            headerTooltip: 'Tổng tiền quy đổi',
            type: 'number',
            typeFilter: 'Number',
            textAlign: 'right',
            allowFiltering: false,
            sorter: false,
            width: 200,
            minWidth: 250,
            maxWidth: 150,
            format: { decimalScale: typeDecimal('exchangeMoney') }
          },
          {
            field: `rate_${fieldPrefix}`,
            headerText: 'Tỷ lệ',
            type: 'number',
            typeFilter: 'Number',
            textAlign: 'right',
            allowFiltering: false,
            sorter: false,
            width: 120,
            minWidth: 200,
            maxWidth: 80,
            format: { decimalScale: typeDecimal('rate') }
          }
        ]
      }
    })

    return rs1
  }

  const generateColumnsByMonth_2 = (months: any[]): ColumnsTable => {
    if (!months || months.length === 0) { return [] }
    const sortedMonth = [...months].sort((a: any, b: any) => {
      const valA = typeof a === 'object' ? a.value : a
      const valB = typeof b === 'object' ? b.value : b
      return valA - valB
    })
    let rs2: any = []
    sortedMonth.map((m: any) => {
      const monthValue = typeof m === 'object' ? m.value : m
      const monthLabel = `Tháng ${monthValue}`
      const fieldPrefix = `M${monthValue}`
      rs2 = [
        ...rs2,
        ...([
          {
            field: `amount_${fieldPrefix}`,
            headerText: `Tổng tiền ${monthLabel}`,
            type: 'number',
            typeFilter: 'Number',
            textAlign: 'right',
            allowFiltering: false,
            sorter: false,
            width: 200,
            minWidth: 250,
            maxWidth: 150,
            format: { decimalScale: typeDecimal('overseaMoney') }
          },
          {
            field: `amountQd_${fieldPrefix}`,
            headerText: `Tổng tiền QĐ ${monthLabel}`,
            headerTooltip: `Tổng tiền quy đổi ${monthLabel}`,
            type: 'number',
            typeFilter: 'Number',
            textAlign: 'right',
            allowFiltering: false,
            sorter: false,
            width: 200,
            minWidth: 250,
            maxWidth: 150,
            format: { decimalScale: typeDecimal('exchangeMoney') }
          },
          {
            field: `rate_${fieldPrefix}`,
            headerText: `Tỷ lệ ${monthLabel}`,
            type: 'number',
            typeFilter: 'Number',
            textAlign: 'right',
            allowFiltering: false,
            sorter: false,
            width: 120,
            minWidth: 200,
            maxWidth: 80,
            format: { decimalScale: typeDecimal('rate') }
          }
        ])
      ]
    })

    return rs2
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
                <BreadCrumbsNotLink breadCrumbActive={`${t('PurchaseDetailByYear')} : ${!isNullOrUndefined(data?.loadDate) ? `Ngày tải: ${formatDateTime(data?.loadDate)}` : ''}`} breadCrumbParent={[{ title: t("Report"), link: '/report' }]} />
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
      <div className="table-edit">
        <ExternalInterface
          initAbility={initAbility}
          localeLanguage={localeLanguage}
          height={windowSize.innerHeight - 180}
          stateId={stateId}
          viewIdTable={stateId}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryKeyDataView={[]}
          querySelectDefault={querySelectDefault}
          isSelectMulti={false}
          t={t}
          api={apiExternalInterface}
          toolbarTemplate={toolbarTemplate}
          paramToolbar={paramToolbar}
          allowResizing
          hasIndex={true}
          columns={[...headerColumns, ...columnAuto, ...headerColumns2]}
          exportExcel={{
            columnsExport: [...headerColumns, ...columnAutoExport, ...headerColumns2Export],
            para: paraExport
          }}
          dataSource={dataTable}
          totalCount={totalCount}
          onChangeParam={(item: any) => {
            setSearchTerm(item.keyword)
            setRowsPerPage(item.pageSize)
            setCurrentPage(item.pageNumber)
            setQueryFilter(item.queryFilter)
            const order = item.queryOrder?.map((b: any) => `${b.field};${sort[b.order as any]}`).join('>')
            setQueryOrder(order)
          }}
        />
      </div>
    </Fragment>
  )
}

export default Table