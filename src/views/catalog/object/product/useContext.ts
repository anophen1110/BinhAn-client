import { createContext } from 'react'
import { IUseContext } from "@src/domain/models/IUseContext"
export interface IContext extends IUseContext {
  setOpenModalDetail?:any,
  openModalVariant?:boolean,
  handleModalVariant?:any,
}

export const ProductContext = createContext<IContext>({})