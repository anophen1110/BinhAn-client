import { Fragment, useContext, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { IFDataReturnOrderProduct } from '@src/domain/models/IReturnOrderProduct'
import { notificationError } from '@components/notifications'
import { useProduct } from '@src/redux/pim/hook/product'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { connectString } from '@src/utility/context/map-object'
import { sumValue } from '@src/utility/hooks/sumValue'
import { Button } from 'reactstrap'
import * as Icon from 'becoxy-icons'
import { ReturnContext } from '../useContext'
import { roundCurrencyVND } from '@src/utility/hooks/roundCurrencyVND'
import { getProductPagingData } from '@src/views/shared-modal/function/getData'
import { loadOptionProduct } from '@src/views/shared-modal/function/loadOption'
import { calculateExchange, configNumber, numericFormatted, typeDecimal } from '@src/utility/Utils'
import { GridComponent } from 'es-grid-template'
import { CellChangeArgs, IOnPastedProps, ToolbarItem } from 'es-grid-template/lib/grid-component/type'
import { renderColumnsDetail } from '../columns'

const TabContractDetail = (props: any) => {
  const {
    handleModalImport
  } = useContext(ReturnContext)
  const { t } = useTranslation()
  const {
    watch,
    getValues,
    setValue,
    openModal,
    tableDetail,
    setTableDetail,
    optionReasonReturn,
    optionTaxCategory,
    optionUnit,
    windowSize
  } = props
  const { getProductPagingApi } = useProduct()

  const [optionProduct, setOptionProduct] = useState<any[]>([])
  const disableAdd = getValues('orderCode') !== ''
  const headerColumns = renderColumnsDetail({
    optionProduct,
    loadOptionProduct,
    getProductPagingApi,
    windowSize,
    getValues,
    optionUnit,
    watch,
    optionTaxCategory,
    optionReasonReturn
  })

  useEffect(() => {
    if (openModal.modal === true && (getValues('orderCode') === '' || isNullOrUndefined(getValues('orderCode')))) {
      getProductPagingData(t, getProductPagingApi, setOptionProduct)
    }

  }, [openModal.modal, watch('orderCode')])

  const defaultValue: IFDataReturnOrderProduct = {
    productId: undefined,
    productCode: '',
    productName: '',
    quantity: 0,
    quantityReturn: 0,
    initialQuantityReturn: 0,
    quantityReturned: 0,
    totalAmount: 0,
    unitPrice: 0,
    amountNoTax: 0,
    amountTax: 0,
    stockQuantity: 0,
    unitPriceExchange: 0,
    amountNoTaxExchange: 0,
    amountTaxExchange: 0,
    totalAmountTaxExchange: 0
    // unitRatePo: 1,
    // unitRate: 1
  }

  const getTotalAmount = () => {
    if (tableDetail) {
      setValue('totalAmountNoTax', sumValue(tableDetail, 'amountNoTax', 0))
      setValue('totalAmountTax', sumValue(tableDetail, 'amountTax', 0))
    }
  }

  useEffect(() => {
    getTotalAmount()
    if (tableDetail.length === 0 && getValues('orderCode') !== '') {
      setValue('listPurchaseProductId', '')
    }
  }, [tableDetail])

  const exchangeRate = watch('exchangeRate') ?? 1
  const calculation = watch('calculation')
  const getExchange = (value?: any) => {
    return calculateExchange(value, calculation, exchangeRate)
  }

  const checkAndRemoveDecimal = (number: number): number => {
    // Kiểm tra xem số có phải là số thập phân không
    if (Number.isInteger(number)) {
      return number
    } else {
      // Nếu là số thập phân, bỏ phần thập phân
      return Math.trunc(number)
    }
  }

  const getUnitRate = (unitCode?: string): number => {
    if (unitCode) {
      const unit = optionUnit.find((x: any) => x.code === unitCode)
      return Number(unit?.rate) ?? 1
    }
    return 1
  }

  const onCellChange = (props: CellChangeArgs<any>, handleCallback: any) => {
    const { rowData, option, indexRow, field } = props
    const validateConvertedQuantity = () => {
      //Tỷ lệ so với đơn vị tính chính
      const unitRate = getUnitRate(rowData.unitCode)
      const unitRatePo = getUnitRate(rowData.unitCodePo)
      rowData.unitRate = unitRate
      rowData.unitRatePo = unitRatePo

      //Quy đổi số lượng theo đơn vị tính đơn trả
      let convertedQuantityRemaining = ((rowData.quantity ?? 0) - (rowData.quantityReturned ?? 0)) * unitRatePo / unitRate
      if (!isNullOrUndefined(rowData.id)) {
        convertedQuantityRemaining = (((rowData.quantity ?? 0) - (rowData.quantityReturned ?? 0)) + (rowData.initialQuantityReturn * unitRate / unitRatePo)) * unitRatePo / unitRate
        // Trường hợp khi sửa đơn vị tính khác đơn vị tính ban đầu và khác đơn vị tính sản phẩm đơn mua
        if (rowData.unitCode !== rowData.initialUnitCode) {
          const initialUnitRate = getUnitRate(rowData.initialUnitCode)
          convertedQuantityRemaining = (((rowData.quantity ?? 0) - (rowData.quantityReturned ?? 0)) + (rowData.initialQuantityReturn * initialUnitRate / unitRatePo)) * unitRatePo / unitRate
        }
      }
      const removeDecimalQuantityRemaining = checkAndRemoveDecimal(convertedQuantityRemaining)
      if (rowData.quantityReturn > removeDecimalQuantityRemaining) {
        rowData.quantityReturn = 0
        if (removeDecimalQuantityRemaining === 0) {
          return notificationError(t('The quantity is not enough compared to the unit'))
        }
        return notificationError(connectString(t, ['quantityReturn', 'mustLessThanOrEqualTo', `${numericFormatted({value: removeDecimalQuantityRemaining, type: 'quantity'})}`]))
      }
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
      rowData.unitPrice = (rowData.unitPricePo ?? 0) / getUnitRate(rowData.unitCodePo) * getUnitRate(rowData.unitCode)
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

    if (field === 'reasonReturnId') {
      rowData.reasonReturnName = option?.label
    }

    if (field === 'quantityReturn' || field === 'unitPrice' || field === 'productCode' || field === 'tax' || field === 'unitCode') {
      if (getValues('orderCode') !== '') {
        if (rowData.unitCode !== rowData.unitCodePo || (!isNullOrUndefined(rowData.initialUnitCode) && rowData.unitCode !== rowData.initialUnitCode)) {
          validateConvertedQuantity()
        } else {
          let quantityRemaining = rowData.quantity - (rowData.quantityReturned ?? 0)
          if (!isNullOrUndefined(rowData.id)) {
            quantityRemaining = rowData.quantity - (rowData.quantityReturned ?? 0) + rowData.initialQuantityReturn
          }
          if (rowData.quantityReturn > quantityRemaining) {
            rowData.quantityReturn = 0
            return notificationError(connectString(t, ['quantityReturn', 'mustLessThanOrEqualTo', `${numericFormatted({value: quantityRemaining, type: 'quantity'})}`]))
          }
        }
      }

      const amountNoTax = roundCurrencyVND(getValues('currencyCode'), (rowData.quantityReturn ?? 0) * (rowData.unitPrice ?? 0))
      const amountTax = roundCurrencyVND(getValues('currencyCode'), (rowData.taxRate ?? 0) * (amountNoTax) / 100)
      rowData.amountTax = amountTax
      rowData.amountNoTax = amountNoTax
      rowData.totalAmount = amountTax + amountNoTax
      rowData.unitPriceExchange = getExchange((rowData.unitPrice ?? 0))
      rowData.amountTaxExchange = getExchange(rowData.amountTax)
      rowData.amountNoTaxExchange = getExchange(rowData.amountNoTax)
      rowData.totalAmountTaxExchange = getExchange((rowData.amountTax + rowData.amountNoTax))
      //lấy lại thành tiền các trường trên thông tin chung
      getTotalAmount()
    }

    handleCallback(rowData, indexRow)
  }

  useEffect(() => {
    tableDetail.forEach((item: IFDataReturnOrderProduct) => {
      item.unitPriceExchange = getExchange((item.unitPrice ?? 0))
      item.amountTaxExchange = getExchange((item.amountTax ?? 0))
      item.amountNoTaxExchange = getExchange((item.amountNoTax ?? 0))
      item.totalAmountTaxExchange = getExchange((item.amountTax + item.amountNoTax))
    })
    setTableDetail([...tableDetail])

  }, [watch('exchangeRate')])

  const onCellPaste = async (props: IOnPastedProps, handleCallback: any) => {
    const newdata: any[] = props.pasteData ?? []
    handleCallback(newdata)
  }

  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      setTableDetail(tableDetail.filter((a:any) => a.rowId !== item.rowId))
      if (getValues('orderCode') !== '') {
        const listPurchaseProductId = `${tableDetail.map((x: any) => `id!=${x.purchaseProductId}`).join(';')}`
        setValue('listPurchaseProductId', listPurchaseProductId)

        //Tham chiếu (không lặp lại)
        const referenceData = tableDetail?.reduce((acc: any[], curr: IFDataReturnOrderProduct) => {
          if (!acc.find((item: any) => item.purchaseOrderId === curr.purchaseOrderId)) {
            acc.push(curr)
          }
          return acc
        }, [])

        setValue('referenceData', referenceData)
        setValue('orderCode', referenceData.map((x: any) => x.purchaseOrderCode).join(', '))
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
    </Fragment>
  )
}

export default TabContractDetail