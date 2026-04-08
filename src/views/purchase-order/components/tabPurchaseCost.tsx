import { Fragment, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { configNumber, getCurrentOrganizationId, numberConvertRate, roundExchangeMoney, roundOversea, typeDecimal } from '@src/utility/Utils'
import { UseFormGetValues, UseFormSetValue, UseFormWatch } from 'react-hook-form'
import { IFDataPurchaseOrder, IPurchaseCost } from '@src/domain/models/IPurchaseOrder'
import { defaultValuePurchaseCost } from '../function/modal'
import { isStringNullOrEmpty } from '@src/utility/hooks/isNullOrUndefined'
import { renderColumnsPurchaseCost } from '../columns'
import { CellChangeArgs } from 'es-grid-template/lib/grid-component/type'
import { GridComponent } from 'es-grid-template'
import { getProductPagingData } from '@src/views/shared-modal/function/getData'
import { useProduct } from '@src/redux/pim/hook/product'
import { IOnPastedProps } from 'be-table-template'
import { onPastedTable } from '@src/views/shared-modal/function/anmi'

interface IProp {
  setValue: UseFormSetValue<IFDataPurchaseOrder>
  getValues: UseFormGetValues<IFDataPurchaseOrder>
  watch: UseFormWatch<IFDataPurchaseOrder>
  optionTaxCategory: any[]
  optionVendor: any[]
  optionCurrency: any[]
  typeModal: string
  openModalPO: any
}
const TabPurchaseCost = (propData: IProp) => {
  const { getValues, setValue, watch, optionTaxCategory, optionVendor, optionCurrency, typeModal, openModalPO } = propData
  const { t } = useTranslation()
  const { getProductPagingApi } = useProduct()
  const optionCustomsDeclarationNumber: any[] = watch('listReceiptGoods').filter(a => !isStringNullOrEmpty(a.code))
  const [typePayment, setTypePayment] = useState<any[]>([])
  useEffect(() => {
    if (openModalPO.modal === true) {
      getProductPagingData(t, getProductPagingApi, setTypePayment, {
        filter: `deleted==false;status==1;productTypeName==Dịch vụ;organizationId==${getCurrentOrganizationId()}`
      })
    }
  }, [openModalPO.modal])

  const nhapKhau = watch('purchaseForm') !== 0

  const headerColumns = renderColumnsPurchaseCost({
    optionTaxCategory,
    optionVendor,
    optionCustomsDeclarationNumber,
    optionCurrency,
    nhapKhau,
    typePayment,
    typeModal
  })

  const getExchange = (value: number, calculation: string, exchangeRate: number) => {
    return numberConvertRate(value, calculation, exchangeRate, false, typeDecimal('exchangeMoney'))
  }

  const valueCalculation = (row: IPurchaseCost, field: keyof IPurchaseCost) => {
    //tính  tỷ giá
    if (field === 'currencyCode') {
      const option = optionCurrency.find(
        c => c.key === row.currencyCode
      )
      if (option) {
        if (option.key === 'VND') {
          row.exchangeRate = 1
          row.calculation = '*'
        } else {
          row.exchangeRate = option.rate
          row.calculation = option.calculation
        }
      }
    }
    //tính  Chi phí quy đổi
    if (field === 'amountCost' || field === 'currencyCode' || field === 'exchangeRate') {
      row.amountCostQd = getExchange(row.amountCost, row.calculation, row.exchangeRate)
    }

    if (field === 'taxId' || field === 'amountCost' || field === 'currencyCode' || field === 'exchangeRate' || field === 'amountTax') {
      let amount: number = 0
      if (nhapKhau) {
        amount = roundExchangeMoney(row.amountCostQd * (row.taxRate ?? 0) / 100)
      } else {
        console.log(row.taxRate)
        amount = roundOversea(row.amountCost * (row.taxRate ?? 0) / 100)
      }
      
      row.amountTax = field === 'amountTax' ? row.amountTax : amount
    }

  }

  const onCellChange = (props: CellChangeArgs<IPurchaseCost>, handleCallback: any) => {
    
    const item: IPurchaseCost = props.rowData
    const { indexRow, field, value, option } = props

    if (field === 'costId') {
      item.costCode = option?.code
      item.costName = option?.name
    }

    if (field === 'currencyCode') {
      if (option.key === 'VND') {
        item.exchangeRate = 1
        item.calculation = '*'
      } else {
        item.exchangeRate = option?.rate
        item.calculation = option?.calculation
      }
    }
    if (field === 'amountCost' || field === 'currencyCode' || field === 'exchangeRate') {
      item.amountCostQd = getExchange(item.amountCost, item.calculation, item.exchangeRate)
    }
    if (field === 'taxId') {
      item.taxRate = option?.rate
      item.tax = option?.name
      item.taxId = option?.id
    }
    if (field === 'taxId' || field === 'amountCost' || field === 'currencyCode' || field === 'exchangeRate' || field === 'amountTax') {
      let amount: number = 0
      if (nhapKhau) {
        amount = roundExchangeMoney(item.amountCostQd * (item.taxRate ?? 0) / 100)
      } else {
        amount = roundOversea(item.amountCost * (item.taxRate ?? 0) / 100)
      }
      item.amountTax = field === 'amountTax' ? value : amount
    }
    if (field === 'serviceProviderCode' || field === 'serviceProviderCode1') {
      item.serviceProviderCode1 = option?.code
      item.serviceProviderCode = option?.code
      item.serviceProviderId = option?.id
      item.serviceProviderName = option?.name
    }
    if (field === 'shippingUnitCode' || field === 'shippingUnitCode1') {
      item.shippingUnitCode1 = option?.code
      item.shippingUnitCode = option?.code
      item.shippingUnitId = option?.id
      item.shippingUnitName = option?.name
    }
    if (field === 'customsDeclarationNumber') {
      item.billOfLadingNumber = option?.billOfLadingNumber
    }

    setTimeout(() => {
      handleCallback(item, indexRow)
    }, 100)
  }
  useEffect(() => {
    const r = getValues('listPurchaseCost').map(a => {
      if (watch('purchaseForm') === 0) {
        a.currencyCode = 'VND'
        a.exchangeRate = 1
        a.calculation = '*'
        a.customsDeclarationNumber = undefined
        a.billOfLadingNumber = undefined
        a.amountTax = roundOversea(a.amountCost * (a.taxRate ?? 0) / 100)
        a.amountCostQd = getExchange(a.amountCost, a.calculation, a.exchangeRate)
      } else {
        a.amountTax = roundExchangeMoney(a.amountCostQd * (a.taxRate ?? 0) / 100)
      }
      return a
    })
    setValue('listPurchaseCost', r)
  }, [watch('purchaseForm')])

  const toolbarBottomItems: any[] = [
    { key: 'ADD', title: 'Add item', position: 'Bottom', align: 'left' },
    { key: 'INSERT_AFTER', title: 'Insert item after', position: 'Bottom', align: 'left' },
    { key: 'INSERT_BEFORE', title: 'Insert item before', position: 'Bottom', align: 'left' },
    { key: 'DUPLICATE', title: 'Duplicate', position: 'Bottom', align: 'left' },
    { key: 'DELETE', title: 'Delete all item', position: 'Bottom', align: 'left' }
  ]

  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      setValue('listPurchaseCost', item?.rows)
    }
  }

  const dataSourceChange = (val: any) => {
    setValue('listPurchaseCost', val)
  }
  const onCellPaste = async (props: IOnPastedProps, handleCallback: any) => {

    const newdata: any[] = await onPastedTable(props, { 
      headerColumns,
      optionTax: optionTaxCategory,
      optionTaxCategory
    })
    console.log(newdata)
    
    const _: any[] = await newdata.map((a: any) => {
      props.pastedColumns.forEach(b => {
        valueCalculation(a, b as keyof IPurchaseCost)
      })
      return a
    })
    handleCallback(_)
  }

  return (
    <Fragment>
      <div className='mt-50'>
        <GridComponent
          key={'dataCEE'}
          minHeight={400}
          dataSource={watch('listPurchaseCost')}
          showToolbar={false}
          summary
          onDataChange={dataSourceChange}
          onCellChange={onCellChange}
          onCellPaste={{
            onPasted: onCellPaste
          }}
          commandClick={commandClick}
          defaultValue={defaultValuePurchaseCost}
          columns={headerColumns ?? []}
          allowResizing
          t={t}
          toolbarItems={toolbarBottomItems}
          format={{
            decimalSeparator: configNumber.decimalSeparatorDisplay,
            thousandSeparator: configNumber.thousandSeparatorDisplay,
            decimalScale: typeDecimal('quantity')
          }}
          editAble={typeModal === 'Add' || typeModal === 'Edit' || typeModal === 'Duplicate' || typeModal === 'UpdatePurchaseCost'}
          showEmptyText={false}
        />
      </div >
    </Fragment>
  )
}

export default TabPurchaseCost