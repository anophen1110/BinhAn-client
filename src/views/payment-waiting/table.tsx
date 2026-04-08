import { Fragment, useState, useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { IContext, PaymentWaitingContext } from './useContext'
import { IRowSelected } from '@src/domain/models/ITableGrid'
import { getValue } from '@syncfusion/ej2-base'
import { apiExternalInterface } from '@src/utility/Common'
import { userAction, userSubject } from "@configs/acl/ability"
import { ExternalInterface, HeaderExternalInterface, IButtonToolbar, IToolbarTemplate, listFilterDate, ToolbarTemplate } from '@esvndev/es-react-table-interface'
import { CanPer } from '@src/utility/context/Can'
import { findItem, getCurrentOrganizationId, localeLanguage } from '@src/utility/Utils'
import { ContextMenuItems } from '@src/domain/constants/constantContextMenu'
import { IContextMenu } from '@src/domain/models/IContextMenu'
import initAbility from '@src/configs/acl/initialAbility'
import { canContextMenuItems } from './contextMenu'
import { notificationError } from '@components/notifications'
import { IQueryFilter } from '@src/domain/models/IModel'
import { IFAdvanceRequestDetail } from '@src/domain/models/IAdvanceRequestDetail'
import { usePurchaseOrder } from '../purchase-order/hooks'
import { IFAdvanceRequestAttach } from '@src/domain/models/IAdvanceRequestAttach'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { removeDuplicateArray } from '@src/utility/hooks/removeDuplicateArray'
import { notificationSuccess } from 'react-table-edit'
import { connectString } from '@src/utility/context/map-object'
import withReactContent from 'sweetalert2-react-content'
import Swal from 'sweetalert2'
import { useAdvanceRequest } from '../advance-request/hooks'
import { useWorkflow } from '../workflow/hooks'
import { useUploadFile } from '@src/utility/hooks/useUploadFile'
import { checkHasWorkflow } from '../workflow/utility/Utils'
import { getOption } from '@src/utility/stores/getOption'


const Table = () => {
  const stateId = userSubject.PaymentWaiting
  const { t } = useTranslation()
  const { windowSize, optionPurchaseType, optionPurchaseContent, handleModalPW, setTypeModal, setDataItem, setListDatapurchaseOrderCode } = useContext<IContext>(PaymentWaitingContext)
  const { getListPurchaseOrderApi, checkInit } = usePurchaseOrder()
  const { updatestatusAdvanceRequestApi } = useAdvanceRequest()
  const { uploadFileApi } = useUploadFile()

  const [dataSelected, setDataSelected] = useState<any[]>([])
  const [dataDetail, setDataDetail] = useState<any[]>([])
  const [dataAttach, setDataAttach] = useState<any[]>([])
  const [date, setDate] = useState<any[]>(findItem(listFilterDate(), 'value', 3))
  const [orderType, setOrderType] = useState<any[]>([])
  const [formPurchase, setFormPurchase] = useState<number>()
  const [paymentStatus, setpaymentStatus] = useState<any>('0')
  const [content, setContent] = useState<any>()
  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const optionFormPurchase = getOption({ name: 'HINH_THUC_MUA' })
  const optionPaymentStatus = getOption({ name: 'OPTION_PAYMENTSTATUS' })

  const querySelectDefault: IQueryFilter[] = [
    { key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' },
    { key: 'Status', ope: '==', value: 2, predicate: ';' },
    { key: 'ReceiptStatus', ope: '==', value: 1, predicate: ';' }
  ]
  const {
    checkInitProcess,
    checkInitComment,
    getProcessApi,
    initProcessApi,
    approveProcessApi,
    approveMultiProcessApi,
    deleteProcessApi,
    getCommentPagingApi,
    addCommentApi,
    editCommentApi,
    deleteCommentApi,
    getUserCorePagingApi
  } = useWorkflow()
  const MySwal = withReactContent(Swal)

  const handleContextMenuClick = (args: any) => {
    const rowData = args.rowInfo?.rowData
    if (rowData) {
      if (args.item.id === 'LIST_REQUEST') {
        if (setTypeModal) {
          setTypeModal('View')
        }
        setListDatapurchaseOrderCode(rowData.purchaseOrderCode)
        handleModalPW('modalView')
      } else if (args.item.id === 'CANCEL') {
        MySwal.fire({
          title: t('Confirm'),
          text: t('ConfirmCancelPaymentRequest'),
          // icon: 'warning',
          allowOutsideClick: false,
          showCancelButton: true,
          confirmButtonText: t('Approval'),
          cancelButtonText: t('Cancel'),
          customClass: {
            confirmButton: 'btn btn-primary',
            cancelButton: 'btn btn-danger ms-1'
          },
          buttonsStyling: false
        }).then(async (result) => {
          if (result.value) {
            updatestatusAdvanceRequestApi({ id: rowData.id, status: 3 }).unwrap()
              .then((rs: any) => {
                if (rs.errors?.length === 0) {
                  notificationSuccess(t('Aprroval Successful'))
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
  const hasWorkflow = checkHasWorkflow(userSubject.PaymentWaiting)
  const fullControl = initAbility.can(userAction.FULLCONTROL, userSubject.PaymentWaiting)
  if (fullControl !== true && hasWorkflow) {
    const loginId = localStorage.getItem('sub')
    querySelectDefault.push({ key: 'watcherId', value: loginId, ope: '~=', predicate: ';' })
  }
  const listContext = (actions: string[]) => {
    const result = actions.map(x => {
      const perm = ContextMenuItems.find((a: IContextMenu) => a.key === x)
      if (perm) {
        return initAbility.can(userAction[perm?.action as keyof typeof userAction], userSubject.PaymentWaiting) && x
      } else {
        return false
      }
    })
    return result.filter(Boolean)
  }

  const contextMenuOpen = (args: any): void => {
    if (args.rowInfo.rowData) {
      setListContextHide({ list: listContext(['']), type: 'HIDE' })
    }
  }

  const paramToolbar: IToolbarTemplate[] = [
    {
      type: 'listDate',
      placeholder: 'orderDate',
      data: date,
      setData: setDate,
      keyCode: 'purchaseDate',
      t,
      position: 'left'
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'purchaseForm',
      data: formPurchase,
      setData: setFormPurchase,
      option: optionFormPurchase,
      keyCode: 'purchaseForm',
      t,
      position: 'left'
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'orderType',
      data: orderType,
      setData: setOrderType,
      option: optionPurchaseType,
      keyCode: 'orderType',
      t,
      isMulti: true,
      position: 'left'
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'PurchaseContent',
      data: content,
      setData: setContent,
      option: optionPurchaseContent,
      keyCode: 'purchaseContent',
      t,
      isMulti: true,
      position: 'left'
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'paymentStatus',
      data: paymentStatus,
      setData: setpaymentStatus,
      option: optionPaymentStatus,
      keyCode: 'paymentStatus',
      t,
      position: 'left'
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  const rowDataBound = (args: any) => {
    if (args.row) {
      const disableSelect = getValue('disableSelect', args.data)
      if (disableSelect === true) {
        args.row.classList.add('disableSelectRow')
      }
    }
  }

  const rowSelected = (args: IRowSelected) => {
    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected.filter((x: any) => x !== undefined))
      const codes = args.selected.map((x: any) => x.purchaseOrderCode).join(',')
      getListPurchaseOrderApi({ TypeRequest: 'Json', Keyword: codes }).unwrap()
        .then((rs: any) => {
          const parsedData = JSON.parse(rs?.[0]?.dataJson ?? '[]')
          const parsedData2 = JSON.parse(rs?.[0]?.description ?? '[]')
          setDataDetail(parsedData.map((a: any) => ({
            ...defaultValues,
            vendorId: a.VendorId,
            vendorCode: a.VendorCode,
            vendorName: a.VendorName,
            purchaseOrderId: a.Id,
            purchaseOrderCode: a.Code,
            importCode: a?.ImportCode ?? '',
            invoiceNumber: a?.InvoiceNumber ?? '',
            invoiceDate: a?.InvoiceDate ?? undefined,
            purchaseDate: a.PurchaseDate,
            amount: a.Amount,
            amountPayment: a.RequestAmount,
            amountOK: a.AmountPayment,
            requestAmount: a.RequestAmount,
            status: 0,
            hasAdvanceRequest: a.HasAdvanceRequest,
            hasPaymentRequest: a.HasPaymentRequest
          })))
          setDataAttach(parsedData2.map((a: any) => ({
            ...defaultAttach,
            purchaseOrderId: a.PurchaseOrderId,
            purchaseOrderCode: a.PurchaseOrderCode,
            productCodeNcc: a?.ProductCodeNcc ?? '',
            productNameNcc: a?.ProductNameNcc ?? '',
            productCode: a.ProductCode,
            productName: a.ProductName,
            quantity: a.Quantity,
            quantityActualImport: a.QuantityActualImport,
            quantityOk: a.QuantityOK,
            unitPrice: a.UnitPrice,
            amountImport: a.AmountImport
          })))
        })
    }

    if (!args.selected && !args.rightClick) {
      setDataSelected([])
    }
  }

  const defaultValues: IFAdvanceRequestDetail = {
    amount: 0,
    amountPayment: 0,
    amountOk: 0,
    requestAmount: 0,
    advanceAmount: 0,
    requestedAmount: 0,
    requestPercent: 0,
    amountExchange: 0,
    requestAmountExchange: 0,
    advanceAmountExchange: 0,
    requestedAmountExchange: 0,
    exchangeRate: 0,
    status: 0,
    typeObject: 0
  }

  const defaultAttach: IFAdvanceRequestAttach = {
    quantityActualImport: 0,
    quantityOk: 0,
    unitPrice: 0,
    amount: 0,
    amountImport: 0,
    discountAmount: 0,
    taxRate: 0,
    totalAmountOk: 0
  }

  const handleAddDntt = () => {
    const data = dataSelected[0]
    setDataItem(({
      purchaseForm: data?.purchaseForm,
      requestDate: new Date(),
      advanceDate: new Date(),
      vendorId: data?.vendorId?.toLowerCase(),
      vendorCode: data.vendorCode ?? undefined,
      vendorName: data?.vendorName ?? undefined,
      currencyCode: data?.currencyCode,
      currencyId: data?.currencyId,
      currencyName: data?.currencyName,
      exchangeRate: data?.exchangeRate,
      calculation: data?.calculation,
      status: 0,
      advanceRequestDetails: dataDetail.map((a: any) => ({
        ...a,
        currencyCode: data?.currencyCode,
        currencyId: data?.currencyId,
        currencyName: data?.currencyName,
        requestType: 1
      })),
      isNotCreate: true,
      advanceRequestAttachs: dataAttach
    }))
  }
  const handleDntt = (type: any) => {
    if (dataSelected && dataSelected?.length > 0) {
      const hasRequested = dataDetail.filter((item: any) => item.hasAdvanceRequest === true)
      if (hasRequested.length > 0) {
        const codes = removeDuplicateArray(hasRequested.map((x: any) => x.purchaseOrderCode)).join(', ')
        notificationError(connectString(t, ['Purchase order', `${codes}`, 'createdAdvanceRequest']))
        return
      }
      const rsVendor = new Set(
        dataSelected
          .filter(a => a.purchaseForm !== 1 && a.vendorId)
          .map(a => a.vendorId?.toString().trim())
      )
      const rsCurrency = dataSelected.filter((a: any) => !isNullOrUndefined(a.currencyCode) && a.currencyCode !== '').map((a: any) => {
        return a.currencyCode
      })

      const rsPurchaseForm = dataSelected.filter((a: any) => !isNullOrUndefined(a.purchaseForm) && a.purchaseForm !== '').map((a: any) => {
        return a.purchaseForm
      })
      if (rsVendor?.size > 1) {
        notificationError(t('requiredSameVendor'))
        return
      } else if (removeDuplicateArray(rsCurrency)?.length > 1) {
        notificationError(t('requiredSameCurrency'))
        return
      } else if (removeDuplicateArray(rsPurchaseForm)?.length > 1) {
        notificationError(t('requiredSamePurchaseForm'))
        return
      }

      handleAddDntt()
    } else {
      notificationError(t('requiredChooseRecords'))
      return
    }
    if (setTypeModal && type === 1) {
      setTypeModal('AddPaymentbefore')
    } else if (setTypeModal && type === 2) {
      setTypeModal('AddPayment')
    }
    handleModalPW('modalDntt')
  }

  const buttonAction: IButtonToolbar[] = [
    {
      actionClick: () => handleDntt(1),
      title: t('Recommended in advance'),
      icon: 'Plus',
      disabled: dataSelected?.length === 0,
      userAction: userAction.ADD,
      userSubject: userSubject.PaymentWaiting
    },
    {
      actionClick: () => handleDntt(2),
      title: t('Payment request'),
      icon: 'Plus',
      disabled: dataSelected?.length === 0,
      userAction: userAction.ADD,
      userSubject: userSubject.PaymentWaiting
    }
  ]


  return (
    <Fragment>
      <HeaderExternalInterface
        breadCrumb={{ breadCrumbActive: t('POWaiting') }}
        buttons={buttonAction}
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
          queryKeyDataView={[checkInit, date, formPurchase, orderType, content, paymentStatus]}
          querySelectDefault={querySelectDefault}
          handleContextMenuClick={handleContextMenuClick}
          contextMenuOpen={contextMenuOpen}
          canContextMenuItems={canContextMenuItems}
          listContextHide={listContextHide}
          isSelectMulti={true}
          typeCheckbox='checkbox'
          t={t}
          api={apiExternalInterface}
          toolbarTemplate={toolbarTemplate}
          paramToolbar={paramToolbar}
          allowResizing
          hasIndex={true}
          checkInit={checkInit}
          rowSelected={rowSelected}
          dataSelected={dataSelected}
          apiWorkflow={{
            code: userSubject.PaymentWaiting,
            userSubject: userSubject.PaymentWaiting,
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
            initProcessApi
          }}
        />
      </div>
    </Fragment>
  )
}

export default Table