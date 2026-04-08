export interface IFDataPurchaseOrderDetail {
    id?: string | undefined,
    parentId?: string
    purchaseOrderId?: string | undefined,
    contractId?: string | undefined,
    productId: string,
    productCode: string,
    productName: string,
    productImage?: string,
    origin?: string | undefined,
    originId?: string | undefined,
    originName?: string | undefined,
    groupUnitId?: string | undefined,
    unitId?: string | undefined,
    unitType?: string | undefined,
    unitCode?: string | undefined,
    unitName?: string | undefined,
    subUnitCode?: string | undefined,
    subUnitName?: string | undefined,
    unitRate?: number,
    productUnitRate?: number,
    orderMinimumQuantity?: number,
    orderMaximumQuantity?: number,
    orderMinimumQuantityExchange?: number,
    orderMaximumQuantityExchange?: number,
    contractQuantity?: number,
    mass?: number,
    subQuantity?: number,
    quantity: number,
    unitPrice: number,
    unitPriceQd: number,
    stockQuantity: number,
    amount: number,
    amountQd: number,
    contractDiscountAmountDistribution?: number,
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
    taxRate?: number,
    taxImport?: string,
    tax?: string,
    taxCategoryId?: string,
    categoryId?: string,
    categoryRootId?: string,
    currencyCode?: string,
    currencyName?: string,
    expectedDate?: Date | undefined,
    note?: string | undefined,
    displayOrder?: number | undefined,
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
    fieldId?: string
    rowId?: string
    allocationRate?: number
    purchaseRequestDetailId?: string
    quantityRemaining?: number
    status?: number
    discountType?: number
    parentDiscountType?: number
    isReturned?: boolean
    vendorCode?: string
    vendorName?: string
    vendorId?: string
    productCodeNcc?: string
    productNameNcc?: string
    productCodeKh?: string
    productNameKh?: string
    specification?: string
    fisishedProductName?: string
    saleOrderNumber?: string
    file?:any
    soId?: string
    soCode?: string
    inputPrice?: number
    decimalField1?: number //Số lượng nhập kho thực tế
    decimalField2?: number //Số lượng đề nghị nhập kho
    decimalField3?: number //Chi phí mua hàng
    decimalField4?: number // đơn giá Nhập khẩu
    decimalField5?: number // Số lượng còn lại
    decimalField6?: number // % thuế NK
    decimalField7?: number // Số lượng trả lại lần này
    decimalField8?: number // Tổng số lượng trả lại
    decimalField9?: number // Đơn giá gần nhất
    textField4?: string // Lịch sử trả lại
    textField3?: string // Bảo hành
    textField2?: string // Loại sản phẩm
    textField1?: string // data json chi tiết đề nghị mua
    boolField1?: boolean // Hóa đơn
    sectorId?: string
    sectorCode?: string
    sectorName?: string
    manufacturerId?: string
    manufacturerCode?: string
    manufacturerName?: string
    customerId?: string
    customerCode?: string
    customerName?: string
    quantityRequest?: number
    quantityNg?: number
    unitNameRequest?: string
    expectedDelivery?: any[]
    optionUnitRequest?: any[]
    optionUnitQdRequest?: any[]
    classify?: number
}

export interface IPurchaseOrderDetailImportExcel{
    step?: number
    file?: any,
    sheetId?: string,
    headerRow?: number,
    productCode?: number,
    productName?: number,
    unitCode?: number,
    warehouseName?: number,
    quantity?: number,
    unitPrice?: number,
    taxCategoryId?: number,
    discountAmount?: number,
    discountPercent?: number,
    expectedDate?:number,
    note?: number,
    command?: number,
}
