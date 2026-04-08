import { createContext } from 'react'
import {IUseContext} from "@src/domain/models/IUseContext"
export interface IContext extends IUseContext{
    activeTabTable?:any
    setActiveTabTable?:any
    typeSubModal?: any
    setTypeSubModal?: any
    setTypeModal?: any
    openModal?: any
}

export const PaymentInvoiceContext = createContext<IContext>({})