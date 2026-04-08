import { IUseContext } from '@src/domain/models/IUseContext'
import { createContext } from 'react'

export interface IContext extends IUseContext{
    itemMenu?: any
}

export const RpChiPhiDonHangContext = createContext<IContext>({})