import { createContext } from 'react'
import { IUseContext } from '../../ultility/any/IUseContext'

export interface IContext extends IUseContext{
  setOpenModal?: any,
  setTypeModal?: any,
  handleModalOrder?: any,
  openModalOrder?: any,
  setOpenModalOrder?: any,
  dataRoot?: any, 
  setDataRoot?: any,
}

export const OptionConfigsContext = createContext<IContext>({})