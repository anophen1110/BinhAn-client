import requester from '../requester'
import { CONTRACTTYPE } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataContractType, IFPagingContractTypeApi } from '@src/domain/models/IContractType'
import { IFStatus } from '@src/domain/models/IModel'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const contractTypeApi = {
  getlistApi: (params: IFStatus) => requester.get(CONTRACTTYPE.URL_API.GET_LIST_CBX_API, params, config),
  getPagingApi: (params: IFPagingContractTypeApi) => requester.get(CONTRACTTYPE.URL_API.GET_DATA_API, params, config),
  addApi: (params: IFDataContractType) => requester.post(CONTRACTTYPE.URL_API.ADD_API, params, config),
  editApi: (params: IFDataContractType) => requester.put(CONTRACTTYPE.URL_API.EDIT_API, params, config),
  deleteApi: (id: string) => requester.delete(`${CONTRACTTYPE.URL_API.DELETE_API}/${id}`, {}, config)
}

export default { contractTypeApi }