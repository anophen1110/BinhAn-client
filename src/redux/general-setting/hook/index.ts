import { RootState, useAppDispatch, useAppSelector } from "@src/redux/configureStore"
import * as store from '../store'
export const useGeneralSetting = () => {

  const dispatch = useAppDispatch()

  const {
    checkInit
  } = useAppSelector((state: RootState) => state.generalSetting)

  interface IFDataGeneralSetting {
    id?: string
    organizationId: string
    type: string
    name: string
    resourceCode: string
    value: any
  }

  interface IFListBoxGeneralSetting {
    organizationId: string
    type: string
    name?: string
    resourceCodes: string
  }

  const getListGeneralSettingApi = (params: IFListBoxGeneralSetting) => {
    return dispatch(store.getListBoxApi(params))
  }

  const updateGeneralSettingApi = (params: IFDataGeneralSetting) => {
    return dispatch(store.updateApi(params))
  }

  const deleteGeneralSettingApi = (params: string) => {
    return dispatch(store.deleteApi(params))
  }

  const printDocumentApi = (params: any) => {
    return dispatch(store.printDocumentApi(params))
  }
  
  return {
    checkInit,
    getListGeneralSettingApi,
    deleteGeneralSettingApi,
    updateGeneralSettingApi,
    printDocumentApi
  }
}