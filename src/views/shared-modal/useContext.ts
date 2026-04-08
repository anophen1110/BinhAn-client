import { createContext } from "react"

export interface IContext {
  windowSize?: any
  openModalSM?: any
  handleOpenModalSM?: any
  dataSetSM?: any
  setDataSetSM?: any
  handleOpenModalInventory?:any
  openModalInventory?:boolean
  setDataInventory?:any 
  dataInventory?:any[]
}

export const ShareModalContext = createContext<IContext>({})
