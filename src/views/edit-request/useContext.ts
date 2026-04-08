import { createContext } from 'react'
import {IUseContext} from "@src/domain/models/IUseContext"
export interface IContext extends IUseContext{
  typeRequest?: any,
  setTypeRequest?: any
}
export interface IDataTable {
  id?: string
  type: number,
  purchaseRequestId?: string | undefined,
  purchaseOrderId?: string | undefined,
  title: string,
  vendorId?: string | undefined,
  reason?: string | undefined,
  date?: Date | undefined,
  employeeId?: string | undefined,
  approverId?: string | undefined,
  status?: number | undefined,
}

export interface IItem extends IDataTable{
}

export const EditRequestContext = createContext<IContext>({})