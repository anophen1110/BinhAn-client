import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store/currency'

import {
  IFOptionCurrencyApi
} from '@src/domain/models/ICurrency'

export const useCurrency = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.currency)

  const getListCurrencyApi = (params: IFOptionCurrencyApi) => {
    return dispatch(store.getlistApi(params))
  }

  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getListCurrencyApi
  }
}
