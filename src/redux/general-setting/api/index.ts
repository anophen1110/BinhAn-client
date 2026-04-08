import requester from '@src/infra/api/requester'
import { GENERAL_SETTING } from '../constants'
import { config } from '@src/infra/api/menu'

const { URL_API } = GENERAL_SETTING

const generalSettingApi = {
  getListBoxApi: (params: any) => requester.get(URL_API.GET_LIST_API, params, config),
  deleteApi: (id: string) => requester.delete(`${URL_API.DELETE_API}/${id}`, {}, config),
  updateApi: (params: any) => requester.post(URL_API.UPDATE_API, params, config),
  printDocumentApi: (param: any) => requester.post(URL_API.PRINT_DOCUMENT_API, param, config)
}

export default generalSettingApi