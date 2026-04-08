import { AxiosRequestConfig } from 'axios'
import { getToken } from '@src/infra/api/auth'
import requester from '@src/infra/requester'
import { ACCOUNTLOG } from '@src/domain/constants'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const { URL_API } = ACCOUNTLOG

const accountLogApi = {
  getOrganizationApi: (accountId: string) => requester.get(`${URL_API.GET_ORGANIZATION_API}/${accountId}`, {}, config),
  updateApi: (params: any) => requester.post(URL_API.UPDATE_API, params, config)
}

export default { accountLogApi }