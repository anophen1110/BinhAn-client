import requester from '../requester'
import { UNIT } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import {IFListBoxUnitApi } from '@src/domain/models/IUnit'
import { IFopPagingRequest } from '@src/domain/models/IModel'

const config:AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const unitApi = {
  getPagingUnitApi: (params: IFopPagingRequest) => requester.get(UNIT.URL_API.GET_PAGING_UNIT_API, params, config),
  getListBoxApi: (params: IFListBoxUnitApi) => requester.get(UNIT.URL_API.GET_LISTBOX_API, params, config)
}

export default {unitApi}
