import { createContext } from 'react'
import {IUseContext} from "@src/domain/models/IUseContext"
export interface IContext extends IUseContext{
  setOpenModal?: any,
  setTypeModal?: any,
  handleModalOrder?: any,
  openModalOrder?: any,
  setOpenModalOrder?: any
}

export const TargetSetupContext = createContext<IContext>({})