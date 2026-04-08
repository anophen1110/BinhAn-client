import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as districtStore from '../store'

import {
  IFListBoxDistrictApi,
  IFDataDistrict
} from '@src/domain/models/IDistrict'
import { IFDataSort } from '@src/domain/models/ISort'
import { IFopPagingRequest } from '@src/domain/models/IModel'

export const useDistrict = () => {
  const dispatch = useAppDispatch()
  const {
    checkInit
  } = useAppSelector((state: RootState) => state.districts)

  const getDistrictPagingApi = (params: IFopPagingRequest) => {
    return dispatch(districtStore.getPagingApi(params))
  }

  const getDistrictByIdApi = (params: string) => {
    return dispatch(districtStore.getByIdApi(params))
  }

  const getListDistrictApi = (params: IFListBoxDistrictApi) => {
    return dispatch(districtStore.getListBoxApi(params))
  }

  const addDistrictApi = (params: IFDataDistrict) => {
    return dispatch(districtStore.addApi(params))
  }

  const editDistrictApi = (params: IFDataDistrict) => {
    return dispatch(districtStore.editApi(params))
  }

  const sortDistrictApi = (params: IFDataSort) => {
    return dispatch(districtStore.sortApi(params))
  }

  const deleteDistrictApi = (id: string) => {
    return dispatch(districtStore.deleteApi(id))
  }


  return {
    checkInit,
    getDistrictPagingApi,
    getDistrictByIdApi,
    getListDistrictApi,
    addDistrictApi,
    editDistrictApi,
    sortDistrictApi,
    deleteDistrictApi
  }
}
