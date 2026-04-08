import { Fragment, useContext, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { IFDataPurchaseDiscountProduct } from '@src/domain/models/IPurchaseDiscountProduct'
import { notificationError } from '@components/notifications'
import { useProduct } from '@src/redux/pim/hook/product'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { sumValue } from '@src/utility/hooks/sumValue'
import { connectString } from '@src/utility/context/map-object'
import { Button } from 'reactstrap'
import * as Icon from 'becoxy-icons'
import { PurchaseDiscountContext } from '../useContext'
import { roundCurrencyVND } from '@src/utility/hooks/roundCurrencyVND'
import { loadOptionProduct } from '@src/views/shared-modal/function/loadOption'
import { getProductPagingData } from '@src/views/shared-modal/function/getData'
import { calculateExchange, configNumber, numericFormatted, typeDecimal } from '@src/utility/Utils'
import { GridComponent } from 'es-grid-template'
import { CellChangeArgs, IOnPastedProps, ToolbarItem } from 'es-grid-template/lib/grid-component/type'
import { renderColumnsDetail } from '../columns'

const TabContractDetail = (props: {
  watch:any
  getValues:any
  setValue:any
  openModal:any
  windowSize:any
  setDeleteDetail:any
  tableDetail:any
  setTableDetail:any
  optionTaxCategory:any
  optionUnit:any
}) => {
  const {
    handleModalImport
  } = useContext(PurchaseDiscountContext)
  const { t } = useTranslation()
  const {
    watch,
    getValues,
    setValue,
    openModal,
    windowSize,
    setDeleteDetail,
    tableDetail,
    setTableDetail,
    optionTaxCategory,
    optionUnit
  } = props

  const { getProductPagingApi } = useProduct()
  const [optionProduct, setOptionProduct] = useState<any[]>([])
  const disableAdd = getValues('purchaseOrderCode') !== ''
  const headerColumns = renderColumnsDetail({
    optionProduct,
    loadOptionProduct,
    getProductPagingApi,
    windowSize,
    getValues,
    optionUnit,
    watch,
    optionTaxCategory
  })

  useEffect(() => {
    if (openModal.modal === true && (getValues('purchaseOrderCode') === '' || isNullOrUndefined(getValues('purchaseOrderCode')))) {
      getProductPagingData(t, getProductPagingApi, setOptionProduct)
    }
  }, [openModal.modal, watch('purchaseOrderCode')])

  const defaultValue: IFDataPurchaseDiscountProduct = {
    productId: undefined,
    productCode: '',
    productName: '',
    quantity: 0,
    // quantityDiscounted: 0,
    quantityOrder: 0,
    initialQuantity: 0,
    actualQuantityReturned: 0,
    totalAmount: 0,
    unitPrice: 0,
    amountNoTax: 0,
    amountTax: 0,
    taxRate: 0,
    totalAmountPurchaseProduct: 0,
    discountedAmount: 0,
    stockQuantity: 0,
    unitPriceExchange: 0,
    amountNoTaxExchange: 0,
    amountTaxExchange: 0,
    totalAmountTaxExchange: 0
  }

  const getTotalAmount = () => {
    if (tableDetail) {
      setValue('totalAmountNoTax', sumValue(tableDetail, 'amountNoTax', 0))
      setValue('totalAmountTax', sumValue(tableDetail, 'amountTax', 0))
    }
  }

  useEffect(() => {
    getTotalAmount()
    if (tableDetail?.length > 0 && window.location.pathname === '/purchase-order') {
      setValue('purchaseOrderCode', tableDetail[0]?.purchaseOrderCode)
      setValue('purchaseOrderId', tableDetail[0]?.purchaseOrderId)
      setValue('vendorId', tableDetail[0]?.vendorId)
      setValue('vendorCode', tableDetail[0]?.vendorCode)
      setValue('vendorName', tableDetail[0]?.vendorName)
      setValue('vendorAddressId', tableDetail[0]?.vendorAddressId)
      setValue('currencyId', tableDetail[0]?.currencyId)
      setValue('currencyName', tableDetail[0]?.currencyName)
      setValue('currencyCode', tableDetail[0]?.currencyCode)
      setValue('exchangeRate', tableDetail[0]?.exchangeRate)
      setValue('calculation', tableDetail[0]?.calculation)
    }
  }, [tableDetail])

  const exchangeRate = watch('exchangeRate') ?? 1
  const calculation = watch('calculation')
  const getExchange = (value?: any) => {
    return calculateExchange(value, calculation, exchangeRate)
  }

  const onCellChange = (props: CellChangeArgs<any>, handleCallback: any) => {
    const { rowData, option, indexRow, field } = props
    const resetValue = () => {
      rowData.unitPrice = 0
      rowData.amountTax = 0
      rowData.amountNoTax = 0
      rowData.totalAmount = 0
      rowData.unitPriceExchange = 0
      rowData.amountTaxExchange = 0
      rowData.amountNoTaxExchange = 0
      rowData.totalAmountTaxExchange = 0
    }
    if (field === 'productCode') {
      rowData.productId = option.value
      rowData.productName = option.name
      rowData.productCode = option.code
      rowData.productImage = option.image
      rowData.unitPrice = option.price
      rowData.unitCode = option.unitCode
      rowData.unitType = option.unitType
      rowData.origin = option.origin
      rowData.stockQuantity = option.stockQuantity
      rowData.taxCategoryId = option.taxCategoryId
      const tax = optionTaxCategory?.find((a: any) => a.id === option?.taxCategoryId)
      rowData.taxRate = tax?.rate
      rowData.tax = tax?.label
      const unit = optionUnit?.find((x: any) => x.code === option.unitCode)
      rowData.unitId = unit?.id
      rowData.unitName = unit?.name
      rowData.unitRate = unit?.rate
      rowData.groupUnitId = unit?.groupUnitId
    }
    if (field === 'unitCode') {
      if (getValues('purchaseOrderCode') !== '') {
        resetValue()
      }
      rowData.unitName = option?.name
      rowData.unitId = option?.id
      rowData.unitRate = option?.rate
      rowData.unitCode = option.code
    }

    if (field === 'taxCategoryId') {
      rowData.taxRate = option?.rate ?? 0
      rowData.tax = option?.name ?? undefined
      rowData.taxCategoryId = option?.id ?? undefined
    }

    if (field === 'quantity' || field === 'unitPrice' || field === 'productCode' || field === 'taxCategoryId') {
      if (getValues('purchaseOrderCode') !== '') {
        let quantityRemaining = rowData.quantityOrder - rowData.actualQuantityReturned
        if (!isNullOrUndefined(rowData.id)) {
          quantityRemaining = quantityRemaining + rowData.initialQuantity
        }
        if (rowData.quantity > quantityRemaining) {
          rowData.quantity = 0
          return notificationError(connectString(t, ['Quantity', 'mustLessThanOrEqualTo', `${numericFormatted({ value: quantityRemaining, type: 'quantity' })}`]))
        }
      }

      const amountNoTax = roundCurrencyVND(getValues('currencyCode'), (rowData.quantity ?? 0) * (rowData.unitPrice ?? 0))
      const amountTax = roundCurrencyVND(getValues('currencyCode'), (rowData.taxRate ?? 0) * amountNoTax / 100)
      const totalAmount = amountTax + amountNoTax
      if (getValues('purchaseOrderCode') !== '') {
        //số tiền chi tiết đơn mua - đã giảm giá trước đó (gồm thuế)
        const amount = rowData.totalAmountPurchaseProduct - rowData.discountedAmount
        if (amount === 0) {

        }
        if (totalAmount > amount) {
          resetValue()
          return notificationError(connectString(t, ['totalAmountTaxDes', 'mustLessThanOrEqualTo', `${numericFormatted({ value: amount, type: 'overseaMoney' })}`]))
        }
      }
      rowData.amountTax = amountTax
      rowData.amountNoTax = amountNoTax
      rowData.totalAmount = totalAmount
      rowData.unitPriceExchange = getExchange(rowData.unitPrice)
      rowData.amountTaxExchange = getExchange(rowData.amountTax)
      rowData.amountNoTaxExchange = getExchange(rowData.amountNoTax)
      rowData.totalAmountTaxExchange = getExchange((rowData.amountTax + rowData.amountNoTax))
      //lấy lại thành tiền các trường trên thông tin chung
      getTotalAmount()
    }

    handleCallback(rowData, indexRow)
  }

  useEffect(() => {
    tableDetail.forEach((item: IFDataPurchaseDiscountProduct) => {
      item.unitPriceExchange = getExchange((item.unitPrice ?? 0))
      item.amountTaxExchange = getExchange(item.amountTax)
      item.amountNoTaxExchange = getExchange(item.amountNoTax)
      item.totalAmountTaxExchange = getExchange((item.amountTax + item.amountNoTax))
    })
    setTableDetail([...tableDetail])

  }, [watch('exchangeRate')])

  const setReferenceData = (data: any) => {
    //Tham chiếu (không lặp lại)
    const referenceData = data?.reduce((acc: any[], curr: IFDataPurchaseDiscountProduct) => {
      if (!acc.find((item: any) => item.purchaseOrderId === curr.purchaseOrderId)) {
        acc.push(curr)
      }
      return acc
    }, [])

    setValue('referenceData', referenceData)
    setValue('purchaseOrderCode', referenceData.map((x: any) => x.purchaseOrderCode).join(', '))
  }

  const onCellPaste = async (props: IOnPastedProps, handleCallback: any) => {
    const newdata: any[] = props.pasteData ?? []
    handleCallback(newdata)
  }

  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      setDeleteDetail((old: any) => [...old, { id: item.rowData?.id }])
      setTableDetail(tableDetail.filter((a: any) => a.rowId !== item.rowId))
      if (getValues('purchaseOrderCode') !== '') {
        const listPurchaseProductId = `${tableDetail.map((x: any) => `id!=${x.purchaseProductId}`).join(';')}`
        setValue('listPurchaseProductId', listPurchaseProductId)
        setReferenceData([...tableDetail])
      }
    }
  }

  const createInPO = (window.location.pathname === '/purchase-order')

  const handleImport = () => {
    handleModalImport()
  }

  const toolbarBottomItems: ToolbarItem[] = [
    { key: 'ADD', label: 'Add item', position: 'Bottom', align: 'left' },
    { key: 'INSERT_AFTER', label: 'Insert item after', position: 'Bottom', align: 'left' },
    { key: 'INSERT_BEFORE', label: 'Insert item before', position: 'Bottom', align: 'left' },
    { key: 'DUPLICATE', label: 'Duplicate',  position: 'Bottom', align: 'left' },
    { key: 'DELETE', label: 'Delete all item', position: 'Bottom', align: 'left' },
    { key: 'DELETE_ROWS', label: 'Delete 1 row', position: 'Bottom', align: 'left' },
    {
      template: () => !createInPO && (<Button color='outline-primary' onClick={handleImport} className='d-flex be-button btn btn-outline-primary'>
        <Icon.ImportFile fontSize={14} className='me-50' />
        {t('Import excel')}
      </Button>),
      align: 'right',
      position: 'Top'
    }
  ]

  const dataSourceChange = (val: any) => {
    setTableDetail(val)
  }

  return (
    <Fragment>
      <GridComponent
        id={'dataCEE'}
        key={'dataCEE'}
        dataSource={tableDetail}
        summary={true}
        minHeight={400}
        onDataChange={dataSourceChange}
        defaultValue={defaultValue}
        toolbarItems={toolbarBottomItems}
        columns={headerColumns ?? []}
        commandClick={commandClick}
        onCellChange={onCellChange}
        onCellPaste={{
          onPasted: onCellPaste
        }}
        allowResizing
        t={t}
        format={{
          decimalSeparator: configNumber.decimalSeparatorDisplay,
          thousandSeparator: configNumber.thousandSeparatorDisplay,
          decimalScale: typeDecimal('quantity')
        }}
        editAble={!disableAdd}
        showEmptyText={false}
      />
      {/* <ModalImportComponent 
        setdataimport={setdataimport} openModalImport={openModalImport} setOpenModalImport={setOpenModalImport} 
      /> */}
    </Fragment>
  )
}

export default TabContractDetail