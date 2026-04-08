import { createContext } from 'react'
import {IUseContext} from "@src/domain/models/IUseContext"
export interface IContext extends IUseContext{
  dataTableDetail?:any,
  setDataTableDetail?:any,
  dataModalDetail?:any,
  setDataModalDetail?:any,
  dataDeleteDetail?:any,
  setDataDeleteDetail?:any,
  rowInfoDetail?:any,
  setRowInfoDetail?:any,
  setValueEditor? : any,
  valueEditor? : any,
  setValueEditorUpdate? : any,
  valueEditorUpdate? : any,
  dataAtt?:any,
  setDataAtt?:any,
  dataDeleteAtt?:any,
  setDataDeleteAtt?:any,
  dataSet?:any
  setDataSet?:any
  dataModal?: any;
  setDataModal?: any;
  handleModal?:any
  openModal?:any
  setOpenModal?:any
  typeModal?:any
  setTypeModal?:any,
  tabIndex?: any,
  setTabIndex?: any,
  handleModalPO?:any
  setTypeModalPO?:any,
  setDataSetPO?:any
  dataPurchaseContract?:any
  setDataPurchaseContract?:any
  optionCurrency?:any[]
  optionContractType?:any[]|undefined
  optionEmployee?:any[]
  setOptionEmployee?:any
  optionPaymentTerm?:any[]
  optionVendor?:any[]
  setOptionVendor?:any
  optionProduct?:any[]
  optionTaxCategory?:any[]
  optionContractTerm?:any[]
  dataSourceFilter?:any[],
  dataDetail?:any,
  setDataDetail?:any,
  dataSetHD?:any
  setDataSetHD?:any
  handleModalHD?:any
  openModalHD?:any
  setOpenModalHD?:any
  typeModalHD?:any
  setTypeModalHD?:any,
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
  approveComment: string,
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
  amountDiscount: number,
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

export const PurchaseContractContext = createContext<IContext>({})