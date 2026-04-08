export const BASE_URL = process.env.REACT_APP_BASE_URL

export const WORKFLOW_DEFINITION = {
  ACTION_TYPES: {
    GET_LISTBOX: 'WORKFLOW_DEFINITION/GET_LISTBOX',
    GET_PAGING: 'WORKFLOW_DEFINITION/GET_PAGING'
  },
  URL_API: {
    GET_LISTBOX_API: `${BASE_URL}/api/workflowdefinition/get-listbox`,
    GET_PAGING_API: `${BASE_URL}/api/workflowdefinition/paging`
  }
}

export const WORKFLOW_PROCESS = {
  ACTION_TYPES: {
    GET_PROCESS: 'WORKFLOW_PROCESS/GET_PROCESS',
    INIT_PROCESS: 'WORKFLOW_PROCESS/INIT_PROCESS',
    DELETE_PROCESS: 'WORKFLOW_PROCESS/DELETE_PROCESS',
    APPROVE_PROCESS: 'WORKFLOW_PROCESS/APPROVE_PROCESS',
    APPROVE_MULTI_PROCESS: 'WORKFLOW_PROCESS/APPROVE_MULTI_PROCESS'
  },
  URL_API: {
    GET_PROCESS_API: `${BASE_URL}/api/workflowprocess/get-process-data`,
    INIT_PROCESS_API: `${BASE_URL}/api/workflowprocess/init-process-data`,
    DELETE_PROCESS_API: `${BASE_URL}/api/workflowprocess/delete-process-data`,
    APPROVE_PROCESS_API: `${BASE_URL}/api/workflowprocess/approve-process`,
    APPROVE_MULTI_PROCESS_API: `${BASE_URL}/api/workflowprocess/approve-multi-process`
  }
}

export const WORKFLOW_COMMENT = {
  ACTION_TYPES: {
    GET_PAGING: 'WORKFLOW_COMMENT/GET_PAGING',
    ADD: 'WORKFLOW_COMMENT/ADD',
    EDIT: 'WORKFLOW_COMMENT/EDIT',
    DELETE: 'WORKFLOW_COMMENT/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/workflowcomment/paging`,
    ADD_API: `${BASE_URL}/api/workflowcomment/add`,
    EDIT_API: `${BASE_URL}/api/workflowcomment/edit`,
    DELETE_API: `${BASE_URL}/api/workflowcomment/delete`
  }
}

export const USER_CORE = {
  ACTION_TYPES: {
    GET_PAGING: 'USER_CORE/GET_PAGING'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/user-core/paging`
  }
}
