import requester from '../requester'
import { REQUEST_EDIT_CANCEL } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const requestEditCancelApi = {
  addApi: (params: {
    Action: string,
    DataJson: string
  }) => requester.post(REQUEST_EDIT_CANCEL.URL_API.ACTION_API, params, config)
}

export default { requestEditCancelApi }