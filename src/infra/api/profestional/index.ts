import requester from '../requester'
import { PROFESSIONALS } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataProfessional, IFPagingApi } from '@src/domain/models/IProfessional'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const professionalApi = {
  getPagingApi: (params: IFPagingApi) => requester.get(PROFESSIONALS.URL_API.GET_PAGING_API, params, config),
  getByIdApi: (id: string) => requester.get(`${PROFESSIONALS.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getlistApi: () => requester.get(PROFESSIONALS.URL_API.GET_LIST_API, {}, config),
  addApi: (params: IFDataProfessional) => requester.post(PROFESSIONALS.URL_API.ADD_API, params, config),
  editApi: (params: IFDataProfessional) => requester.put(PROFESSIONALS.URL_API.UPDATE_API, params, config),
  deleteApi: (id: string) => requester.delete(`${PROFESSIONALS.URL_API.DELETE_API}/${id}`, {}, config)
}

export default { professionalApi }
