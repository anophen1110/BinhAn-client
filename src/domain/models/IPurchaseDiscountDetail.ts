

export interface IPurchaseDiscountDetailImportExcel{
    step?: number
    file?: any,
    sheetId?: string,
    headerRow?: number,
    productCode?: number,
    productName?: number,
    unitCode?: number,
    quantity?: number,
    note?: number,
    unitPrice?:number,
    tax?:number,
    taxRate?:number,
    toRow?:number,
    fromRow?:number,
    unitName?:number

  }

// export interface IPurchaseDiscordDetailImportExcel{
//     step?: number
//     file?: any,
//     sheetId?: string,
//     headerRow?: number,
//     productCode?: number,
//     productName?: number,
//     unitCode?: number,
//     warehouseName?: number,
//     quantity?: number,
//     unitPrice?: number,
//     taxCategoryId?: number,
//     discountAmount?: number,
//     discountPercent?: number,
//     note?: number,
//     command?: number,
// }
