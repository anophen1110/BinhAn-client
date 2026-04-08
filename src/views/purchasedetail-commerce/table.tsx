import { Fragment, useEffect, useState, useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { IContext, PurchasedetailcommerceContext } from './useContext'
import { notificationError } from '@components/notifications'
import { IListOptionFilter, IRowSelected } from '@src/domain/models/ITableGrid'
import { removeDuplicateArray } from '@src/utility/hooks/removeDuplicateArray'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { usePurchaseOrder } from '../purchase-order/hooks'
import { apiExternalInterface } from '@src/utility/Common'
import { CanPer } from '@utils/context/Can'
import { userSubject } from "@configs/acl/ability"
import { findItem, generateUUID, getCurrentOrganizationId, localeLanguage } from '@src/utility/Utils'
import { ExternalInterface, HeaderExternalInterface, IButtonToolbar, IToolbarTemplate, listFilterDate, ToolbarTemplate } from '@esvndev/es-react-table-interface'
import { IQueryFilter } from '@src/domain/models/IModel'
import { getOption } from '@src/utility/stores/getOption'
import { useAsn } from '@src/redux/wms/hook/asn'
import initAbility from '@src/configs/acl/initialAbility'

const Table = ({ children }: any) => {
  const stateId = userSubject.Purchasedetailcommerce
  const { t } = useTranslation()
  const { checkInit: checkAddOrder, getExpectedDeliveryByOrderApi } = usePurchaseOrder()
  const { checkInit: checkInitAsn } = useAsn()

  const {
    setDataTableModal, windowSize, setDataSetPO, handleModalPO, setOpenSidebarCV, optionPurchaseType,
    openModal, setOpenModal, optionUnit
  } = useContext<IContext>(PurchasedetailcommerceContext)

  const [dataSelected, setDataSelected] = useState<any[]>([])
  const [dataSourceFilter, setDataSourceFilter] = useState<IListOptionFilter[]>([])
  const [para, setPara] = useState<any>({
    purchaseDate: findItem(listFilterDate(), 'value', 3),
    statusCheck: 0
  })
  const optionPurchaseStatus = getOption({ name: 'PurchaseStatus' })
  const optionKiemtra = getOption({ name: 'TRANG_THAI_KIEM_TRA' })
  const querySelectDefault: IQueryFilter[] = [
    { key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' },
    { key: 'ReceiptStatus', ope: '==', value: 1, predicate: ';' },
    { key: 'importWarehouseForm', ope: '!=', value: 2, predicate: ';' }
  ]

  const rowSelected = (args: IRowSelected) => {
    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected)
    }
  }

  const paramToolbar: IToolbarTemplate[] = [
    {
      type: 'listDate',
      placeholder: 'PurchaseDate',
      data: para.purchaseDate,
      setData: (a: any) => setPara({ ...para, purchaseDate: a }),
      keyCode: 'purchaseDate',
      t,
      position: 'left'
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'StatusCheck',
      data: para.statusCheck,
      setData: (a: any) => setPara({ ...para, statusCheck: a }),
      option: optionKiemtra,
      keyCode: 'statusCheck',
      t
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  useEffect(() => {
    setDataSourceFilter((old: IListOptionFilter[]) => [...old, { key: 'statusPurchase', data: optionPurchaseStatus }])
  }, [])

  useEffect(() => {
    if (optionPurchaseType?.length > 0) {
      setDataSourceFilter((old: IListOptionFilter[]) => [...old, { key: 'purchaseTypeId', data: optionPurchaseType }])
    }
  }, [optionPurchaseType])

  useEffect(() => {
    if (checkInitAsn === 0) {
      setDataSelected([])
    }
  }, [checkInitAsn])

  useEffect(() => {
    if (checkAddOrder === 0) {
      setDataSelected([])
      if (openModal === true) {
        setOpenModal(false)
        setDataTableModal([])
        setOpenSidebarCV(false)
      }
    }
  }, [checkAddOrder])

  const handleAddRequestInspection = () => {
    if (dataSelected && dataSelected?.length > 0) {
      const rsVendor = dataSelected.filter((a: any) => !isNullOrUndefined(a.vendorCode) && a.vendorCode !== '').map((a: any) => {
        return a.vendorCode
      })
      const rsCurrency = dataSelected.filter((a: any) => !isNullOrUndefined(a?.currencyCode) && a?.currencyCode !== '').map((a: any) => {
        return a?.currencyCode
      })
      const rsWarehouse = dataSelected.filter((a: any) => !isNullOrUndefined(a?.warehouseCode) && a?.warehouseCode !== '').map((a: any) => {
        return a?.warehouseCode
      })
      const rsPurchaseForm = dataSelected.filter((a: any) => !isNullOrUndefined(a?.purchaseForm) && a?.purchaseForm !== '').map((a: any) => {
        return a?.purchaseForm
      })

      if (removeDuplicateArray(rsVendor)?.length > 1) {
        notificationError(t('requiredSameVendor'))
      } else if (removeDuplicateArray(rsCurrency)?.length > 1) {
        notificationError(t('requiredSameCurrency'))
      } else if (removeDuplicateArray(rsWarehouse)?.length > 1) {
        notificationError(t('requiredSameWarehouse'))
      } else if (removeDuplicateArray(rsPurchaseForm)?.length > 1) {
        notificationError(t('requiredSamePurchaseForm'))
      } else {
        const vendor = dataSelected.filter((a: any) => a.vendorCode === rsVendor[0])
        const listPurchaseProductId = dataSelected.map((a: any) => a.id).join(',')
        getExpectedDeliveryByOrderApi({ listGuid: listPurchaseProductId })
          .unwrap()
          .then((rs: any) => {
            const detail = dataSelected.map((a: any) => {
              const deliveries = rs.filter((item: any) => item.purchaseProductId?.toLowerCase() === a.id?.toLowerCase())
              return {
                ...a,
                rowId: generateUUID(),
                unitId: optionUnit?.find((b: any) => b.id === a.unitCode)?.id,
                productCodeKh: a.productCodeKh,
                productNameKh: a.productNameKh,
                productId: a.productId,
                productCode: a.productCode,
                productName: a.productName,
                unitName: a.unitName,
                quantityRequest: a.quantityRequest,
                poNumberId: a.purchaseOrderId,
                poNumber: a.purchaseOrderCode,
                soNumber: a.saleOrderNumber,
                expectedDelivery: deliveries,
                isQC: 0
              }
            })
            setDataSetPO((old: any) => ({
              ...old,
              requestInspection: {
                vendorId: vendor?.length > 0 ? vendor[0]?.vendorId : null,
                vendorCode: vendor?.length > 0 ? vendor[0].vendorCode : null,
                vendorName: vendor?.length > 0 ? vendor[0]?.vendorName : null,
                details: detail,
                currencyCode: rsCurrency.length > 0 ? rsCurrency[0] : null,
                exchangeRate: dataSelected[0].exchangeRate,
                calculation: dataSelected[0].calculation,
                purchaseOrderId: dataSelected[0].purchaseOrderId,
                pONumber: dataSelected[0].purchaseOrderCode,
                purchaseForm: rsPurchaseForm.length > 0 ? rsPurchaseForm[0] : null,
                organizationId: dataSelected[0].organizationId,
                typeSubmit: 0     // Phân biệt Yêu cầu kiểm tra/Đề nghị nhập kho
              }
            }))
            handleModalPO('requestInspection')
          })
          .catch(() => notificationError(t('getDataError')))
      }
    } else {
      notificationError(t('requiredChooseRecords'))
    }
  }

  const handleAddAdvanceShippingNote = () => {
    if (dataSelected && dataSelected?.length > 0) {
      const rsVendor = dataSelected.filter((a: any) => !isNullOrUndefined(a.vendorCode) && a.vendorCode !== '').map((a: any) => {
        return a.vendorCode
      })
      const rsCurrency = dataSelected.filter((a: any) => !isNullOrUndefined(a?.currencyCode) && a?.currencyCode !== '').map((a: any) => {
        return a?.currencyCode
      })
      const rsWarehouse = dataSelected.filter((a: any) => !isNullOrUndefined(a?.warehouseCode) && a?.warehouseCode !== '').map((a: any) => {
        return a?.warehouseCode
      })
      const rsPurchaseForm = dataSelected.filter((a: any) => !isNullOrUndefined(a?.purchaseForm) && a?.purchaseForm !== '').map((a: any) => {
        return a?.purchaseForm
      })

      if (removeDuplicateArray(rsVendor)?.length > 1) {
        notificationError(t('requiredSameVendor'))
      } else if (removeDuplicateArray(rsCurrency)?.length > 1) {
        notificationError(t('requiredSameCurrency'))
      } else if (removeDuplicateArray(rsWarehouse)?.length > 1) {
        notificationError(t('requiredSameWarehouse'))
      } else if (removeDuplicateArray(rsPurchaseForm)?.length > 1) {
        notificationError(t('requiredSamePurchaseForm'))
      } else {
        const vendor = dataSelected.filter((a: any) => a.vendorCode === rsVendor[0])
        const listPurchaseProductId = dataSelected.map((a: any) => a.id).join(',')
        getExpectedDeliveryByOrderApi({ listGuid: listPurchaseProductId })
          .unwrap()
          .then((rs: any) => {
            const detail = dataSelected.map((a: any) => {
              const deliveries = rs.filter((item: any) => item.purchaseProductId?.toLowerCase() === a.id?.toLowerCase())
              return {
                ...a,
                rowId: generateUUID(),
                unitId: optionUnit?.find((b: any) => b.id === a.unitCode)?.id,
                productCodeKh: a.productCodeKh,
                productNameKh: a.productNameKh,
                productId: a.productId,
                productCode: a.productCode,
                productName: a.productName,
                unitName: a.unitName,
                quantityRequest: a.quantityRequest,
                poNumberId: a.purchaseOrderId,
                poNumber: a.purchaseOrderCode,
                soNumber: a.saleOrderNumber,
                expectedDelivery: deliveries,
                isQC: 1
              }
            })
            setDataSetPO((old: any) => ({
              ...old,
              requestInspection: {
                vendorId: vendor?.length > 0 ? vendor[0]?.vendorId : null,
                vendorCode: vendor?.length > 0 ? vendor[0].vendorCode : null,
                vendorName: vendor?.length > 0 ? vendor[0]?.vendorName : null,
                details: detail,
                currencyCode: rsCurrency.length > 0 ? rsCurrency[0] : null,
                exchangeRate: dataSelected[0].exchangeRate,
                calculation: dataSelected[0].calculation,
                purchaseOrderId: dataSelected[0].purchaseOrderId,
                pONumber: dataSelected[0].purchaseOrderCode,
                purchaseForm: rsPurchaseForm.length > 0 ? rsPurchaseForm[0] : null,
                organizationId: dataSelected[0].organizationId,
                typeSubmit: 1
              }
            }))
            handleModalPO('requestInspection')
          })
          .catch(() => notificationError(t('getDataError')))
      }
    } else {
      notificationError(t('requiredChooseRecords'))
    }
  }

  const buttonAction: IButtonToolbar[] = [
    {
      actionClick: handleAddRequestInspection,
      title: t('Request inspection'),
      icon: 'Plus',
      disabled: dataSelected?.length === 0,
      userAction: 'ADD',
      userSubject: userSubject.Purchasedetailcommerce
    },
    {
      actionClick: handleAddAdvanceShippingNote,
      title: t('ImportWarehouseRequest'),
      icon: 'Plus',
      disabled: dataSelected?.length === 0,
      userAction: 'ADD',
      userSubject: userSubject.Purchasedetailcommerce
    }
  ]

  return (
    <Fragment>
      <HeaderExternalInterface
        breadCrumb={{ breadCrumbActive: t('PurchaseDetail') }}
        buttons={buttonAction}
        CanPer={CanPer}
        t={t}
      />
      <div className='table-edit'>
        <ExternalInterface
          initAbility={initAbility}
          localeLanguage={localeLanguage}
          height={windowSize.innerHeight - 180}
          stateId={stateId}
          viewIdTable={stateId}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryKeyDataView={[para]}
          checkInitSub={{
            checkInit1: checkInitAsn,
            checkInit2: checkAddOrder
          }}
          dataSourceFilter={dataSourceFilter}
          rowSelected={rowSelected}
          dataSelected={dataSelected}
          // onDataChange={() => {
          //   // const ids = d.map(a => a.id)
          //   // const newSltd = dataSelected.filter(a => ids.includes(a.id)).map(a => a.id)
          //   setDataSelected([])
          // }}
          querySelectDefault={querySelectDefault}
          isSelectMulti={true}
          typeCheckbox='checkbox'
          t={t}
          api={apiExternalInterface}
          toolbarTemplate={toolbarTemplate}
          paramToolbar={paramToolbar}
          allowResizing
          ultilities={{
            showPrint: false
          }}
        />
      </div>
      {children}
    </Fragment>
  )
}

export default Table