import { NOTIFICATIONSUBSCRIPTION } from "@src/domain/constants"
import requester from "../requester"
import { AxiosRequestConfig } from "axios"
import { getToken } from "../auth"

const { URL_API } = NOTIFICATIONSUBSCRIPTION
const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const notificationSubscriptionApi = {
  addApi: (params: any) => requester.post(URL_API.ADD_API, params, config),
  deleteApi: (params: any) => requester.delete(`${URL_API.DELETE_API}/${params}`, {}, config)
}

export default { notificationSubscriptionApi }
