import { createContext } from 'react'
import {IUseContext} from "@src/domain/models/IUseContext"
export interface IContext extends IUseContext{}


export interface IDataTable {
  id?: string,
  code: string,
  name: string,
  description?: string,
  status: number
}

export interface IItem extends IDataTable{
}

export const ImportMethodContext = createContext<IContext>({})