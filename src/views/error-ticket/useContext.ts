import { createContext } from 'react'
import { IUseContext } from "@src/domain/models/IUseContext"

export interface IContext extends IUseContext {
  openModal?: any,
  setTypeModal?: any,
  dataTableModal?: any,
  setDataTableModal?: any,
  dataSetPO?: any
  setDataSetPO?: any
  setOpenModal?: any
}

export const ErrorTicketContext = createContext<IContext>({})