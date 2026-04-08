import React, { Fragment, useEffect, useState, useContext, memo } from 'react'
import { Button, Card, CardBody } from 'reactstrap'
import * as Icon from 'becoxy-icons'
import { useTranslation } from 'react-i18next'
import { IContext, DeliveryconditionsContext } from './useContext'
import { getCurrentOrganizationId, isObjEmpty, localeLanguage } from '@utils/Utils'
import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import { useBusinessindustry } from './hook'
import { messageBoxConfirmDelete, notificationError, notificationSuccess } from '@components/notifications'
import { getOption } from "@src/utility/stores/getOption"
import {CanPer} from '@utils/context/Can'
import {userAction, userSubject} from "@configs/acl/ability"
import { canContextMenuItems } from "./contextMenu"
import { IListOptionFilter } from '@src/domain/models/ITableGrid'
import { ExternalInterface, IToolbarTemplate, ToolbarTemplate } from '@esvndev/es-react-table-interface'
import { apiExternalInterface } from '@src/utility/Common'
import { IQueryFilter } from '@src/domain/models/IModel'
import initAbility from '@src/configs/acl/initialAbility'

const Table = React.memo(() => {
  const stageId = userSubject.Catalog
  const { t } = useTranslation()
  const { handleModal, setTypeModal, setDataItem, windowSize, handleModalDetail } = useContext<IContext>(DeliveryconditionsContext)
  const { deleteBusinessindustryApi, getByIdApi, checkInit } = useBusinessindustry()

  // const [toolbarAction, setToolbarAction] = useState<any>({})
  const [status, setStatus] = useState<any>(1)
  const [dataSourceFilter, setDataSourceFilter] = useState<IListOptionFilter[]>([])
  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const querySelectDefault: IQueryFilter[] = [
    { key: 'type', ope: '==', value: 1, predicate: ';' },
    { key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }
  ]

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
  useEffect(() => {
    setDataSourceFilter((old: IListOptionFilter[]) => [...old, { key: 'status', data: optionStatusActive }])
  }, [])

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
              handleModalDetail()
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
    deleteBusinessindustryApi(id)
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
                <BreadCrumbsNotLink breadCrumbActive={t('Deliveryconditions')} breadCrumbParent={[{title: t('Catalog'), link: '/catalog'}]} />
              </div>
              <div className='bar__action-right d-flex'>
                <CanPer I={userAction.ADD} a={userSubject.Deliveryconditions}>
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