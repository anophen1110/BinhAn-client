import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store'

export const useConfig = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    configOption
  } = useAppSelector((state: RootState) => state.config)

  const getConfigOptionApi = (props: {stateId: string}) => {
    return dispatch(store.getConfigOptionApi(props))
  }

  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    configOption,
    getConfigOptionApi
  }
}
