import { IUseContext } from '@src/domain/models/IUseContext'
import { createContext } from 'react'
export interface IContext extends IUseContext{
 
}
export const RpThmhtmhvnccDetailContext = createContext<IContext>({})