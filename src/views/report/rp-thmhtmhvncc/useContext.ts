import { IParamenterReport } from '@src/domain/models/IReport'
import { IUseContext } from '@src/domain/models/IUseContext'
import { createContext } from 'react'
export interface IContext extends IUseContext{
    handleOpenModal?:any
    defaultValues?:IParamenterReport
}
export const RpThmhtmhvnccContext = createContext<IContext>({})