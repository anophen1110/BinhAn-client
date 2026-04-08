export interface IFDataVendorDetail {
    id?: string | undefined,
    asnId?: string | undefined,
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


export interface IVendorDetailImportExcel{
    step: number
    file?: any,
    sheetId?: string,
    warehouseId?: string,
    headerRow: number,
    toRow?: number,
    fromRow: number,
    code?:number,
    name?:number,
    contractType?:number,
    groupVendor?:number,
    country?:number,
    province?:number,
    district?:number,
    ward?:number,
    address?:number,
    phone?:number,
    email?:number,
    taxCode?:number,
    fax?:number,
    quantity?: number,
    note?: number,
    status?:number
    groupVendorName?:number
    birthDay?:number
    birthMonth?:number
    birthYear?:number
    groupEmployeeName?:number
    typeName?:number
    statusName?:number
  }
  
export interface IVendorDetailValidateExcel {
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