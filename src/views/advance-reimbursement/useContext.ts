import { createContext } from 'react'
import { IUseContext } from "@src/domain/models/IUseContext"

export interface IContext extends IUseContext {
  hasWorkflow?: any,
  setOpenModal?: any,
  dataDetail?:any, 
  setDataDetail?:any,
  typeModalSub?: any
  setTypeModalSub?: any
  handleModalSub?: any
  openModalSub?: any;
}

export const AdvanceReimbursementContext = createContext<IContext>({})