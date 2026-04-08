export interface IFDataAsnDetail {
    id?: string | undefined,
    asnId?: string | undefined,
    orderCode: string | undefined,
    orderId: string | undefined,
    contractId?: string | undefined,
    productId: string,
    productCode: string,
    productName: string,
    productImage?: string,
    origin?: string | undefined,
    unitType?: string | undefined,
    unitId?: string | undefined,
    unitCode?: string | undefined,
    unitName?: string | undefined,
    quantity: number,
    unitPrice: number,
    stockQuantity: number,
    poNumber?: string,
    discountType?: number | undefined,
    discountPercent: number,
    discountAmount: number,
    totalAmount: number,
    amountNoTax: number,
    amountTax: number,
    taxRate?: number,
    tax?: string,
    categoryId?: string,
    categoryRootId?: string,
    categoryRootName?: string,
    idGroupCategories?: string,
    currency?: string,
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
    multiPacking?: boolean
    weight?: number
    height?: number
    length?: number
    width?:number
    packages?:number
    key?:number
    index?:number
    fieldId?:string
}


export interface IAsnDetailImportExcel{
    step: number
    file?: any,
    sheetId?: string,
    warehouseId?: string,
    headerRow?: number,
    toRow?: number,
    fromRow?: number,
    productCode?: number,
    productName?: number,
    unitCode?: number,
    unitName?: number,
    quantity?: number,
    note?: number
  }
  
export interface IAsnDetailValidateExcel {
    file?: any,
    sheetId?: string,
    headerColumn?: number,
    productCode?: number,
    productName?: number,
    unitCode?: number,
    unitName?: number,
    quantity?: number,
    note?: number
  }