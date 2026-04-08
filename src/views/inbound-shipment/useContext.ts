import { createContext } from 'react'
import {IUseContext} from "@src/domain/models/IUseContext"
export interface IContext extends IUseContext{
  control?: any,
  setValue?: any,
  handleSubmit?: any,
  errors?: any,
  clearErrors?: any

}
export interface IDataTable {
  documentNumber: string,
  date: any,
  customsClearanceNo: string,
  expectedDeliveryDate: any,
  actualDeliveryDate: any,
  externalDocumentNumber: string,
  status: number
}

export interface IItem extends IDataTable{
  vesselNumber: string,
  customsClearanceDate: any,
  billOfLading: string
  bLDate: any
  totalQty: string
  note: string
}

export const InboundShipmentContext = createContext<IContext>({})