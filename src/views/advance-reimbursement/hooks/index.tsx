import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as AdvanceReimbursementStore from '../store'

import {
  IFListboxAdvanceReimbursementApi,
  IFAdvanceReimbursement,
  IFUpdateStatusAdvanceReimbursement
} from '@src/domain/models/IAdvanceReimbursement'

export const useAdvanceReimbursement = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.advanceReimbursement)

  const getAdvanceReimbursementByIdApi = (id: string) => {
    return dispatch(AdvanceReimbursementStore.getByIdApi(id))
  }

  const getAllApi = () => {
    return dispatch(AdvanceReimbursementStore.get_all())
  }

  const getAdvanceReimbursementListBoxApi = (params: IFListboxAdvanceReimbursementApi) => {
    return dispatch(AdvanceReimbursementStore.getListBoxApi(params))
  }

  const addAdvanceReimbursementApi = (params: IFAdvanceReimbursement) => {
    return dispatch(AdvanceReimbursementStore.addApi(params))
  }

  const editAdvanceReimbursementApi = (params: IFAdvanceReimbursement) => {
    return dispatch(AdvanceReimbursementStore.editApi(params))
  }

  const deleteAdvanceReimbursementApi = (id: string) => {
    return dispatch(AdvanceReimbursementStore.deleteApi(id))
  }

  const updateStatusApi = (params: IFUpdateStatusAdvanceReimbursement) => {
    return dispatch(AdvanceReimbursementStore.updateStatusApi(params))
  }
 
  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getAdvanceReimbursementByIdApi,
    getAllApi,
    getAdvanceReimbursementListBoxApi,
    addAdvanceReimbursementApi,
    editAdvanceReimbursementApi,
    deleteAdvanceReimbursementApi,
    updateStatusApi
  }
}
