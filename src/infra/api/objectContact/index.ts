import requester from '../requester'
import { OBJECTCONTACT } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IFDataObjectContact } from '@src/domain/models/IObjectContact'
import { IFUpdateObjectContactRequest } from '@src/domain/models/IObjectBank'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const objectContactApi = {
  addApi: (params: IFDataObjectContact) => requester.post(OBJECTCONTACT.URL_API.ADD_API, params, config),
  editApi: (params: IFDataObjectContact) => requester.put(OBJECTCONTACT.URL_API.EDIT_API, params, config),
  deleteApi: (id: string) => requester.delete(`${OBJECTCONTACT.URL_API.DELETE_API}/${id}`, {}, config),
  editByObjectApi: (params: IFUpdateObjectContactRequest) => requester.put(OBJECTCONTACT.URL_API.EDIT_BY_OBJECT_API, params, config)
}

export default { objectContactApi }