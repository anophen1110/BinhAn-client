import { createContext } from 'react'
import {IUseContext} from "@src/domain/models/IUseContext"
export interface IContext extends IUseContext{
    dataSubItem?: any,
    setDataSubItem?: any,
    dataTableDetail?:any,
    setDataTableDetail?:any,
    dataTableRelated?:any,
    setDataTableRelated?:any,
    dataDeleteDetail?:any,
    setDataDeleteDetail?:any,
    dataDeleteRelated?:any,
    setDataDeleteRelated?:any,
    dataAttachment?:any,
    setDataAttachment?:any,
    setInputFocus?: any
    optionUnit?:any[]
    setOptionUnit?:any
  }
export interface IContext extends IUseContext{
    dataSetPO?:any
    setDataSetPO?:any
    dataModalPO?: any;
    setDataModalPO?: any;
    handleModalPO?:any
    openModalPO?:any
    setOpenModalPO?:any
    typeModalPO?:any
    setTypeModalPO?:any,
    handleSidebar?:any
    openModalImport?:boolean
    handleModalImport?:any
  }

export const GroupVendorContext = createContext<IContext>({})