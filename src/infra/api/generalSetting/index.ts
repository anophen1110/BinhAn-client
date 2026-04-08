import { GENERALSETTING } from "@src/domain/constants"
import { getToken } from "@src/infra/api/auth"
import { AxiosRequestConfig } from "axios"
import requester from "../requester"

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const generalSettingApi = {
  getApi: (params: any) => requester.get(GENERALSETTING.URL_API.GET_API, params, config),
  getListBoxApi: (params: any) => requester.get(GENERALSETTING.URL_API.GET_LIST_BOX_API, params, config),
  deleteApi: (id: string) => requester.delete(`${GENERALSETTING.URL_API.DELETE_API}/${id}`, {}, config),
  printApi: (params: any) => requester.post(GENERALSETTING.URL_API.PRINT_API, params, config),
  exportDocApi: (params: any) => requester.export(GENERALSETTING.URL_API.PRINT_API, { ...params, isExport: true }, config),
  updateApi: (params: any) => requester.put(GENERALSETTING.URL_API.UPDATE_API, params, config),
  printDocApi: (params: any) => requester.post(GENERALSETTING.URL_API.PRINT_DOC_API, params, config)
}

export default { generalSettingApi }