import { createContext } from 'react'
import {IUseContext} from "@src/domain/models/IUseContext"
export interface IContext extends IUseContext{
    handleModal?:any
    handleModalBank?:any;
    openModalBank?:any;
    dataDetail?:any[]
    setDataDetail?:any
    optionCurrency?:any
    optionPaymentMethod?:any
    handleOpenModalSM?:any
    setDataSetSM?:any
    optionVendor?:any
    setOptionVendor?:any
    setOptionEmployee?:any
    optionEmployee?:any
    openModalPayment?: boolean
    handleModalPayment?:any
}
export const AdvanceRequestContext = createContext<IContext>({})