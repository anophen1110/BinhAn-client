import requester from '../requester'
import { EXCHANGERATE } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFOptionExchangeRateApi, IFDataExchangeRate, IFExchangeRateToApi } from '@src/domain/models/IExchangeRate'
import { IFopPagingRequest } from '@src/domain/models/IModel'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const exchangeRateApi = {
  getPagingApi: (params: IFopPagingRequest) => requester.get(EXCHANGERATE.URL_API.GET_DATA_API, params, config),
  getlistApi: (params: IFOptionExchangeRateApi) => requester.get(EXCHANGERATE.URL_API.GET_LIST_CBX_API, params, config),
  getlistToApi: (params: IFExchangeRateToApi) => requester.get(EXCHANGERATE.URL_API.GET_LIST_TO_API, params, config),
  addApi: (params: IFDataExchangeRate) => requester.post(EXCHANGERATE.URL_API.ADD_API, params, config),
  editApi: (params: IFDataExchangeRate) => requester.put(EXCHANGERATE.URL_API.EDIT_API, params, config),
  deleteApi: (id: string) => requester.delete(`${EXCHANGERATE.URL_API.DELETE_API}/${id}`, {}, config)
}

export default { exchangeRateApi }
