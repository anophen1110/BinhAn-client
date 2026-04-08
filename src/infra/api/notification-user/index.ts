import requester from "../requester"
import { NOTIFICATIONUSER } from "@src/domain/constants"
import { IFopPagingRequest } from "@src/domain/models/IModel"
import { AxiosRequestConfig } from "axios"
import { getToken } from "../auth"

const { URL_API } = NOTIFICATIONUSER
const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const notificationUserApi = {
  getPagingApi: (params: IFopPagingRequest) => requester.get(URL_API.GET_PAGING_API, params, config),
  countApi: (params: {type?: string}) => requester.get(URL_API.COUNT_API, params, config),
  readApi: (params: {listNotificationId?: any, readAll?: boolean}) => requester.put(URL_API.READ_API, params, config),
  deleteApi: (id: string) => requester.delete(`${URL_API.DELETE_API}/${id}`, {}, config)
}

export default { notificationUserApi }
