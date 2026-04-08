import requester from '../requester'
import { AxiosRequestConfig } from "axios"
import {getToken} from "@src/infra/api/auth"
import { MASTER_CONFIG } from '@src/domain/constants'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

export type IParamsConfigByCode = {
  code: string
  group?: string
}


const configApi = {
  getCodeManualApi: (params: {Data: string}) => requester.get(MASTER_CONFIG.URL_API.GET_CODE_API, params, config),
  getConfigByCodeApi: (params: IParamsConfigByCode) => requester.get(MASTER_CONFIG.URL_API.GET_BY_CODE_API, params, config),
  getSystemOption: (props: {stateId: string}) => requester.get(MASTER_CONFIG.URL_API.GET_OPTION_FIXED_API, props, config),
  getdataview: (params: any) => requester.post(MASTER_CONFIG.URL_API.GET_DATAVIEW, params, config),
  tableconfigAddEditDelete: (params: any) => requester.post(MASTER_CONFIG.URL_API.TABLECONFIG_ADD_EDIT_DELETE, params, config),
  optionconfigAddEditDelete: (params: any) => requester.post(MASTER_CONFIG.URL_API.OPTIONCONFIG_ADD_EDIT_DELETE, params, config),
  getcolumn: (params: any) => requester.post(MASTER_CONFIG.URL_API.GET_COLUMN, params, config),
  getoption: (params: any) => requester.post(MASTER_CONFIG.URL_API.GET_OPTION, params, config)
}

export default {configApi}
