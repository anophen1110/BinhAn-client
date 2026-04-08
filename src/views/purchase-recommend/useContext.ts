import { createContext } from 'react'
import {IUseContext} from "@src/domain/models/IUseContext"
export interface IContext extends IUseContext{
  dataTableDetail?: any;
  setDataTableDetail?: any;
  dataDeleteDetail?: any;
  setDataDeleteDetail?: any;
  optionCurrency?:any; 
  optionUnit?:any,
  handleModalDX?:any
  openModalDX?:any
  setOpenModalDX?:any
  setDataSetDX?:any
  dataSetDX?:any
  setTypeModalDX?:any
  typeModalDX?:any
}

export const PurchaserecommendContext = createContext<IContext>({})