import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import { getCurrentOrganizationId, localeLanguage } from "@src/utility/Utils"
import { Fragment, useContext, useEffect, useState } from "react"
import * as Icon from "becoxy-icons"
import { useTranslation } from "react-i18next"
import {
  Button,
  Card,
  CardBody
} from "reactstrap"
import { useDeliveryMethod } from "./hooks"
import { DeliveryMethodContext } from "./useContext"
import { messageBoxConfirmDelete, notificationError, notificationSuccess } from "@components/notifications"
import { getOption } from "@src/utility/stores/getOption"
import { CanPer } from '@utils/context/Can'
import { userAction, userSubject } from "@configs/acl/ability"
import { canContextMenuItems } from "./contextMenu"
import { IListOptionFilter } from "@src/domain/models/ITableGrid"
import { apiExternalInterface } from "@src/utility/Common"
import { ExternalInterface, IToolbarTemplate, ToolbarTemplate } from "@esvndev/es-react-table-interface"
import initAbility from "@src/configs/acl/initialAbility"

const ButtonHeader = ({
  setTypeModal,
  setDataItem,
  handleModal
}: any) => {
  const { t } = useTranslation()
  const handleAdd = () => {
    setTypeModal('Add')
    setDataItem(Math.random())
    handleModal()
  }
  return (
    <div className="d-flex justify-content-between align-items-center w-100">
      <div className="bar__action-left">
        <BreadCrumbsNotLink breadCrumbActive={t("deliveryMethod")} breadCrumbParent={[{ title: t('Catalog'), link: '/catalog' }]} />
      </div>
      <div className="bar__action-right d-flex">
        <CanPer I={userAction.ADD} a={userSubject.DeliveryMethod}>
          <Button color="primary" onClick={handleAdd} className="me-1 d-flex">
            <Icon.Plus fontSize={14} className="me-50" />
            {t("Add")}
          </Button>
        </CanPer>
      </div>
    </div>
  )
}

const Table = () => {
  const stageId = userSubject.DeliveryMethod
  const { t } = useTranslation()
  const {
    handleModal,
    setDataItem,
    setTypeModal, handleModalDetail, windowSize
  } = useContext(DeliveryMethodContext)
  // ** States
  const [status, setStatus] = useState<number>(1)
  const [dataSourceFilter, setDataSourceFilter] = useState<IListOptionFilter[]>([])
  const optionStatusActive = getOption({name: 'TRANG_THAI_SU_DUNG'})
  useEffect(() => {
    setDataSourceFilter((old: IListOptionFilter[]) => [...old, { key: 'status', data: optionStatusActive }])
  }, [])

  const paramToolbar: IToolbarTemplate[] = [
    {
      width: 200,
      type: 'select',
      placeholder: 'SelectStatus',
      data: status,
      setData: setStatus,
      option: optionStatusActive,
      keyCode: 'status',
      t,
      position: 'left'
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  const {
    deleteDeliveryMethodApi,
    checkInit
  } = useDeliveryMethod()

  const handleContextMenuClick = (args: any) => {
    if (args.rowInfo?.rowData) {
      if (args.item.id === "EDIT") {
        setDataItem(args.rowInfo.rowData)
        if (setTypeModal) {
          setTypeModal('Edit')
        }
        handleModal()
      } else if (args.item.id === "VIEW") {
        setDataItem(args.rowInfo.rowData)
        handleModalDetail()
      } else if (args.item.id === "DELETE") {
        messageBoxConfirmDelete(t, handleDelete, args.rowInfo.rowData.id)
      }
    }
  }

  const handleDoubleClick = (args: any) => {
    if (args.rowData) {
      setDataItem(args.rowData)
      handleModalDetail()
    }
  }

  const handleDelete = (id: string) => {
    deleteDeliveryMethodApi(id)
      .unwrap()
      .then((rs: any) => {
        if (rs.isValid) {
          notificationSuccess(t('deleteSuccess'))
        } else {
          notificationError(t('deleteFail'))
        }
      })
      .catch(() => {
        notificationError(t('deleteFail'))
      })
  }

  //view
  return (
    <Fragment>
      <div className="table-toolbar">
        <Card className="table-bar bar__action">
          <CardBody>
            <ButtonHeader
              setTypeModal={setTypeModal}
              setDataItem={setDataItem}
              handleModal={handleModal}
            />
          </CardBody>
        </Card>
        <ExternalInterface
          initAbility={initAbility}
          localeLanguage={localeLanguage}
          stateId={stageId}
          height={windowSize.innerHeight - 180}
          viewIdTable={stageId}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryOrderDefault= {[{field: 'code', order: 'asc'}]}
          queryKeyDataView={[checkInit, status]}
          dataSourceFilter={dataSourceFilter}
          handleContextMenuClick={handleContextMenuClick}
          handleDoubleContextMenuClick={handleDoubleClick}
          querySelectDefault={[{ key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }]}
          canContextMenuItems={canContextMenuItems}
          isSelectMulti={false}
          t={t}
          api={apiExternalInterface}
          toolbarTemplate={toolbarTemplate}
          paramToolbar={paramToolbar}
          allowResizing
        />
      </div>
    </Fragment>
  )
}

export default Table
