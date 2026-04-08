import { Fragment, useState, useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { IContext, ImportWarehousePaymentContext } from './useContext'
import { IRowSelected } from '@src/domain/models/ITableGrid'
import { getValue } from '@syncfusion/ej2-base'
import { apiExternalInterface } from '@src/utility/Common'
import { userAction, userSubject } from "@configs/acl/ability"
import { ExternalInterface, HeaderExternalInterface, IButtonToolbar, IToolbarTemplate, listFilterDate, ToolbarTemplate } from '@esvndev/es-react-table-interface'
import { CanPer } from '@src/utility/context/Can'
import { is_valid_uuid } from '@src/utility/hooks/isNullOrUndefined'
import { findItem, localeLanguage } from '@src/utility/Utils'
import { notificationError } from '@components/notifications'
import { getOption } from '@src/utility/stores/getOption'
import { IFAdvanceRequestDetail } from '@src/domain/models/IAdvanceRequestDetail'
import { ContextMenuItems } from '@src/domain/constants/constantContextMenu'
import { IContextMenu } from '@src/domain/models/IContextMenu'
import initAbility from '@src/configs/acl/initialAbility'
import { canContextMenuItems } from './contextMenu'

const Table = () => {
  const stateId = userSubject.ImportWarehousePayment
  const { t } = useTranslation()
  const { windowSize, optionPurchaseType, optionPurchaseContent, setTypeModal, handleModalPW, setDataItem } = useContext<IContext>(ImportWarehousePaymentContext)

  const [dataSelected, setDataSelected] = useState<any[]>([])
  const [date, setDate] = useState<any[]>(findItem(listFilterDate(), 'value', 3))
  const [orderType, setOrderType] = useState<any[]>([])
  const [formPurchase, setFormPurchase] = useState<number>()
  const [content, setContent] = useState<any>()
  const [statusPayment, setStatusPayment] = useState<any>(null)
  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const optionFormPurchase = getOption({ name: 'HINH_THUC_MUA' })
  const optionPaymentStatus = getOption({ name: 'TRANG_THAI_THANH_TOAN' })

  const paramToolbar: IToolbarTemplate[] = [
    {
      type: 'listDate',
      placeholder: 'Import date',
      data: date,
      setData: setDate,
      keyCode: 'importDate',
      t,
      position: 'left'
    },
    {
      width: 160,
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
      position: 'left'
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'paymentStatus',
      data: statusPayment,
      setData: setStatusPayment,
      option: optionPaymentStatus,
      keyCode: 'paymentStatus',
      t,
      position: 'left'
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  const handleContextMenuClick = (args: any) => {
    const rowData = args.rowInfo?.rowData
    if (rowData) {
      if (args.item.id === 'LIST_PAYMENT_REQUEST') {
        if (setTypeModal) {
          setTypeModal('View')
        }
        handleModalPW('modalView')
      }
    }
  }

  const listContext = (actions: string[]) => {
    const result = actions.map(x => {
      const perm = ContextMenuItems.find((a: IContextMenu) => a.key === x)
      if (perm) {
        return initAbility.can(userAction[perm?.action as keyof typeof userAction], userSubject.ImportWarehousePayment) && x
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
      setDataSelected(args.selected)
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
    status: 0
  }

  const handleAdd = () => {
    const data = dataSelected[0]
    const detail = dataSelected.map((a: any) => ({
      ...defaultValues,
      ...a
    }))

    setDataItem(({
      ...data,
      purchaseForm: data?.purchaseForm,
      requestDate: new Date(),
      advanceDate: new Date(),
      vendorId: !is_valid_uuid(data?.importVendorId?.toLowerCase()) ? data?.importVendorId?.toLowerCase() : undefined,
      vendorCode: data.importVendorCode ?? undefined,
      vendorName: data?.importVendorName ?? undefined,
      currencyCode: data?.currencyCode,
      currencyName: data?.currencyName,
      exchangeRate: data?.exchangeRate,
      calculation: data?.calculation,
      objectDeclareTax: data?.objectDeclareTax,
      reason: data?.reason,
      note: data?.note,
      status: 1,
      advanceRequestDetails: detail,
      isCreate: true,
      isWarehouse: 1
    }))
  }

  const handleDntt = () => {
    if (dataSelected && dataSelected?.length > 0) {
      handleAdd()
    } else {
      notificationError(t('requiredChooseRecords'))
      return
    }
    if (setTypeModal) {
      setTypeModal('Add')
    }
    handleModalPW('modalDntt')
  }

  const buttonAction: IButtonToolbar[] = [
    {
      actionClick: handleDntt,
      title: t('Payment request'),
      icon: 'Plus',
      disabled: dataSelected?.length === 0,
      userAction: 'EXPORT',
      userSubject: userSubject.ImportWarehousePayment
    }
  ]

  return (
    <Fragment>
      <HeaderExternalInterface
        breadCrumb={{ breadCrumbActive: t('ImportWarehousePaymentWaiting') }}
        buttons={buttonAction}
        CanPer={CanPer}
        t={t}
      />
      <div style={{ height: `${windowSize.innerHeight - 180}px` }}>
        <ExternalInterface
          initAbility={initAbility}
          localeLanguage={localeLanguage}
          rowClassName={rowDataBound}
          height={windowSize.innerHeight - 180}
          stateId={stateId}
          viewIdTable={stateId}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryOrderDefault={[]}
          queryKeyDataView={[date, formPurchase, content, statusPayment]}
          querySelectDefault={[]}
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
          rowSelected={rowSelected}
          dataSelected={dataSelected}
        />
      </div>
    </Fragment>
  )
}

export default Table