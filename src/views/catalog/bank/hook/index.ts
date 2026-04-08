import { RootState, useAppDispatch, useAppSelector } from "@src/redux/configureStore"
import * as bankStore from '../store'
import { IFDataBanks, IFListBoxBanksApi } from "@src/domain/models/IBank"
import { IFPagingApiParams } from "@src/domain/models/IPaging"
export const useBanks = () => {
  const dispatch = useAppDispatch()

  const {
    checkInit
  } = useAppSelector((state: RootState) => state.bank)

  const getPagingBanksApi = (params: IFPagingApiParams) => {
    return dispatch(bankStore.getPagingApi(params))
  }

  const getListBoxBanksApi = (params: IFListBoxBanksApi) => {
    return dispatch(bankStore.getListBoxApi(params))
  }

  const addApi = (params: IFDataBanks) => {
    return dispatch(bankStore.addApi(params))
  }

  const updateApi = (params: IFDataBanks) => {
    return dispatch(bankStore.updateApi(params))
  }
  const deleteApi = (params: string) => {
    return dispatch(bankStore.deleteApi(params))
  }

  return {
    checkInit,
    getPagingBanksApi,
    getListBoxBanksApi,
    addApi,
    updateApi,
    deleteApi
  }
}
