import requester from '../requester'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { TAXCATEGORY } from '@src/domain/constants'
import { ITaxCategoryGetOptionRequest } from '@src/domain/models/ITaxCategory'

const { URL_API } = TAXCATEGORY

const config:AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const taxCategoryApi = {
  getOptionApi: (params: ITaxCategoryGetOptionRequest) => requester.get(URL_API.GET_CBX_API, params, config)
}

export default {taxCategoryApi}
