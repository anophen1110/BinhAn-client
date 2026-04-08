import { Fragment, useState, useContext } from 'react'
import { Button, Card, CardBody } from 'reactstrap'
import * as Icon from 'becoxy-icons'
import { useTranslation } from 'react-i18next'
import { IContext, SalesStaffContext } from './useContext'
import { getCurrentOrganizationId, isObjEmpty, localeLanguage } from '@utils/Utils'
import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import { getOption } from "@src/utility/stores/getOption"
import { messageBoxConfirmDelete, notificationError, notificationSuccess } from '@components/notifications'
import {CanPer} from '@utils/context/Can'
import {userAction, userSubject} from "@configs/acl/ability"
import { canContextMenuItems } from "./contextMenu"
import { useObject } from '@src/views/object/hook'
import { ExternalInterface, IToolbarTemplate, ToolbarTemplate } from '@esvndev/es-react-table-interface'
// import { ExternalInterface, IToolbarTemplate, ToolbarTemplate } from 'es-external-interface'
import { apiExternalInterface } from '@src/utility/Common'
import { IQueryFilter } from '@src/domain/models/IModel'
import initAbility from '@src/configs/acl/initialAbility'

const Table = () => {
  const stageId = 'ACC_Customer'
  const { t } = useTranslation()
  const {
    handleModal,
    setTypeModal,
    setDataItem,
    listEmployeeGroup,
    windowSize,
    setDataTableDetail,
    handleModalDetail
  } = useContext<IContext>(SalesStaffContext)

  const {
    getObjectByIdApi,
    deleteObjectApi,
    checkInit
  } = useObject()

  const [groupId, setGroupId] = useState<any>()
  const [status, setStatus] = useState<any>(1)
  const querySelectDefault: IQueryFilter[] = [
    { key: "isEmployee", ope: "==", predicate: ";", value: true },
    { key: 'organizationId', value: getCurrentOrganizationId(), ope: '==', predicate: ';' }
  ]
  const optionStatusActive = getOption({name: 'TRANG_THAI_SU_DUNG'})

  const dataSourceFilter = [
    {
      key: 'status',
      data: optionStatusActive
    } 
  ]

  const paramToolbar: IToolbarTemplate[] = [
    {
      width: 200,
      type: 'select',
      placeholder: 'Status',
      data: status,
      setData: setStatus,
      option: optionStatusActive,
      keyCode: 'status',
      t,
      position: 'left'
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'SelectEmployeeGroup',
      data: groupId,
      setData: setGroupId,
      option: listEmployeeGroup,
      keyCode: 'groupEmployee',
      t,
      position: 'left'
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  const handleContextMenuClick = (args: any) => {
    if (args.rowInfo?.rowData) {
      if (args.item.id === 'COPY') {
        // open modal Edit
        if (setTypeModal) {
          setTypeModal('Copy')
        }
        setDataItem(args.rowInfo.rowData)
        handleModal()
      }
      if (args.item.id === 'EDIT') {
        getObjectByIdApi(args.rowInfo.rowData.id)
          .unwrap()
          .then(rs => {
            if (isObjEmpty(rs)) {
              return notificationError(t('getDataError'))
            }
            setDataItem(rs)
            setDataTableDetail(rs.groups)
            if (setTypeModal) {
              setTypeModal('Edit')
            }
            handleModal()
          })
          .catch(e => {
            notificationError(t('getDataError'))
            console.log(e)
          })
      }
      if (args.item.id === 'VIEW') {
        getObjectByIdApi(args.rowInfo.rowData.id)
          .unwrap()
          .then(rs => {
            if (isObjEmpty(rs)) {
              return notificationError(t('getDataError'))
            }
            if (setTypeModal) {
              setTypeModal('View')
            }
            setDataItem(rs)
            setDataTableDetail(rs.groups)
            handleModalDetail()
          })
          .catch(() => {
            notificationError(t('getDataError'))
          })
      }
      if (args.item.id === 'DELETE') {
        messageBoxConfirmDelete(t, handleDelete, args.rowInfo.rowData.id)
      }
    }
  }

  const handleDoubleClick = (args: any) => {
    if (args.rowData) {
      getObjectByIdApi(args.rowData.id)
        .unwrap()
        .then(rs => {
          if (isObjEmpty(rs)) {
            return notificationError(t('getDataError'))
          }
          if (setTypeModal) {
            setTypeModal('View')
          }
          setDataItem(rs)
          setDataTableDetail(rs.groups)
          handleModalDetail()
        })
        .catch(() => {
          notificationError(t('getDataError'))
        })
    }
  }

  const handleAdd = () => {
    handleModal()
    if (setTypeModal) {
      setTypeModal('Add')
    }
  }
  const handleDelete = (id: string) => {
    deleteObjectApi(id)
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

  return (
    <Fragment>
      <div className='table-toolbar'>
        <Card className='table-bar bar__action'>
          <CardBody>
            <div className='d-flex justify-content-between align-items-center w-100'>
              <div className='bar__action-left'>
                <BreadCrumbsNotLink breadCrumbActive={t('EmployeePurchase')} breadCrumbParent={[{ title: t('Catalog'), link: '/catalog' }]} />
              </div>
              <div className='bar__action-right d-flex'>
                <CanPer I={userAction.ADD} a={userSubject.EmployeePurchase}>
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
        queryKeyDataView={[checkInit, status, groupId]}
        dataSourceFilter={dataSourceFilter}
        handleContextMenuClick={handleContextMenuClick}
        handleDoubleContextMenuClick={handleDoubleClick}
        querySelectDefault={querySelectDefault}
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