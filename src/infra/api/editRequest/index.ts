import requester from '../requester'
import { EDITREQUEST } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataEditRequest, IFPagingApi } from '@src/domain/models/IEditRequest'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const editRequestApi = {
  getPagingApi: (params: IFPagingApi) => requester.get(EDITREQUEST.URL_API.GET_PAGING_API, params, config),
  getByIdApi: (id: string) => requester.get(`${EDITREQUEST.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getAllApi: () => requester.get(EDITREQUEST.URL_API.GET_ALL_API, {}, config),
  getlistApi: () => requester.get(EDITREQUEST.URL_API.GET_LIST_CBX_API, {}, config),
  addApi: (params: IFDataEditRequest) => requester.post(EDITREQUEST.URL_API.ADD_API, params, config),
  editApi: (params: IFDataEditRequest) => requester.put(EDITREQUEST.URL_API.UPDATE_API, params, config),
  deleteApi: (id: string) => requester.delete(`${EDITREQUEST.URL_API.DELETE_API}/${id}`, {}, config)
}

export default { editRequestApi }