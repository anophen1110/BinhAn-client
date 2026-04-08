import requester from '../requester'
import { USER } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFPagingApi } from '@src/domain/models/IUsers'

const config:AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const userApi = {
  getPagingUserApi: (params: IFPagingApi) => requester.get(USER.URL_API.GET_PAGING, params, config)
}

export default {userApi}
