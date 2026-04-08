

export interface IReturnOrderDetailImportExcel{
  step?: number
  file?: any,
  sheetId?: string,
  headerRow?: number,
  productCode?: number,
  productName?: number,
  unitCode?: number,
  quantityReturn?: number,
  reasonReturnName?: number,
  unitPrice?:number,
  tax?:number,
  taxRate?:number,
  toRow?:number,
  fromRow?:number,
  unitName?:number
  }