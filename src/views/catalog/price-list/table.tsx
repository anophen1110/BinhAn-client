import React, { Fragment, useState, useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { IContext, PriceListContext } from './useContext'
import { usePriceList } from './hooks'
import { notificationSuccess, notificationError, messageBoxConfirmDelete } from '@components/notifications'
import { CanPer } from '@utils/context/Can'
import { userAction, userSubject } from "@configs/acl/ability"
import { canContextMenuItems } from "./contextMenu"
import { apiExternalInterface } from '@src/utility/Common'
import { ExternalInterface, HeaderExternalInterface, IButtonToolbar } from '@esvndev/es-react-table-interface'
import { IQueryFilter } from '@src/domain/models/IModel'
import { getCurrentOrganizationId, isObjEmpty, localeLanguage } from '@src/utility/Utils'
import { IRowSelected } from '@src/domain/models/ITableGrid'
import initAbility from '@src/configs/acl/initialAbility'

const Table = React.memo(() => {
  const { t } = useTranslation()
  const { checkInit, deletePriceListApi, getPriceListByIdApi  } = usePriceList()
  const {setDataItem, handleModal, setTypeModal, windowSize } = useContext<IContext>(PriceListContext)
  const [dataSelected, setDataSelected] = useState<any>({})

  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const querySelectDefault: IQueryFilter[] = [{ key: 'Type', value: 1, ope: '==', predicate: ';' }, { key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }]

  const stageId = 'pricelist'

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

  const handleContextMenuClick = (args: any) => {
    if (args.rowInfo?.rowData) {
      if (args.item.id === 'EDIT') {
        if (setTypeModal) {
          setTypeModal('Edit')
        }
        getPriceListByIdApi(args?.rowInfo?.rowData?.id)
          .unwrap()
          .then((rs:any) => {
            setDataItem(rs)
            handleModal()
          })
          .catch(() => notificationError(t('getDataError')))
      } 
      if (args.item.id === 'VIEW') {
        if (setTypeModal) {
          setTypeModal('View')
        }
        getPriceListByIdApi(args?.rowInfo?.rowData?.id)
          .unwrap()
          .then((rs:any) => {
            setDataItem(rs)
            handleModal()
          })
          .catch(() => notificationError(t('getDataError')))
      }
      if (args.item.id === 'DELETE') {
        messageBoxConfirmDelete(t, handleDelete, args?.rowInfo?.rowData?.id)
      }
    }
  }

  const handleDelete = (id: string) => { 
    deletePriceListApi(id).unwrap()
      .then((rs:any) => {
        if (rs.errors.length === 0) {
          notificationSuccess(t('deleteSuccess'))
        } else {
          notificationError(t(rs.errors[0].errorMessage))
        }
      })
      .catch(() => {
        notificationError(t('deleteFail'))
      })
      
  }

  const handleAdd = () => {
    handleModal()
    if (setTypeModal) {
      setTypeModal('Add')
    }
  }

  const rowSelected = (args: IRowSelected): void => {
    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected)
      getPriceListByIdApi(args.rowData?.id)
        .unwrap()
        .then((rs:any) => {
          if (!isObjEmpty(rs)) {
            if (setDataItem) {
              setDataItem(rs)
            }
          }
        })
        .catch(() => notificationError(t('getDataError')))
    }

    if (!args.selected && !args.rightClick) {
      setDataSelected([])
    }
  }

  const buttonAction: IButtonToolbar[] = [
    {
      actionClick: handleAdd, 
      title: t('Add'), 
      icon: 'Plus', 
      userAction: userAction.ADD,
      userSubject: userSubject.PriceList
    }
  ]


  return (
    <Fragment>
      <HeaderExternalInterface
        breadCrumb={{breadCrumbActive: t('Price list')}}
        buttons={buttonAction}
        CanPer={CanPer}
        t={t}
      />
      <div style={{ height: `${windowSize.innerHeight - 180}px` }}>
        <ExternalInterface
          initAbility={initAbility}
          height={windowSize.innerHeight - 180}
          localeLanguage={localeLanguage}
          stateId={stageId}
          viewIdTable={stageId}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryOrderDefault= {[]}
          queryKeyDataView={[checkInit]}
          dataSourceFilter={[]}
          checkInit={checkInit}
          handleContextMenuClick={handleContextMenuClick}
          rowSelected={rowSelected}
          dataSelected={dataSelected}
          listContextHide={listContextHide}
          querySelectDefault={querySelectDefault}
          contextMenuOpen={contextMenuOpen}
          canContextMenuItems={canContextMenuItems}
          isSelectMulti={false}
          t={t}
          api={apiExternalInterface}
          allowResizing
        />
      </div>
    </Fragment>
  )
})

export default Table