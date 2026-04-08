/* eslint-disable no-unused-vars */
/* eslint-disable indent */
import React, { Fragment, useEffect, useState, useContext } from 'react'
import withReactContent from 'sweetalert2-react-content'
import Swal from 'sweetalert2'
import { useTranslation } from 'react-i18next'
import { IContext, PurchaseOrderContext } from './useContext'
import { calculateExchange, configNumber, connectAddress, findItem, formatDate, getCultName, getCurrentOrganizationId, localeLanguage, loginId, numericFormatted } from '@utils/Utils'
import { notificationError, notificationSuccess } from '@components/notifications'
import { usePurchaseOrder } from './hooks'
import { sumValue } from '@src/utility/hooks/sumValue'
import { apiExternalInterface, headerTemplate } from '@src/utility/Common'
import { userAction, userSubject } from "@configs/acl/ability"
import { canContextMenuItems, context } from "./contextMenu"
import { getOption } from '@src/utility/stores/getOption'
import { CanPer } from '@src/utility/context/Can'
import { ContextMenuItems } from '@src/domain/constants/constantContextMenu'
import { IContextMenu } from '@src/domain/models/IContextMenu'
import initAbility from '@src/configs/acl/initialAbility'
import { ExternalInterfaceExtend, HeaderExternalInterface, IButtonToolbar, IToolbarTemplate, listFilterDate, ToolbarTemplate, renderColumnTableGrid } from '@esvndev/es-react-table-interface'
import { useUploadFile } from '@src/utility/hooks/useUploadFile'
import { checkHasWorkflow } from '../workflow/utility/Utils'
import { useWorkflow } from '../workflow/hooks'
import { contextMenuWorkflow } from 'es-workflow-template'
import { defaultPrintSetting } from './setting-print'
import { IRowSelected } from '@src/domain/models/ITableGrid'
import { useDashboard } from '../dashboard/hook'
import ModalCancel from './sub-modal/modalCancel'
import { usePurchaseType } from '../catalog/purchase-type/hooks'
import ModaAllocationPurchaseCost from './sub-modal/modaAllocationPurchaseCost'
import api from '@src/infra/api'
import { CDN_URL_VIEW } from '@src/domain/constants'
import { isStringNullOrEmpty } from '@src/utility/hooks/isNullOrUndefined'
import { getDataView, getOptionsVendor } from '../shared-modal/function/getData'
import { columnsSelectTable_Code_Name } from '@src/utility/selectTable'
import { loadOptionsVendor } from '../shared-modal/function/loadOption'
import { useAsn } from '@src/redux/wms/hook/asn'
import * as Icon from 'becoxy-icons'
import ModalAttachFile from '../shared-modal/component/modal-attach-files'
import { FileAttachmentViewer } from '@components/file-video-viewer copy'
import { getColumnView } from '../shared-modal/function/anmi'

const MySwal = withReactContent(Swal)

const Table = React.memo(() => {
  const { t } = useTranslation()
  const userId = localStorage.getItem("sub") ?? ''
  const {
    checkInitProcess,
    checkInitComment,
    getProcessApi,
    initProcessApi,
    approveProcessApi,
    approveMultiProcessApi,
    getCommentPagingApi,
    addCommentApi,
    editCommentApi,
    deleteProcessApi,
    deleteCommentApi,
    getUserCorePagingApi
  } = useWorkflow()
  const {
    getPurchaseOrderItemApi, deletePurchaseOrderApi, checkInit,
    postPurchaseProductPagingApi, updateReceiptStatusApi, getExpectedDeliveryByOrderApi
  } = usePurchaseOrder()
  const { checkInit: checkInitAsn } = useAsn()
  const { updateActionApi, checkInit: checkInitUpdate } = useDashboard()
  const { uploadFileApi } = useUploadFile()
  const { getListPurchaseTypeApi } = usePurchaseType()

  const {
    handleModalPO, setTypeModalPO, setDataSetPO, windowSize,
    handleOpenModalPD, setTableDetailPD, dataSetPO, openModalPO
  } = useContext<IContext>(PurchaseOrderContext)

  const [para, setPara] = useState<any>()

  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const [dataSelected, setDataSelected] = useState<any[]>([])
  const [dataSelectedDetail, setDataSelectedDetail] = useState<any[]>([])
  const hasWorkflow = checkHasWorkflow(userSubject.PurchaseOrder)
  const [optionPurchaseType, setOptionPurchaseType] = useState<any[]>([])
  const [querySelectDefault, setquerySelectDefault] = useState<any[]>([])
  const [columnsExport, setcolumnExport] = useState<any[]>([])
  const [dataExport, setdataExport] = useState<any[]>([])

  const fullControl = initAbility.can(userAction.FULLCONTROL, userSubject.PurchaseOrder)

  const [optionVendor, setOptionVendor] = useState<any[]>([])
  const stageId = userSubject.PurchaseOrder

  const optionApprovedStatus = getOption({ name: 'ASG_TRANG_THAI_DUYET_PURCHASEORDER' })
  const optionKiemtra = getOption({ name: 'TRANG_THAI_KIEM_TRA' })
  const [openModalCancel, setOpenModalCancel] = useState<boolean>(false)

  const [openSubModal, setOpenSubModal] = useState<string>("")
  const [dataSubModal, setDataSubModal] = useState<any>({})

  useEffect(() => {
    //loại đơn mua
    getListPurchaseTypeApi({ $status: 1 })
      .unwrap()
      .then((rs: any) => {
        if (rs) {
          setTimeout(() => {
            const newrs = rs?.filter((a: any) => a?.type === 1) ?? []
            setOptionPurchaseType(newrs)
          }, 100)
        }
      })
      .catch(() => notificationError(t('getDataError')))
  }, [])

  const rowSelected = (args: IRowSelected) => {
    
    const render = async () => {
      const res = await getDataView({
        setOption: (d: any[]) => {
        },
        viewId: 'PurchaseOrderDetailViewExternal',
        filter: [{ key: 'purchaseOrderId', keyCode: 'purchaseOrderId', ope: '==', predicate: '', value: args.rowData?.id }],
        pageSize: 1000
      })
      console.log(res)
      console.log(columnsExport)
      
      setdataExport(res)
    }
    if (args.rowData?.id) {
      render()
    }
    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected)
    }
  }

  const listContext = (actions: string[]) => {
    const result = actions.map(x => {
      const perm = ContextMenuItems.find((a: IContextMenu) => a.key === x)
      if (perm) {
        return initAbility.can(userAction[perm?.action as keyof typeof userAction], userSubject.PurchaseOrder) && x
      } else {
        return false
      }
    })
    return result.filter(Boolean)
  }

  const contextMenuOpen = (args: any): void => {
    if (args.rowInfo.rowData) {
      const rowData = args.rowInfo.rowData
      const status = args.rowInfo.rowData.status
      const { showActions } = contextMenuWorkflow(context, true, rowData)
      const show = (type: 's' | 'h', action: string[]) => {
        let condition: boolean = true
        if (action.includes('REQUEST_INSPECTION')) { // yêu cầu kiểm tra
          //Đã xác nhận + đã đặt hàng + Chưa kiểm tra hết + Nhập kho
          condition = status === 2 && rowData.receiptStatus === 1 && rowData?.intField1 === 0 && rowData?.importWarehouseForm === 1
        } else if (action.includes('ORDER_CONFIRM')) { //xác nhận đặt hàng
          //Đã xác nhận + chưa đặt hàng
          condition = status === 2 && rowData.receiptStatus === 0
        } else if (action.includes('DUPLICATE')) {
          condition = true
        } else if (action.includes('RETURNEORDER')) { // trả lại hàng mua
          //Đã xác nhận + đã đặt hàng + có hàng ng
          condition = status === 2 && rowData.receiptStatus === 1 && rowData?.intField5 === 12
        } else if (action.includes('UPDATE_DELIVERY_INFORMATION')) {
          condition = status === 2 && rowData.receiptStatus === 1 && rowData.purchaseForm === 0
        } else if (action.includes('UPDATE_PURCHASE_COST')) {
          condition = status === 2 && rowData.receiptStatus === 1
        } else if (action.includes('UPDATE_IMPORT_TAX')) {
          condition = status === 2 && rowData.receiptStatus === 1 && rowData.purchaseForm !== 0
        } else if (action.includes('UpdateQuantityTT')) {
          condition = status === 2 && rowData.receiptStatus === 1
        } else if (action.includes('UPDATE_COMPLETED')) {
          //Đã xác nhận + đã đặt hàng + chưa kiểm tra hết
          condition = status === 2 && rowData.receiptStatus === 1 && rowData.intField1 === 0
        } else if (action.includes('REQUEST_EDIT_CANCEL')) {
          //Đã xác nhận + chưa thanh toán + chưa yckt/dnnk
          condition = status === 2 && (rowData.amountPayment === 0 || rowData.amountPayment === null || rowData.amountPayment === undefined) && rowData.intField4 === 0 && (((rowData?.statusCancel ?? 0) !== 0 && rowData?.isStatusCancel !== 0) || (rowData?.statusCancel ?? 0) === 0) && rowData?.createdBy?.toUpperCase() === userId?.toUpperCase()
        } else if (action.includes('ALLOCATION_PURCHASE_COST')) {
          condition = status === 2 && rowData.receiptStatus === 1
        } else if (action.includes('RESET_PROCESS')) {
          //Chưa thanh toán + chưa yckt/dnnk
          condition = (rowData.amountPayment === 0 || rowData.amountPayment === null || rowData.amountPayment === undefined) && rowData.intField4 === 0
        }
        return ((type === 's' && condition) || (type === 'h' && !condition)) ? action : []
      }

      setListContextHide({
        list: listContext([
          'VIEW',
          'EDIT',
          'DELETE',
          'VIEW_COMMENT',
          'VIEW_PROCESS',
          'APPROVE_PROCESS',
          ...show('h', ['RESET_PROCESS']),
          ...show('h', ['DUPLICATE']),
          ...show('h', ['REQUEST_INSPECTION']),
          ...show('h', ['ORDER_CONFIRM']),
          ...show('h', ['RETURNEORDER']),
          ...show('h', ['UPDATE_DELIVERY_INFORMATION']),
          ...show('h', ['UPDATE_PURCHASE_COST']),
          ...show('h', ['UPDATE_IMPORT_TAX']),
          ...show('h', ['UPDATE_COMPLETED']),
          ...show('h', ['UpdateQuantityTT']),
          ...show('h', ['ALLOCATION_PURCHASE_COST']),
          ...show('h', ['REQUEST_EDIT_CANCEL']),
          ...show('h', ['APPROVE_PROCESS'])
        ].filter(x => !(showActions.includes(x) && !show('h', [x]).includes(x)))),
        type: 'SHOW'
      })
    }
  }

  const paramToolbar: IToolbarTemplate[] = [
    {
      type: 'listDate',
      placeholder: 'orderDate',
      data: para?.purchaseDate,
      setData: (a: any) => setPara({ ...para, purchaseDate: a }),
      keyCode: 'purchaseDate',
      t,
      position: 'left'
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'orderType',
      data: para?.purchaseTypeId,
      setData: (a: any) => setPara({ ...para, purchaseTypeId: a }),
      option: optionPurchaseType,
      keyCode: 'purchaseTypeId',
      t
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'Status',
      data: para?.status,
      setData: (a: any) => setPara({ ...para, status: a }),
      option: optionApprovedStatus,
      keyCode: 'status',
      t
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'StatusCheck',
      data: para?.intField1,
      setData: (a: any) => setPara({ ...para, intField1: a }),
      option: optionKiemtra,
      keyCode: 'intField1',
      t
    }
  ]

  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  useEffect(() => {
    const _: any[] = [{ key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }]
    if (fullControl !== true && hasWorkflow) {
      _.push({ key: 'watcherId', value: loginId, ope: '~=', predicate: ';' })
    }
    const _para: any = {
      intField1: 0,
      intField2: 0,
      purchaseTypeId: null,
      purchaseDate: findItem(listFilterDate(), 'value', 3),
      status: null
    }
    if (window.name?.length > 0) {
      const obj = JSON.parse(window.name ?? '{}')
      if (obj?.type === 'DashboardSeller_warning') {
        _para.purchaseDate = null
        _.push({ key: 'filterFromDashboardSeller', ope: '==', value: 1, predicate: ';' })
      } else {
        getPurchaseOrderItemApi({ id: window.name })
          .unwrap()
          .then((rs: any) => {
            if (rs) {
              rs.amountDiscount = sumValue(rs.details, 'totalDiscountAmount', 0)
              rs.amountNoTax = sumValue(rs.details, 'amountNoTax', 0)
              rs.amountTax = sumValue(rs.details, 'amountTax', 0)
              rs.amount = sumValue(rs.details, 'amount', 0)
              rs.amountTotal = sumValue(rs.details, 'totalAmount', 0)
              if (setTypeModalPO) {
                setTypeModalPO((old: any) => ({ ...old, modal: { value: 'View' } }))
              }
              setDataSetPO((old: any) => ({ ...old, modal: rs }))
              handleModalPO('modal')
            }
          })
          .catch(() => notificationError(t('getDataError')))
      }
      window.name = ''
    }
    setPara(_para)
    setquerySelectDefault(_)

    getColumnView('PurchaseOrderDetailViewExternal', setcolumnExport, t)
  }, [])

  const handleContextMenuClick = (args: any) => {
    const row = args.rowInfo?.rowData
    if (row) {
      if (args.item.id !== 'DELETE' && args.item.id !== 'PURCHASE_DISCOUNT' && args.item.id !== 'ORDER_CONFIRM' && args.item.id !== 'UPDATE_COMPLETED') {
        getPurchaseOrderItemApi({ id: row.id })
          .unwrap()
          .then(async (rs: any) => {
            if (rs) {
              const res = await getDataView({
                setOption: (d: any[]) => {
                },
                viewId: 'PurchaseOrderDetailViewExternal',
                filter: [{ key: 'purchaseOrderId', keyCode: 'purchaseOrderId', ope: '==', predicate: '', value: row.id }],
                pageSize: 1000
              })

              rs.details2 = res
              rs.amountDiscount = sumValue(rs.details, 'totalDiscountAmount', 0)
              rs.amountNoTax = sumValue(rs.details, 'amountNoTax', 0)
              rs.amountTax = sumValue(rs.details, 'amountTax', 0)
              rs.amount = sumValue(rs.details, 'amount', 0)
              rs.amountTotal = sumValue(rs.details, 'totalAmount', 0)
              rs.details = rs.details?.map((d: any) => {
                const item_sub = res.find((x: any) => d.id === x.id)
                return {
                  ...item_sub,
                  ...d,
                  file: d.file ? JSON.parse(d.file) : []
                }
              })
              if (args.item.id === 'EDIT') {
                if (setTypeModalPO) {
                  setTypeModalPO((old: any) => ({ ...old, modal: { value: 'Edit' } }))
                }
                setDataSetPO((old: any) => ({ ...old, modal: rs }))
                handleModalPO('modal')
              } else if (args.item.id === 'DUPLICATE') {
                if (setTypeModalPO) {
                  setTypeModalPO((old: any) => ({ ...old, modal: { value: 'Duplicate' } }))
                }
                setDataSetPO((old: any) => ({ ...old, modal: rs }))
                handleModalPO('modal')
              } else if (args.item.id === 'HANDLE') {
                if (setTypeModalPO) {
                  setTypeModalPO((old: any) => ({ ...old, process: { value: 'Process' } }))
                }
                setDataSetPO((old: any) => ({ ...old, process: rs }))
                handleModalPO('process')
              } else if (args.item.id === 'MANAGEMENT_PAYMENT') {
                setDataSetPO((old: any) => ({ ...old, modalPayment: rs }))
                handleModalPO('modalPayment')
              } else if (args.item.id === 'MANAGEMENT_INVOICE') {
                setDataSetPO((old: any) => ({ ...old, modalInvoice: rs }))
                handleModalPO('modalInvoice')
              } else if (args.item.id === 'VIEW') {
                if (setTypeModalPO) {
                  setTypeModalPO((old: any) => ({ ...old, modal: { value: 'View' } }))
                }
                setDataSetPO((old: any) => ({ ...old, modal: rs }))
                handleModalPO('modal')
              } else if (args.item.id === 'REQUEST_INSPECTION') {
                setDataSetPO((old: any) => ({ ...old, requestInspection: rs }))
                handleModalPO('requestInspection')
              } else if (args.item.id === 'UPDATE_DELIVERY_INFORMATION' || args.item.id === 'UPDATE_PURCHASE_COST') {
                if (setTypeModalPO) {
                  setTypeModalPO((old: any) => ({ ...old, modal: { value: args.item.id === 'UPDATE_DELIVERY_INFORMATION' ? 'UpdateDeliveryInformation' : 'UpdatePurchaseCost' } }))
                }
                setDataSetPO((old: any) => ({ ...old, modal: rs }))
                handleModalPO('modal')
              } else if (args.item.id === 'UPDATE_IMPORT_TAX') {
                if (setTypeModalPO) {
                  setTypeModalPO((old: any) => ({ ...old, modal: { value: 'UpdateImportTax' } }))
                }
                setDataSetPO((old: any) => ({ ...old, modal: rs }))
                handleModalPO('modal')
              } else if (args.item.id === 'UpdateQuantityTT') {
                if (setTypeModalPO) {
                  setTypeModalPO((old: any) => ({ ...old, modal: { value: 'UpdateMass' } }))
                }
                setDataSetPO((old: any) => ({ ...old, modal: rs }))
                handleModalPO('modal')
              } else if (args.item.id === 'UPDATE_UNIT_PRICE') {
                if (setTypeModalPO) {
                  setTypeModalPO((old: any) => ({ ...old, modal: { value: 'UpdateUnitPrice' } }))
                }
                setDataSetPO((old: any) => ({ ...old, modal: rs }))
                handleModalPO('modal')
              } else if (args.item.id === 'RETURNEORDER') {
                setDataSetPO((old: any) => ({ ...old, returnOrder: rs }))
                handleModalPO('returnOrder')
              } else if (args.item.id === 'REQUEST_EDIT_CANCEL') {
                setOpenModalCancel(!openModalCancel)
                setDataSelected(row)
              } else if (args.item.id === 'ALLOCATION_PURCHASE_COST') {
                setDataSetPO((old: any) => ({ ...old, allocationPurchaseCost: rs }))
                handleModalPO('allocationPurchaseCost')
              }
            }
          })
          .catch(() => notificationError(t('getDataError')))
      } else if (args.item.id === 'PURCHASE_DISCOUNT') {
        const exchangeRate = row?.exchangeRate
        const calculation = row?.calculation
        const getExchange = (value?: any) => {
          return calculateExchange(value, calculation, exchangeRate)
        }
        postPurchaseProductPagingApi({
          Filter: '',
          Order: '',
          PageNumber: 1,
          PageSize: 1000,
          Keyword: '',
          Status: 2,
          PurchaseOrderId: row.id,
          IsReturned: false
        })
          .unwrap()
          .then((rs: any) => {
            setTimeout(() => {
              const data = rs?.items?.map((a: any) => {
                const amountNoTax = (a.quantity * a.unitPrice) - (a.discountAmount ?? 0) - (a.discountAmountDistribution ?? 0)
                const amountTax = amountNoTax * a.taxRate / 100
                const totalAmount = amountNoTax + amountTax
                const x = a
                x.purchaseProductId = a.id
                x.quantityOrder = a.quantity
                x.quantity = a.quantity - (a.actualQuantityReturned ?? 0)
                x.unitPrice = amountNoTax / a.quantity
                x.amountTax = amountTax
                x.amountNoTax = amountNoTax
                x.totalAmount = totalAmount
                x.unitPriceExchange = getExchange(x.unitPrice)
                x.amountTaxExchange = getExchange(amountTax)
                x.amountNoTaxExchange = getExchange(amountNoTax)
                x.totalAmountTaxExchange = getExchange(totalAmount)
                x.purchaseOrderCode = row.code
                x.vendorId = row.vendorId
                x.vendorCode = row.vendorCode
                x.vendorName = row.vendorName
                x.vendorAddressId = row.addressVendorId
                x.vendorAddress = row.addressVendor
                x.currencyId = row.currencyId
                x.currencyName = row.currencyName
                x.currencyCode = row?.currencyCode
                x.exchangeRate = row.exchangeRate
                x.calculation = row.calculation
                x.id = null
                return x
              })
              handleOpenModalPD()
              setTableDetailPD(data)
            }, 200)
          })
          .catch(() => notificationError(t('getDataError')))

      } else if (args.item.id === 'ORDER_CONFIRM') {
        MySwal.fire({
          title: t('Confirm'),
          text: `${`${t('ConfirmText')} [${row.code}]`}?`,
          // icon: 'warning',
          allowOutsideClick: false,
          showCancelButton: true,
          confirmButtonText: t('Confirm'),
          cancelButtonText: t('Close'),
          customClass: {
            confirmButton: 'btn btn-primary',
            denyButton: 'btn btn-primary ms-1',
            cancelButton: 'btn btn-danger ms-1'
          },
          buttonsStyling: false
        }).then(async (result) => {
          if (result.dismiss === MySwal.DismissReason.cancel) {

          } else {
            updateReceiptStatusApi({ id: row.id, receiptStatus: 1 }).unwrap()
              .then((rs: any) => {
                if (rs.errors?.length === 0) {
                  notificationSuccess(t('Aprroval Successful'))
                } else {
                  notificationError(t(rs.errors[0].errorMessage))
                }
              })
              .catch(() => { })
          }
        })
      } else if (args.item.id === 'UPDATE_COMPLETED') {
        MySwal.fire({
          title: t('Confirm'),
          text: `${`${t('ConfirmCompletePO')} [${row.code}]`}?`,
          // icon: 'warning',
          allowOutsideClick: false,
          showCancelButton: true,
          confirmButtonText: t('Confirm'),
          cancelButtonText: t('Close'),
          customClass: {
            confirmButton: 'btn btn-primary',
            denyButton: 'btn btn-primary ms-1',
            cancelButton: 'btn btn-danger ms-1'
          },
          buttonsStyling: false
        }).then(async (result) => {
          if (result.dismiss === MySwal.DismissReason.cancel) {

          } else {
            updateActionApi({
              Action: 'Complete',
              Screen: 'PurchaseOrder',
              JData: JSON.stringify({
                ...(row ?? {}),
                details: []
              })
            })
          }
        })
      } else {
        MySwal.fire({
          title: t('Confirm'),
          text: t('confirmDeleteText'),
          // icon: 'warning',
          allowOutsideClick: false,
          showCancelButton: true,
          confirmButtonText: t('Delete'),
          cancelButtonText: t('Cancel'),
          customClass: {
            confirmButton: 'btn btn-primary',
            cancelButton: 'btn btn-danger ms-1'
          },
          buttonsStyling: false
        }).then(async (result) => {
          if (result.value) {
            deletePurchaseOrderApi(row.id).unwrap()
              .then((rs: any) => {
                if (rs.errors.length === 0) {
                  notificationSuccess(t('deleteSuccess'))
                } else {
                  notificationError(t(rs.errors[0].errorMessage))
                }
              })
              .catch(() => { })
          } else if (result.dismiss === MySwal.DismissReason.cancel) {
          }
        })
      }
    }
  }

  const handleAdd = () => {
    handleModalPO('modal')
    if (setTypeModalPO) {
      setTypeModalPO((old: any) => ({ ...old, modal: { value: 'Add' } }))
    }
  }

  const buttonAction: IButtonToolbar[] = [
    {
      actionClick: handleAdd,
      title: t('Add'),
      icon: 'Plus',
      userAction: userAction.ADD,
      userSubject: userSubject.PurchaseOrder
    }
  ]

  const handleExpectedDelivery = () => {
    const listGuid = dataSelectedDetail?.map((b: any) => b.id).toString()
    getExpectedDeliveryByOrderApi({ listGuid }).unwrap()
      .then((rs: any) => {
        if (rs) {
          setTimeout(() => {
            const detailMapping = dataSelectedDetail?.map((a: any, index: number) => {
              const child: any[] = rs?.filter((b: any) => b.purchaseProductId === a.id)
              return { ...a, rowId: a.id, no: index + 1, index, quantityExpected: sumValue(child, 'quantityExpected', 0) }
            })
            setDataSetPO((old: any) => ({
              ...old,
              modalED: {
                ...dataSelectedDetail[0],
                listPurchaseProduct: detailMapping,
                items: rs
              }
            }))
          }, 100)
        }
      })
    handleModalPO('modalED')
  }

  const buttonDetail: IButtonToolbar[] = [
    {
      actionClick: handleExpectedDelivery,
      title: t('ExpectedDelivery'),
      icon: 'Plus',
      userAction: userAction.EDIT,
      userSubject: userSubject.PurchaseOrder,
      disabled: dataSelectedDetail.length === 0,
      align: 'right'
    }
  ]

  const [openModalPreview, setOpenModalPreview] = useState(false)
  const [selectedMessage, setSelectedMessage] = useState<any>(null)
  const [listFile, setListFile] = useState<any[]>([])

  const toggleModalPreview = () => {
    setOpenModalPreview(!openModalPreview)
  }

  return (
    <Fragment>
      <HeaderExternalInterface
        breadCrumb={{ breadCrumbActive: t('Purchase order') }}
        buttons={buttonAction}
        CanPer={CanPer}
        t={t}
      />
      <div style={{ height: `${windowSize.innerHeight - 185}px` }}>

        {openModalPreview && selectedMessage !== null && (
          <FileAttachmentViewer
            data={listFile}
            value={selectedMessage}
            handleModal={toggleModalPreview}
            openModal={openModalPreview}
            headerTemplate={headerTemplate(toggleModalPreview, t)}
          />
        )
        }
        {<ExternalInterfaceExtend
          initAbility={initAbility}
          localeLanguage={localeLanguage}
          stateId={stageId}
          height={windowSize.innerHeight - 190}
          viewIdTable={stageId}
          summary
          stateChildId={[
            {
              stateId: 'PurchaseOrderDetailViewExternal',
              stateName: 'Detail',
              querySelectDefault: [{ key: 'purchaseOrderId', ope: '==', value: dataSelected?.[0]?.id, predicate: ';' }],
              buttons: buttonDetail,
              // isPrint: true,
              // typeCheckbox: 'checkbox',
              rowSelected: (a: any) => {
                setDataSelectedDetail(a?.selected ?? [])
              },
              onColumnChange: (column, setColumn) => {
                setColumn([
                  ...column, {
                    field: 'file',
                    width: 50,
                    template: (e: any) => {
                      const files = e.rowData?.file ? JSON.parse(e.rowData.file) : []
                      return (
                        <div
                          onClick={(f: any) => {
                            f.stopPropagation()
                            const data = {
                              parentId: e.rowData?.id,
                              productCode: e.rowData?.productCode,
                              productName: e.rowData?.productName,
                              listFile: files
                            }
                            setOpenSubModal('ATTACH_FILE')
                            setDataSubModal(data)
                          }}
                        >
                          <Icon.Paperclip fontSize={15} />
                          <span style={{ fontSize: 12 }}>
                            ({files?.length ?? 0})
                          </span>
                        </div>
                      )
                    }
                  }
                ])
              }
            },
            {
              stateId: 'PurchaseCostViewExternal',
              stateName: 'Purchase cost',
              querySelectDefault: [{ key: 'purchaseOrderId', ope: '==', value: dataSelected?.[0]?.id, predicate: ';' }]
            },
            {
              stateId: 'ReceiptGoodsViewExternal',
              stateName: 'deliveryInformation',
              querySelectDefault: [{ key: 'purchaseOrderId', ope: '==', value: dataSelected?.[0]?.id, predicate: ';' }]
            },
            {
              stateId: 'PaymentPlan',
              stateName: 'Payment plan',
              querySelectDefault: [{ key: 'purchaseOrderId', ope: '==', value: dataSelected?.[0]?.id, predicate: ';' }]
            },
            {
              stateId: 'AttachFile',
              stateName: '',
              attackFile: {
                command: [{ id: 'VIEW', icon: <Icon.Eye fontSize={16} />, tooltip: t("VIEW"), title: '' }],
                commandClick(item, data) {
                  if (item.id === 'VIEW') {
                    setSelectedMessage({
                      path: data,
                      msg: '',
                      createdBy: {
                        avatar: '',
                        name: '',
                        time: new Date()
                      },
                      id: item.rowData?.id
                    })
                    setListFile(data)
                    toggleModalPreview()
                  }
                }
              }
            }
          ]}
          titleChild={dataSelected?.[0]?.code}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryKeyDataView={[para]}
          dataSourceFilter={[]}
          handleContextMenuClick={handleContextMenuClick}
          rowSelected={rowSelected}
          dataSelected={dataSelected}
          listContextHide={listContextHide}
          canContextMenuItems={canContextMenuItems}
          querySelectDefault={querySelectDefault}
          contextMenuOpen={contextMenuOpen}
          t={t}
          api={apiExternalInterface}
          toolbarTemplate={toolbarTemplate}
          paramToolbar={paramToolbar}
          allowPaging={true}
          checkInit={checkInit}
          checkInitSub={{
            checkInit1: checkInitProcess,
            checkInit2: checkInitUpdate,
            checkInit3: checkInitAsn
          }}
          windowSize={windowSize}
          printApi={{
            deleteGeneralSettingApi: api.generalSettingApi.deleteApi,
            getListGeneralSettingApi: api.generalSettingApi.getListBoxApi,
            updateGeneralSettingApi: api.generalSettingApi.updateApi,
            printDocumentApi: api.generalSettingApi.printApi,
            uploadFileApi: api.fileApi.uploadSignleFile,
            getListBoxApi: api.generalSettingApi.getListBoxApi,
            exportApi: api.generalSettingApi.exportDocApi,
            defaultPrintSetting: [defaultPrintSetting],
            optionalField: [
              {
                field: 'hihi',
                label: 'Ủy nhiệm',
                isClearable: true,
                callback: async (val, item) => {
                  if (val?.code !== item?.vendorCode) {
                    item.vendorCode = val?.code
                    item.vendorName = val?.name
                    item.vendorId = val?.id
                    item.vendorAddress = connectAddress(val)
                    const dataPrint: any = await api.reportApi.getDataStore({
                      JData: JSON.stringify({
                        organizationId: getCurrentOrganizationId(),
                        vendorId: val?.id,
                        purchaseOrderId: item?.id
                      }),
                      NameStoreProcedure: '[po].[SP_GET_Data_Print]'
                    }).then((rs: any) => {
                      return rs?.[0]
                    }).catch(() => {
                      return {}
                    })
                    dataPrint.organizationImage = `${CDN_URL_VIEW}/${dataPrint?.organizationImage}`
                    return { ...item, ...dataPrint }
                  }
                },
                options: optionVendor,
                loadOptions: loadOptionsVendor,
                columns: columnsSelectTable_Code_Name
              }
            ],
            apiGetData: async (type?: string, name?: string) => {
              //nhà cung cấp
              getOptionsVendor({ setOption: setOptionVendor })
              const x = await getPurchaseOrderItemApi({ id: dataSelected?.[0]?.id, cultureName: getCultName(name ?? '') })
                .unwrap()
                .then((rs: any) => {
                  if (rs) {
                    rs.amountDiscount = sumValue(rs.details, 'totalDiscountAmount', 0)
                    rs.amountNoTax = sumValue(rs.details, 'amountNoTax', 0)
                    rs.amountTax = sumValue(rs.details, 'amountTax', 0)
                    rs.amount = sumValue(rs.details, 'amount', 0)
                    rs.amountTotal = sumValue(rs.details, 'totalAmount', 0)
                    return rs
                  }
                })
                .catch(() => dataSelected?.[0])
              const dataPrint: any = await api.reportApi.getDataStore({
                JData: JSON.stringify({
                  organizationId: getCurrentOrganizationId(),
                  vendorId: x?.vendorId,
                  purchaseOrderId: x?.id
                }),
                NameStoreProcedure: '[po].[SP_GET_Data_Print]'
              }).then((rs: any) => {
                return rs?.[0]
              }).catch(() => {
                return {}
              })
              x.amountString = numericFormatted({ value: x?.amount, type: 'overseaMoney' })
              x.amountTaxString = numericFormatted({ value: x?.amountTax, type: 'overseaMoney' })
              x.totalAmountString = numericFormatted({ value: x?.totalAmount, type: 'overseaMoney' })
              x.details = x.details?.map((a: any) => ({
                ...a,
                quantityString: numericFormatted({ value: a?.quantity, type: 'quantity' }),
                unitPriceString: numericFormatted({ value: a?.unitPrice, type: 'unitPriceOversea' }),
                amountString: numericFormatted({ value: a?.amount, type: 'overseaMoney' }),
                amountTaxString: numericFormatted({ value: a?.amountTax, type: 'overseaMoney' }),
                totalAmountString: numericFormatted({ value: a?.totalAmount, type: 'overseaMoney' }),
                expectedDateString: a.expectedDate ? formatDate(a.expectedDate) : ''
              }))
              x.originName = x.details?.filter((a: any) => !isStringNullOrEmpty(a?.originName))?.[0] ?? ''
              dataPrint.organizationImage = `${CDN_URL_VIEW}/${dataPrint?.organizationImage}`
              return { ...x, ...dataPrint }
            }
          }}

          hasWorkflow={hasWorkflow}
          apiWorkflow={{
            code: userSubject.PurchaseOrder,
            userSubject: userSubject.PurchaseOrder,
            checkInitProcess,
            checkInitComment,
            getProcessApi,
            approveProcessApi,
            approveMultiProcessApi,
            getCommentPagingApi,
            addCommentApi,
            editCommentApi,
            deleteCommentApi,
            getUserCorePagingApi,
            uploadFileApi,
            deleteProcessApi,
            initProcessApi,
            handleOnReset: (rowData: any) => {
              updateActionApi({
                Action: 'ResetProcess',
                Screen: 'PurchaseOrder',
                JData: JSON.stringify({
                  ...(rowData ?? {}),
                  details: []
                })
              })
            }
          }}
          showUltilities={true}
          hasIndex
          selectionSetting={{
            isSelectMulti: true,
            typeCheckbox: 'checkbox'
          }}
          format={{
            decimalSeparator: configNumber.decimalSeparatorDisplay,
            thousandSeparator: configNumber.thousandSeparatorDisplay
          }}
          exportExcel={{
            columnsExport,
            dataSource: JSON.stringify(dataExport)
          }}
        />}
      </div>
      <ModalCancel
        openModal={openModalCancel}
        handleModal={() => setOpenModalCancel(!openModalCancel)}
        dataItem={dataSelected}
        setDataItem={setDataSelected}
        typeModal={'Add'}
        windowSize={windowSize}
      />
      <ModaAllocationPurchaseCost
        data={dataSetPO.allocationPurchaseCost}
        setData={() => setDataSetPO((old: any) => ({ ...old, modallocationPurchaseCostal: {} }))}
        handleClose={() => handleModalPO('allocationPurchaseCost')}
        openModal={openModalPO.allocationPurchaseCost}
        windowSize={windowSize}
      />
      <ModalAttachFile
        openSubModal={openSubModal}
        setOpenSubModal={setOpenSubModal}
        dataSubModal={dataSubModal}
        setDataDetail={() => { }}
        dataDetail={[]}
        windowSize={windowSize}
      />
    </Fragment>
  )
})

export default Table