import requester from '../requester'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { CATEGORYROOT } from '@src/domain/constants'
import { IFApiParamsOld } from '@src/domain/models/IModel'
import { IFPagingProductCategoryApi } from '@src/domain/models/ICategoryRoot'

const { URL_API } = CATEGORYROOT

const config:AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const categoryRootApi = {
  getPagingApi: (params: IFApiParamsOld) => requester.get(URL_API.GET_PAGING_API, params, config),
  getPagingByTreeApi: (params: IFPagingProductCategoryApi) => requester.get(URL_API.GET_DATA_TREE_API, params, config)
}

export default {categoryRootApi}
