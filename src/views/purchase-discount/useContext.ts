import { createContext } from 'react'
export interface IContext{
  windowSize?: any,
  dataSet?:any
  setDataSet?:any
  deleteDetail?:any
  setDeleteDetail?:any
  tableDetail?:any
  setTableDetail?:any
  handleModal?:any
  openModal?:any
  setOpenModal?:any
  typeModal?:any
  setTypeModal?:any,
  optionCurrency ?:any,
  setOptionCurrency?:any,
  setOpenModalPS?:any,
  openModalPS?:any,
  handleModalPS?:any,
  handleModalER?:any,
  setOpenModalER?:any,
  openModalER?:boolean,
  dataModalER?:any[],
  optionTaxCategory?:any,
  setOptionTaxCategory?:any,
  openModalDup?: boolean
  setOpenModalDup?:any
  handleModalDup?:any
  setOptionEmployee?:any
  optionEmployee?:any
  optionUnit?:any
  setOptionUnit?:any
  optionVendor?:any
  setOptionVendor?:any
  dataModalPO?: any;
  setDataModalPO?: any;
  dataItem?:any
  setDataItem?:any
  openModalImport?:boolean
  handleModalImport?:any 
  openModalPayment?: boolean
  handleModalPayment?:any
}

export interface IItem {
  status?: number | undefined;
  approveComment?: string | undefined;
}

export const PurchaseDiscountContext = createContext<IContext>({})