import requester from '../requester'
import { WAREHOUSE } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth' 
import { IFListboxWarehouseApi } from '@src/domain/models/IWarehouse'
import { IFopPagingRequest } from '@src/domain/models/IModel'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const warehouseApi = {
  getPagingApi: (params: IFopPagingRequest) => requester.get(WAREHOUSE.URL_API.GET_DATA_API, params, config),
  getWarehouseComboboxApi: (params: any) => requester.get(WAREHOUSE.URL_API.GET_DATA_LIST_WAREHOUSE_COMBOBOX, params, config),
  getListBoxApi: (params: IFListboxWarehouseApi) => requester.get(WAREHOUSE.URL_API.GET_LISTBOX_API, params, config)
}

export default { warehouseApi }
