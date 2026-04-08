import { createContext } from "react"
import { IUseContext } from "@src/domain/models/IUseContext"

export interface IContext extends IUseContext {
  openModal?: any
  setTypeModal?: any
  setTypeSubModal?: any
  listCustomer?: any
  listEmployee?: any
  optionStatus?: any
  dataItemQuotation?: any
  setDataItemQuotation?: any
  store?: any
}

export const RequestAQuoteContext = createContext<IContext>({})
