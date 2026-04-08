import { createContext } from 'react'
export interface IContext{
  windowSize?: any,
  dataSet?:any
  setDataSet?:any
  tableDetail?:any
  setTableDetail?:any
  handleModal?:any
  openModal?:any
  setOpenModal?:any
  typeModal?:any
  setTypeModal?:any,
  typeCustomer?: any,
  setTypeCustomer?:any,
  optionVendor?:any,
  optionWarehouse?:any
  optionPurchaseOrder?:any,
  optionCurrency ?:any,
  setOptionCurrency?:any,
  setOpenModalPS?:any,
  openModalPS?:any,
  handleModalPS?:any,
  handleModalER?:any,
  setopenModalER?:any,
  openModalER?:boolean,
  dataModalER?:any[],
  setOptionWarehouse?:any,
  optionReasonReturn?:any,
  setOptionReasonReturn?:any,
  optionTaxCategory?:any,
  createROFromPO?:any,
  setCreateROFromPO?:any,
  openModalDup?: boolean
  setOpenModalDup?:any
  handleModalDup?:any
  setOptionEmployee?:any
  optionEmployee?:any
  optionUnit?:any
  setOptionUnit?:any
  setOptionVendor?:any
  setDataSetPO?:any
  handleModalPO?:any,
  handleModalImport?:any,
  dataItem?:any
  setDataItem?:any,
  openModalImport?:boolean,
  openModalPayment?: boolean
  handleModalPayment?:any
}

export interface IItem {
  status?: number | undefined;
  approveComment?: string | undefined;
}

export const ReturnContext = createContext<IContext>({})