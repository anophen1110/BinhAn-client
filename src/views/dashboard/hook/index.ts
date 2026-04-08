import {
  RootState,
  useAppDispatch,
  useAppSelector
} from "@src/redux/configureStore"
import * as store from "../store"
import { IDashboardRequest, IUpdateAction } from "@src/domain/models/IDashboard"
export const useDashboard = () => {
  const dispatch = useAppDispatch()

  const { successfully, checkInit, total, pageIndex, pageSize, checkInitProduct } =
    useAppSelector((state: RootState) => state.dashboard)

  const updateActionApi = (params: IUpdateAction) => {
    return dispatch(store.updateActionApi(params))
  }

  const countVendorApi = (params: IDashboardRequest) => {
    return dispatch(store.countVendorApi(params))
  }

  const countPurchaseWatingApi = (params: IDashboardRequest) => {
    return dispatch(store.countPurchaseWatingApi(params))
  }

  const countOverviewApi = (params: IDashboardRequest) => {
    return dispatch(store.countOverviewApi(params))
  }
  const countPoByTypeApi = (params: IDashboardRequest) => {
    return dispatch(store.countPoByTypeApi(params))
  }
  const countPcByTypeApi = (params: IDashboardRequest) => {
    return dispatch(store.countPcByTypeApi(params))
  }
  const topProductPurchaseQtyApi = (params: IDashboardRequest) => {
    return dispatch(store.topProductPurchaseQtyApi(params))
  }
  const topVendorReturnValueApi = (params: IDashboardRequest) => {
    return dispatch(store.topVendorReturnValueApi(params))
  }

  const countPurchaseValueApi = (params: IDashboardRequest) => {
    return dispatch(store.countPurchaseValueApi(params))
  }

  const getPurchaseValueMonthApi = (params: IDashboardRequest) => {
    return dispatch(store.getPurchaseValueMonthApi(params))
  }

  const situationPaymentApi = (params: IDashboardRequest) => {
    return dispatch(store.situationPaymentApi(params))
  }
  const dashboardOverviewApi = (params: IDashboardRequest) => {
    return dispatch(store.dashboardOverviewApi(params))
  }
  return {
    successfully,
    checkInitProduct,
    checkInit,
    total,
    pageIndex,
    pageSize,
    updateActionApi,
    countVendorApi,
    countPurchaseWatingApi,
    countOverviewApi,
    countPoByTypeApi,
    countPcByTypeApi,
    topProductPurchaseQtyApi,
    topVendorReturnValueApi,
    situationPaymentApi,
    getPurchaseValueMonthApi,
    countPurchaseValueApi,
    dashboardOverviewApi
  }
}
