import { createContext } from 'react'
import {IUseContext} from "@src/domain/models/IUseContext"
export interface IContext extends IUseContext{
  setOpenModal?: any,
  setTypeModal?: any,
  handleModalOrder?: any,
  openModalOrder?: any,
  setOpenModalOrder?: any,
  dataDetail?: any,
  setDataDetail?: any,
  dataChildren?: any,
  setDataChildren?: any,
  openCollectTops?: any, 
  setOpenCollectTops?: any
  criteriaGroup?: any
  setCriteriaGroup?: any
  dataOpenRoot?: any
  setDataOpenRoot?: any,
  dataRoot?: any, 
  setDataRoot?: any,
  dataView?: any,
  setDataView?: any,
  optionVendor?:any[]
  setOptionVendor?: any
}

export const SupplierReviewsContext = createContext<IContext>({})