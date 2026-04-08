import requester from '../requester'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import {  PERSONALTAXRULE } from '@src/domain/constants'
import { IFGetPagingApiParams, Personaltaxrule } from '@src/domain/models/IPersonaltaxrule'

const { URL_API } = PERSONALTAXRULE

const config:AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const personaltaxruleApi = {
  getpersonaltaxruleApi: (id: string) => requester.get(`${URL_API.GET_PERSONALTAXRULE}/${id}`, {}, config),
  getpersonaltaxrulePagingApi: (params: IFGetPagingApiParams) => requester.get(URL_API.GET_PAGING_PERSONALTAXRULE_API, params, config),
  addpersonaltaxruleApi: (params: Personaltaxrule) => requester.post(URL_API.ADD_PERSONALTAXRULE, params, config),
  editpersonaltaxruleApi: (id: string, params: Personaltaxrule) => requester.put(`${URL_API.UPDATE_PERSONALTAXRULE}/${id}`, params, config),
  deletepersonaltaxruleApi: (id: string) => requester.delete(`${URL_API.DELETE_PERSONALTAXRULE}/${id}`, {}, config)
}

export default personaltaxruleApi
