import { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import {
  Card,
  CardBody
} from "reactstrap"
import { userSubject } from "@configs/acl/ability"
import { apiExternalInterface } from "@src/utility/Common"
import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { findItem, formatDateTime, getCurrentOrganizationId, localeLanguage } from "@src/utility/Utils"
import { notificationError } from "@components/notifications"
import { ExternalInterface, listFilterDate, ToolbarTemplate } from "@esvndev/es-react-table-interface"
import { IQueryFilter } from "@src/domain/models/IModel"
import { useReport } from "../hooks"
import { RpCtmhtlvContext } from "./useContext"
import { buttonLoadData, onLoadData_2 } from "../component"
import initAbility from "@src/configs/acl/initialAbility"

const Table = () => {
  const { t } = useTranslation()
  const { getReportByIdApi, loadReportNowApi } = useReport()

  const { windowSize } = useContext(RpCtmhtlvContext)

  // ** States
  const [data, setData] = useState<any>({})
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [reload, setReload] = useState<number>(1)
  const [para, setPara] = useState<{
    date: any
  }>({
    date: findItem(listFilterDate(), 'value', 3)
  })

  // ** Effect
  const typeReport = 'CTMHTLV'
  const reportId = 'F211B0C6-0210-4F02-3115-03B2ABA2701F'
  const reportTypeId = '62E780C5-C0BD-416A-328A-E66A2CFC47C3'
  const stateId = userSubject.RpCTMHTLV
  const querySelectDefault: IQueryFilter[] = [{ key: 'reportId', ope: '==', value: reportId, predicate: ';' }]

  const submit = () => {
    setIsLoading(true)
    loadReportNowApi({
      OrganizationId: getCurrentOrganizationId(),
      TypeReport: typeReport,
      ReportId: reportId,
      ReportTypeId: reportTypeId,
      FromDate: para.date?.type?.[0],
      ToDate: para.date?.type?.[1]
    }).unwrap()
      .then((rs: any) => {
        if (rs?.isValid) {
          onLoadData_2({
            t, getByIdApi: getReportByIdApi, reportid: reportId, setData, setReload, setIsLoading
          })
        } else {
          notificationError(rs?.errorMessage)
        }
      })
  }

  const paramToolbar: any[] = [
    {
      type: 'listDate',
      placeholder: 'PurchaseDate',
      data: para.date,
      setData: (a: any) => setPara({ ...para, date: a }),
      keyCode: 'purchaseDate',
      t,
      position: 'left'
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
  }, [])

  //view
  return (
    <Fragment>
      <div className="table-toolbar">
        <Card className="table-bar bar__action">
          <CardBody>
            <div className='d-flex justify-content-between align-items-center w-100'>
              <div className='bar__action-left'>
                <BreadCrumbsNotLink breadCrumbActive={`${t('PurchaseDetailBySector')} : ${!isNullOrUndefined(data?.loadDate) ? `Ngày tải: ${formatDateTime(data?.loadDate)}` : ''}`} breadCrumbParent={[{ title: t("Report"), link: '/report' }]} />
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
          queryKeyDataView={[reload]}
          querySelectDefault={querySelectDefault}
          isSelectMulti={false}
          t={t}
          api={apiExternalInterface}
          toolbarTemplate={toolbarTemplate}
          paramToolbar={paramToolbar}
          allowResizing
          hasIndex={true}
        />
      </div>
    </Fragment>
  )
}

export default Table