import { createContext } from 'react'
import { IUseContext } from '../../ultility/any/IUseContext'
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
  setDataView?: any
}

export const TableConfigsContext = createContext<IContext>({})