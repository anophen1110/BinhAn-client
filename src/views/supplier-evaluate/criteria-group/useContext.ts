import { IUseContext } from '@src/domain/models/IUseContext'
import { createContext } from 'react'
export interface IContext extends IUseContext{
  listFileInfo? : any,
  setListFileInfo?: any,
  openModalDetail?: any,
  handleModalDetail?: any,
}
export interface IContextModel  {
  control?: any,
  clearErrors?: any,
  setValue?: any,
  getValues?: any,
  errors? : any,
  startD?: any,
  setStartDate?: any,
  endD?: any,
  setEndDate?: any,
  watch?: any,
  listDetails?: any,
  setListDetails?: any,
  ListDelete?: any,
  setListDelete?: any,
}

export const salesGroupContext = createContext<IContext>({})

export const salesGroupModelContext = createContext<IContextModel>({})