import requester from "../requester"
import { AxiosRequestConfig } from "axios"
import { ASN } from "@src/domain/constants"
import { getToken } from "../auth"
import { IFopPagingRequest } from "@src/domain/models/IModel"
import { AsnSort, IAsn, ICancelRequest } from "@src/domain/models/IAsn"
import { IAsnDetailValidateExcel } from "@src/domain/models/IAsnDetail"

const { URL_API } = ASN

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const asnApi = {
  getAsnApi: (id: string) => requester.get(`${URL_API.GET_ASN}/${id}`, {}, config),
  getAsn_ItemReceiptApi: (id: string) => requester.get(`${URL_API.GET_ASN_ITEMRECEIPT}/${id}`, {}, config),
  confirmAsnApi: (id: string) => requester.get(`${URL_API.CONFIRM_ASN}/${id}`, {}, config),
  getAsnPagingApi: (params: IFopPagingRequest) => requester.get(URL_API.GET_PAGING_ASN_API, params, config),
  getAsnComboboxApi: () => requester.get(URL_API.GET_DATA_LIST_ASN_COMBOBOX, {}, config),
  addAsnApi: (params: IAsn) => requester.post(URL_API.ADD_ASN, params, config),
  addAsnFormApi: (params: FormData) => requester.postForm(URL_API.ADD_ASN, params, config),
  editAsnApi: (id: string, params: IAsn) => requester.put(`${URL_API.UPDATE_ASN}`, params, config),
  cancelAsnApi: (params: ICancelRequest) => requester.put(`${URL_API.CANCEL_ASN}`, params, config),
  editAsnSortApi: (params: AsnSort) => requester.put(`${URL_API.UPDATE_ASN_Sort}`, params, config),
  deleteAsnApi: (id: string) => requester.delete(`${URL_API.DELETE_ASN}/${id}`, {}, config),
  asnDetailValidateExcelApi: (params: IAsnDetailValidateExcel) => requester.postForm(URL_API.VALIDATE_EXCEL_API, params, config),
  inspectionRequestAsnApi: (params : {id: string}) => requester.put(URL_API.INSPECTION_REQUEST_API, params, config)
}

export default asnApi
