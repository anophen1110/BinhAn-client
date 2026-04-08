import { isObjEmpty } from "@src/utility/Utils"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { removeDuplicateArray } from "@src/utility/hooks/removeDuplicateArray"
import { rplNumber } from '@src/utility/hooks/replaceNumberNullOrUndefined'
import { funcGetInventoryDetailByListId } from "@src/views/purchase-order/function/modal"

export const funcChangeDataContract = (dataPurchaseContract: any, setValue: any, getObjectByCodeApi: any, changeGroupEmployee: any, getInventoryDetailByListIdApi: any, setData: any, optionUnit: any[]) => {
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
          changeGroupEmployee(rs.groupEmployeeId ?? '')
        }
      })
    if (item.purchaseContractDetail?.length > 0) {
      const render = async () => {
        const value = item.purchaseContractDetail
        const listId = value?.map((a: any) => a.productId)
        const inventory: any = await funcGetInventoryDetailByListId(listId)

        const newValue = await value?.map((a: any) => {
          const stock = (inventory as any[])?.find((b: any) => a.productId === b.productId)?.stockQuantity
          const unit = optionUnit.find((b: any) => b.code === a.unitCode)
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
            unitRate: unit?.rate,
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

export const funcChangeDataPurchaseRequest = (dataPurchaseRequest: any, setValue: any, getObjectByCodeApi: any, changeGroupEmployee: any, getInventoryDetailByListIdApi: any, setDataModalPO: any) => {
  if (!isObjEmpty(dataPurchaseRequest)) {
    const item = dataPurchaseRequest
    setValue('purchaseTypeId', item.purchaseTypeId)
    setValue('purchaseType', item.purchaseType)
    setValue('currencyCode', item.currencyCode)
    setValue('currencyName', item.currencyName)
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
          getObjectByCodeApi(rsVendor[0].code)
            .unwrap()
            .then((rs: any) => {
              if (rs) {
                setValue('groupEmployeeId', rs.groupEmployeeId)
                setValue('groupEmployeeName', rs.groupEmployeeName)
                setValue('groupEmployeeCode', rs.groupEmployeeCode)
                changeGroupEmployee(rs.groupEmployeeId ?? '')
              }
            })
        }
        const listId = value?.map((a: any) => a.productId)
        const inventory: any = await funcGetInventoryDetailByListId(listId)      
        const newValue = await value?.map((a: any) => {
          const stock = (inventory as any[])?.find((b: any) => a.productId === b.productId)?.stockQuantity
          return ({
            currency: item.currencyCode,
            purchaseRequestDetailId: a.id,
            purchaseRequestDetailIdOrigin: a.id,
            id: null,
            fieldId: a.id,
            rowId: a.id,
            stockQuantity: stock,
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
        setTimeout(() => {
          setDataModalPO([...newValue])
        }, 500)
      }
      render()
    }
  }
}
