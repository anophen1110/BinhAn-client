import requester from '../requester'
import { DASHBOARD } from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import { IDashboardRequest, IGetData, IUpdateAction } from '@src/domain/models/IDashboard'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}
const dashboardApi = {
  updateActionApi: (param: IUpdateAction) => requester.put(DASHBOARD.URL_API.UPDATE_ACTION_API, param, config),
  countVendorApi: () => requester.get(DASHBOARD.URL_API.COUNT_VENDOR_API, {}, config),
  countPurchaseWatingApi: () => requester.get(DASHBOARD.URL_API.COUNT_WATING_PURCHASE_API, {}, config),
  countPoByTypeApi: (params: IDashboardRequest) => requester.get(DASHBOARD.URL_API.COUNT_PO_BY_TYPE_API, params, config),
  countPcByTypeApi: (params: IDashboardRequest) => requester.get(DASHBOARD.URL_API.COUNT_PC_BY_TYPE_API, params, config),
  topProductPurchaseQtyApi: (params: IDashboardRequest) => requester.get(DASHBOARD.URL_API.TOP_PRODUCT_PURCHASE_QTY_API, params, config),
  topVendorReturnValueApi: (params: IDashboardRequest) => requester.get(DASHBOARD.URL_API.TOP_VENDOR_RETURN_VALUE_API, params, config),
  countOverviewApi: (params: IDashboardRequest) => requester.get(DASHBOARD.URL_API.COUNT_OVERVIEW_API, params, config),
  countPurchaseValueApi: (params: IDashboardRequest) => requester.get(DASHBOARD.URL_API.COUNT_PURCHASEVALUE_API, params, config),
  getPurchaseValueMonthApi: (params: IDashboardRequest) => requester.get(DASHBOARD.URL_API.GET_PURCHASE_VALUE_MONTH_API, params, config),
  situationPaymentApi: (params: IDashboardRequest) => requester.get(DASHBOARD.URL_API.SITUATION_PAYMENT_API, params, config),
  getDataApi: (params: IGetData) => requester.post(DASHBOARD.URL_API.GET_DATA_API, params, config),
  dashboardOverviewApi: (params: IDashboardRequest) => requester.post(DASHBOARD.URL_API.DASHBOARD_OVERVIEW_API, params, config)
}

export default { dashboardApi }