const BASE_URL = process.env.REACT_APP_BASE_URL
export const GENERAL_SETTING = {
  ACTION_TYPES: {
    GET_LIST: 'GENERAL_SETTING/GET_LIST',
    UPDATE: 'GENERAL_SETTING/UPDATE',
    DELETE: 'GENERAL_SETTING/DELETE',
    PRINT_DOCUMENT: 'GENERAL_SETTING/PRINT_DOCUMENT'
  },
  URL_API: {
    GET_LIST_API: `${BASE_URL}/api/generalsetting/get-listbox`,
    UPDATE_API: `${BASE_URL}/api/generalsetting/update`,
    DELETE_API: `${BASE_URL}/api/generalsetting/delete`,
    PRINT_DOCUMENT_API: `${BASE_URL}/api/generalsetting/print-document`,
    GET_DOCUMENT_API: `${BASE_URL}/api/generalsetting/document`
  }
}