import { Dispatch, Fragment, SetStateAction, useContext, useEffect, useState } from 'react'
import { useProduct } from '@src/redux/pim/hook/product'
import { useTranslation } from 'react-i18next'
import { Control, FieldErrors, UseFormGetValues, UseFormSetValue, UseFormWatch } from 'react-hook-form'
import { IContext, PurchaseContractContext } from '../useContext'
import { IFDataPurchaseContractDetail } from '@src/domain/models/IPurchaseContractDetail'
import { IFDataPurchaseContract } from '@src/domain/models/IPurchaseContract'
import { sumValue } from '@src/utility/hooks/sumValue'
import ModalDiscount from '@src/views/shared-modal/modalAllocation/modal-discount'
import { loadOptionProduct } from '@src/views/shared-modal/function/loadOption'
import { roundCurrencyVND } from '@src/utility/hooks/roundCurrencyVND'
import ModalImportComponent from '../sub-modal/modal-import-excel'
import { calculateExchange, configNumber, renderLink, roundExchangeMoney, roundQuantity, typeDecimal } from '@src/utility/Utils'
import { generateUUID, isNullOrUndefined, notificationError } from 'react-table-edit'
import { widthColumnProduct } from '@src/utility/tableTemplate'
import { GridComponent } from 'es-grid-template'
import { CellChangeArgs, IOnPastedProps } from 'es-grid-template/lib/grid-component/type'
import { renderColumnsDetail } from '../columns'
import { useUnit } from '@src/redux/pim/hook/unit'
import { Button } from 'reactstrap'
import * as Icon from 'becoxy-icons'
import { IFDataUnit } from '@src/domain/models/IUnit'
import { IFDataTaxCategory } from '@src/domain/models/ITaxCategory'
import { getDataManufacturer, getDataProductSpecialKind, getOptionsObject, getPimProductOriginData, getProductPagingData, getProductSOnumberCbx, getSaleOrderDetail, getSaleOrderSOCbx } from '@src/views/shared-modal/function/getData'
import { IFDataCountry } from '@src/domain/models/ICountry'
import { userSubject } from '@src/configs/acl/ability'
import { handleOnChangeTable2, onPastedTable } from '@src/views/shared-modal/function/anmi'
import { isNumberEmptyOrZero, isStringNullOrEmpty } from '@src/utility/hooks/isNullOrUndefined'
import ModalAttachFile from '@src/views/shared-modal/component/modal-attach-files'

export interface IFPropsDetail {
  control: Control<IFDataPurchaseContract>
  errors: FieldErrors<IFDataPurchaseContract>
  watch: UseFormWatch<IFDataPurchaseContract>
  getValues: UseFormGetValues<IFDataPurchaseContract>
  typeModal: any,
  optionCountry: any[]
  setValue: UseFormSetValue<IFDataPurchaseContract>
  data: IFDataPurchaseContractDetail[]
  setData: Dispatch<SetStateAction<IFDataPurchaseContractDetail[]>>
  dataRefe: any[],
  validate: any
  valueCalculation: any
  optionProductNameInternal: any[]
  setOptionProductNameInternal: Dispatch<SetStateAction<any[]>>
}

const TabDetail = (props: IFPropsDetail) => {
  const { t } = useTranslation()
  const {
    control,
    watch,
    getValues,
    typeModal,
    setValue,
    data,
    setData,
    valueCalculation,
    optionProductNameInternal,
    validate
  } = props
  const {
    openModalHD,
    windowSize,
    optionTaxCategory
  } = useContext<IContext>(PurchaseContractContext)
  const { getUnitPagingApi } = useUnit()
  const { getProductPagingApi, getProductPagingCompareApi } = useProduct()
  const createInPI = (window.location.pathname === renderLink(userSubject.PurchaseItem))
  const [optionProduct, setOptionProduct] = useState<any[]>([])
  const [optionOrigin, setOptionOrigin] = useState<any[]>([])
  const [openSubModal, setOpenSubModal] = useState<string>("")
  const [dataSubModal, setDataSubModal] = useState<Object>({})

  const [optionUnitAll, setOptionUnitAll] = useState<any[]>([])
  const [optionSoNumber, setoptionSoNumber] = useState<any[]>([])
  const [openModalDiscount, setOpenModalDiscount] = useState<boolean>(false)
  const [dataimport, setdataimport] = useState<any[]>([])
  const [openModalImport, setOpenModalImport] = useState(false)
  const [optionManufacturer, setOptionManufacturer] = useState<any[]>([])
  const [optionCustomer, setoptionCustomer] = useState<any[]>([])
  const [optionSector, setOptionSector] = useState<any[]>([])
  const defaultValue: IFDataPurchaseContractDetail = {
    rowId: generateUUID(),
    productId: '',
    productCode: '',
    productName: '',
    productCodeNcc: '',
    productNameNcc: '',
    note: "",
    unitRate: 0,
    productUnitRate: 0,
    orderMinimumQuantity: 0,
    orderMaximumQuantity: 0,
    orderMinimumQuantityExchange: 0,
    orderMaximumQuantityExchange: 0,
    contractQuantity: 0,
    mass: 0,
    subQuantity: 0,
    quantity: 0,
    unitPrice: 0,
    unitPriceQd: 0,
    stockQuantity: 0,
    amount: 0,
    amountQd: 0,
    contractDiscountAmountDistribution: 0,
    discountAmountDistribution: 0,
    discountAmountDistributionQd: 0,
    discountPercent: 0,
    discountAmount: 0,
    discountAmountQd: 0,
    totalDiscountAmount: 0,
    totalDiscountAmountQd: 0,
    amountNoTax: 0,
    amountNoTaxQd: 0,
    amountTax: 0,
    amountTaxQd: 0,
    totalAmount: 0,
    totalAmountQd: 0,
    taxRate: 0,
    displayOrder: 0,
    allocationRate: 0,
    quantityRemaining: 0,
    status: 0,
    isDiscount: false,
    boolField1: false
  }
  const setPurchaseCost = () => {
    const loai = getValues('textField1')
    const tong = getValues('decimalField10') ?? 0
    if (loai !== 'TN' && !isStringNullOrEmpty(loai) && !isNumberEmptyOrZero(tong) && data.length > 0) {
      if (loai === 'PBSL') {
        const sumQty = sumValue(data, 'quantity', 0)
        data?.forEach(item => {
          item.decimalField3 = isNumberEmptyOrZero(sumQty) ? 0 : roundExchangeMoney(tong * item.quantity / sumQty)
        })
      }
      if (loai === 'PBGT') {
        const sum = sumValue(data, 'amount', 0)
        data?.forEach(item => {
          item.decimalField3 = isNumberEmptyOrZero(sum) ? 0 : roundExchangeMoney(tong * item.amount / sum)
        })
      }
      if (loai === 'PBKL') {
        const sum = sumValue(data, 'mass', 0)
        data?.forEach(item => {
          item.decimalField3 = isNumberEmptyOrZero(sum) ? 0 : roundExchangeMoney(tong * (item.mass ?? 0) / sum)
        })
      }
      const name = loai === 'PBSL' ? 'quantity' : loai === 'PBGT' ? 'amount' : loai === 'PBKL' ? 'mass' : 'quantity'
      const tong_chua_lam_tron = sumValue(data, 'decimalField3', 0)
      const difference = tong_chua_lam_tron - tong
      const _data = data.filter((a) => !isNumberEmptyOrZero(a?.[name]))
      const last = _data.pop()
      setData([
        ...data.map((a: any) => {
          if (a.rowId === last?.rowId) {
            return ({
              ...a,
              decimalField3: (last?.decimalField3 ?? 0) - difference
            })
          } else {
            return a
          }
        })
      ])
    }
  }
  useEffect(() => {
    if (openModalHD.modal) {
      getUnitPagingApi({
        PageSize: 1000,
        PageNumber: 1,
        Order: 'createdDate;desc',
        Filter: 'status==1'
      })
        .unwrap()
        .then((rs: any) => {
          const newrs = rs?.items?.map((a: any) => ({ ...a, label: `${a.code ? a.code : ""} - ${a.name}`, value: a.code, key: a?.code }))
          setOptionUnitAll(newrs)
        })
        .catch(() => {
          notificationError(t('getDataError'))
        })
      getSaleOrderSOCbx({
        setOption: setoptionSoNumber
      })
      getDataManufacturer({ setOption: setOptionManufacturer })
      getPimProductOriginData({ setOption: setOptionOrigin })
      getOptionsObject({ setOption: setoptionCustomer, typeObject: 2 })
      getDataProductSpecialKind({ setOption: setOptionSector })
      getProductPagingData(t, getProductPagingApi, setOptionProduct)

    }
  }, [openModalHD.modal])

  useEffect(() => {
  // lấy tất cả soId hợp lệ, không trùng
    const soIds: string[] = Array.from(
      new Set(
        data
          .map(d => d.soId)
          .filter((id): id is string => !!id)
      )
    )
    if (soIds.length > 0) {
      getProductSOnumberCbx({
        setOption: props.setOptionProductNameInternal,
        soId: soIds
      })
    } else {
    // nếu không còn so nào → clear option
      props.setOptionProductNameInternal([])
    }

  }, [data.map(d => d.soId).join('|')])

  useEffect(() => {
    const newrs = optionProduct?.filter((a: any) => a.productType === 'HH')?.map((a: any) => ({ ...a, productName: a.name, productCode: a?.code }))
    setValue('optionSaleOrderProduct', newrs)
  }, [optionProduct])

  const exchangeRate = (getValues('exchangeRate') ?? 1)
  const calculation = watch('calculation')
  const getExchange = (value?: any) => {
    return calculateExchange(value, calculation, exchangeRate)
  }

  const headerColumns = renderColumnsDetail({
    windowSize,
    watch,
    typeModal,
    optionProduct,
    loadOptionProduct,
    getProductPagingApi,
    widthColumnProduct,
    optionTaxCategory,
    optionSoNumber,
    optionProductNameInternal,
    optionSector,
    optionManufacturer,
    optionCustomer,
    optionOrigin
  })

  const commandClick = (item: any) => {
    if (item.id === 'ATTACHFILE') {
      if (item.rowData) {
        const parentId = item.rowData?.id 
        const data = {
          parentId,
          productCode: item?.rowData?.productCode,
          productName: item?.rowData?.productName,
          listFile: item.rowData?.file
        }
        setOpenSubModal?.('ATTACH_FILE')
        setDataSubModal?.(data)
      }
    }
    if (item.id === 'DELETE') {
      setData(data.filter((a: any) => a.rowId !== item.rowId))
    }
  }

  const getTotalAmount = (items: IFDataPurchaseContractDetail[]) => {
    if (items) {
      setTimeout(() => {
        setValue('amountDiscount', sumValue(items, 'totalDiscountAmount', 0))
        setValue('amountNoTax', sumValue(items, 'amountNoTax', 0))
        setValue('amountTax', sumValue(items, 'amountTax', 0))
        setValue('amount', sumValue(items, 'amount', 0))
        setValue('amountTotal', sumValue(items, 'totalAmount', 0))
      }, 100)
    }
  }

  useEffect(() => {
    //tính lại tiền ngoại tệ và nội tệ
    data?.forEach(item => {
      item.amountQd = getExchange(item.amount)
      item.amountNoTaxQd = getExchange(item.amountNoTax)
      item.amountTaxQd = getExchange(item.amountTax)
      item.discountAmountQd = roundCurrencyVND(getValues('currencyCode'), getExchange(item.discountAmount))
      item.discountAmountDistributionQd = roundCurrencyVND(getValues('currencyCode'), getExchange(item.discountAmountDistribution))
      item.totalDiscountAmountQd = roundCurrencyVND(getValues('currencyCode'), getExchange(item.totalDiscountAmount))
      item.totalAmountQd = getExchange(item.totalAmount)
    })
    setData([...data])
  }, [watch('exchangeRate')])
  let timeout: any
  useEffect(() => {
    timeout = setTimeout(() => {
      setPurchaseCost()
    }, 300)
    return () => {
      clearTimeout(timeout)
    }
  }, [watch('decimalField10'), watch('textField1')])
  //phân bổ chiết khấu theo giá trị cả đơn
  const handleDiscountAllocation = () => {
    setOpenModalDiscount(!openModalDiscount)
  }
  //hàm này dùng tính lại dữ liệu khi import
  useEffect(() => {
    if (dataimport.length > 0) {
      const check = dataimport.some((item: any) => item.discountAmount !== "" || item.discountPercent !== "")
      if (check) {
        setValue('discountType', 1)
      }

      const newData = dataimport.map((item: any) => {
        const bill: IFDataPurchaseContractDetail = {
          ...defaultValue,
          ...item,
          discountAmountDistribution: 0
        }

        valueCalculation(bill)

        return bill
      })

      setData((old: any) => [...old, ...newData])

    }
  }, [dataimport])

  useEffect(() => {
    getTotalAmount(data)
  }, [data])

  const changeUnit = (rowData: IFDataPurchaseContractDetail, option: IFDataUnit) => {
    if (rowData.unitRate > 0) {
      rowData.unitPrice = rowData.unitPrice * (option?.rate ?? 1) / (rowData.unitRate ?? 1)
    }
    rowData.unitId = option?.id ?? undefined
    rowData.unitCode = option?.value ?? undefined
    rowData.unitName = option?.label ?? undefined
    rowData.unitRate = option?.rate ?? 0
    rowData.groupUnitId = option?.groupUnitId ?? undefined
  }

  const changeTaxCategory = (rowData: IFDataPurchaseContractDetail, option: IFDataTaxCategory) => {
    rowData.taxCategoryId = option?.id ?? undefined
    rowData.tax = option?.name ?? undefined
    rowData.taxRate = option?.rate ?? 0
  }

  const changeManufacturer = (rowData: IFDataPurchaseContractDetail, option: any) => {
    rowData.manufacturerId = option?.id ?? undefined
    rowData.manufacturerName = option?.name ?? undefined
  }


  const changeCountry = (rowData: IFDataPurchaseContractDetail, option: IFDataCountry) => {
    rowData.origin = option?.code ?? undefined
    rowData.originName = option?.name ?? undefined
  }
  const onCellChange = async (props: CellChangeArgs<IFDataPurchaseContractDetail>, handleCallback: any) => {
    const { option, indexRow } = props
    const rowData: IFDataPurchaseContractDetail = props.rowData
    const field: keyof IFDataPurchaseContractDetail = props.field as keyof IFDataPurchaseContractDetail
    handleOnChangeTable2(props, handleCallback, {
      headerColumns, nameFieldQuantity: 'quantity'
    })
    if (field === 'productCode') {
      setTimeout(() => {
        handleCallback(rowData, indexRow)
      }, 200)
    }
    if (field === 'unitCode') {
      //chọn giá theo unitCode
      if (createInPI) {
        rowData.quantity = roundQuantity(rowData.quantity * (rowData.unitRate ?? 0) / (option?.rate ?? 1))
        rowData.quantityRemaining = roundQuantity((rowData.quantityRemaining ?? 0) * (rowData.unitRate ?? 1) / (option?.rate ?? 1))
      }
      handleCallback(rowData)
    }
    if (field === 'soCode') {
      rowData.soId = option?.id
      rowData.saleOrderNumber = option?.saleOrderCode
      rowData.customerCode = option?.customerCode
      rowData.customerName = option?.customerName
      rowData.customerId = option?.customerId
      const saleOrderProduct = getValues('optionSaleOrderProduct') ?? []
      if (!isStringNullOrEmpty(option?.id)) {
        if (!saleOrderProduct.some(a => a.orderId === option?.id)) {
          const _ = saleOrderProduct.filter(a => a.orderId !== option.id)
          const x = await getSaleOrderDetail({ orderId: option.id })
          setValue('optionSaleOrderProduct', [..._, ...x])
        }
      } else {
        const _ = saleOrderProduct.filter(a => a.orderId !== option.id)
        setValue('optionSaleOrderProduct', [..._])
      }
    }
    if (field === 'taxCategoryId') {
      changeTaxCategory(rowData, option as IFDataTaxCategory)
    }
    if (field === 'customerCode') {
      rowData.customerId = option?.id
      rowData.customerCode = option?.code
      rowData.customerName = option?.name
      handleCallback(rowData)
    }
    if (field === 'manufacturerCode') {
      changeManufacturer(rowData, option as any)
    }
    if (field === 'sectorCode') {
      rowData.sectorId = option?.id
      rowData.sectorName = option?.name
      handleCallback(rowData)
    }
    if (field === 'originId') {
      changeCountry(rowData, option as IFDataCountry)
    }
    valueCalculation(rowData, [field])
    handleCallback(rowData, indexRow)
  }

  const parseDDMMYYYY = (value: any) => {
    if (!value) { return undefined }

    if (value instanceof Date && !isNaN(value.getTime())) {
      return value
    }

    if (typeof value === 'string') {
      const parts = value.trim().split('/')
      if (parts.length === 3) {
        const [dd, mm, yyyy] = parts.map(Number)
        if (dd && mm && yyyy) {
          return new Date(yyyy, mm - 1, dd)
        }
      }
    }

    return undefined
  }
  const onCellPaste = async (props: IOnPastedProps, handleCallback: any) => {
    let newData: any[] = [...props.pasteData]
    const column = props.pastedColumns
    newData = await onPastedTable(props, {
      getProductPagingCompareApi,
      headerColumns,
      optionTax: optionTaxCategory,
      optionManufacturer,
      optionOrigin,
      optionCustomer,
      socode: {optionSoNumber}
    })
    
    if (column.includes('unitCode')) {
      newData = newData.map((a: any) => {
        const option = optionUnitAll?.find((b: any) => b?.code === a?.unitCode)
        if (!isNullOrUndefined(option)) {
          changeUnit(a, option as IFDataUnit)
          return a
        } else {
          a.unitCode = undefined
          return a
        }
      })
    }
    if (column.includes('taxCategoryId')) {
      newData = newData.map((a: any) => {
        const option = optionTaxCategory?.find((b: any) => b?.value === a?.taxCategoryId)
        if (!isNullOrUndefined(option)) {
          changeTaxCategory(a, option as IFDataTaxCategory)
          return a
        } else {
          a.taxCategoryId = undefined
          return a
        }
      })
    }
    const _: any[] = await newData
      .map((row: any) => {
        props.pastedColumns.forEach(b => valueCalculation(row, b as keyof IFDataPurchaseContractDetail)
        )
     
        const ncc = row.optionProductNcc?.find((x: any) => x.type === 0)
     
        return {
          ...row,
          status: 0,
          expectedDate: parseDDMMYYYY(row.expectedDate),
          productCodeNcc: ncc?.vendorProductCode ?? '',
          productNameNcc: ncc?.vendorProductName ?? ''
        }
      })
      .filter(row => Object.values(row).some(Boolean))
    handleCallback(_)
  }

  const dataSourceChange = (val: any) => {
    setData(val)
  }

  const handleImport = () => {
    setOpenModalImport(!openModalImport)
  }

  const ImportTemplate = () => {
    return (
      typeModal !== 'View' && <Button color='outline-primary' onClick={handleImport} className='d-flex be-button btn btn-outline-primary'>
        <Icon.ImportFile fontSize={14} className='me-50' />
        {t('Import excel')}
      </Button>
    )
    
  }
  const toolbarTopOptions: any[] = [
    { key: 'ADD', label: 'Add item', position: 'Bottom', align: 'left' },
    { key: 'INSERT_AFTER', label: 'Insert item after', position: 'Bottom', align: 'left' },
    { key: 'INSERT_BEFORE', label: 'Insert item before', position: 'Bottom', align: 'left' },
    { key: 'DUPLICATE', label: 'Duplicate',  position: 'Bottom', align: 'left' },
    { key: 'DELETE', label: 'Delete all item', position: 'Bottom', align: 'left' },
    {
      template: ImportTemplate,
      align: 'right',
      position: 'Top'
    }
  ]

  return (
    <Fragment >
      <GridComponent
        key={'purchaseContract'}
        dataSource={data}
        validate={validate}
        editAble={typeModal !== 'View'}
        summary={true}
        minHeight={400}
        onDataChange={dataSourceChange}
        defaultValue={defaultValue}
        toolbarItems={toolbarTopOptions as any}
        showToolbar={false}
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
        showEmptyText={false}
      />
      {<ModalAttachFile
        openSubModal={openSubModal}
        setOpenSubModal={setOpenSubModal}
        dataSubModal={dataSubModal}
        setDataDetail={setData}
        dataDetail={data}
        windowSize={windowSize}
      />}
      
      <ModalDiscount
        data={data}
        setData={setData}
        watch={watch}
        setValue={setValue}
        getValues={getValues}
        windowSize={windowSize}
        control={control}
        openModal={openModalDiscount}
        handleClose={handleDiscountAllocation}
      />
      <ModalImportComponent setdataimport={setdataimport} openModalImport={openModalImport} setOpenModalImport={setOpenModalImport} />

    </Fragment>
  )
}

export default TabDetail