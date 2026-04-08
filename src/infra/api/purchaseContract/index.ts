import requester from '../requester'
import { PURCHASECONTRACT, PURCHASECONTRACTMEDIA } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IProcessRequest, IFDataPurchaseContract } from '@src/domain/models/IPurchaseContract'
import { IFPagingApiParams } from '@src/domain/models/IPaging'
import { IFDataMedia, IFPagingMediaApi } from '@src/domain/models/IMedia'
import { IPurchaseContractDetailImportExcel } from '@src/domain/models/IPurchaseContractDetail'
import { IGetItemRq } from '@src/domain/models/IPurchaseOrder'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const purchaseContractApi = {
  getPagingApi: (params: IFPagingApiParams) => requester.get(PURCHASECONTRACT.URL_API.GET_PAGING_API, params, config),
  getByIdApi: (id: IGetItemRq) => requester.get(`${PURCHASECONTRACT.URL_API.GET_BY_ID_API}`, id, config),
  getPOByContractDetailIdApi: (id: string) => requester.get(`${PURCHASECONTRACT.URL_API.GET_PURCHASEORDERREFERENCE_API}/${id}`, {}, config),
  getlistApi: (status: number | null) => requester.get(PURCHASECONTRACT.URL_API.GET_LIST_CBX_API, {status}, config),
  getAllApi: () => requester.get(PURCHASECONTRACT.URL_API.GET_ALL_API, {}, config),
  addApi: (params: IFDataPurchaseContract) => requester.post(PURCHASECONTRACT.URL_API.ADD_API, params, config),
  editApi: (params: IFDataPurchaseContract) => requester.put(PURCHASECONTRACT.URL_API.UPDATE_API, params, config),
  editAPartApi: (params: IFDataPurchaseContract) => requester.put(PURCHASECONTRACT.URL_API.UPDATE_A_PART_API, params, config),
  liquidationApi: (params: any) => requester.put(PURCHASECONTRACT.URL_API.LIQUIDATION_API, params, config),
  processApi: (params: IProcessRequest) => requester.put(PURCHASECONTRACT.URL_API.PROCESS_API, params, config),
  deleteApi: (id: string) => requester.delete(`${PURCHASECONTRACT.URL_API.DELETE_API}/${id}`, {}, config),
  validateExcelApi: (params: IPurchaseContractDetailImportExcel) => requester.postForm(`${PURCHASECONTRACT.URL_API.VALIDATE_EXCEL_API}`, params, config)
}

const purchaseContractMediaApi = {
  getPagingApi: (params: IFPagingMediaApi) => requester.get(PURCHASECONTRACTMEDIA.URL_API.GET_PAGING, params, config),
  addApi: (params: IFDataMedia) => requester.post(PURCHASECONTRACTMEDIA.URL_API.ADD_API, params, config),
  editApi: (params: IFDataMedia) => requester.put(PURCHASECONTRACTMEDIA.URL_API.EDIT_API, params, config),
  deleteApi: (id: string) => requester.delete(`${PURCHASECONTRACTMEDIA.URL_API.DELETE_API}/${id}`, {}, config)
}

export default { purchaseContractApi, purchaseContractMediaApi }