import { AxiosRequestConfig } from 'axios'
import { getToken } from '@src/infra/api/auth'
import requester from '@src/infra/api/requester'
import { IFDataBanks, IFListBoxBanksApi } from '@src/domain/models/IBank'
import { IFPagingApiParams } from '@src/domain/models/IPaging'
import { BANK } from '@src/domain/constants'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const { URL_API } = BANK

const bankApi = {
  getPagingApi: (params: IFPagingApiParams) => requester.get(URL_API.GET_PAGING_API, params, config),
  getListBoxApi: (params: IFListBoxBanksApi) => requester.get(URL_API.GET_LISTBOX_API, params, config),
  addApi: (params: IFDataBanks) => requester.post(URL_API.ADD_API, params, config),
  updateApi: (id: string, params: IFDataBanks) => requester.put(`${URL_API.UPDATE_API}/${id}`, params, config),
  deleteApi: (id: string) => requester.delete(`${URL_API.DELETE_API}/${id}`, {}, config)
}

export default { bankApi }