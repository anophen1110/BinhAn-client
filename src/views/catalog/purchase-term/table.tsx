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
import { PurchaseTermContext } from "./useContext"
import { notificationError, notificationSuccess, messageBoxConfirmDelete } from '@components/notifications'
import { getOption } from "@src/utility/stores/getOption"
import {CanPer} from '@utils/context/Can'
import {userAction, userSubject} from "@configs/acl/ability"
import { canContextMenuItems } from "./contextMenu"
import { IListOptionFilter } from "@src/domain/models/ITableGrid"
import { useContractTerm } from "../contract-term/hooks"
import { apiExternalInterface } from "@src/utility/Common"
import { ExternalInterface, IToolbarTemplate, ToolbarTemplate } from "@esvndev/es-react-table-interface"
import initAbility from "@src/configs/acl/initialAbility"

const Table = () => {
  const stageId = userSubject.PurchaseTerm
  const { t } = useTranslation()
  const {
    handleModal,
    setDataItem,
    setTypeModal, windowSize, handleModalDetail
  } = useContext(PurchaseTermContext)
  // ** States
  const [status, setStatus] = useState<number>(1)
  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const [dataSourceFilter, setDataSourceFilter] = useState<IListOptionFilter[]>([])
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

  const {
    deleteContractTermApi,
    getContractTermByIdApi,
    checkInit
  } = useContractTerm()

  const handleContextMenuClick = (args: any) => {
    if (args.rowInfo?.rowData) {
      if (args.item.id === "EDIT") {
        getContractTermByIdApi(args.rowInfo.rowData.id)
          .unwrap()
          .then((rs: any) => {
            setDataItem(rs)
            if (setTypeModal) {
              setTypeModal('Edit')
            }
            handleModal()
          })
          .catch(() => { notificationError(t('getDataError')) })
      } else if (args.item.id === "VIEW") {
        getContractTermByIdApi(args.rowInfo.rowData.id)
          .unwrap()
          .then((rs: any) => {
            setDataItem(rs)
            if (setTypeModal) {
              setTypeModal('View')
            }
            handleModalDetail()
          })
          .catch(() => { notificationError(t('getDataError')) })
      } else if (args.item.id === "DELETE") {
        messageBoxConfirmDelete(t, handleDelete, args.rowInfo.rowData.id)
      }
    }
  }

  const handleDoubleClick = (args: any) => {
    if (args.rowData) {
      getContractTermByIdApi(args.rowData.id)
        .unwrap()
        .then((rs: any) => {
          setDataItem(rs)
          if (setTypeModal) {
            setTypeModal('View')
          }
          handleModalDetail()
        })
        .catch(() => { notificationError(t('getDataError')) })
    }
  }

  useEffect(() => {
    setDataSourceFilter((old: IListOptionFilter[]) => [...old, { key: 'status', data: optionStatusActive }])
  }, [])

  const handleDelete = (id: string) => {
    deleteContractTermApi(id)
      .unwrap()
      .then((rs:any) => {
        if (rs.isValid) {
          notificationSuccess(t('deleteSuccess'))
        } else {
          notificationError(t(rs.errors[0].errorMessage))
        }
      })
      .catch(() => notificationError(t('deleteFail')))
  }

  const handleAdd = () => {
    handleModal()
    if (setTypeModal) {
      setTypeModal('Add')
    }
  }
  

  //view
  return (
    <Fragment>
      <div className='table-toolbar'>
        <Card className='table-bar bar__action'>
          <CardBody>
            <div className='d-flex justify-content-between align-items-center w-100'>
              <div className='bar__action-left'>
                <BreadCrumbsNotLink breadCrumbActive={t('purchaseTerm')} breadCrumbParent={[{title: t('Catalog'), link: '/catalog'}]}/>
              </div>
              <div className='bar__action-right d-flex'>
                <CanPer I={userAction.ADD} a={userSubject.PurchaseTerm}>
                  <Button color='primary' onClick={handleAdd} className='me-1 d-flex'>
                    <Icon.Plus fontSize={14} className='me-50' />
                    {t('Add')}
                  </Button>
                </CanPer>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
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
        listContextHide={listContextHide}
        querySelectDefault={[{ key: 'type', value: 2, ope: '==', predicate: ';' }, { key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }]}
        contextMenuOpen={contextMenuOpen}
        canContextMenuItems={canContextMenuItems}
        isSelectMulti={false}
        t={t}
        api={apiExternalInterface}
        toolbarTemplate={toolbarTemplate}
        paramToolbar={paramToolbar}
        allowResizing
      />
    </Fragment>
  )
}

export default Table
