import { createContext } from 'react'
import { IUseContext } from "@src/domain/models/IUseContext"

export interface IContext extends IUseContext {
  openModalPW?: any
  handleModalPW?: any
  setOpenModalPW?: any
  handleOpenModal?: any
  dataTableModal?: any,
  setDataTableModal?: any,
  setOpenModal?: any
  optionPurchaseType?: any
  optionPurchaseContent?: any[]
  dataDetail?: any[]
  setDataDetail?: any
  dataSetPW?: any
  setDataSetPW?: any
  listData?: any[]
  setListData?: any
  listDatapurchaseOrderCode?: any
  setListDatapurchaseOrderCode?: any
}

export const PaymentWaitingContext = createContext<IContext>({})