import { createContext } from 'react'
import {IUseContext} from "@src/domain/models/IUseContext"
export interface IContext extends IUseContext{
  type?: number,
  clearErrors?: any,
  dataModalDetail?:any,
  dataAtt?:any,
  setDataAtt?:any,
  dataDeleteAtt?:any,
  setDataDeleteAtt?:any,
  dataSetIW?:any
  setDataSetIW?:any
  dataModalIW?: any;
  setDataModalIW?: any;
  handleModalIW?:any
  openModalIW?:any
  setOpenModalIW?:any
  typeModalIW?:any
  setTypeModalIW?:any,
  isExistOrder?: boolean,
  setIsExistOrder?:any,
  orderFromPOrder?:any
  setOrderFromPOrder?: any
  optionUnit?: any
  optionWarehouse?: any
  optionVendor?: any,
  openModalImport?:boolean,
  handleModalImport?:any,
  tableDetail?:any,
  setTableDetail?:any
}
export interface IDataTable {
  number: string,
  type: number,
  vendorID: string,
  signDate: any,
  totalAmountNoVAT: any,
  amountLiquidation: string,
  status: number
}

export interface IItem extends IDataTable{
  currencyID: string,
  exchangeRate: string,
  organizationID: string,
  form: number,
  workflowID: string,

  addressID: string,

  startDate: any,
  endDate: any,

  departurePortID: string,
  destinationPortID: string,
  eTD: string,
  eTA: string,
  lastDeliveryDate: string,
  importMethodID: string,
  incotermID: string,
  paymentMethodID: string,
  address: string,

  paymentDate: any,
  deliveryDate: any,
  representative: string,
  employeeID: string,
  reference: string,
  addressShippingID: string,

  amountNoTax: string,
  amountNoTaxExchange: string,
  totalAmount: string,
  totalAmountExchange: string,
  amountLiquidationExchange: string,
  liquidationDate: any,
  reason: string,
  note: string,

  contractTermID: string,
  content: string

}

export interface IDetail {
  id?: string | undefined,
  purchaseContractId?: string | undefined,
  itemId: string,
  itemCode: string,
  itemName: string,
  madeInId?: string | undefined,
  unitId: string,
  quantity: number,
  unitPrice: number,
  unitPriceNoTax?: number | undefined,
  discountType: number,
  percentage?: number | undefined,
  amountDiscount?: number | undefined,
  amountDiscountExchange?: number | undefined,
  lastUnitPrice: number,
  amountNoTax: number,
  amountNoTaxExchange: number,
  tax?: number | undefined,
  amountTax?: number | undefined,
  totalAmount: number,
  totalAmountExchange: number,
  purchaseQuantity?: number | undefined,
  remainQuantity?: number | undefined,
  displayOrder?: number | undefined
}

export const ImportWarehouseContext = createContext<IContext>({})