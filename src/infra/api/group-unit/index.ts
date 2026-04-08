import requester from '../requester'
import { GROUPUNIT } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFListBoxGroupUnitApi } from '@src/domain/models/IUnit'
import { IFopPagingRequest } from '@src/domain/models/IModel'

const config:AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const groupUnitApi = {
  getPagingApi: (params: IFopPagingRequest) => requester.get(GROUPUNIT.URL_API.GET_PAGING_API, params, config),
  getListBoxApi: (params: IFListBoxGroupUnitApi) => requester.get(GROUPUNIT.URL_API.GET_LISTBOX_API, params, config)
}

export default {groupUnitApi}
