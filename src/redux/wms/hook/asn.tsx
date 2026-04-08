import { IAsn, AsnSort, ICancelRequest } from "@src/domain/models/IAsn"
import {
  RootState,
  useAppDispatch,
  useAppSelector
} from "@src/redux/configureStore"
import * as AsnStore from "../store/asn"
import { IAsnDetailValidateExcel } from "@src/domain/models/IAsnDetail"
import { IFopPagingRequest } from "@src/domain/models/IModel"
export const useAsn = () => {
  const dispatch = useAppDispatch()

  const { successfully, checkInit, total, pageIndex, pageSize } =
    useAppSelector((state: RootState) => state.asn)

  const getByIdApi = (params: string) => {
    return dispatch(AsnStore.get(params))
  }

  const getByIdItemReceiptApi = (params: string) => {
    return dispatch(AsnStore.getAsn_ItemReceiptApi(params))
  }

  const confirmApi = (params: string) => {
    return dispatch(AsnStore.confirm(params))
  }

  const getDataApi = (params: IFopPagingRequest) => {
    return dispatch(AsnStore.get_list(params))
  }

  const getListComboboxApi = () => {
    return dispatch(AsnStore.get_list_Combobox())
  }
  const addDataApi = (params: IAsn) => {
    return dispatch(AsnStore.add(params))
  }

  const updateDataSortApi = (params: AsnSort) => {
    return dispatch(AsnStore.update_sort(params))
  }
  const updateDataApi = (params: IAsn) => {
    return dispatch(AsnStore.update(params))
  }
  const cancelApi = (params: ICancelRequest) => {
    return dispatch(AsnStore.cancel(params))
  }

  const deleteDataApi = (params: string) => {
    return dispatch(AsnStore.deletes(params))
  }
  const asnDetailValidateExcelApi = (params: IAsnDetailValidateExcel) => {
    return dispatch(AsnStore.asnDetailValidateExcelApi(params))
  }

  const inspectionRequestAsnApi = (params: {id: string}) => {
    return dispatch(AsnStore.inspectionRequestAsnApi(params))
  }

  return {
    successfully,
    checkInit,
    total,
    pageIndex,
    pageSize,
    getByIdApi,
    getByIdItemReceiptApi,
    getDataApi,
    cancelApi,
    getListComboboxApi,
    addDataApi,
    updateDataSortApi,
    updateDataApi,
    deleteDataApi,
    asnDetailValidateExcelApi,
    confirmApi,
    inspectionRequestAsnApi
  }
}
