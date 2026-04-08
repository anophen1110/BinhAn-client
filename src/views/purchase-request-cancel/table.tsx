import { Fragment, useEffect, useState, useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { IContext, PurchaseRequestCancelContext } from './useContext'
import { IListOptionFilter, IRowSelected } from '@src/domain/models/ITableGrid'
import {  } from '@src/domain/constants/constantSelect'
import { getValue } from '@syncfusion/ej2-base'
import { apiExternalInterface } from '@src/utility/Common'
import { userAction, userSubject } from "@configs/acl/ability"
import { ExternalInterface, HeaderExternalInterface, IToolbarTemplate, listFilterDate, ToolbarTemplate } from '@esvndev/es-react-table-interface'
import { findItem, findItemInTree, getCurrentOrganizationId, isObjEmpty, localeLanguage } from '@src/utility/Utils'
import { CanPer } from '@src/utility/context/Can'
import { IQueryFilter } from '@src/domain/models/IModel'
import { getOption } from '@src/utility/stores/getOption'
import { canContextMenuItems } from './contextMenu'
import { usePurchaseRequest } from '../purchase-request/hooks'
import { notificationError } from '@components/notifications'
import { IContextMenu } from '@src/domain/models/IContextMenu'
import { ContextMenuItems } from '@src/domain/constants/constantContextMenu'
import initAbility from '@src/configs/acl/initialAbility'
import { useSelector } from 'react-redux'
import { RESOURCECODE } from '@src/domain/constants'

const Table = () => {
  const stateId = userSubject.PurchaseRequestCancel
  const { t } = useTranslation()
  const { getPurchaseRequestByIdApi, checkInit } = usePurchaseRequest()
  const { windowSize, setTypeModal, handleModal, setDataItem } = useContext<IContext>(PurchaseRequestCancelContext)
  const [para, setPara] = useState<any>({
    dateCancel: findItem(listFilterDate(), 'value', 3),
    statusCancel: [],
    isStatusCancel: 0
  })
  const [dataSelected, setDataSelected] = useState<any>({})
  const [dataSourceFilter, setDataSourceFilter] = useState<IListOptionFilter[]>([])
  const optionConfirmStatus = getOption({ name: 'TRANG_THAI_SUA_HUY' })
  const optionStatusCancel = getOption({ name: 'LOAI_SUA_HUY' })
  const querySelectDefault: IQueryFilter[] = [
    { key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' },
    { key: 'statusCancel', ope: '==', value: 1, predicate: ';' },
    { key: 'statusCancel', ope: '==', value: 2, predicate: ';' }
  ]
  const [listContextHide, setListContextHide] = useState<any>([])

  const rowSelected = (args: IRowSelected) => {
    const selected = args.rowData
    if (selected && !args.rightClick) {
      setDataSelected(args.rowData)
    }

    if (!selected && !args.rightClick) {
      setDataSelected({})
    }
  }

  const listContext = (actions: string[]) => {
    const result = actions.map(x => {
      const perm = ContextMenuItems.find((a: IContextMenu) => a.key === x)
      if (perm) {
        return initAbility.can(userAction[perm?.action as keyof typeof userAction], userSubject.PurchaseRequestCancel) && x
      } else {
        return false
      }
    })
    return result.filter(Boolean)
  }

  const contextMenuOpen = (args: any) => {
    if (args.rowInfo?.rowData) {
      switch (args.rowInfo?.rowData.isStatusCancel) {
      case 0:
        setListContextHide({ list: listContext([]), type: 'HIDE' })
        break
      case 1:
        setListContextHide({ list: listContext(['APPROVAL']), type: 'HIDE' })
        break
      case 2:
        setListContextHide({ list: listContext(['APPROVAL', 'VIEW_COMMENT']), type: 'HIDE' })
      }
    }
  }

  const getById = async (handle: any, id: string) => {
    const x = await getPurchaseRequestByIdApi(id)
      .unwrap()
      .then((rs: any) => {
        if (rs) {
          return rs
        }
      })
      .catch(() => notificationError(t('getDataError')))
    if (!isObjEmpty(x)) {
      setDataItem({ ...x })
    }
    handle()
  }
  const store = useSelector((state: any) => state.menu?.dataTreeMenu)
  const resource = findItemInTree(store, RESOURCECODE.PurchaseRequest, 'code')

  const handleContextMenuClick = (args: any) => {
    const row = args.rowInfo?.rowData
    if (row) {
      if (args.item.id === 'VIEW') {

        if (resource) {
          window.open(resource.url, row.id)
        }
      } else
        if (args.item.id === 'APPROVAL') {
          if (setTypeModal) {
            setTypeModal('Approval')
          }
          getById(handleModal, row.id)
        }
    }
  }


  const paramToolbar: IToolbarTemplate[] = [
    {
      type: 'listDate',
      placeholder: 'Order date',
      data: para.dateCancel,
      setData: (a: any) => setPara({ ...para, dateCancel: a }),
      keyCode: 'requestDate',
      t,
      isClearable: false,
      position: 'left'
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'Select ticket type',
      data: para.statusCancel,
      setData: (a: any) => {
        setPara({ ...para, statusCancel: a })
      },
      option: optionStatusCancel,
      keyCode: 'statusCancel',
      isMulti: true,
      isClearable: true,
      t,
      position: 'left'
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'Status',
      data: para.isStatusCancel,
      setData: (a: any) => {
        setPara({ ...para, isStatusCancel: a })
      },
      option: optionConfirmStatus,
      keyCode: 'isStatusCancel',
      t,
      position: 'left'
    }
  ]

  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  useEffect(() => {
    setDataSourceFilter((old: IListOptionFilter[]) => [...old, { key: 'status', data: optionConfirmStatus }])
  }, [])

  const rowDataBound = (args: any) => {
    if (args.row) {
      const disableSelect = getValue('disableSelect', args.data)
      if (disableSelect === true) {
        args.row.classList.add('disableSelectRow')
      }
    }
  }

  return (
    <Fragment>
      <HeaderExternalInterface
        breadCrumb={{ breadCrumbActive: t('Edit request') }}
        CanPer={CanPer}
        t={t}
      />
      <div className="table-edit">
        <ExternalInterface
          initAbility={initAbility}
          localeLanguage={localeLanguage}
          rowClassName={rowDataBound}
          height={windowSize.innerHeight - 180}
          stateId={stateId}
          viewIdTable={stateId}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryOrderDefault={[{ field: 'dateCancel', order: 'desc' }]}
          queryKeyDataView={[para, checkInit]}
          dataSourceFilter={dataSourceFilter}
          querySelectDefault={querySelectDefault}
          listContextHide={listContextHide}
          canContextMenuItems={canContextMenuItems}
          contextMenuOpen={contextMenuOpen}
          handleContextMenuClick={handleContextMenuClick}
          isSelectMulti={false}
          rowSelected={rowSelected}
          dataSelected={dataSelected}
          t={t}
          api={apiExternalInterface}
          toolbarTemplate={toolbarTemplate}
          paramToolbar={paramToolbar}
          allowResizing
          hasIndex={true}
          ultilities={{
            showPrint: false
          }}
        />
      </div>
    </Fragment>
  )
}

export default Table