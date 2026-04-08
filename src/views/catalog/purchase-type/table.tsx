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
// ** Table Columns
import { usePurchaseType } from "./hooks"
import { PurchaseTypeContext } from "./useContext"
import { messageBoxConfirmDelete, notificationError, notificationSuccess } from "@components/notifications"
import { CanPer } from '@utils/context/Can'
import { userAction, userSubject } from "@configs/acl/ability"
import { canContextMenuItems } from "./contextMenu"
import { IListOptionFilter } from "@src/domain/models/ITableGrid"
import { ExternalInterface, IToolbarTemplate, ToolbarTemplate } from "@esvndev/es-react-table-interface"
import { apiExternalInterface } from "@src/utility/Common"
import { getOption } from "@src/utility/stores/getOption"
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
        <BreadCrumbsNotLink breadCrumbActive={t("PurchaseType")} breadCrumbParent={[{ title: t('Catalog'), link: '/catalog' }]} />
      </div>
      <div className="bar__action-right d-flex">
        <CanPer I={userAction.ADD} a={userSubject.PurchaseType}>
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
  const stageId = userSubject.PurchaseType
  const { t } = useTranslation()
  const {
    handleModal,
    setDataItem,
    setTypeModal,
    handleModalOrder,
    setOptionPurchaseType,
    handleModalDetail,
    windowSize
  } = useContext(PurchaseTypeContext)
  // ** States
  const [status, setStatus] = useState(1)
  const [dataSourceFilter, setDataSourceFilter] = useState<IListOptionFilter[]>([])
  const [listContextDetailHide, setListContextDetailHide] = useState<any>(undefined)
  const optionStatusActive = getOption({ name: 'TRANG_THAI_SU_DUNG' })
  const contextMenuDetailOpen = (args: any): void => {
    if (args.rowInfo.rowData !== undefined) {
      // if (args.rowInfo.rowData.code === "TM") {
      //   setListContextDetailShow({ list: ['VIEW'], type: 'SHOW' })
      //   setListContextDetailHide({ list: ['EDIT', 'ORDER', 'DELETE'], type: 'HIDE' })
      // } else if (args.rowInfo.rowData.code === "SX") {
      //   setListContextDetailShow({ list: ['VIEW'], type: 'SHOW' })
      //   setListContextDetailHide({ list: ['EDIT', 'ORDER', 'DELETE'], type: 'HIDE' })
      // } else if (args.rowInfo.rowData.code === "GCN") {
      //   setListContextDetailShow({ list: ['VIEW'], type: 'SHOW' })
      //   setListContextDetailHide({ list: ['EDIT', 'ORDER', 'DELETE'], type: 'HIDE' })
      // } else if (args.rowInfo.rowData.code === "K") {
      //   setListContextDetailShow({ list: ['VIEW'], type: 'SHOW' })
      //   setListContextDetailHide({ list: ['EDIT', 'ORDER', 'DELETE'], type: 'HIDE' })
      // } else {
      // }
      setListContextDetailHide({ list: [], type: 'HIDE' })
    }
  }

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
    deletePurchaseTypeApi,
    checkInit,
    getAllApi
  } = usePurchaseType()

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
          .then((rs: any) => {
            if (isObjEmpty(rs)) {
              return notificationError(t('getDataError'))
            }
            if (setTypeModal) {
              setTypeModal('Order')
            }
            setOptionPurchaseType(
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

  const handleDelete = (id: string) => {
    deletePurchaseTypeApi(id)
      .unwrap()
      .then((rs: any) => {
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

  // const handleNoDelete = () => {
  // }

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
          listContextHide={listContextDetailHide}
          querySelectDefault={[{ key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }]}
          contextMenuOpen={contextMenuDetailOpen}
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
