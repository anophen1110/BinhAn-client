import { Fragment, useEffect, useState, useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { IContext, PurchaseTrackContext } from './useContext'
import { IListOptionFilter, IRowSelected } from '@src/domain/models/ITableGrid'
import { usePurchaseOrder } from '../purchase-order/hooks'
import { getValue } from '@syncfusion/ej2-base'
import { apiExternalInterface } from '@src/utility/Common'
import { userAction, userSubject } from "@configs/acl/ability"
import { ExternalInterfaceExtend, HeaderExternalInterface, IToolbarTemplate, listFilterDate, ToolbarTemplate } from '@esvndev/es-react-table-interface'
import { findItem, getCurrentOrganizationId, localeLanguage } from '@src/utility/Utils'
import { notificationSuccess } from '@components/notifications'
import { ContextMenuItems } from '@src/domain/constants/constantContextMenu'
import { IContextMenu } from '@src/domain/models/IContextMenu'
import initAbility from '@src/configs/acl/initialAbility'
import { canContextMenuItems } from './contextMenu'
import withReactContent from 'sweetalert2-react-content'
import Swal from 'sweetalert2'
import { IQueryFilter } from '@src/domain/models/IModel'
import { CanPer } from '@src/utility/context/Can'
import { getOption } from '@src/utility/stores/getOption'
import { useDashboard } from '../dashboard/hook'
import moment from 'moment'

const MySwal = withReactContent(Swal)

const Table = () => {
  const stateId = userSubject.PurchaseTrack
  const { t } = useTranslation()
  const { windowSize, optionPurchaseType, optionPurchaseContent, handleModal, setDataItem, setTypeModal } = useContext<IContext>(PurchaseTrackContext)
  const { updateActionApi, checkInit: checkUpdate } = useDashboard()
  const { checkInit, getExpectedDeliveryByOrderApi } = usePurchaseOrder()

  const [dataSourceFilter, setDataSourceFilter] = useState<IListOptionFilter[]>([])
  const [dataSelected, setDataSelected] = useState<any>({})
  const [para, setPara] = useState<any>()
  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const optionFormPurchase = getOption({ name: 'HINH_THUC_MUA' })
  const optionTrangThaiHangVe = getOption({ name: 'TRANG_THAI_HANG_VE' })

  const [querySelectDefault, setquerySelectDefault] = useState<any[]>([])

  useEffect(() => {
    const _:any[] = [{ key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }]
    let date = findItem(listFilterDate(), 'value', 3)
    let status = null
    if (window.name?.length > 0) {
      const obj = JSON.parse(window.name ?? '{}')
      if (obj?.type === 'DashboardSeller_hang_sap_ve') {
        date = null
        _.push({ key: 'id', ope: '==', value: obj?.PoDetailId, predicate: ';' })
        window.name = ''
      } else if (obj?.type === 'DashboardSeller_warning') {
        date = null
        status = [1, 2]
        _.push({ key: 'deliveryDate', ope: '<', value: moment(new Date()).format("YYYY-MM-DD"), predicate: ';' })
        _.push({ key: 'status', ope: '==', value: 1, predicate: ';' })
        _.push({ key: 'status', ope: '==', value: 2, predicate: ';' })
        _.push({ key: 'quantityActualImport', ope: '==', value: 0, predicate: ';' })
        _.push({ key: 'quantityActualImport', ope: '==', value: null, predicate: ';', isFilterNull: true  })
        window.name = ''
      }
    }
    setPara({
      orderDate: date,
      purchaseTypeId: null,
      purchaseContent: null,
      purchaseForm: null,
      status
    })
    setquerySelectDefault(_)
  }, [])

  const handleGetDataDate = (listGuid: any, rowData: any) => {
    getExpectedDeliveryByOrderApi({ listGuid }).unwrap().then(rs => {
      const newData = (rs.length > 0 ? rs : [{}]).map((item: any) => ({
        ...item,
        quantity: rowData.quantity,
        purchaseProductId: rowData.id,
        productCodeKh: rowData.productCodeKh,
        productNameKh: rowData.productNameKh,
        productCode: rowData.productCode,
        productName: rowData.productName
      }))
      setDataItem(newData)
    }).catch()
  }

  const handleContextMenuClick = (args: any) => {
    const rowData = args.rowInfo?.rowData
    setDataSelected(rowData)
    if (rowData) {
      if (args.item.id === 'UPDATE_DELIVERY_DATE') {
        handleGetDataDate(rowData.id, rowData)
        if (setTypeModal) {
          setTypeModal('Edit')
        }
        handleModal()
      } else if (args.item.id === 'UPDATE_STATUS') {
        MySwal.fire({
          title: t('Confirm'),
          text: t('Do you want to end this item?'),
          // icon: 'warning',
          allowOutsideClick: false,
          showCancelButton: true,
          confirmButtonText: t('Confirm'),
          cancelButtonText: t('Cancel'),
          customClass: {
            confirmButton: 'btn btn-primary',
            cancelButton: 'btn btn-danger ms-1'
          },
          buttonsStyling: false
        }).then(async (result) => {
          if (result.value) {
            updateActionApi({
              Action: 'UpdateQuantityEnd',
              Screen: 'PurchaseOrder',
              JDetail: JSON.stringify({ ...({ id: rowData.id }) })
            })
            notificationSuccess(t('UpdateSuccess'))
          } else if (result.dismiss === MySwal.DismissReason.cancel) {
          }
        })
      }
    }
  }

  const paramToolbar: IToolbarTemplate[] = [
    {
      type: 'listDate',
      placeholder: 'orderDate',
      data: para?.orderDate,
      setData: (a: any) => setPara({ ...para, orderDate: a }),
      keyCode: 'orderDate',
      t
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'PurchaseType',
      data: para?.purchaseTypeId,
      setData: (a: any) => setPara({ ...para, purchaseTypeId: a }),
      option: optionPurchaseType,
      keyCode: 'purchaseTypeId',
      t,
      isMulti: true
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'PurchaseContent',
      data: para?.purchaseContent,
      setData: (a: any) => setPara({ ...para, purchaseContent: a }),
      option: optionPurchaseContent,
      keyCode: 'purchaseContent',
      t,
      isMulti: true
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'purchaseForm',
      data: para?.purchaseForm,
      setData: (a: any) => setPara({ ...para, purchaseForm: a }),
      option: optionFormPurchase,
      keyCode: 'purchaseForm',
      t,
      isMulti: true
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'Status',
      data: para?.status,
      setData: (a: any) => setPara({ ...para, status: a }),
      option: optionTrangThaiHangVe,
      keyCode: 'status',
      t,
      isMulti: true
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  useEffect(() => {
    if (optionPurchaseType?.length > 0) {
      setDataSourceFilter((old: IListOptionFilter[]) => [...old, { key: 'purchaseTypeId', data: optionPurchaseType }])
    }
  }, [optionPurchaseType])

  const rowDataBound = (args: any) => {
    if (args.row) {
      const disableSelect = getValue('disableSelect', args.data)
      if (disableSelect === true) {
        args.row.classList.add('disableSelectRow')
      }
    }
  }

  const listContext = (actions: string[]) => {
    const result = actions.map(x => {
      const perm = ContextMenuItems.find((a: IContextMenu) => a.key === x)
      if (perm) {
        return initAbility.can(userAction[perm?.action as keyof typeof userAction], userSubject.PurchaseTrack) && x
      } else {
        return false
      }
    })
    return result.filter(Boolean)
  }

  const contextMenuOpen = (args: any): void => {
    if (args.rowInfo.rowData) {
      switch (args.rowInfo?.rowData.status) {
      case 0:
        setListContextHide({ list: listContext(['UPDATE_DELIVERY_DATE', 'UPDATE_STATUS']), type: 'HIDE' })
        break
      case 1:
        setListContextHide({ list: listContext([]), type: 'HIDE' })
        break
      case 2:
        setListContextHide({ list: listContext([]), type: 'HIDE' })
        break
      case 3:
        setListContextHide({ list: listContext(['UPDATE_DELIVERY_DATE', 'UPDATE_STATUS']), type: 'HIDE' })
        break
      case 4:
        setListContextHide({ list: listContext(['UPDATE_DELIVERY_DATE', 'UPDATE_STATUS']), type: 'HIDE' })
        break
      }
    }
  }

  const rowSelected = (args: IRowSelected) => {
    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected)
    }

    if (!args.selected && !args.rightClick) {
      setDataSelected({})
    }
  }


  return (
    <Fragment>
      <HeaderExternalInterface
        breadCrumb={{ breadCrumbActive: t('TrackPurchase') }}
        CanPer={CanPer}
        t={t}
      />
      <div style={{ height: `${windowSize.innerHeight - 180}px` }}>
        <ExternalInterfaceExtend
          initAbility={initAbility}
          localeLanguage={localeLanguage}
          rowClassName={rowDataBound}
          height={windowSize.innerHeight - 190}
          stateId={stateId}
          viewIdTable={stateId}
          stateChildId={[{ stateId: 'PurchaseTrackDetailViewExternal', stateName: 'Detail', querySelectDefault: [{ key: 'parentId', ope: '==', value: dataSelected?.[0]?.id, predicate: ';' }] }]}
          titleChild={dataSelected?.[0]?.poCode}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryOrderDefault={[]}
          queryKeyDataView={[para]}
          checkInit={checkInit}
          checkInitSub={{
            checkInit1: checkUpdate
          }}
          dataSourceFilter={dataSourceFilter}
          handleContextMenuClick={handleContextMenuClick}
          contextMenuOpen={contextMenuOpen}
          canContextMenuItems={canContextMenuItems}
          listContextHide={listContextHide}
          querySelectDefault={querySelectDefault}
          rowSelected={rowSelected}
          dataSelected={dataSelected}
          isSelectMulti={false}
          t={t}
          api={apiExternalInterface}
          toolbarTemplate={toolbarTemplate}
          paramToolbar={paramToolbar}
          allowPaging={true}
          hasIndex
          ultilities={{
            showPrint: false
          }}
        />
      </div>
    </Fragment>
  )
}

export default Table