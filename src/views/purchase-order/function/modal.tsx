import { MODULECODE } from "@src/domain/constants"
import { IAsn } from "@src/domain/models/IAsn"
import { IFDataPurchaseOrder, IPurchaseCost, IReceiptGoods } from "@src/domain/models/IPurchaseOrder"
import { IFDataPurchaseOrderDetail } from "@src/domain/models/IPurchaseOrderDetail"
import api from "@src/infra/api"
import { generateUUID, getCurrentOrganizationId, isObjEmpty, roundExchangeMoney } from "@src/utility/Utils"
import { getFirstDayOfMonth } from "@src/utility/hooks/getFirstDayOfMonth"
import { getLastDayOfMonth } from "@src/utility/hooks/getLastDayOfMonth"
import { renderResponse } from "@src/utility/hooks/getdataview"
import { isNullOrUndefined, isNumberEmptyOrZero, isStringNullOrEmpty } from "@src/utility/hooks/isNullOrUndefined"
import { removeDuplicateArray } from "@src/utility/hooks/removeDuplicateArray"
import { rplNumber } from '@src/utility/hooks/replaceNumberNullOrUndefined'
import { sumValue } from "@src/utility/hooks/sumValue"
import { handleGetListUnitModalEdit } from "@src/views/shared-modal/function/anmi"
import { getUnitPriceLastData } from "@src/views/shared-modal/function/getData"
import { listView_ASG } from "@src/views/shared-modal/function/state"

export const funcGetInventoryDetailByListId = async (listId: any[]) => {
  if (listId.length === 0) {
    return []
  }
  const f = listId.map(a => {
    return {
      key: 'id',
      keyCode: 'id',
      ope: '==',
      value: a,
      predicate: ';'
    }
  })
  f.push({ key: 'organizationId', keyCode: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' })
  const x = await api.configApi.getdataview({
    ParaJson: JSON.stringify({
      ViewId: listView_ASG.Get_Stock_Quantity,
      PageNumber: 1,
      PageSize: 1000,
      Order: '',
      Filter: JSON.stringify(f),
      Keyword: '',
      StateId: listView_ASG.Get_Stock_Quantity
    })
  })
    .then((rs: any) => {
      return renderResponse(rs) ?? []
    })
  return x ?? []
}

export const funcGetUnitPriceLastDetailByListId = ({
  setOption, purchaseDate, listProductId
}: {
  setOption: any
  purchaseDate: any
  listProductId: any
}) => {
  return getUnitPriceLastData({
    purchaseDate,
    setOption,
    keyword: listProductId
  })
}

export const funcChangeDataContract = (dataPurchaseContract: any, setValue: any, getObjectByCodeApi: any, getInventoryDetailByListIdApi: any, setData: any) => {
  if (!isObjEmpty(dataPurchaseContract)) {
    const item = dataPurchaseContract
    setValue('currencyCode', item?.currencyCode)
    setValue('currencyName', item.currencyName)
    setValue('vendorCode', item.vendorCode)
    setValue('vendorName', item.vendorName)
    setValue('vendorId', item.vendorId)
    setValue('contractId', item.id)
    setValue('contractCode', item.code)
    setValue('paymentDate', item.paymentDate)
    setValue('purchaseEmployeeId', item.purchaseEmployeeId)
    setValue('purchaseEmployeeCode', item.purchaseEmployeeCode)
    setValue('purchaseEmployeeName', item.purchaseEmployeeName)
    setValue('discountType', item.discountType)
    setValue('discountPercent', item.discountPercent)
    getObjectByCodeApi(item.vendorCode)
      .unwrap()
      .then((rs: any) => {
        if (rs) {
          setValue('groupEmployeeId', rs.groupEmployeeId)
          setValue('groupEmployeeCode', rs.groupEmployeeCode)
          setValue('groupEmployeeName', rs.groupEmployeeName)
        }
      })
    if (item.purchaseContractDetail?.length > 0) {
      const render = async () => {
        const value = item.purchaseContractDetail
        const listId = value?.map((a: any) => a.productId)
        const inventory: any = await funcGetInventoryDetailByListId(listId)

        const newValue = await value?.map((a: any) => {
          const stock = (inventory as any[])?.find((b: any) => a.productId === b.productId)?.stockQuantity
          return ({
            currency: item?.currencyCode,
            id: null,
            rowId: a.id,
            fieldId: a.id,
            contractDetailId: a.id,
            stockQuantity: stock,
            quantity: a.quantity - rplNumber(a?.quantityPurchase),
            contractQuantity: a.quantity - rplNumber(a?.quantityPurchase),
            unitPrice: a.unitPrice,
            expectedDate: item.deliveryDate,
            productId: a.productId,
            productCode: a.productCode,
            productName: a.productName,
            origin: a.origin,
            groupUnitId: a.groupUnitId,
            unitId: a.unitId,
            unitCode: a.unitCode,
            unitType: a.unitType,
            unitName: a.unitName,
            unitRate: a?.unitRate,
            quantityRemaining: a.quantity - rplNumber(a?.quantityPurchase),
            discounPercent: a.discounPercent,
            discountType: a.discountType,
            discountAmount: a.discountAmount,
            discountAmountDistribution: a.discountAmountDistribution,
            contractDiscountAmountDistribution: a.discountAmountDistribution,
            totalDiscountAmount: (a.discountAmount ?? 0) + (a.discountAmountDistribution ?? 0),
            taxCategoryId: a.taxCategoryId,
            taxRate: a.taxRate,
            tax: a.tax,
            amount: a.amount,
            amountTax: a.amountTax,
            amountNoTax: a.amountNoTax,
            totalAmount: a.totalAmount,
            discountPercent: a.discountPercent
          })
        })
        if (setData) {
          setData([...newValue])
        }
      }
      render()
    }
  }
}

export const funcChangeDataPurchaseRequest = (dataPurchaseRequest: any, setValue: any, getObjectByCodeApi: any, getProductPagingCompareApi: any) => {
  if (!isObjEmpty(dataPurchaseRequest)) {
    const item = dataPurchaseRequest
    setValue('purchaseTypeId', item.purchaseTypeId)
    setValue('purchaseType', item.purchaseType)
    // setValue('currencyCode', item.currencyCode)
    // setValue('currencyName', item.currencyName)
    if (item.purchaseRequestDetail?.length > 0) {
      const render = async () => {
        const value = item.purchaseRequestDetail
        const rsVendor: any[] = value?.filter((a: any) => !isNullOrUndefined(a.vendorCode) && a.vendorCode !== '').map((a: any) => {
          return {
            code: a.vendorCode,
            name: a.vendorName,
            id: a.vendorId
          }
        })
        if (removeDuplicateArray(rsVendor)?.length > 0) {
          setValue('vendorId', rsVendor[0].id)
          setValue('vendorCode', rsVendor[0].code)
          setValue('vendorName', rsVendor[0].name)
          // getObjectByCodeApi(rsVendor[0].code)
          //   .unwrap()
          //   .then((rs: any) => {
          //     if (rs) {
          //       setValue('groupEmployeeId', rs.groupEmployeeId)
          //       setValue('groupEmployeeName', rs.groupEmployeeName)
          //       setValue('groupEmployeeCode', rs.groupEmployeeCode)
          //     }
          //   })
        }
        const newValue = await value?.map((a: any) => {
          return ({
            currency: item.currencyCode,
            purchaseRequestDetailId: a.id,
            purchaseRequestDetailIdOrigin: a.id,
            id: null,
            fieldId: a.id,
            rowId: a.id,
            quantity: a.quantityRemaining,
            unitPrice: a.unitPrice,
            amount: rplNumber(a.quantityRemaining) * rplNumber(a.unitPrice),
            amountNoTax: rplNumber(a.quantityRemaining) * rplNumber(a.unitPrice),
            totalAmount: rplNumber(a.quantityRemaining) * rplNumber(a.unitPrice),
            purchaseRequestCode: item.code,
            purchaseRequestId: item.id,
            expectedDate: a.deliveryDate,
            productId: a.productId,
            productCode: a.productCode,
            productName: a.productName,
            origin: a.origin,
            unitCode: a.unitCode,
            unitType: a.unitType,
            unitName: a.unitName,
            unitRate: a.unitRate,
            unitId: a.unitId,
            groupUnitId: a.groupUnitId,
            quantityRemaining: a.quantityRemaining,
            discountAmountDistribution: 0,
            discountAmountDistributionQd: 0,
            discountAmount: 0,
            totalDiscountAmount: 0,
            totalDiscountAmountQd: 0,
            discountAmountQd: 0,
            amountTax: 0,
            amountTaxQd: 0,
            discountPercent: 0
          })
        })
        handleGetListUnitModalEdit({
          getProductPagingCompareApi,
          list: newValue ?? [],
          setDetail: (s: any) => setValue('details', s),
          detail: newValue
        })
      }
      render()
    }
  }
}
export const defaultValueReceiptGoods: IReceiptGoods = {
  id: ''
}
export const defaultValuePurchaseCost: IPurchaseCost = {
  calculation: '*',
  exchangeRate: 1,
  currencyCode: 'VND',
  amountCost: 0,
  amountCostQd: 0,
  boolField1: false
}

export const defaultValue: IFDataPurchaseOrderDetail = {
  stockQuantity: 0,
  quantity: 0,
  unitPrice: 0,
  unitPriceQd: 0,
  productId: '',
  productCode: '',
  productName: '',
  note: "",
  amountNoTax: 0,
  amountNoTaxQd: 0,
  discountAmountDistribution: 0,
  discountAmountDistributionQd: 0,
  discountAmount: 0,
  totalDiscountAmount: 0,
  totalDiscountAmountQd: 0,
  discountAmountQd: 0,
  amountTax: 0,
  amountTaxQd: 0,
  totalAmount: 0,
  totalAmountQd: 0,
  discountPercent: 0,
  amount: 0,
  amountQd: 0,
  isDiscount: false,
  fieldId: generateUUID(),
  id: generateUUID(),
  boolField1: false
}
export const defaultValuePurchaseOrder: IFDataPurchaseOrder = {
  typeReference: 1,
  status: 0,
  purchaseDate: new Date(),
  paymentStatus: 0,
  receiptStatus: 0,
  discountPercent: 0,
  discountType: 0,
  amountNoTax: 0,
  amountDiscount: 0,
  amount: 0,
  amountTax: 0,
  amountTotal: 0,
  amountPayment: 0,
  totalAmount: 0,
  discountPurchaseAmount: 0,
  amountPaid: 0,
  amountReturn: 0,
  amountRefund: 0,
  amountRemaing: 0,
  discountValue: 0,
  distributionType: 0,
  currencyCode: 'VND',
  currentProcess: 'Nháp',
  exchangeRate: 1,
  calculation: '*',
  isAuto: 1,
  hasInvoice: true,
  purchaseForm: 0,
  typeWorkflow: 1,
  moduleCode: MODULECODE.PO,
  listPurchaseCost: [],
  listExpectedDelivery: [],
  listPaymentPlan: [],
  listReceiptGoods: [],
  dateFilter: [
    getFirstDayOfMonth(),
    getLastDayOfMonth()
  ],
  organizationId: getCurrentOrganizationId(),
  importWarehouseForm: 1,
  details: [defaultValue],
  intField4: 0
}


export const defaultValueRequestInspection: IAsn = {
  id: generateUUID(),
  organizationId: getCurrentOrganizationId(),
  type: 0,
  requestDate: new Date(),
  invoiceDate: new Date(),
  status: 0,
  calculation: '*',
  priorityLevel: '1',
  priorityLevel_number: 1,
  checkAll: true,
  note: "",
  Detail: [],
  Delete: [],
  isAuto: 0,
  moduleCode: MODULECODE.YCN
}

export const listTotal = {
  list: [
    { value: 'amount', label: 'amountNoTaxDes' },
    { value: 'amount', label: 'amountNoTaxExchangeDes', isQd: true },
    { value: 'amountTax', label: 'TotalTax' },
    { value: 'amountTax', label: 'TotalTaxQd', isQd: true },
    { value: 'amountTotal', label: 'totalAmountTaxDes' },
    { value: 'amountTotal', label: 'totalAmountTaxExchangeDes', isQd: true }
  ],
  indexBorderQd: [6, 10, 12],
  indexBorder: [3, 5, 6]
}

export const setPurchaseCost = ({
  getValues, data, setData
}: { getValues: any, data: IFDataPurchaseOrderDetail[], setData: any }) => {
  const loai = getValues('textField1')
  const tong = getValues('decimalField10') ?? 0
  if (loai !== 'TN' && !isStringNullOrEmpty(loai) && data.length > 0) {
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
        if ((!isStringNullOrEmpty(a.rowId) && a.rowId === last?.rowId) || (!isStringNullOrEmpty(a.id) && a.id === last?.id)) {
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