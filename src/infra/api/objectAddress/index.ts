import requester from '../requester'
import { OBJECTADDRESS } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataObjectAddress } from '@src/domain/models/IObjectAddress'
import { IFUpdateObjectAddressRequest } from '@src/domain/models/IObjectBank'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const objectAddressApi = {
  addApi: (params: IFDataObjectAddress) => requester.post(OBJECTADDRESS.URL_API.ADD_API, params, config),
  editApi: (params: IFDataObjectAddress) => requester.put(OBJECTADDRESS.URL_API.EDIT_API, params, config),
  deleteApi: (id: string) => requester.delete(`${OBJECTADDRESS.URL_API.DELETE_API}/${id}`, {}, config),
  getByObjectIdApi: (id: string) => requester.get(`${OBJECTADDRESS.URL_API.GET_BY_OBJECT_ID_API}/${id}`, {}, config),
  editByObjectApi: (params: IFUpdateObjectAddressRequest) => requester.put(OBJECTADDRESS.URL_API.EDIT_BY_OBJECT_API, params, config)
}

export default { objectAddressApi }