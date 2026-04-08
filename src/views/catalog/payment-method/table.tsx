import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import { getCurrentOrganizationId, isObjEmpty, localeLanguage } from "@src/utility/Utils"
import { Fragment, useContext, useEffect, useState } from "react"
import * as Icon from "becoxy-icons"
import { useTranslation } from "react-i18next"
import {
  Button,
  Card,
  CardBody
} from "reactstrap"
import { usePaymentMethod } from "./hooks"
import { PaymentMethodContext } from "./useContext"
import { messageBoxConfirmDelete, notificationError, notificationSuccess } from "@components/notifications"
import { getOption } from "@src/utility/stores/getOption"
import {CanPer} from '@utils/context/Can'
import {userAction, userSubject} from "@configs/acl/ability"
import { canContextMenuItems } from "./contextMenu"
import { IListOptionFilter } from "@src/domain/models/ITableGrid"
import { ExternalInterface, IToolbarTemplate, ToolbarTemplate } from "@esvndev/es-react-table-interface"
import { apiExternalInterface } from "@src/utility/Common"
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
        <BreadCrumbsNotLink breadCrumbActive={t("paymentMethod")} breadCrumbParent={[{title: t('Catalog'), link: '/catalog'}]} />
      </div>
      <div className="bar__action-right d-flex">
        <CanPer I={userAction.ADD} a={userSubject.PaymentMethod}>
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
  const stageId = userSubject.PaymentMethod
  const { t } = useTranslation()
  const {
    handleModal,
    setDataItem,
    setTypeModal,
    handleModalOrder,
    setOptionPaymentMethod, handleModalDetail, windowSize
  } = useContext(PaymentMethodContext)
  // ** States
  const [dataSourceFilter, setDataSourceFilter] = useState<IListOptionFilter[]>([])
  const [status, setStatus] = useState<number>(1)
  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const optionStatusActive = getOption({name: 'TRANG_THAI_SU_DUNG'})

  const contextMenuOpen = (args: any): void => {
    if (args.rowInfo.rowData !== undefined) {
      switch (args.rowInfo.rowData.isActive) {
      case 0:
        setListContextHide({ list: ['CANCEL'], type: 'HIDE' })
        break
      case 1:
        setListContextHide({ list: ['APPROVAL'], type: 'HIDE' })
        break
      case 2:
        setListContextHide({ list: ['CANCEL'], type: 'HIDE' })
        break
      }
    }
  }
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

  // ** Effect
  useEffect(() => {
    setDataSourceFilter((old: IListOptionFilter[]) => [...old, { key: 'status', data: optionStatusActive }])
  }, [])

  const {
    deletePaymentMethodApi,
    checkInit,
    getAllApi
  } = usePaymentMethod()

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
      } else if (args.item.id === "ORDER") {
        getAllApi()
          .unwrap()
          .then((rs:any) => {
            if (isObjEmpty(rs)) {
              return notificationError(t('getDataError'))
            }
            if (setTypeModal) {
              setTypeModal('Order')
            }
            setOptionPaymentMethod(
              rs.sort((a: any, b: any) => a.displayOrder - b.displayOrder)
            )
            handleModalOrder()
          })
          .catch(() => notificationError(t('getDataError')))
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

  // const handleNoDelete = () => {
  // }

  const handleDelete = (id: string) => {
    deletePaymentMethodApi(id)
      .unwrap()
      .then((rs:any) => {
        if (rs.isValid) {
          notificationSuccess(t('deleteSuccess'))
        } else {
          notificationError(t(rs.errors[0].errorMessage))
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
          queryKeyDataView={[checkInit, status]}
          dataSourceFilter={dataSourceFilter}
          handleContextMenuClick={handleContextMenuClick}
          handleDoubleContextMenuClick={handleDoubleClick}
          listContextHide={listContextHide}
          querySelectDefault={[{ key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }]}
          contextMenuOpen={contextMenuOpen}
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
