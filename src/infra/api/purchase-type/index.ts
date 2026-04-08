import requester from '../requester'
import { PURCHASETYPE } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFListboxPurchaseTypeApi, IFDataPurchaseType, IFPagingPurchaseTypeApi, PurchaseTypeSort } from '@src/domain/models/IPurchaseType'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const purchaseTypeApi = {
  getPagingApi: (params: IFPagingPurchaseTypeApi) => requester.get(PURCHASETYPE.URL_API.GET_DATA_API, params, config),
  getListBoxApi: (params: IFListboxPurchaseTypeApi) => requester.get(PURCHASETYPE.URL_API.GET_LISTBOX_API, params, config),
  getPurchaseTypeAllApi: () => requester.get(`${PURCHASETYPE.URL_API.GET_ALL_PURCHASETYPE}`, {}, config),
  addApi: (params: IFDataPurchaseType) => requester.post(PURCHASETYPE.URL_API.ADD_API, params, config),
  editApi: (params: IFDataPurchaseType) => requester.put(PURCHASETYPE.URL_API.EDIT_API, params, config),
  deleteApi: (id: string) => requester.delete(`${PURCHASETYPE.URL_API.DELETE_API}/${id}`, {}, config),
  editPurchaseTypeSortApi: (params: PurchaseTypeSort) => requester.put(`${PURCHASETYPE.URL_API.UPDATE_PURCHASETYPE_SORT}`, params, config)
}

export default { purchaseTypeApi }
