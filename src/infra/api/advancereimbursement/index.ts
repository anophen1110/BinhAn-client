import requester from '../requester'
import { ADVANCEREIMBURSEMENT } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFAdvanceReimbursement, IFListboxAdvanceReimbursementApi, IFUpdateStatusAdvanceReimbursement } from '@src/domain/models/IAdvanceReimbursement'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const advancereimbursementApi = {
  getByIdApi: (id: string) => requester.get(`${ADVANCEREIMBURSEMENT.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getListBoxApi: (params: IFListboxAdvanceReimbursementApi) => requester.get(ADVANCEREIMBURSEMENT.URL_API.GET_LISTBOX_API, params, config),
  getAllApi: () => requester.get(`${ADVANCEREIMBURSEMENT.URL_API.GET_ALL_API}`, {}, config),
  addApi: (params: IFAdvanceReimbursement) => requester.post(ADVANCEREIMBURSEMENT.URL_API.ADD_API, params, config),
  editApi: (params: IFAdvanceReimbursement) => requester.put(ADVANCEREIMBURSEMENT.URL_API.EDIT_API, params, config),
  deleteApi: (id: string) => requester.delete(`${ADVANCEREIMBURSEMENT.URL_API.DELETE_API}/${id}`, {}, config),
  updateStatusApi: (params: IFUpdateStatusAdvanceReimbursement) => requester.put(ADVANCEREIMBURSEMENT.URL_API.UPDATE_STATUS_API, params, config)
}

export default { advancereimbursementApi }
