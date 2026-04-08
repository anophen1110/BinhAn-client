import { createContext } from 'react'
import {IUseContext} from "@src/domain/models/IUseContext"
export interface IContext extends IUseContext{
  dataTableDetail?: any;
  setDataTableDetail?: any;
  dataDeleteDetail?: any;
  setDataDeleteDetail?: any;
  optionCurrency?:any; 
  optionUnit?:any,
}

export const PriceListContext = createContext<IContext>({})