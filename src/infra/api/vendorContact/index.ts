import requester from '../requester'
import { VENDORCONTACT } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataVendorContact } from '@src/domain/models/IVendorContact'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const vendorContactApi = {
  addApi: (params: IFDataVendorContact) => requester.post(VENDORCONTACT.URL_API.ADD_API, params, config),
  editApi: (params: IFDataVendorContact) => requester.put(VENDORCONTACT.URL_API.EDIT_API, params, config),
  deleteApi: (id: string) => requester.delete(`${VENDORCONTACT.URL_API.DELETE_API}/${id}`, {}, config)
}

export default { vendorContactApi }