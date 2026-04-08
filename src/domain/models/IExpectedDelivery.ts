export interface IExpectedDelivery {
    id?:string
    fieldId?:string
    rowId?:string
    purchaseProductId?: string
    productCode?: string
    productId?: string
    productName?: string
    unitCode?: string
    unitId?: string
    unitName?: string
    quantity?: number
    quantityExpected?: number
    actualQuantityImported?: number
    expectedDate?:Date
    note?: string
    isChange?:boolean
}
export interface IFResponseListExpectedDeliveryApi {
    items: IExpectedDelivery[];
    total: number;
    pageSize: number;
    pageIndex: number;
    status: boolean;
    detailErrors: any;
  }