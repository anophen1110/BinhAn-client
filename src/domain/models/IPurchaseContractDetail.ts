export interface IFDataPurchaseContractDetail {
    rowId?: string
    fieldId?: string,
    id?: string | undefined,
    purchaseOrderId?: string | undefined,
    contractId?: string | undefined,
    productId: string,
    productCode: string,
    productName: string,
    productCodeNcc?: string
    productNameNcc?: string
    productCodeKh?: string
    productNameKh?: string
    productImage?: string,
    originId?: string | undefined,
    originName?: string | undefined,
    origin?: string | undefined,
    groupUnitId?: string | undefined,
    unitId?: string | undefined,
    unitType?: string | undefined,
    unitCode?: string | undefined,
    unitName?: string | undefined,
    subUnitCode?: string | undefined,
    subUnitName?: string | undefined,
    unitRate: number,
    productUnitRate: number,
    orderMinimumQuantity: number,
    orderMaximumQuantity: number,
    orderMinimumQuantityExchange: number,
    orderMaximumQuantityExchange: number,
    contractQuantity: number,
    mass: number,
    subQuantity: number,
    quantity: number,
    unitPrice: number,
    unitPriceQd: number,
    stockQuantity: number,
    amount: number,
    amountQd: number,
    contractDiscountAmountDistribution: number,
    discountAmountDistribution: number,
    discountAmountDistributionQd: number,
    discountPercent: number,
    discountAmount: number,
    discountAmountQd: number,
    totalDiscountAmount: number
    totalDiscountAmountQd: number
    amountNoTax: number,
    amountNoTaxQd: number,
    amountTax: number,
    amountTaxQd: number,
    totalAmount: number,
    totalAmountQd: number,
    taxRate: number,
    taxImport?: string,
    tax?: string,
    taxCategoryId?: string,
    categoryId?: string,
    categoryRootId?: string,
    currencyCode?: string,
    currencyName?: string,
    expectedDate?: Date | undefined,
    note?: string | undefined,
    displayOrder: number | undefined,
    createdBy?: string | undefined,
    createdDate?: Date | undefined,
    updatedBy?: string | undefined,
    updatedDate?: Date | undefined
    createdByName?: string | undefined,
    updatedByName?: string | undefined,
    isDiscount: boolean,
    priceListName?: string
    priceListDetailId?: string
    warehouseId?: string
    warehouseCode?: string
    warehouseName?: string
    idGroupCategories?: string
    allocationRate: number
    purchaseRequestDetailId?: string
    quantityRemaining: number
    status: number
    discountType?: number
    parentDiscountType?: number
    isReturned?: boolean
    vendorCode?: string
    vendorName?: string
    vendorId?: string,
    saleOrderNumber?: string | undefined
    soId?: string
    sectorId?: string
    sectorCode?: string
    sectorName?: string
    manufacturerId?: string
    manufacturerCode?: string
    manufacturerName?: string
    customerId?: string
    customerCode?: string
    customerName?: string
    boolField1?: boolean // Hóa đơn
    decimalField1?: number //Số lượng nhập kho thực tế
    decimalField2?: number //Số lượng đề nghị nhập kho
    decimalField3?: number //Chi phí mua hàng
    textField4?: string // Đơn giá nhập khẩu
    textField3?: string // Bảo hành
    textField2?: string // Loại sản phẩm
    soCode?: string
    finishedProductName?: string
    file?: any
}


export interface IPurchaseContractDetailImportExcel{
    step?: number
    file?: any,
    sheetId?: string,
    headerRow?: number,
    organizationId?: string,
    productCode?: number,
    productName?: number,
    unitCode?: number,
    quantity?: number,
    unitPrice?: number,
    taxCategoryId?: number,
    note?: number,
    command?: number,
}
