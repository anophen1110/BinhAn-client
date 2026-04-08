import requester from '../requester'
import { ORGANIZATION } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const organizationApi = {
  getlistOptionApi: () => requester.get(ORGANIZATION.URL_API.GET_LIST_CBX_BY_TREE_API, {}, config)
}

export default { organizationApi }