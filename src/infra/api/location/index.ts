import requester from '../requester'
import { DISTRICT, COUNTRY, STATEPROVINCE, WARD } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFListBoxCountryApi, IFDataCountry } from '@src/domain/models/ICountry'
import { IFListBoxDistrictApi, IFDataDistrict } from '@src/domain/models/IDistrict'
import { IFListBoxStateProvinceApi, IFDataStateProvince } from '@src/domain/models/IStateProvince'
import { IFListBoxWardApi, IFDataWard } from '@src/domain/models/IWard'
import { IFDataSort } from '@src/domain/models/ISort'
import { IFopPagingRequest } from '@src/domain/models/IModel'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const countryApi = {
  getPagingApi: (params: IFopPagingRequest) => requester.get(COUNTRY.URL_API.GET_PAGING_API, params, config),
  getListBoxApi: (params: IFListBoxCountryApi) => requester.get(COUNTRY.URL_API.GET_LISTBOX_API, params, config),
  getByIdApi: (id: string) => requester.get(`${COUNTRY.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  addApi: (params: IFDataCountry) => requester.post(COUNTRY.URL_API.ADD_API, params, config),
  editApi: (params: IFDataCountry) => requester.put(COUNTRY.URL_API.UPDATE_API, params, config),
  sortApi: (params: IFDataSort) => requester.put(COUNTRY.URL_API.SORT_API, params, config),
  deleteApi: (id: string) => requester.delete(`${COUNTRY.URL_API.DELETE_API}/${id}`, {}, config)
}

const districtApi = {
  getPagingApi: (params: IFopPagingRequest) => requester.get(DISTRICT.URL_API.GET_PAGING_API, params, config),
  getListBoxApi: (params: IFListBoxDistrictApi) => requester.get(DISTRICT.URL_API.GET_LISTBOX_API, params, config),
  getByIdApi: (id: string) => requester.get(`${DISTRICT.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  addApi: (params: IFDataDistrict) => requester.post(DISTRICT.URL_API.ADD_API, params, config),
  editApi: (params: IFDataDistrict) => requester.put(DISTRICT.URL_API.UPDATE_API, params, config),
  sortApi: (params: IFDataSort) => requester.put(DISTRICT.URL_API.SORT_API, params, config),
  deleteApi: (id: string) => requester.delete(`${DISTRICT.URL_API.DELETE_API}/${id}`, {}, config)
}

const stateProvinceApi = {
  getPagingApi: (params: IFopPagingRequest) => requester.get(STATEPROVINCE.URL_API.GET_PAGING_API, params, config),
  getListBoxApi: (params: IFListBoxStateProvinceApi) => requester.get(STATEPROVINCE.URL_API.GET_LISTBOX_API, params, config),
  getByIdApi: (id: string) => requester.get(`${STATEPROVINCE.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  addApi: (params: IFDataStateProvince) => requester.post(STATEPROVINCE.URL_API.ADD_API, params, config),
  editApi: (params: IFDataStateProvince) => requester.put(STATEPROVINCE.URL_API.UPDATE_API, params, config),
  sortApi: (params: IFDataSort) => requester.put(STATEPROVINCE.URL_API.SORT_API, params, config),
  deleteApi: (id: string) => requester.delete(`${STATEPROVINCE.URL_API.DELETE_API}/${id}`, {}, config)
}

const wardApi = {
  getPagingApi: (params: IFopPagingRequest) => requester.get(WARD.URL_API.GET_PAGING_API, params, config),
  getListBoxApi: (params: IFListBoxWardApi) => requester.get(WARD.URL_API.GET_LISTBOX_API, params, config),
  getByIdApi: (id: string) => requester.get(`${WARD.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  addApi: (params: IFDataWard) => requester.post(WARD.URL_API.ADD_API, params, config),
  editApi: (params: IFDataWard) => requester.put(WARD.URL_API.UPDATE_API, params, config),
  sortApi: (params: IFDataSort) => requester.put(WARD.URL_API.SORT_API, params, config),
  deleteApi: (id: string) => requester.delete(`${WARD.URL_API.DELETE_API}/${id}`, {}, config)
}

export default {
  countryApi,
  districtApi,
  stateProvinceApi,
  wardApi
}
