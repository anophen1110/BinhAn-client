import { Dispatch, Fragment, SetStateAction, useEffect, useState } from 'react'
import { useProduct } from '@src/redux/pim/hook/product'
import { isObjEmpty, lang, localeLanguage } from '@src/utility/Utils'
import { useTranslation } from 'react-i18next'
import { ICommandSettings } from 'be-table-template'
import { UseFormGetValues, UseFormSetValue, UseFormWatch } from 'react-hook-form'
import { GridComponent } from 'es-grid-template'
import { CellChangeArgs, ContextMenuItem, IOnPastedProps } from 'es-grid-template/lib/grid-component/type'
import { IFDataRequestQuoteDetail } from '@src/domain/models/IRequestAQuoteDetail'
import { IFDataRequestQuote } from '@src/domain/models/IRequestAQuote'
import { useSelector } from 'react-redux'
import api from '@src/infra/api'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { renderColumnsDetail } from '../columns'
import { getListCurrency, getOptionEmployee, getOptionProduct, getOptionProductCustomer, getOptionTax, getOptionUnit, getOptionVendor } from '@src/views/shared-modal/function/getData'
import { cellChangeCurrency, cellChangeProduct, onPastedTable2 } from '@src/views/shared-modal/function/anmi'
import SidebarSupplierPrice from '../modal/sidebar-supplier-pricee'

export interface IFPropsDetail {
  openModal: any
  data: IFDataRequestQuoteDetail[]
  watch: UseFormWatch<IFDataRequestQuote>
  setValue: UseFormSetValue<IFDataRequestQuote>
  getValues: UseFormGetValues<IFDataRequestQuote>,
  setData: Dispatch<SetStateAction<IFDataRequestQuoteDetail[]>>
  handleModal: any
  typeModal: any
  optionOrigin: any[]
  optionManufacturer: any[]
  defaultValue: IFDataRequestQuoteDetail
  validate: any
}

const TableDetail = (props: IFPropsDetail) => {
  const {
    openModal,
    data,
    getValues,
    setData,
    defaultValue,
    typeModal,
    watch,
    handleModal,
    optionManufacturer,
    optionOrigin,
    validate,
    setValue
  } = props
  const { t } = useTranslation()
  const { getProductPagingCompareApi, getProductByIdApi } = useProduct()

  const config = useSelector((state: any) => state.menu?.configNumber)
  const configNumber = JSON.parse(config.value)
  const [optionProduct, setOptionProduct] = useState<any[]>([])
  const [optionObject, setOptionObject] = useState<any[]>([])
  const [optionEmployee, setOptionEmployee] = useState<any[]>([])
  const [optionUnit, setOptionUnit] = useState<any[]>([])
  const [optionCurrency, setListCurrency] = useState<any>([])
  const [optionMaterial, setOptionMaterial] = useState<any[]>([])
  const [optionTax, setOptiontax] = useState<any[]>([])
  const [selectedItem, setSelectedItem] = useState<any>({})

  const headerColumns = renderColumnsDetail({
    optionProduct,
    optionOrigin,
    optionCurrency,
    optionMaterial,
    optionTax,
    optionManufacturer,
    optionUnit,
    optionEmployee,
    optionObject,
    typeModal
  })

  useEffect(() => {
    if (openModal.modal) {
      getOptionVendor(setOptionObject)
      getOptionEmployee(setOptionEmployee)
      getOptionUnit(setOptionUnit, t)
      getListCurrency(setListCurrency, t)
      getOptionProduct(setOptionMaterial, t)
      getOptionTax(setOptiontax)
    }
  }, [openModal])

  const commandSettings: ICommandSettings = {
    client: true,
    confirmDialog: true
  }

  const commandClick = (val: any) => {
    if (val.id === 'DELETE') {
      setData(val.rows)
    } else if (val.id === 'PLUS') {
      setSelectedItem(val.rowData)
      handleModal('modalSidebar')
    }
  }

  const toolbarBottomItems: any[] = [
    { key: 'ADD', title: 'Add item', position: 'Bottom', align: 'left' },
    { key: 'INSERT_AFTER', title: 'Insert item after', position: 'Bottom', align: 'left' },
    { key: 'INSERT_BEFORE', title: 'Insert item before', position: 'Bottom', align: 'left' },
    { key: 'DUPLICATE', title: 'Duplicate', position: 'Bottom', align: 'left' },
    { key: 'INSERT_CHILDREN', title: 'Insert children', position: 'Bottom' },
    { key: 'DELETE', title: 'Delete all item', position: 'Bottom', align: 'left' }
  ]

  const dataSourceChange = (val: any) => {
    setData(val)
  }

  const isChangeRow = (field: string, arr: string[]) => {
    return arr.includes(field) || field === '' as keyof any
  }

  const setDataItemDetail = (item: IFDataRequestQuoteDetail, index: number, field: string) => {
    data[index] = item

    //tính đơn giá quy đổi
    const arrChange_unitPrice = ['exchangeRateBuy', 'unitPrice', 'currencyBuy']
    if (isChangeRow(field, arrChange_unitPrice) && field !== '') {
      item.unitPriceQd = (item.unitPrice ?? 0) * (item.exchangeRateBuy ?? 1)
    }
    // tiền thuế NK
    const arrChange_amountTaxImport = ['taxImport', 'unitPriceQd', 'amountTransport', ...arrChange_unitPrice]
    if (isChangeRow(field, arrChange_amountTaxImport) && field !== '') {
      item.amountTaxImport = ((item.unitPriceQd ?? 0) + (item.amountTransport ?? 0)) * ((item.taxImport ?? 0) / 100)
    }
    // đơn giá sau thuế NK
    const arrChange_unitPriceImport = ['amountTransport', 'unitPriceImport', 'amountTaxImport', ...arrChange_amountTaxImport]
    if (isChangeRow(field, arrChange_unitPriceImport) && field !== '') {
      item.unitPriceImport = (item.unitPriceQd ?? 0) + (item.amountTransport ?? 0) + (item.amountTaxImport ?? 0)
    }
    //Đơn giá về kho ASG
    const arrChange_unitPriceWarehouse = ['unitPriceImport', 'totalAmountShip', 'amountShip', 'consignmentFee', 'totalConsignmentFee', 'impCustomsFee', ...arrChange_unitPriceImport]
    if (isChangeRow(field, arrChange_unitPriceWarehouse) && field !== '') {
      item.unitPriceWarehouse = 
        (item.unitPriceImport ?? 0) + 
        (item.impCustomsFee ?? 0) + 
        ((item.totalAmountShip ?? 0) / (item.quantity ?? 0)) +  // CP VC của 1 PCS
        ((item.totalConsignmentFee ?? 0) / (item.quantity ?? 0))  // phí hàng ủy thác
    }
    // thành tiền đến kho ASG
    const arrChange_amountWarehouse = ['unitPriceWarehouse', 'quantity', ...arrChange_unitPriceWarehouse]
    if (isChangeRow(field, arrChange_amountWarehouse) && field !== '') {
      item.amountWarehouse = (item.unitPriceWarehouse ?? 0) * (item.quantity ?? 0)
    }
    //tiền thuế VAT
    const arrChange_amountTax = ['amountWarehouse', 'taxRate', ...arrChange_amountWarehouse]
    if (isChangeRow(field, arrChange_amountTax) && field !== '') {
      item.amountTax = (item.amountWarehouse ?? 0) * ((item.taxRate ?? 0) / 100)
    }
    //thành tiền cuối cùng
    const arrChange_amount = ['amountTax', ...arrChange_amountTax]
    if (isChangeRow(field, arrChange_amount) && field !== '') {
      item.amount = (item.amountWarehouse ?? 0) + (item.amountTax ?? 0)
    }
    // tính CP VC của 1 PCS
    item.amountShip = (item.totalAmountShip ?? 0) / (item.quantity ?? 0)
    item.consignmentFee = (item.totalConsignmentFee ?? 0) / (item.quantity ?? 0)
  }

  const changeCurrencyBuy = async (item: IFDataRequestQuoteDetail, value: any, handleCallback: any, indexRow: number) => {
    item.currencyName = value?.label
    const rs = await api.exchangeRateApi.getlistToApi({
      $currency: item.currencyBuy, $currencyTo: 'VND'
    }).then((result: any) => {
      return result
    }).catch((ex: any) => { console.log(ex) })
    item.exchangeRateBuy = rs?.rate ?? 1
    item.currencyBuy = value?.value
    item.currencyNameBuy = value?.label
    item.calculationBuy = value?.calculation
    item.unitPriceQd = (item.unitPrice ?? 0) * (item.exchangeRateBuy ?? 1)
    handleCallback(item, indexRow)
  }

  const changeKey = [
    'unitType', 'unitCode', 'unitName', 'quantity', 'moq',
    'isMoq', 'origin', 'vendorCode', 'vendorName', 'employeeIdPo', 'employeeNamePo', 'currency', 'currencyName', 'calculation', 'exchangeRate', 'currencyBuy', 'currencyNameBuy', 'calculationBuy', 'exchangeRateBuy', 'unitPriceBuy', 'ratio', 'rateTransfer', 'costTransfer', 'taxImport', 'taxSpecial',
    'taxProtection', 'taxOther1', 'taxOther2', 'unitPrice', 'totalAmount', 'totalAmountQd', 'customerName', 'formCode', 'formName', 'employeeNameSo', 'effectDate', 'ttoCode', 'ttoName', 'desiredDeliveryDate',
    'actualDeliveryDate', 'confirmDate', 'completeDate', 'note', 'status', 'text1', 'amountTax', 'taxRate', 'amountTransport',
    'amountWarehouse', 'amountShip', 'totalAmountShip', 'amountTaxImport', 'unitPriceImport', 'impCustomsFee', 'consignmentFee', 'totalConsignmentFee', 'unitPriceWarehouse', 'sendPrice', 'unitPriceQd', 'unitPriceTarget',
    'number1', 'description', 'isActive', 'isDelete', 'modifiedDate', 'modifiedBy'
  ]

  const onCellChange = async (props: CellChangeArgs<any>, handleCallback: any) => {
    const { rowData, option: value, indexRow, field } = props
    const item: IFDataRequestQuoteDetail = rowData
    if (field === 'productCode') {
      if (value?.searchTextAsValue) {
        handleCallback(item, indexRow)
        return
      }
      item.productName = value?.customerProductName
      item.productId = value?.id
      item.productIdInternal = value?.productId
      item.productCodeInternal = value?.code
      item.productNameInternal = value?.name
      if (!isNullOrUndefined(value?.productId)) {
        const rs = await getProductByIdApi(value?.productId).then((result: any) => {
          return result
        })
          .catch((ex: any) => {
            console.log(ex)
          })
        item.unitType = rs?.unitType
        item.unitCode = rs?.unitCode
        item.unitName = rs?.unitName
        item.typeOfGoodId = rs?.typeOfGoodId
      } else {
        item.unitType = undefined
        item.unitCode = undefined
        item.unitName = undefined
        item.typeOfGoodId = undefined
      }
    }

    if (field === 'unitCode') {
      item.unitName = value?.label
    }
    if (field === 'typeCode') {
      item.typeName = value?.label
    }
    if (field === 'originId') {
      item.origin = value?.label
    }
    if (field === 'taxRate') {
      item.taxRate = value?.rate
    }

    if (field === 'vendorCode') {
      item.vendorName = value?.name
    }
    if (field === 'employeeIdPo') {
      item.employeeCodePo = value?.code
      item.userIdPo = value?.userId
      item.employeeNamePo = value?.name
    }

    if (field === 'materialId') {
      item.material = value?.label
    }
    if (field === 'manufacturerId') {
      item.manufacturerName = value?.label
    }
    if (field === 'currency') {
      cellChangeCurrency(item, value, handleCallback, indexRow)
    }
    if (field === 'currencyBuy') {
      changeCurrencyBuy(item, value, handleCallback, indexRow)
    }
    if (field === 'productCodeInternal') {
      if (value?.searchTextAsValue) {
        handleCallback(item, indexRow)
        return
      }
      cellChangeProduct(item, value)
    }
    item.totalAmount = (item.quantity ?? 0) * (item.unitPrice ?? 0)
    item.totalAmountQd = (item.totalAmount ?? 0) * (item.exchangeRate ?? 1)

    //thay đổi những cột liên quan 
    if (field && isChangeRow(field, changeKey)) {
      setDataItemDetail(item, indexRow, field)
      handleCallback(item, indexRow)
    }

    handleCallback(item, indexRow)
  }

  const contextMenu: ContextMenuItem[] = [{ key: 'INSERT_CHILDREN', label: t('Insert children') }]

  const onCellPaste = async (props: IOnPastedProps, handleCallback: any) => {
    const newdata: IFDataRequestQuoteDetail[] = await onPastedTable2(props, {
      optionUnit: optionUnit ?? [],
      getProductPagingCompareApi,
      headerColumns,
      optionEmployee
    })

    await Promise.all(
      newdata.map(async (row, indexRow) => {
      // chỉ xử lý khi có paste currencyBuy
        if (props.pastedColumns.includes('currencyBuy')) {
          const option = optionCurrency.find(
            (c: any) => c.key === row.currencyBuy
          )
          if (option) {
            await changeCurrencyBuy(
              row,
              {
                value: option.key,
                label: option.label,
                calculation: option.calculation
              },
              () => {}, // 👈 mock handleCallback
              indexRow
            )
          }
        }
        // tính lại các field liên quan
        setDataItemDetail(row, indexRow, 'currencyBuy')
      })
    )
    handleCallback([...newdata])
  }


  const onCellClick = async (props: any) => {
    if (props.field === 'productCode') {
      getOptionProductCustomer(setOptionProduct, undefined)
    }
  }

  return (
    <Fragment>
      <GridComponent
        id={'RequestQuoteDetail'}
        dataSource={data}
        summary={true}
        minHeight={400}
        editAble={!(typeModal === 'View')}
        onDataChange={dataSourceChange}
        commandClick={commandClick}
        onCellChange={onCellChange}
        defaultValue={defaultValue}
        toolbarItems={toolbarBottomItems}
        columns={headerColumns}
        showToolbar={false}
        t={t}
        onCellClick={onCellClick}
        allowResizing
        onCellPaste={{
          onPasted: onCellPaste
        }}
        rowClassName={(props: any) => {
          if (props.status === 5) {
            return 'text-primary fw-bold'
          } else {
            return ''
          }
        }}
        commandSettings={commandSettings}
        format={{
          decimalSeparator: configNumber.decimalSeparatorDisplay,
          thousandSeparator: ','
        }}
        contextMenuItems={contextMenu}
        showDefaultContext={false}
        expandable={{
          expandIconColumnIndex: 2 // đặt vị trí icon group
        }}
        validate={validate}
        lang={lang}
        locale={localeLanguage?.gridTable?.table}
      />
      {!isObjEmpty(selectedItem) && <SidebarSupplierPrice
        parent={selectedItem}
        openModal={openModal.modalSidebar}
        handleModal={handleModal}
        optionVendor={optionObject}
        optionCurrency={optionCurrency}
        setValue={setValue}
        watch={watch}
        getValues={getValues}
        setData={setData}
        dataDetail={data}
        setDataItemDetail={setDataItemDetail}
      />}
    </Fragment>
  )
}

export default TableDetail