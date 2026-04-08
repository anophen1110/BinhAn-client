import requester from "../requester"
import { AxiosRequestConfig } from "axios"
import { getToken } from "@src/infra/api/auth"
import { TEMPLATE } from "@src/domain/constants"
const { URL_API } = TEMPLATE

// const config: AxiosRequestConfig = {
//   headers: {
//     Authorization: `Bearer ${getToken()}`
//   }
// }

const config:AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }, 
  responseType: 'blob'
}

const templateApi = {
  getTemplateFileApi: (name: string) => requester.get(`${URL_API.GET_BY_NAME_API}/${name}`, {}, config)
}

export default {templateApi}
