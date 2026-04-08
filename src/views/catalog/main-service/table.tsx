import React, { Fragment, useState, useContext, memo } from 'react'
import { Button, Card, CardBody } from 'reactstrap'
import * as Icon from 'becoxy-icons'
import { useTranslation } from 'react-i18next'
import { isObjEmpty, localeLanguage } from '@utils/Utils'
import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import { messageBoxConfirmDelete, notificationError, notificationSuccess } from '@components/notifications'
import { CanPer } from '@utils/context/Can'
import { userAction, userSubject } from "@configs/acl/ability"
import { canContextMenuItems } from './contextMenu'
import { usecommon } from '../common/hook'
import { ExternalInterface, IToolbarTemplate, ToolbarTemplate } from '@esvndev/es-react-table-interface'
import { apiExternalInterface } from '@src/utility/Common'
import { IQueryFilter } from '@src/domain/models/IModel'
import { IContext, MainServiceContext } from './useContext'
import { getOption } from '@src/utility/stores/getOption'
import initAbility from '@src/configs/acl/initialAbility'

const Table = React.memo(() => {
  const stageId = userSubject.Sector
  const { t } = useTranslation()
  const { handleModal, setTypeModal, setDataItem, windowSize, handleModalDetail } = useContext<IContext>(MainServiceContext)
  const { deleteCommonApi, getByIdApi, checkInit } = usecommon()

  // const [toolbarAction, setToolbarAction] = useState<any>({})
  const [status, setStatus] = useState<any>(1)
  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const querySelectDefault: IQueryFilter[] = [{ key: 'type', ope: '==', value: 11, predicate: ';' }]
  const optionStatusActive = getOption({ name: 'TRANG_THAI_SU_DUNG' })
  const contextMenuOpen = (args: any): void => {   
    if (args.rowInfo.rowData !== undefined) {
      setListContextHide({ list: [], type: 'HIDE' })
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

  const handleContextMenuClick = (args: any) => {
    if (args.rowInfo?.rowData) {
      if (args.item.id === 'EDIT') {
        getByIdApi(args.rowInfo.rowData.id)
          .unwrap()
          .then((rs: any) => {
            if (isObjEmpty(rs)) {
              return notificationError(t('getDataError'))
            }
            setDataItem(rs)
            if (setTypeModal) {
              setTypeModal('Edit')
            }
            handleModal()
          })
          .catch(() => {
            notificationError(t('getDataError'))
          })
      }
      if (args.item.id === 'VIEW') {
        getByIdApi(args.rowInfo.rowData.id)
          .unwrap()
          .then((rs: any) => {
            if (isObjEmpty(rs)) {
              return notificationError(t('getDataError'))
            } else {
              if (setTypeModal) {
                setTypeModal('View')
              }
              setDataItem(rs)
              handleModal()
            }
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
      getByIdApi(args.rowData.id)
        .unwrap()
        .then(rs => {
          if (isObjEmpty(rs)) {
            return notificationError(t('getDataError'))
          }
          setDataItem(rs)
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
    deleteCommonApi(id)
      .unwrap()
      .then((rs) => {
        if (rs.isValid) {
          notificationSuccess(t('deleteSuccess'))
        } else {
          notificationError(t(rs.errors[0].errorMessage))
        }
      })
      .catch(() => notificationError(t('deleteFail')))
  }

  return (
    <Fragment>
      <div className='table-toolbar'>
        <Card className='table-bar bar__action'>
          <CardBody>
            <div className='d-flex justify-content-between align-items-center w-100'>
              <div className='bar__action-left'>
                <BreadCrumbsNotLink breadCrumbActive={t('productservice')} breadCrumbParent={[{ title: t('Catalog'), link: '/catalog' }]} />
              </div>
              <div className='bar__action-right d-flex'>
                <CanPer I={userAction.ADD} a={userSubject.MainService}>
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
        queryKeyDataView={[checkInit, status]}
        handleContextMenuClick={handleContextMenuClick}
        handleDoubleContextMenuClick={handleDoubleClick}
        listContextHide={listContextHide}
        querySelectDefault={querySelectDefault}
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
})

export default memo(Table)