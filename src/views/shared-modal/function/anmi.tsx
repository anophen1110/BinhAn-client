/* eslint-disable no-unused-vars */
import { notificationError } from "@components/notifications"
import { IFDataProduct } from "@src/domain/models/IProduct"
import api from "@src/infra/api"
import { isNullOrUndefined, isNumberEmptyOrZero, isStringNullOrEmpty } from "@src/utility/hooks/isNullOrUndefined"
import { removeDuplicateArray } from "@src/utility/hooks/removeDuplicateArray"
import { flattenArray, getCurrentOrganizationId, isObjEmpty, roundOversea, roundQuantity, toLowerCase } from "@src/utility/Utils"
import { IBeColumnTable, ICellChangeProps, IOnPastedProps } from "be-table-template"
import { CellChangeArgs, ColumnTable } from "es-grid-template/lib/grid-component/type"
import moment from "moment"
import { Dispatch, SetStateAction } from "react"
import { getSaleOrderDetail } from "./getData"
import { renderColumnTableGrid } from "@esvndev/es-react-table-interface"

export const getInventory_ExImData = async (props: {
  productCode?: string // 'Code1, Code2',
  localStore?: any,
  setOptionListProductInventory: Dispatch<SetStateAction<any[]>>,
  getData_ExImApi: any
}) => {
  const { productCode, localStore, getData_ExImApi, setOptionListProductInventory } = props
  const rs = await getData_ExImApi({
    Filter: ``,
    Order: 'specificationCode10;asc',
    warehouseId: localStore?.warehouse?.id,
    warehouseCode: localStore?.warehouse?.key,
    PageNumber: 1,
    PageSize: 1000,
    ListProductCode: productCode
  }).unwrap().then((rs: any) => {
    setTimeout(() => {
      setOptionListProductInventory(rs?.items.map((a: any) => ({ ...a, specificationCode10View: a?.specificationCode10 ? moment(new Date(a?.specificationCode10)).format("DD/MM/YYYY") : '' })))
    }, 100)
    return rs?.items ?? []
  }).catch((ex: any) => {
    notificationError(ex)
    return []
  })
  return rs
}

export const onPastedTable = async (args: IOnPastedProps, props: {
  getProductPagingCompareApi?: any,
  localStore?: any,
  headerColumns: any[],
  optionTax?: any[]
  optionWarehouse?: any[]
  optionTaxCategory?: any[]
  optionOrigin?: any[]
  optionCustomer?: any[]
  optionManufacturer?: any[]
  optionSector?: any[]
  optionEmployee?: any[]
  optionVendor?: any[]
  socode?: {
    optionSoNumber?: any[]
    optionSaleOrderProduct?: any[]
    setOptionSaleOrderProduct?: (value: any[]) => void
  }
  priceList?: {
    sortAndSelectPriceList: any
    optionPriceList: any[]
  }
  productWithInventory?: {
    getData_ExImApi: any
    setOptionListProductInventory: any
    dataTable: any[]
  }
}) => {
  const { pasteData, pastedColumns } = args
  const { getProductPagingCompareApi, localStore, headerColumns, optionTax, optionWarehouse, optionTaxCategory, optionOrigin, optionCustomer, optionManufacturer, optionSector,
    socode, optionEmployee, optionVendor
  } = props
  let newData: any[] = pasteData ?? []
  if (pastedColumns.includes('productCode')) {
    const listProductCode = removeDuplicateArray(pasteData.map((a: any) => a?.productCode).filter(a => !isNullOrUndefined(a) && a !== '')).join(',')
    const product = await getProductPagingCompareApi({
      PageSize: 200,
      PageNumber: 1,
      WarehouseId: localStore?.warehouse?.key,
      Filter: `deleted==false;organizationId==${getCurrentOrganizationId()}`,
      ListCode: listProductCode
    }).unwrap()
      .then((rs: any) => {
        return rs?.items ?? []
      }).catch(() => [])

    newData = newData.map((a: any) => {
      const p = product.find((b: any) => b?.code === a?.productCode)
      if (!isNullOrUndefined(p)) {
        changeProduct(a, p)
        return a
      } else {
        a.productCode = undefined
        return a
      }
    })
    newData = newData.filter((a: any) => {
      return !(
        a?.rowId &&
        isNullOrUndefined(a?.productCode) &&
        isNullOrUndefined(a?.id)
      )
    })

  }

  const fieldNumeric = headerColumns.filter(b => b.editType === 'numeric' && pastedColumns.includes(b.field)).map(b => b.field)
  if (pastedColumns.some(a => fieldNumeric.includes(a))) {
    newData = newData.map((a: any) => {
      fieldNumeric.forEach(b => {
        const _ab = String(a[b] ?? '').trim()
        a[b] = _ab === '' ? undefined : Number(_ab)

        if (pastedColumns.includes('subQuantity')) {
          handleChangeQty(a, 'subQuantity')
        }
        if (pastedColumns.includes('quantity')) {
          handleChangeQty(a, 'quantity')
        }
        if (pastedColumns.includes('quantity') || pastedColumns.includes('unitPrice')) {
          a.unitPrice = a.unitPrice === "" || a.unitPrice === undefined ? undefined : a.unitPrice
          a.quantity = a.quantity === "" || a.quantity === undefined ? undefined : a.quantity
          a.amount = (a.quantity ?? 0) * (a.unitPrice ?? 0)
        }
      })
      return a
    })
  }
  if (pastedColumns.includes('warehouseCode')) {
    newData = newData.map((a: any) => {
      const w = optionWarehouse?.find(b => b?.value === a.warehouseCode || b?.key === a.warehouseCode || b?.label === a.warehouseCode || b?.id === a.warehouseCode || b?.code === a.warehouseCode || b?.name === a.warehouseCode)
      a.warehouseId = w?.value
      a.warehouseCode = w?.key
      a.warehouseName = w?.label
      return a
    })
  }
  if (pastedColumns.includes('taxId')) {
    newData = newData.map((a: any) => {
      const w = optionTaxCategory?.find(b => b.value === a.taxId || b.key === a.taxId || b.label === a.taxId)
      a.taxId = w?.value ?? w?.id
      a.taxRate = w?.rate
      a.tax = w?.label ?? w?.name
      return a
    })
  }
  if (pastedColumns.includes('taxCategoryId')) {
    newData = newData.map((a: any) => {
      const w = optionTax?.find(b => b.value === a.taxCategoryId || b.key === a.taxCategoryId || b.label === a.taxCategoryId)
      a.taxCategoryId = w?.value ?? w?.id
      a.taxRate = w?.rate
      a.tax = w?.label ?? w?.name
      return a
    })
  }
  if (pastedColumns.includes('originId')) {
    newData = newData.map((a: any) => {
      const opt = optionOrigin?.find(b => b?.value === a.originId || b?.key === a.originId || b?.label === a.originId || b?.id === a.originId || b?.code === a.originId || b?.name === a.originId)
      a.originId = opt?.value ?? opt?.id
      a.originCode = opt?.code ?? opt?.key
      a.origin = opt?.code ?? opt?.key
      a.originName = opt?.name ?? opt?.label
      return a
    })
  }
  if (pastedColumns.includes('customerId')) {
    newData = newData.map((a: any) => {
      const opt = optionCustomer?.find(b => b?.value === a.customerId || b?.key === a.customerId || b?.label === a.customerId || b?.id === a.customerId || b?.code === a.customerId || b?.name === a.customerId)
      a.customerId = opt?.value ?? opt?.id
      a.customerCode = opt?.code ?? opt?.key
      a.customerName = opt?.name ?? opt?.label
      return a
    })
  }
  if (pastedColumns.includes('manufacturerCode')) {
    newData = newData.map((a: any) => {
      const opt = optionManufacturer?.find(b => b?.value === a.manufacturerCode || b?.key === a.manufacturerCode || b?.label === a.manufacturerCode || b?.id === a.manufacturerCode || b?.code === a.manufacturerCode || b?.name === a.manufacturerCode)
      a.manufacturerId = opt?.value ?? opt?.id
      a.manufacturerCode = opt?.code ?? opt?.key
      a.manufacturerName = opt?.name ?? opt?.label
      return a
    })
  }
  if (pastedColumns.includes('sectorCode')) {
    newData = newData.map((a: any) => {
      const opt = optionSector?.find(b => b?.value === a.sectorCode || b?.key === a.sectorCode || b?.label === a.sectorCode || b?.id === a.sectorCode || b?.code === a.sectorCode || b?.name === a.sectorCode)
      a.sectorId = opt?.value ?? opt?.id
      a.sectorCode = opt?.code ?? opt?.key
      a.sectorName = opt?.name ?? opt?.label
      return a
    })
  }
  if (pastedColumns.includes('soCode') || pastedColumns.includes('socode')) {
    const listSoCode: any[] = []
    newData = newData.map((a: any) => {
      const opt = socode?.optionSoNumber?.find(b => b?.code === (a?.soCode ?? a?.socode) || b?.saleOrderCode === (a?.soCode ?? a?.socode))
      if (!isNullOrUndefined(opt)) {
        if (!listSoCode.some(b => b.id === opt.id) && !socode?.optionSaleOrderProduct?.some(b => b.orderId === opt.id)) {
          listSoCode.push(opt.id)
        }
      }
      a.soId = opt?.id
      a.saleOrderNumber = opt?.saleOrderCode
      a.customerCode = opt?.customerCode
      a.customerName = opt?.customerName
      a.customerId = opt?.customerId
      if (!isStringNullOrEmpty(opt?.customerId) && !optionCustomer?.some(x => toLowerCase(x.id) === toLowerCase(opt?.customerId))) {
        (optionCustomer ?? []).unshift({ id: opt?.customerId, code: opt?.customerCode, name: opt?.customerName })
      }
      return a
    })
    if (listSoCode.length > 0) {
      const _ = socode?.optionSaleOrderProduct?.filter(a => !listSoCode.includes(a.orderId)) ?? []
      const x = await getSaleOrderDetail({ orderId: listSoCode.join() })
      socode?.setOptionSaleOrderProduct?.([..._, ...x])
    }
  }
  if (pastedColumns.includes('purchaseEmployeeCode') || pastedColumns.includes('purchaseEmployeeId')) {
    const name = pastedColumns.includes('purchaseEmployeeCode') ? 'purchaseEmployeeCode' : 'purchaseEmployeeId'
    newData = newData.map((a: any) => {
      const opt = optionEmployee?.find(b => b?.value === a[name] || b?.key === a[name] || b?.label === a[name] || b?.id === a[name] || b?.code === a[name] || b?.name === a[name])
      a.purchaseEmployeeId = opt?.value ?? opt?.id
      a.purchaseEmployeeCode = opt?.code ?? opt?.key
      a.purchaseEmployeeName = opt?.name ?? opt?.label
      a.asignedEmployeeId = opt?.value ?? opt?.id
      a.asignedEmployeeCode = opt?.code ?? opt?.key
      a.asignedEmployeeName = opt?.name ?? opt?.label
      return a
    })
  }
  if (pastedColumns.includes('vendorCode') || pastedColumns.includes('vendorId')) {
    const name = pastedColumns.includes('vendorCode') ? 'vendorCode' : 'vendorId'
    newData = newData.map((a: any) => {
      const opt = optionVendor?.find(b => b?.value === a?.[name] || b?.key === a?.[name] || b?.label === a?.[name] || b?.id === a?.[name] || b?.code === a?.[name] || b?.name === a?.[name])
      a.vendorId = opt?.value ?? opt?.id
      a.vendorCode = opt?.code ?? opt?.key
      a.vendorName = opt?.name ?? opt?.label
      return a
    })
  }
  if (pastedColumns.includes('productCodeNcc')) {
    const name = 'productCodeNcc'
    newData = newData.map((a: any) => {
      const opt = a?.optionProductNcc?.find((b: any) => b?.value === a?.[name] || b?.key === a?.[name] || b?.label === a?.[name] || b?.id === a?.[name] || b?.code === a?.[name] || b?.name === a?.[name])
      a.productNameNcc = opt?.name
      return a
    })
  }
  if (pastedColumns.includes('productCodeKh')) {
    const name = 'productCodeKh'
    newData = newData.map((a: any) => {
      const opt = a?.optionProductKh?.find((b: any) => b?.value === a?.[name] || b?.key === a?.[name] || b?.label === a?.[name] || b?.id === a?.[name] || b?.code === a?.[name] || b?.name === a?.[name])
      a.productNameKh = opt?.name
      return a
    })
  }
  return newData
}

export const onPastedTable2 = async (args: IOnPastedProps, props: {
  getProductPagingCompareApi: any,
  localStore?: any,
  optionUnit: any[],
  headerColumns: any[],
  optionTax?: any[]
  optionWarehouse?: any[]
  priceList?: {
    sortAndSelectPriceList: any
    optionPriceList: any[]
  }
  productWithInventory?: {
    getData_ExImApi: any
    setOptionListProductInventory: any
    dataTable: any[]
  }
  optionEmployeeGroup?: any[]
  optionEmployee?: any[]
  watch?: any
  handleCalculation?: any
  optionArea?: any[]
}) => {
  const { pasteData, pastedColumns } = args
  const { getProductPagingCompareApi, localStore, optionUnit, optionWarehouse, optionTax, optionEmployeeGroup, optionEmployee, handleCalculation, optionArea } = props
  let newData: any[] = pasteData ?? []
  if (pastedColumns.includes('productCode') || pastedColumns.includes('productCodeInternal')) {
    const listProductCode = removeDuplicateArray(pasteData.map((a: any) => a?.productCode || a?.productCodeInternal).filter(a => !isNullOrUndefined(a) && a !== '')).join(',')
    const product = await getProductPagingCompareApi({
      PageSize: 200,
      PageNumber: 1,
      WarehouseId: localStore?.warehouse?.key,
      Filter: `deleted==false;organizationId==${getCurrentOrganizationId()}`,
      ListCode: listProductCode
    }).unwrap()
      .then((rs: any) => {
        return rs?.items ?? []
      }).catch(() => [])

    newData = newData.map((a: any) => {
      const p = product.find((b: any) => b?.code?.toLowerCase() === a?.productCode?.toLowerCase() || b?.code?.toLowerCase() === a?.productCodeInternal?.toLowerCase())
      if (!isNullOrUndefined(p)) {
        cellChangeProduct(a, p)
        return a
      } else {
        a.productCode = undefined
        return a
      }
    })
  }

  // const fieldNumeric = headerColumns.filter(b => b.editType === 'numeric' && pastedColumns.includes(b.field)).map(b => b.field)
  // if (pastedColumns.some(a => fieldNumeric.includes(a))) {
  //   newData = newData.map((a: any) => {
  //     fieldNumeric.forEach(b => {
  //       const _ab = String(a[b] ?? '').trim()
  //       a[b] = _ab === '' ? undefined : Number(_ab)
  //       if (pastedColumns.includes('quantity') || pastedColumns.includes('unitPrice')) {
  //         a.unitPrice = a.unitPrice === "" || a.unitPrice === undefined ? undefined : a.unitPrice
  //         a.quantity = a.quantity === "" || a.quantity === undefined ? undefined : a.quantity
  //         a.amount = (a.quantity ?? 0) * (a.unitPrice ?? 0)
  //       }
  //     })
  //     return a
  //   })
  // }
  if (pastedColumns.includes('warehouseCode')) {
    newData = newData.map((a: any) => {
      const w = optionWarehouse?.find(b => b.value === a.warehouseCode || b.key === a.warehouseCode || b.label === a.warehouseCode)
      a.warehouseId = w?.value
      a.warehouseCode = w?.key
      a.warehouseName = w?.label
      return a
    })
  }
  if (pastedColumns.includes('unitCode')) {
    newData = newData.map((a: any) => {
      const u = optionUnit?.find(b => b.value === a.unitCode || b.key === a.unitCode)
      a.unitName = u?.label
      return a
    })
  }
  if (pastedColumns.includes('unitCode')) {
    newData = newData.map((a: any) => {
      const u = optionUnit?.find(b => b.value === a.unitCode || b.key === a.unitCode)
      a.unitName = u?.label
      return a
    })
  }
  if (pastedColumns.includes('groupEmployeeId')) {
    const dataGroup = flattenArray(optionEmployeeGroup)
    newData = newData.map((a: any) => {
      const u = dataGroup?.find((b: any) => b.value === a.groupEmployeeId)
      a.groupEmployeeCode = u?.key
      a.groupEmployeeName = u?.label
      return a
    })
  }
  if (pastedColumns.includes('employeeId')) {
    newData = newData.map((a: any) => {
      const u = optionEmployee?.find(b => b.value === a.employeeId)
      a.employeeCode = u?.code
      a.employeeName = u?.name
      return a
    })
  }
  if (pastedColumns.includes('accountId')) {
    newData = newData.map((a: any) => {
      const u = optionEmployee?.find(b => b.value === a.accountId)
      a.accountName = u?.name
      return a
    })
  }
  if (pastedColumns.includes('taxCode')) {
    newData = newData.map((a: any) => {
      const u = optionTax?.find(b => b.value === a.taxCode)
      a.tax = u?.label
      a.taxRate = u?.rate
      handleCalculation(a)
      return a
    })
  }
  if (pastedColumns.includes('warehouseAreaId')) {
    newData = newData.map((a: any) => {
      const u = optionArea?.find(b => b.value === a.warehouseAreaId)
      a.warehouseAreaCode = u?.code
      a.warehouseAreaName = u?.name
      return a
    })
  }
  return newData
}

export const cellChangeProduct = (item: any, value: any) => {
  item.productId = value?.id
  item.productCode = value?.code
  item.productName = value?.name
  item.productImage = value?.image
  item.productCodeInternal = value?.code
  item.productNameInternal = value?.name
  item.unitType = value?.unitType
  item.unitCode = value?.unitCode
  item.unitName = value?.unitName
  item.calQuantity = '*'
  item.rateQuantity = 1
  item.subUnitCode = value?.listProductUnit?.[0]?.unitConvertCode
  item.subUnitName = value?.listProductUnit?.[0]?.unitConvertName
  item.unitRate = value?.listProductUnit?.[0]?.rate
  item.productCodeId = undefined
  item.productCodeCustomer = undefined
  item.productNameCustomer = undefined
  item.stockQuantity = value?.stockQuantity ?? 0
  item.specificationCode3 = value?.material
  item.specificationCode4 = value?.plasticType
  item.specificationCode5 = value?.diameterInner?.toString()
  item.unitPrice = value?.price
}

export const cellChangeCurrency = async (item: any, value: any, handleCallback: any, indexRow: number) => {
  item.currencyName = value?.label
  const rs = await api.exchangeRateApi.getlistToApi({
    $currency: item.currency, $currencyTo: 'VND'
  }).then((result: any) => {
    return result
  })
    .catch((ex: any) => {
      console.log(ex)

    })
  item.exchangeRate = rs?.rate ?? 1
  item.unitPriceQd = item.unitPriceBuy * (rs?.rate ?? 1)
  item.unitPriceNet = item.unitPriceQd / (rs?.rate ?? 1) * (item.ratio ?? 0)
  item.unitPrice = item.unitPriceNet
  handleCallback(item, indexRow)
}

export const cellChangeUnit = (item: any, value: any) => {
  item.unitName = value.label
}

export const changeProduct = (item: any, value: IFDataProduct, more?: {
  nameFieldQuantity: string
  optionWarehouse?: any[]
  optionTax?: any[]
  optionOrigin?: any[]
  optionManufacturer?: any[]
  optionSector?: any[]
  optionPODetail?: any[]
}) => {
  item.productId = value?.id ?? value?.value
  item.productName = value?.name ?? value?.label
  item.productCode = value?.code ?? value?.key
  item.productImage = value?.image
  item.textField2 = value?.productType
  // item.specificationCode = value?.specificationCode
  item.unitType = value?.unitType
  item.unitCode = value?.unitCode
  item.unitName = value?.unitName
  item.subUnitCode = value?.unitCode
  item.subUnitName = value?.unitName
  item.unitRate = 1
  if (more?.optionPODetail?.length) {
    const matched = more.optionPODetail
      .filter(po => po.productCode === (value?.code ?? value?.key) &&
        po.unitName === value?.unitName && po.status === 2
      )
      .sort((a, b) => new Date(b.purchaseDate).getTime() - new Date(a.purchaseDate).getTime())[0]

    item.decimalField9 = matched?.unitPrice ?? 0
  }
  item.isRequireSubUnit = value?.listProductUnit && value?.listProductUnit?.length > 0
  item.subQuantity = item?.subUnitCode ? 1 : undefined
  //item[more?.nameFieldQuantity ?? 'quantity'] = 1 * (item.unitRate ?? 0)
  item.stockQuantity = value?.stockQuantity
  item.orderMinimumQuantity = value?.orderMinimumQuantity
  item.optionUnitQd = value ? [{ value: value?.unitCode, label: value?.unitName, rate: 1, productId: value?.id }] : []
  item.optionUnit = value ? [...(value?.listProductUnit?.map((a: any) => ({ ...a, value: a.unitConvertCode, label: a.unitConvertName })) ?? []), { value: value?.unitCode, label: value?.unitName, rate: 1, productId: value?.id }] : []
  item.optionProductNcc = value?.listProductSubject?.filter((a: any) => a.type === 0)?.map((a: any) => ({ ...a, code: a.vendorProductCode, name: a.vendorProductName }))
  item.optionProductKh = value?.listProductSubject?.filter((a: any) => a.type === 1)?.map((a: any) => ({ ...a, code: a.customerProductCode, name: a.customerProductName }))
  item.isSpec = value?.isSpec
  item.productSpeciesKindId = value?.productSpeciesKindId
  item.productSpeciesKindName = value?.productSpeciesKindName
  item.size = value?.size
  item.weight = value?.weight
  item.height = value?.height
  item.length = value?.length
  item.width = value?.width
  //item.note = value?.note
  item.productInformation = value ?? {}
  item.weightStep = value?.weightStep
  item.weightDc = value?.weightDc
  item.weightCoil = value?.weightCoil
  item.weightText = value?.weightText
  item.lengthText = value?.lengthText
  item.widthText = value?.widthText
  item.heightText = value?.heightText
  item.daysInStorage = value?.daysInStorage
  item.packages = value?.packages
  // const Manufacturer = more?.optionManufacturer?.find(a => toLowerCase(a.id) === toLowerCase(value?.productBrandId))
  // item.manufacturerId = Manufacturer?.id
  // item.manufacturerCode = Manufacturer?.code
  // item.manufacturerName = Manufacturer?.name
  const origin = more?.optionOrigin?.find(a => toLowerCase(a.id) === toLowerCase(value?.originId))
  item.originId = origin?.id
  item.origin = origin?.code
  item.originName = origin?.name
  if (isStringNullOrEmpty(item.taxCategoryId)) {
    item.taxCategoryId = value?.taxCategoryId
    const tax = more?.optionTax?.find(a => toLowerCase(a.id) === toLowerCase(value?.taxCategoryId))
    handleChangeTax(item, tax)
  }
  item.warehouseId = value?.warehouseId
  const wah = more?.optionWarehouse?.find(a => toLowerCase(a?.value) === value?.warehouseId || a?.id === value?.warehouseId)
  item.warehouseCode = wah?.code ?? wah?.key
  item.warehouseName = wah?.name ?? wah?.label
  // const sector = more?.optionSector?.find(a => toLowerCase(a?.value) === value?.typeOfGoodId || a?.id === value?.typeOfGoodId)
  // item.sectorCode = sector?.code ?? sector?.key
  // item.sectorId = sector?.value ?? sector?.id ?? value?.typeOfGoodId
  // item.sectorName = sector?.name ?? sector?.label ?? value?.typeOfGoodName
}
export const handleChangeTax = (item: any, value: any) => {
  item.taxRate = value?.rate ?? 0
  item.tax = value?.name ?? value?.label
  item.taxCategoryId = value?.id
}
export const handleOnChangeTable = (props: ICellChangeProps, handleCallback: any, props2: {
  optionUnit: any[]
  setOptionUnit: any
  optionUnitQd: any[]
  setOptionUnitQd: any
  headerColumns: IBeColumnTable[]
  nameFieldQuantity: string
}) => {
  const { rowData, value, indexRow, field } = props
  const { optionUnit, headerColumns } = props2
  const item = rowData
  item.quantity = Number(item.quantity ?? 0)
  if (field === 'productCode') {
    changeProduct(item, value)
  } else {
    item.isRequireSubUnit = optionUnit.filter(x => x.productId === rowData.productId)?.length > 0
  }
  if (field === "warehouseId" || field === "warehouseCode") {
    item.warehouseId = value?.id ?? value?.value
    item.warehouseCode = value?.code ?? value?.key
    item.warehouseName = value?.name ?? value?.label
    handleCallback(item, indexRow)
  }

  if (field === "vendorId" || field === "vendorCode") {
    item.vendorId = value?.id ?? value?.value
    item.vendorCode = value?.code ?? value?.key
    item.vendorName = value?.name ?? value?.label
    handleCallback(item, indexRow)
  }

  if (field === 'taxCategoryId') {
    rowData.taxRate = value?.rate ?? 0
    rowData.tax = value?.name
    rowData.taxCategoryId = value?.id
  }
  if (field === "unitCode") {
    item.unitCode = value?.unitConvertCode
    item.unitName = value?.unitConvertName
    item.unitRate = value?.rate
    handleChangeQty(item, 'quantity')
  }
  if (field === "subQuantity") {
    handleChangeQty(item, field)
  }
  if (field === "quantity") {
    handleChangeQty(item, field)
  }
  if (field === 'quantityTransfer') {
    item.quantityTransfer = Number(item.quantityTransfer ?? 0)
  }
  if (headerColumns.filter(a => a.editEnable).some(a => a.field === field)) {
    if ((field === 'quantity') && !headerColumns.some(a => a.field === 'unitPrice' && a.visible)) {
      item.unitPrice = undefined
      item.amount = undefined
    }
    // if ((field === 'productCode') && !headerColumns.some(a => a.field === 'subUnitCode' && a.visible !== false)) {
    //   item.subUnitCode = undefined
    //   item.subUnitName = undefined
    //   item.subQuantity = undefined
    // }
    handleCallback(item, indexRow)
  }
}
export const handleOnChangeTable2 = (props: CellChangeArgs<any>, handleCallback: any, props2: {
  headerColumns: ColumnTable<any>[]
  nameFieldQuantity: string
  optionWarehouse?: any[]
  optionTax?: any[]
  optionOrigin?: any[]
  optionManufacturer?: any[]
  optionSector?: any[]
  optionPODetail?: any[]
}) => {
  const { rowData, field, option } = props
  const { headerColumns, nameFieldQuantity } = props2
  const item = rowData
  item.quantity = Number(item.quantity ?? 0)
  if (field === 'productCode') {
    changeProduct(item, option as IFDataProduct, {
      nameFieldQuantity,
      optionTax: props2?.optionTax,
      optionWarehouse: props2?.optionWarehouse,
      optionOrigin: props2?.optionOrigin,
      optionManufacturer: props2?.optionManufacturer,
      optionSector: props2?.optionSector,
      optionPODetail: props2?.optionPODetail
    })
  }
  if (field === "warehouseId" || field === "warehouseCode") {
    item.warehouseId = option?.id ?? option?.value
    item.warehouseCode = option?.code ?? option?.key
    item.warehouseName = option?.name ?? option?.label
    // handleCallback(item, indexRow)
  }
  if (field === "productCodeNcc") {
    item.productNameNcc = option?.name
  }
  if (field === "productCodeKh") {
    item.productNameKh = option?.name
  }

  if (field === "vendorId" || field === "vendorCode") {
    item.vendorId = option?.id ?? option?.value
    item.vendorCode = option?.code ?? option?.key
    item.vendorName = option?.name ?? option?.label
    // handleCallback(item, indexRow)
  }

  if (field === 'taxCategoryId') {
    rowData.taxRate = option?.rate ?? 0
    rowData.tax = option?.name
    rowData.taxCategoryId = option?.id
  }
  if (field === "unitCode") {
    item.unitCode = option?.unitConvertCode ?? option?.value
    item.unitName = option?.unitConvertName ?? option?.label
    item.unitRate = option?.rate
    item.calculation = option?.calculation ?? '*'
    handleChangeQty(item, 'quantity')
  }
  if (field === "subQuantity") {
    handleChangeQty(item, field)
  } else if (field === "quantity") {
    handleChangeQty(item, field)
  } else if (field === nameFieldQuantity) {
    handleChangeQty(item, field)
  }
  if (field === 'quantityTransfer') {
    item.quantityTransfer = Number(item.quantityTransfer ?? 0)
  }
  if (headerColumns.filter((a: any) => a.editEnable).some(a => a.field === field)) {
    if ((field === 'quantity') && !headerColumns.some(a => a.field === 'unitPrice' && !(a.hidden))) {
      item.unitPrice = undefined
      item.amount = undefined
    }
    // if ((field === 'productCode') && !headerColumns.some(a => a.field === 'subUnitCode' && a.hidden === false)) {
    //   item.subUnitCode = undefined
    //   item.subUnitName = undefined
    //   item.subQuantity = undefined
    // }
    // handleCallback(item, indexRow)
  }
}

export const handleChangeQty = (item: any, field: string) => {
  if (field === 'mass') {
    item.amount = roundOversea(((!isNumberEmptyOrZero(item.mass) ? item.mass : item.quantity) ?? 0) * (item?.unitPrice ?? 0))
  } else if (field === 'subQuantity') {
    const rs = roundQuantity((item?.unitRate ?? 0) / (item?.subQuantity ?? 0))
    item.quantity = rs
    item.amount = roundOversea(((!isNumberEmptyOrZero(item.mass) ? item.mass : item.quantity) ?? 0) * (item?.unitPrice ?? 0))
  } else {
    const rs = roundQuantity(isNumberEmptyOrZero(item?.unitRate) ? undefined : item.calculation === "/" ? ((!isNumberEmptyOrZero(item.mass) ? item.mass : item[field]) ?? 0) / item?.unitRate : ((!isNumberEmptyOrZero(item.mass) ? item.mass : item[field]) ?? 0) * item?.unitRate)
    item.subQuantity = rs
    item.amount = roundOversea((item[field] ?? 0) * (item?.unitPrice ?? 0))
  }
}

export const handleOnAddNewProduct = (props: {
  rowClick: any
  newProduct: any
  setNewProduct: any
  data: any[]
  setData: any
  optionUnit: any[]
  setOptionUnit: any
  optionUnitQd: any[]
  setOptionUnitQd: any
  setListProduct: any
}) => {
  const { rowClick, newProduct, data, setData, setNewProduct, setListProduct } = props
  if (!isObjEmpty(newProduct) && !isNullOrUndefined(rowClick?.index)) {
    const item = data[rowClick.index]
    changeProduct(item, newProduct)
    setData([...data])
    setListProduct((old: any) => [
      { ...newProduct, label: newProduct.name, value: newProduct.code },
      ...(old ?? [])
    ])
    setNewProduct({})
  }
}

export const handleGetListUnitModalEdit = async (props: {
  list: any[]
  getProductPagingCompareApi: any
  setDetail: any
  detail: any[]
}) => {
  const { list, getProductPagingCompareApi, setDetail, detail } = props
  if (list.length > 0) {
    const x: any[] = await getProductPagingCompareApi({
      PageSize: 200,
      PageNumber: 1,
      ListCode: removeDuplicateArray(list?.map((a: any) => a.productCode)).join(',')
    }).unwrap()
      .then((rs: any) => {
        return rs?.items ?? []
      }).catch((ex: any) => {
        notificationError(ex)
        return []
      })

    x?.forEach((b: any) => {
      const listUnitQd: any[] = [
        {
          unitConvertCode: b?.unitCode,
          unitConvertName: b?.unitName,
          productId: b?.id,
          unitCode: b?.unitCode,
          unitName: b?.unitName,
          rate: 1
        },
        ...(b?.listProductUnit ?? [])
      ]
      b.optionProductNcc = b?.listProductSubject?.filter((a: any) => a.type === 0)?.map((a: any) => ({ ...a, code: a.vendorProductCode, name: a.vendorProductName }))
      b.optionProductKh = b?.listProductSubject?.filter((a: any) => a.type === 1)?.map((a: any) => ({ ...a, code: a.customerProductCode, name: a.customerProductName }))
      b.optionUnitQd = [{ value: b.unitCode, label: b.unitName, rate: 1, productId: b.id }]
      b.optionUnit = [...(listUnitQd?.map((a: any) => ({ ...a, value: a.unitConvertCode, label: a.unitConvertName })) ?? [])]
    })
    setTimeout(() => {
      setDetail([
        ...detail.map(a => {
          const _ = x?.find((b: any) => b.id === a.productId)
          a.stockQuantity = _?.stockQuantity ?? 0
          a.optionUnitQd = _?.optionUnitQd
          a.optionUnit = _?.optionUnit
          a.optionProductNcc = _?.optionProductNcc
          a.optionProductKh = _?.optionProductKh
          return a
        })
      ])
    }, 100)
  }
}

//Lenh san xuat
export interface IgetData {
  api: any
  keyword: string
  callback: any
  type?: 'loadOption'
  filter?: string
  order?: string
  pageSize?: number
  pageNumber?: number
}
export const getDataWorkOrder = (props: IgetData) => {
  const { api, filter, order, keyword, callback, pageSize, pageNumber, type } = props
  api({
    Filter: filter ?? '',
    Order: order ?? 'poCreatedDate;desc',
    PageNumber: pageSize ?? 1,
    PageSize: pageNumber ?? 500,
    Keyword: keyword ?? ''
  }).unwrap()
    .then((rs: any) => {
      const news = rs.items.map((a: any) => ({ ...a, value: a.id, label: a.code, key: a.code }))
      setTimeout(() => {
        if (type === 'loadOption') {
          callback(news)
        } else {
          // const productIds = removeDuplicateArray(news.map((a: any) => a.productId))
          // callback((old: any) => {
          //   return ([...(old?.filter((a: any) => !productIds.includes(a?.productId)) ?? []), ...(news ?? [])])
          // })
          callback(news)
        }
      }, 100)
    })
    .catch((ex: any) => {
      console.log(ex)
    })
}

export const getDataPallet = (props: IgetData) => {
  const { api, filter, order, keyword, callback, pageSize, pageNumber } = props
  api({
    Filter: filter ?? 'status==1',
    Order: order ?? '',
    PageNumber: pageSize ?? 1,
    PageSize: pageNumber ?? 500,
    Keyword: keyword ?? ''
  }).unwrap()
    .then((rs: any) => {
      const news = rs.items.map((a: any) => ({ ...a, value: a.code, label: a.code, key: a.code }))
      setTimeout(() => {
        callback(news)
      }, 100)
    })
    .catch((ex: any) => {
      console.log(ex)
    })
}

export const getDataDeliveryOrder = (props: IgetData) => {
  const { api, filter, order, keyword, callback, pageSize, pageNumber } = props
  api({
    Filter: filter ?? '',
    Order: order ?? '',
    PageNumber: pageSize ?? 1,
    PageSize: pageNumber ?? 500,
    Keyword: keyword ?? ''
  }).unwrap()
    .then((rs: any) => {
      const news = rs.items.map((a: any) => ({ ...a, value: a.sonumber, label: a.sonumber, key: a.sonumber }))
      setTimeout(() => {
        callback(news)
      }, 100)
    })
    .catch((ex: any) => {
      console.log(ex)
    })
}

export const getDataPurchaseOrder = (props: IgetData) => {
  const { api, filter, order, keyword, callback, pageSize, pageNumber } = props
  api({
    Filter: filter ?? '',
    Order: order ?? '',
    PageNumber: pageSize ?? 1,
    PageSize: pageNumber ?? 500,
    Keyword: keyword ?? ''
  }).unwrap()
    .then((rs: any) => {
      const news = rs.items.map((a: any) => ({ ...a, value: a.codeRef, label: a.codeRef, key: a.codeRef }))
      setTimeout(() => {
        callback(news)
      }, 100)
    })
    .catch((ex: any) => {
      console.log(ex)
    })
}

export const getColumnView = async (vI: string, setCol: any, t:any) => {
  const responseColumns = await api.configApi.getcolumn(
    {
      ParaJson: JSON.stringify({
        ViewId: vI,
        OrganizationId: getCurrentOrganizationId()
      })
    }
  )
  if (responseColumns?.[0]?.dataJson) {
    const r = renderColumnTableGrid(responseColumns, t, {})
    setCol(r?.filter((a: any) => a?.showInColumnChoose !== false))
  }
}