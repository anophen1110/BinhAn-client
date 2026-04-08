import requester from '../requester'
import { VENDORADDRESS } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataVendorAddress } from '@src/domain/models/IVendorAddress'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const vendorAddressApi = {
  addApi: (params: IFDataVendorAddress) => requester.post(VENDORADDRESS.URL_API.ADD_API, params, config),
  editApi: (params: IFDataVendorAddress) => requester.put(VENDORADDRESS.URL_API.EDIT_API, params, config),
  deleteApi: (id: string) => requester.delete(`${VENDORADDRESS.URL_API.DELETE_API}/${id}`, {}, config),
  getByVendorIdApi: (id: string) => requester.get(`${VENDORADDRESS.URL_API.GET_BY_VENDOR_ID_API}/${id}`, {}, config)
}

export default { vendorAddressApi }