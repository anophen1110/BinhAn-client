import { createContext } from 'react'
import {IUseContext} from "@src/domain/models/IUseContext"
export interface IContext extends IUseContext{
  setOpenModalER?:any;
  openModalViewPR?:any;
  optionCurrency ?:any,
  optionPaymentMethod?: any,
  handleModalPS?:any,
  optionVendor?:any,
  setOptionVendor?:any,
  optionEmployee?:any
  setOptionEmployee?: any
  openModalPayment?: boolean
  handleModalPayment?:any
  openModalPW?: any
  handleModalPW?: any
  setOpenModalPW?: any
  dataTableModal?: any,
  setDataTableModal?: any,
  dataSetPW?: any
  setDataSetPW?: any
}

export const PaymentRequestContext = createContext<IContext>({})