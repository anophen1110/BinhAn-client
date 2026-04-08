import { createContext } from 'react'

export interface IContext{
  windowSize?: any
}

export const ReportContext = createContext<IContext>({})