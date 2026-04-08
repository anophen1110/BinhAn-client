import requester from '../../requester'
import { REQUESTQUOTE } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import {getToken} from '@src/infra/api/auth'
import { IFDataRequestQuote, IFPagingApi, IFCbxApi, IFUpdateStatus, IFPagingDetailApi, IFDataRequestQuoteUpdateDetail, IFApplyVersion } from '@src/domain/models/IRequestAQuote'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const requestQuoteApi = {
  getPagingApi: (params: IFPagingApi) => requester.get(REQUESTQUOTE.URL_API.GET_PAGING_API, params, config),
  getlistApi: (params: IFCbxApi) => requester.get(REQUESTQUOTE.URL_API.GET_LIST_API, params, config),
  getByIdApi: (id: string) => requester.get(`${REQUESTQUOTE.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  addApi: (params: IFDataRequestQuote) => requester.post(REQUESTQUOTE.URL_API.ADD_API, params, config),
  editApi: (params: IFDataRequestQuote) => requester.put(REQUESTQUOTE.URL_API.UPDATE_API, params, config),
  deleteApi: (id: string) => requester.delete(`${REQUESTQUOTE.URL_API.DELETE_API}/${id}`, {}, config),
  updateStatus: (params: IFUpdateStatus) => requester.post(REQUESTQUOTE.URL_API.UPDATE_STATUS_API, params, config),
  getPagingDetailApi: (params: IFPagingDetailApi) => requester.get(REQUESTQUOTE.URL_API.GET_PAGING_DETAIL_API, params, config),
  editDetailApi: (params: IFDataRequestQuoteUpdateDetail) => requester.put(REQUESTQUOTE.URL_API.UPDATE_DETAIL_API, params, config),
  getVersionApi: (id: string) => requester.get(`${REQUESTQUOTE.URL_API.GET_VERSION_API}/${id}`, {}, config),
  applyVersionApi: (params: IFApplyVersion) => requester.put(REQUESTQUOTE.URL_API.APPLY_VERSION_API, params, config)
}

export default { requestQuoteApi }