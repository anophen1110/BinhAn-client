import { RootState, useAppDispatch, useAppSelector } from "@src/redux/configureStore"
import * as defectReportStore from '../store'
import { IDefectReport, IListBox, IPagingParams } from "@src/domain/models/IDefectReport"

export const useDefectReport = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    total,
    pageIndex,
    pageSize,
    initModal
  } = useAppSelector((state: RootState) => state.defectReport)

  const getByIdApi = (params: string) => {
    return dispatch(defectReportStore.getById(params))
  }

  const getPagingApi = (params: IPagingParams) => {
    return dispatch(defectReportStore.paging(params))
  }
  const getListApi = (params: IListBox) => {
    return dispatch(defectReportStore.get_list(params))
  }

  const addDataApiDefectReport = (params: IDefectReport) => {
    return dispatch(defectReportStore.add(params))
  }

  const updateDataApi = (params: IDefectReport) => {
    return dispatch(defectReportStore.update(params))
  }

  const deleteDataApi = (params: string) => {
    return dispatch(defectReportStore.deletes(params))
  }

  return {
    successfully,
    checkInit,
    initModal,
    total,
    pageIndex,
    pageSize,
    getByIdApi,
    getPagingApi,
    addDataApiDefectReport,
    updateDataApi,
    deleteDataApi,
    getListApi
  }
}