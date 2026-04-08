import requester from '../requester'
import { CONTRACTTERM } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IPaymentTerm } from '@src/domain/models/IContractTerm'
import { IFopPagingRequest } from '@src/domain/models/IModel'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const contractTermApi = {
  getlistApi: (param: {$status: number}) => requester.get(CONTRACTTERM.URL_API.GET_LIST_CBX_API, param, config),
  getPagingApi: (params: IFopPagingRequest) => requester.get(CONTRACTTERM.URL_API.GET_DATA_API, params, config),
  getByIdApi: (params: string) => requester.get(`${CONTRACTTERM.URL_API.GET_BY_ID_API}/${params}`, {}, config),
  addApi: (params: IPaymentTerm) => requester.post(CONTRACTTERM.URL_API.ADD_API, params, config),
  editApi: (params: IPaymentTerm) => requester.put(CONTRACTTERM.URL_API.EDIT_API, params, config),
  deleteApi: (id: string) => requester.delete(`${CONTRACTTERM.URL_API.DELETE_API}/${id}`, {}, config)
}

export default { contractTermApi }