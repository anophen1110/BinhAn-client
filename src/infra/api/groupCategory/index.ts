import requester from '../requester'
import { GROUPCATEGORY } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import {IFListboxGroupCategoryApi } from '@src/domain/models/IGroupCategory'

const config:AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const groupCategoryApi = {
  getListBoxApi: (params: IFListboxGroupCategoryApi) => requester.get(GROUPCATEGORY.URL_API.GET_LISTBOX_API, params, config)
}

export default {groupCategoryApi}
