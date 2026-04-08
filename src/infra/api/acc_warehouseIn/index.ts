import { ACC_WAREHOUSEIN } from "@src/domain/constants"
import { AxiosRequestConfig } from "axios"
import requester from "../requester"
import { getToken } from "../auth"
import { IACC_WarehouseIn, IFWarehouseIn_ListBox } from "@src/domain/models/IWarehouseIn"

const { URL_API } = ACC_WAREHOUSEIN

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const accWarehouseInApi = {
  // printItemReceiptApi: (id: string) => requester.get(`${URL_API.PRINT_ITEMRECEIPT}/${id}`, {}, config),
  getListBoxApi: (params: IFWarehouseIn_ListBox) => requester.get(`${URL_API.GET_LIST_BOX_WAREHOUSEIN_API}`, params, config),
  getByIdApi: (code: string) => requester.get(`${URL_API.GET_BY_ID_WAREHOUSEIN_API}/${code}`, {}, config),
  // confirmItemReceiptApi: (id: string) => requester.get(`${URL_API.CONFIRM_ITEMRECEIPT}/${id}`, {}, config),
  // getItemReceiptPagingApi: (params: IFopPagingRequest) => requester.get(URL_API.GET_PAGING_ITEMRECEIPT_API, params, config),
  // getItemReceiptComboboxesApi: () => requester.get(URL_API.GET_DATA_LIST_ITEMRECEIPT_COMBOBOXES, {}, config),
  // addItemReceiptApi: (params: IItemReceipt) => requester.post(URL_API.ADD_ITEMRECEIPT, params, config),
  addApi: (params: IACC_WarehouseIn) => requester.post(URL_API.ADD_WAREHOUSEIN_API, params, config),
  editApi: (id: string, params: IACC_WarehouseIn) => requester.put(`${URL_API.UPDATE_WAREHOUSEIN_API}/${id}`, params, config),
  // mountAsnItemReceiptApi: (params: IMountAsn) => requester.put(`${URL_API.MOUNT_API}`, params, config),
  // editItemReceiptSortApi: (params: ItemReceiptSort) => requester.put(`${URL_API.UPDATE_ITEMRECEIPT_Sort}`, params, config),
  // completeItemReceiptApi: (params: IFDataItemReceipt) => requester.post(`${URL_API.COMPLETE_ITEMRECEIPT}`, params, config),
  deleteApi: (id: string) => requester.delete(`${URL_API.DELETE_WAREHOUSEIN_API}/${id}`, {}, config),
  validateExcelDetailApi: (params: { organizationId: string, list: any[]}) => requester.post(URL_API.VALIDATE_EXCEL_DETAIL_API, params, config)
  // updateQCItemReceiptApi: (id: string) => requester.put(`${URL_API.UPDATE_QC}/${id}`, {}, config),
  // changeStatusApi: (params: IUpdateStatusRequest) => requester.put(URL_API.CHANGESTATUS_ITEMRECEIPT, params, config),
  // printApi: (params: IFPrintDocumentApi) => requester.post(`${URL_API.PRINT_API}`, params, config)
}

export default { accWarehouseInApi }
