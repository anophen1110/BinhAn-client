import { createContext } from 'react'
import {IUseContext} from "@src/domain/models/IUseContext"
export interface IContext extends IUseContext{
  listEmployeeGroup?:any,
  handleModalDetail?: any,
  dataTableDetail?:any,
  setDataTableDetail?:any,
  dataDeleteDetail?:any,
  setDataDeleteDetail?:any
  openModalDetail?:any
  dataSidebar?: any
  setDataSidebar?: any
  typeSidebar?: any
  setTypeSidebar?: any
}
export interface IDataTable {
  code: string,
  name: string,
  departmentID: string,
  userID: string,
  organizationID: string,
  jobID: string,
  status: number

}

export interface IItem extends IDataTable{
}

export const SalesStaffContext = createContext<IContext>({})