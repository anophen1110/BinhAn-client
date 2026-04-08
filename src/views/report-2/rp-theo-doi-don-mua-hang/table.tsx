import { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import {
  Button,
  Card,
  CardBody,
  Form,
  Spinner
} from "reactstrap"
import { RpTDDMHContext } from "./useContext"
import * as Icon from "becoxy-icons"
import { CanPer } from "@utils/context/Can"
import { userAction, userSubject } from "@configs/acl/ability"
import { headerColumns } from "./columns"
import { useReport } from "../hooks"
import { apiExternalInterface, renderFilter } from "@src/utility/Common"
import { onLoadData_2 } from "../component"
import { IGridColumns } from "@src/domain/interfaces/IGridColumns"
import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import { connectString } from '@src/utility/context/map-object'
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { convertToLocalDate, formatDateTime, localeLanguage } from "@src/utility/Utils"
import { notificationError } from "@components/notifications"
import { getFirstDayOfMonth } from "@src/utility/hooks/getFirstDayOfMonth"
import { getLastDayOfMonth } from "@src/utility/hooks/getLastDayOfMonth"
import { getPurchaseTypePaging } from "@src/views/shared-modal/function/getData"
import { ExternalInterface, IToolbarTemplate, ToolbarTemplate } from "@esvndev/es-react-table-interface"
import { useForm } from "react-hook-form"
import { IQueryFilter } from "@src/domain/models/IModel"
import { IRowSelected } from "@src/domain/models/ITableGrid"
import initAbility from "@src/configs/acl/initialAbility"

const Table = () => {
  const { t } = useTranslation()
  const { getReportByIdApi, getReportDetailPagingApi, loadReportNowApi } = useReport()

  const { windowSize } = useContext(RpTDDMHContext)

  // ** States
  // const [searchTerm, setSearchTerm] = useState("")
  // const [totalCount, setTotalCount] = useState(0)
  // const [currentPage, setCurrentPage] = useState(1)
  // const [rowsPerPage, setRowsPerPage] = useState(50)
  const [data, setData] = useState<any>({})
  const [dataTable, setDataTable] = useState([])
  const [date, setDate] = useState([getFirstDayOfMonth(), getLastDayOfMonth()])
  // const [queryFilter, setQueryFilter] = useState([])
  // const [queryOrder, setQueryOrder] = useState('sortOrder;asc')
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [dataSelected, setDataSelected] = useState<any>({})
  const [purchaseTypeId, setPurchaseTypeId] = useState<any[]>([])
  const [optionPurchaseType, setOptionPurchaseType] = useState<any[]>([])

  // ** Effect
  const typeReport = 'TDDMH'
  const reportId = 'BA45B642-E0E4-4D45-8979-5AF954A7DA6C'
  const stateId = userSubject.RpBCTDDMH
  const querySelectDefault: IQueryFilter[] = [{ key: 'reportId', ope: '==', value: reportId, predicate: ';' }]

  // const columnsAggregate: IColumnsAggregate[] = headerColumns.filter((a: any) => a?.haveSum === true).map((a: any) => (
  //   {
  //     field: a.field,
  //     value: sumValue(dataTable, a.field, 0),
  //     type: 'Sum',
  //     currency: { currencyCode: '', decimalNumber: typeDecimal(a.typeDecimal ?? 'quantity') }
  //   }))

  const rowSelected = (args: IRowSelected) => {
    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected)
    }

    if (!args.selected && !args.rightClick) {
      setDataSelected({})
    }
  }

  const paramToolbar: IToolbarTemplate[] = [
    {
      type: 'daterange',
      placeholder: 'orderDate',
      data: date,
      setData: setDate,
      keyCode: 'purchaseOrderDate',
      t
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'PurchaseType',
      data: purchaseTypeId,
      setData: setPurchaseTypeId,
      option: optionPurchaseType,
      keyCode: 'purchaseTypeId',
      t
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  useEffect(() => {
    dataToRender()
  }, [])


  const listKeyOr: any[] = []
  const listDateRange: any[] = headerColumns.filter((a: IGridColumns) => a?.typeFilter === 'DateRange').map((a: IGridColumns) => a?.field ?? '')

  const dataToRender = () => {
    const querySelect: any[] = [{ key: 'reportId', value: reportId, ope: '==', predicate: ';' }]

    const filter = renderFilter([], querySelect, listKeyOr, listDateRange)
    getReportDetailPagingApi({
      PageNumber: 1,
      PageSize: 100,
      Filter: filter,
      Order: 'sortOrder;asc',
      Keyword: '',
      TypeReport: typeReport
    })
      .unwrap()
      .then((rs: any) => {
        if (rs?.items) {
          setTimeout(() => {
            setDataTable(rs.items)
            // setTotalCount(rs.totalCount)
          }, 100)
        }
      })
      .catch((ex: any) => {
        console.log(ex)
      })
  }

  const handlePrint = () => {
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
                <BreadCrumbsNotLink breadCrumbActive={`${connectString(t, ['TDDMH'])} : ${!isNullOrUndefined(data?.loadDate) ? `Ngày tải: ${formatDateTime(data?.loadDate)}` : ''}`} breadCrumbParent={[{ title: t("Report"), link: '/report' }]} />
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
      <div className="table-edit">
        <ExternalInterface
          initAbility={initAbility}
          localeLanguage={localeLanguage}
          height={windowSize.innerHeight - 180}
          stateId={stateId}
          viewIdTable={stateId}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryOrderDefault={[]}
          queryKeyDataView={[date, purchaseTypeId]}
          querySelectDefault={querySelectDefault}
          rowSelected={rowSelected}
          dataSelected={dataSelected}
          isSelectMulti={true}
          typeCheckbox='checkbox'
          t={t}
          api={apiExternalInterface}
          toolbarTemplate={toolbarTemplate}
          paramToolbar={paramToolbar}
          allowResizing
          hasIndex={true}
          dataSource={dataTable}
        />
      </div>
    </Fragment>
  )
}

export default Table