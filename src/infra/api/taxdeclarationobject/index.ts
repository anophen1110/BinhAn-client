import requester from '../requester'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { TAX_DECLARERATION_OBJECT } from '@src/domain/constants'
import { IFopPagingRequest } from '@src/domain/models/IModel'

const { URL_API } = TAX_DECLARERATION_OBJECT

const config:AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const taxdeclarationobjectApi = {
  getPagingApi: (params: IFopPagingRequest) => requester.get(URL_API.GET_TAX_DECLARERATION_OBJECT_API, params, config)
}

export default {
  taxdeclarationobjectApi
}
