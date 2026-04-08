import requester from '../requester'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
//import { IFDataRoleApi } from '@src/domain/models/IRolesPermissions'
import { MEALSHIFT } from '@src/domain/constants'
import { IFGetPagingApiParams, MealShiftAdd, MealShiftEdit } from '@src/domain/models/IMealShift'

const { URL_API } = MEALSHIFT

const config:AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const mealShiftApi = {
  getSealShiftApi: (id: string) => requester.get(`${URL_API.GET_MEALSHIFT}/${id}`, {}, config),
  getSealShiftPagingApi: (params: IFGetPagingApiParams) => requester.get(URL_API.GET_PAGING_MEALSHIFT_API, params, config),
  addSealShiftApi: (params: MealShiftAdd) => requester.post(URL_API.ADD_MEALSHIFT, params, config),
  editSealShiftApi: (id: string, params: MealShiftEdit) => requester.put(`${URL_API.UPDATE_MEALSHIFT}/${id}`, params, config),
  deleteSealShiftApi: (id: string) => requester.delete(`${URL_API.DELETE_MEALSHIFT}/${id}`, {}, config)
}

export default mealShiftApi
