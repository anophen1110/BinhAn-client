import requester from '../requester'
import { CRITERIAGROUP } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataContractType, IFPagingContractTypeApi } from '@src/domain/models/IContractType'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const criteriaGroupApi = {
  getByIdApi:(id: string) => requester.get(`${CRITERIAGROUP.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getByComboBoxApi:() => requester.get(CRITERIAGROUP.URL_API.COMBOBOX_API, {}, config),
  getPagingApi: (params: IFPagingContractTypeApi) => requester.get(CRITERIAGROUP.URL_API.GET_PAGING_API, params, config),
  addApi: (params: IFDataContractType) => requester.post(CRITERIAGROUP.URL_API.ADD_API, params, config),
  editApi: (params: IFDataContractType) => requester.put(`${CRITERIAGROUP.URL_API.UPDATE_API}/${params.id}`, params, config),
  deleteApi: (id: string) => requester.delete(`${CRITERIAGROUP.URL_API.DELETE_API}/${id}`, {}, config)
}

export default { criteriaGroupApi }