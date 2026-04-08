import requester from '../requester'
import { CATEGORY } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import {IFListboxCategoryApi } from '@src/domain/models/ICategory'

const config:AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const categoryApi = {
  getOptionApi: (params: IFListboxCategoryApi) => requester.get(CATEGORY.URL_API.GET_CBX_API, params, config)}

export default {categoryApi}
