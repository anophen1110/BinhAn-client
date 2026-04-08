
export const BASE_URL = process.env.REACT_APP_BASE_URL
export const BASE_URL_CDN = process.env.REACT_APP_BASE_URL_CDN
export const CDN_URL_VIEW = process.env.REACT_APP_CDN_URL_VIEW
export const REPLACE_STRING_CDN = process.env.REACT_APP_REPLACE_STRING_CDN
export const BASE_URL_PIM_CDN = process.env.REACT_APP_BASE_URL_PIM_CDN
export const BASE_URL_SO = process.env.REACT_APP_BASE_URL_SO
export const BASE_URL_WMS = process.env.REACT_APP_BASE_URL_WMS
export const DEFAULT_AVATAR = process.env.REACT_APP_DEFAULT_AVATAR

export const MODULECODE = {
  PP: "PO-REQ",
  PO: "PO",
  HD: "HDM",
  PL: "PL",
  PIR: "PIR",
  PRO: "PRO",
  NCC:'NCC',
  NV:'NV',
  PR: "PR",
  DNTU: "DNTU",
  DNTT: "DNTT",
  DNTTT: "DNTTT",
  DNTTCP: "DNTTCP",
  PD: "PD",
  DXMH: "DXMH",
  PIWR: "PIWR",
  PTC: "PTC",
  HU:"HU",
  YCN: "YCN",
  YCX: "YCX",
  YCBG: "YCBG",
  PBHL: "PBHL"
}
export const AREA = {
  ACTION_TYPES: {
    GET_AREA: 'AREA/GETITEM',
    GET_DATA_LIST_AREA: 'AREA/GET_LIST_AREA',
    GET_DATA_LIST_AREA_COMBOBOX: 'AREA/GET_LIST_COMBOBOX_AREA',
    ADD_AREA: 'AREA/ADD',
    EDIT_AREA: 'AREA/EDIT',
    EDIT_AREA_SORT: 'AREA/EDITSORT',
    DELETE_AREA: 'AREA/DELETE',
    GET_ALL: 'ASIDE/GETAll',
    IMPORT_EXCEL: 'AREA/IMPORT_EXCEL',
    VALIDATE_EXCEL: 'AREA/VALIDATE_EXCEL'
  },
  URL_API: {
    GET_AREA: `${BASE_URL}/api/area/get`,
    GET_PAGING_AREA_API: `${BASE_URL}/api/area/paging`,
    GET_DATA_LIST_AREA_COMBOBOX: `${BASE_URL}/api/area/get-list`,
    ADD_AREA: `${BASE_URL}/api/area/add`,
    UPDATE_AREA: `${BASE_URL}/api/area/edit`,
    UPDATE_AREA_SORT: `${BASE_URL}/api/area/sort`,
    DELETE_AREA: `${BASE_URL}/api/area/delete`,
    GET_DEPARTMENT_COMBOBOX: `${BASE_URL}/api/area/get-departments`,
    GET_ALL_AREA: `${BASE_URL}/api/area/get-list`,
    IMPORT_EXCEL_API: `${BASE_URL}/api/area/import-excel`,
    VALIDATE_EXCEL_API: `${BASE_URL}/api/area/validate-excel`
  }
}
export const FULFILLMENTREQUEST = {
  ACTION_TYPES: {
    GET_PAGING: 'FULFILLMENTREQUEST/GET_PAGING',
    GET_LIST: 'FULFILLMENTREQUEST/GET_LIST',
    GET_BY_ID: 'FULFILLMENTREQUEST/GET_BY_ID',
    GET_BY_ID_ITEMFULFILLMENT: 'FULFILLMENTREQUEST/GET_BY_ID_ITEMFULFILLMENT',
    ADD: 'FULFILLMENTREQUEST/ADD',
    UPDATE: 'FULFILLMENTREQUEST/UPDATE',
    DELETE: 'FULFILLMENTREQUEST/DELETE',
    UPDATE_STATUS: 'FULFILLMENTREQUEST/UPDATE_STATUS',
    INSPECTION_REQUEST: 'FULFILLMENTREQUEST/INSPECTION_REQUEST',
    APPROVE: 'FULFILLMENTREQUEST/APPROVE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/fulfillmentrequest/paging`,
    GET_LIST_API: `${BASE_URL}/api/fulfillmentrequest/get-list-cbx`,
    GET_BY_ID_API: `${BASE_URL}/api/fulfillmentrequest/get-by-id`,
    GET_BY_ID_ITEMFULFILLMENT_API: `${BASE_URL}/api/fulfillmentrequest/get-by-itemfulfillment`,
    ADD_API: `${BASE_URL}/api/fulfillmentrequest/add`,
    UPDATE_API: `${BASE_URL}/api/fulfillmentrequest/edit`,
    DELETE_API: `${BASE_URL}/api/fulfillmentrequest/delete`,
    UPDATE_STATUS_API: `${BASE_URL}/api/fulfillmentrequest/update-status`,
    INSPECTION_REQUEST_API: `${BASE_URL}/api/fulfillmentrequest/inspection-request`,
    APPROVE_API: `${BASE_URL}/api/fulfillmentrequest/approve`
  }
}
export const ACC_WAREHOUSEIN = {
  ACTION_TYPES: {
    ADD_WAREHOUSEIN: 'WAREHOUSEIN/ADD',
    UPDATE_WAREHOUSEIN: 'WAREHOUSEIN/UPDATE',
    DELETE_WAREHOUSEIN: 'WAREHOUSEIN/DELETE',
    GET_LIST_BOX_WAREHOUSEIN: 'WAREHOUSEIN/GET_LIST',
    GET_BY_ID_WAREHOUSEIN: 'WAREHOUSEIN/GET_BY_ID',
    VALIDATE_EXCEL_DETAIL: 'WAREHOUSE_IN/VALIDATE_EXCEL_DETAIL'
  },
  URL_API: {
    ADD_WAREHOUSEIN_API: `${BASE_URL}/api/warehousein/add`,
    UPDATE_WAREHOUSEIN_API: `${BASE_URL}/api/warehousein/edit`,
    DELETE_WAREHOUSEIN_API: `${BASE_URL}/api/warehousein/delete`,
    GET_LIST_BOX_WAREHOUSEIN_API: `${BASE_URL}/api/warehousein/get-listbox`,
    GET_BY_ID_WAREHOUSEIN_API: `${BASE_URL}/api/warehousein/get`,
    VALIDATE_EXCEL_DETAIL_API: `${BASE_URL}/api/warehousein/validate-excel-detail`
  }
}
export const ERRORCODE: any = {
  TRUNGMA: "001"
}
export const RESOURCECODE = {
  PurchaseRequest: "PurchaseRequest",
  PO: "PurchaseOrder",
  PC: "PurchaseContract"
}

export const ACCOUNTLOG = {
  ACTION_TYPES: {
    GET_ORGANIZATION: 'ACCOUNTLOG/GET_ORGANIZATION',
    UPDATE: 'ACCOUNTLOG/UPDATE'
  },
  URL_API: {
    GET_ORGANIZATION_API: `${BASE_URL}/api/accountlog/get-organization`,
    UPDATE_API: `${BASE_URL}/api/accountlog/update`
  }
}

export const EMPLOYEE = {
  ACTION_TYPES: {
    GET_PAGING: 'EMPLOYEE/GET_PAGING',
    GET_LIST: 'EMPLOYEE/GET_LIST',
    GET_BY_ID: 'EMPLOYEE/GET_BY_ID',
    GET_BY_ACCOUNT_ID: 'EMPLOYEE/GET_BY_ACCOUNT_ID',
    GET_LIST_ACCOUNT: 'EMPLOYEE/GET_LIST_ACCOUNT',
    ADD: 'EMPLOYEE/ADD',
    UPDATE: 'EMPLOYEE/UPDATE',
    DELETE: 'EMPLOYEE/DELETE',
    GET_ORGANIZATION: 'EMPLOYEE/GET_ORGANIZATION',
    GET_DEPARTMENT: 'EMPLOYEE/GET_DEPARTMENT'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/employee/po-paging`,
    GET_LIST_API: `${BASE_URL}/api/employee/get-list-cbx`,
    GET_BY_ID_API: `${BASE_URL}/api/employee/get-by-id`,
    GET_BY_ACCOUNT_ID_API: `${BASE_URL}/api/employee/get-by-account-id`,
    GET_LIST_ACCOUNT_API: `${BASE_URL}/api/users/get-listbox`,
    ADD_API: `${BASE_URL}/api/employee/add`,
    UPDATE_API: `${BASE_URL}/api/employee/edit`,
    DELETE_API: `${BASE_URL}/api/employee/delete`,
    GET_ORGANIZATION_API: `${BASE_URL}/api/organization/get-list-combobox-by-tree`,
    GET_DEPARTMENT_API: `${BASE_URL}/api/department/get-list-combobox-by-tree`
  }
}

export const EMPLOYEEGROUP = {
  ACTION_TYPES: {
    GET_PAGING: 'EMPLOYEEGROUP/GET_PAGING',
    GET_LIST: 'EMPLOYEEGROUP/GET_LIST',
    GET_BY_ID: 'EMPLOYEEGROUP/GET_BY_ID',
    GET_BY_LIST_ID: 'EMPLOYEEGROUP/GET_BY_LIST_ID',
    ADD: 'EMPLOYEEGROUP/ADD',
    UPDATE: 'EMPLOYEEGROUP/UPDATE',
    DELETE: 'EMPLOYEEGROUP/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/groupemployee/paging`,
    GET_LIST_API: `${BASE_URL}/api/groupemployee/get-list-cbx`,
    GET_BY_ID_API: `${BASE_URL}/api/groupemployee/get-by-id`,
    GET_BY_LIST_ID_API: `${BASE_URL}/api/groupemployee/get-by-list-id`,
    ADD_API: `${BASE_URL}/api/groupemployee/add`,
    UPDATE_API: `${BASE_URL}/api/groupemployee/edit`,
    DELETE_API: `${BASE_URL}/api/groupemployee/delete`
  }
}

export const EMPLOYEEGROUP_WMS = {
  ACTION_TYPES: {
    GET_PAGING: 'EMPLOYEEGROUP/GET_PAGING',
    GET_GROUPEMPLOYEE: 'GROUPEMPLOYEE/GETITEM',
    GET_GROUPEMPLOYEE_BYPROCESS: 'GROUPEMPLOYEE/GETBYPROCESS',
    GET_LIST: 'EMPLOYEEGROUP/GET_LIST',
    GET_GROUPEMPLOYEE_BY_EMP: 'GROUPEMPLOYEE/GET_BY_EMP',
    GET_GROUPEMPLOYEE_BY_ACC: 'GROUPEMPLOYEE/GET_BY_ACC',
    GET_All_GROUPEMPLOYEE: 'GROUPEMPLOYEE/GETALLITEM',
    GET_DATA_LIST_GROUPEMPLOYEE: 'GROUPEMPLOYEE/GET_LIST_GROUPEMPLOYEE',
    GET_DATA_LIST_GROUPEMPLOYEE_COMBOBOX: 'GROUPEMPLOYEE/GET_LIST_COMBOBOX_GROUPEMPLOYEE',
    ADD_GROUPEMPLOYEE: 'GROUPEMPLOYEE/ADD',
    EDIT_GROUPEMPLOYEE: 'GROUPEMPLOYEE/EDIT',
    EDIT_GROUPEMPLOYEE_EMPLOYEE: 'GROUPEMPLOYEE/EDIT_EMPLOYEE',
    UPDATE_GROUPEMPLOYEE_SORT: 'GROUPEMPLOYEE/EDITSORT',
    DELETE_GROUPEMPLOYEE: 'GROUPEMPLOYEE/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/groupemployee/paging`,
    GET_PAGING_GROUPEMPLOYEE_API: `${BASE_URL}/api/groupemployee/paging`,
    GET_LIST_API: `${BASE_URL}/api/groupemployee/get-list-cbx`,
    GET_All_GROUPEMPLOYEE: `${BASE_URL}/api/groupemployee/get-list`,
    GET_GROUPEMPLOYEE: `${BASE_URL}/api/groupemployee/get`,
    GET_GROUPEMPLOYEE_BYPROCESS: `${BASE_URL}/api/groupemployee/get-by-process`,
    GET_GROUPEMPLOYEE_BY_ACC: `${BASE_URL}/api/groupemployee/groupemp-by-acountid`,
    GET_DATA_LIST_GROUPEMPLOYEE: `${BASE_URL}/api/groupemployee/get-list-combobox`,
    GET_DATA_LIST_GROUPEMPLOYEE_COMBOBOX: `${BASE_URL}/api/groupemployee/get-list-combobox-by-tree`,
    ADD_GROUPEMPLOYEE: `${BASE_URL}/api/groupemployee/add`,
    UPDATE_GROUPEMPLOYEE: `${BASE_URL}/api/groupemployee/edit`,
    UPDATE_GROUPEMPLOYEE_EMPLOYEE: `${BASE_URL}/api/groupemployee/edit-employee`,
    UPDATE_GROUPEMPLOYEE_SORT: `${BASE_URL}/api/groupemployee/sort`,
    DELETE_GROUPEMPLOYEE: `${BASE_URL}/api/groupemployee/delete`,
    GET_GROUPEMPLOYEE_BY_EMP: `${BASE_URL}/api/groupemployee/get-list-by-emp`
  }
}

export const EMPLOYEE_WMS = {
  ACTION_TYPES: {
    GET_PAGING: 'EMPLOYEEGROUP/GET_PAGING'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/employee/paging`
  }
}

export const PRODUCTUSER = {
  ACTION_TYPES: {
    GET_PAGING: 'PRODUCTUSER/GET_PAGING',
    GET_USERS: 'PRODUCTUSER/GET_USERS',
    ADD: 'PRODUCTUSER/ADD',
    UPDATE: 'PRODUCTUSER/UPDATE',
    DELETE: 'PRODUCTUSER/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/productuser/paging`,
    GET_USERS_API: `${BASE_URL}/api/productuser/get-users-add`,
    ADD_API: `${BASE_URL}/api/productuser/add`,
    UPDATE_API: `${BASE_URL}/api/productuser/edit`,
    DELETE_API: `${BASE_URL}/api/productuser/delete`
  }
}

export const CODESYNTAX = {
  ACTION_TYPES: {
    GETCODE: 'CODESYNTAX/GETCODE'
  },
  URL_API: {
    GETCODE_API: `${BASE_URL}/api/codesyntax/get-code`
  }
}

export const UPLOADFILE = {
  ACTION_TYPES: {
    UPLOAD_FILE: 'UPLOADFILE/UPLOAD_FILE',
    UPLOAD_IMAGE: 'UPLOADFILE/UPLOAD_IMAGE',
    UPLOAD_SIGLE: 'UPLOADFILE/UPLOAD_SIGLE_API',
    UPLOAD_FILE_MULTI: 'UPLOADFILE/UPLOAD_FILE_MULTI',
    UPLOAD_IMAGE_MULTI: 'UPLOADFILE/UPLOAD_IMAGE_MULTI'
  },
  URL_API: {
    UPLOAD_FILE_API: `${BASE_URL}/api/file/upload-mutil`,
    UPLOAD_IMAGE_API: `${BASE_URL}/api/image/upload`,
    EDITOR_UPLOAD_IMAGE: `${BASE_URL}/api/image/editor-upload`,
    UPLOAD_SIGLE_API: `${BASE_URL}/api/file/upload`,
    UPLOAD_FILE_MULTI_API: `${BASE_URL}/api/file/upload-mutil`,
    UPLOAD_IMAGE_MULTI_API: `${BASE_URL}/api/image/upload-mutil`
  }
}

export const ROLES = {
  ACTION_TYPES: {
    GET_DATA_ROLE: 'ROLES/GET_DATA',
    ADD_ROLE: 'ROLES/ADD_ROLES',
    EDIT_ROLE: 'ROLES/EDIT_ROLES',
    DELETE_ROLE: 'ROLES/DELETE_ROLES'
  },
  URL_API: {
    GET_DATA_ROLE_API: `${BASE_URL}/roles/paging`,
    ADD_ROLE_API: `${BASE_URL}/roles/addRole`,
    EDIT_ROLE_API: `${BASE_URL}/roles/editRole`,
    DELETE_ROLE_API: `${BASE_URL}/roles/deleteRole`
  }
}

export const DISTRICTS = {
  ACTION_TYPES: {
    GET_PAGING: 'DISTRICT/GET_PAGING',
    GET_BY_ID: 'DISTRICT/GET_BY_ID',
    GET_LIST: 'DISTRICT/GET_LIST',
    ADD: 'DISTRICT/ADD',
    UPDATE: 'DISTRICT/UPDATE',
    DELETE: 'DISTRICT/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/district/paging`,
    GET_BY_ID_API: `${BASE_URL}/api/district/getById`,
    GET_LIST_API: `${BASE_URL}/api/district/get-list?stateProvinceId=`,
    ADD_API: `${BASE_URL}/api/district/add`,
    UPDATE_API: `${BASE_URL}/api/district/edit`,
    DELETE_API: `${BASE_URL}/api/district/delete`
  }
}

export const UNIVERSITYS = {
  ACTION_TYPES: {
    GET_PAGING: 'UNIVERSITYS/GET_PAGING',
    GET_BY_ID: 'UNIVERSITYS/GET_BY_ID',
    GET_LIST: 'UNIVERSITYS/GET_LIST',
    ADD: 'UNIVERSITYS/ADD',
    UPDATE: 'UNIVERSITYS/UPDATE',
    DELETE: 'UNIVERSITYS/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/university/paging`,
    GET_BY_ID_API: `${BASE_URL}/api/university/getById`,
    GET_LIST_API: `${BASE_URL}/api/university/get-list`,
    ADD_API: `${BASE_URL}/api/university/add`,
    UPDATE_API: `${BASE_URL}/api/university/edit`,
    DELETE_API: `${BASE_URL}/api/university/delete`
  }
}

export const BRANCHS = {
  ACTION_TYPES: {
    GET_PAGING: 'BRANCHS/GET_PAGING',
    GET_BY_ID: 'BRANCHS/GET_BY_ID',
    GET_LIST: 'BRANCHS/GET_LIST',
    ADD: 'BRANCHS/ADD',
    UPDATE: 'BRANCHS/UPDATE',
    DELETE: 'BRANCHS/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/branch/paging`,
    GET_BY_ID_API: `${BASE_URL}/api/branch/getById`,
    GET_LIST_API: `${BASE_URL}/api/branch/get-list`,
    ADD_API: `${BASE_URL}/api/branch/add`,
    UPDATE_API: `${BASE_URL}/api/branch/edit`,
    DELETE_API: `${BASE_URL}/api/branch/delete`
  }
}

export const PROFESSIONALS = {
  ACTION_TYPES: {
    GET_PAGING: 'PROFESSIONALS/GET_PAGING',
    GET_BY_ID: 'PROFESSIONALS/GET_BY_ID',
    GET_LIST: 'PROFESSIONALS/GET_LIST',
    ADD: 'PROFESSIONALS/ADD',
    UPDATE: 'PROFESSIONALS/UPDATE',
    DELETE: 'PROFESSIONALS/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/professional/paging`,
    GET_BY_ID_API: `${BASE_URL}/api/professional/getById`,
    GET_LIST_API: `${BASE_URL}/api/professional/get-list`,
    ADD_API: `${BASE_URL}/api/professional/add`,
    UPDATE_API: `${BASE_URL}/api/professional/edit`,
    DELETE_API: `${BASE_URL}/api/professional/delete`
  }
}

export const RELIGIONS = {
  ACTION_TYPES: {
    GET_PAGING: 'RELIGIONS/GET_PAGING',
    GET_BY_ID: 'RELIGIONS/GET_BY_ID',
    GET_LIST: 'RELIGIONS/GET_LIST',
    ADD: 'RELIGIONS/ADD',
    UPDATE: 'RELIGIONS/UPDATE',
    DELETE: 'RELIGIONS/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/religion/paging`,
    GET_BY_ID_API: `${BASE_URL}/api/religion/getById`,
    GET_LIST_API: `${BASE_URL}/api/religion/get-list`,
    ADD_API: `${BASE_URL}/api/religion/add`,
    UPDATE_API: `${BASE_URL}/api/religion/edit`,
    DELETE_API: `${BASE_URL}/api/religion/delete`
  }
}

export const MENU = {
  ACTION_TYPES: {
    GET_DATA_TREE_MENU: 'MENU/GET_TREE_MENU',
    GET_DATA_LIST_MENU: 'MENU/GET_LIST_MENU'
  },
  URL_API: {
    GET_MENU_API: `${BASE_URL}/api/resource/get-list`,
    GET_MENU_TREE_API: `${BASE_URL}/api/resource/get-tree-permission-by-product`
  }
}

export const MEALSHIFT = {
  ACTION_TYPES: {
    GET_MEALSHIFT: 'MEALSHIFT/GETITEM',
    GET_DATA_LIST_MEALSHIFT: 'MEALSHIFT/GET_LIST_MEALSHIFT',
    ADD_MEALSHIFT: 'MEALSHIFT/ADD',
    EDIT_MEALSHIFT: 'MEALSHIFT/EDIT',
    DELETE_MEALSHIFT: 'MEALSHIFT/DELETE'
  },
  URL_API: {
    GET_MEALSHIFT: `${BASE_URL}/api/mealshift/get`,
    GET_PAGING_MEALSHIFT_API: `${BASE_URL}/api/mealshift/paging`,
    ADD_MEALSHIFT: `${BASE_URL}/api/mealshift/add`,
    UPDATE_MEALSHIFT: `${BASE_URL}/api/mealshift/edit`,
    DELETE_MEALSHIFT: `${BASE_URL}/api/mealshift/delete`
  }
}

export const PERSONALTAXRULE = {
  ACTION_TYPES: {
    GET_PERSONALTAXRULE: 'PERSONALTAXRULE/GETITEM',
    GET_DATA_LIST_PERSONALTAXRULE: 'PERSONALTAXRULE/GET_LIST_PERSONALTAXRULE',
    ADD_PERSONALTAXRULE: 'PERSONALTAXRULE/ADD',
    EDIT_PERSONALTAXRULE: 'PERSONALTAXRULE/EDIT',
    DELETE_PERSONALTAXRULE: 'PERSONALTAXRULE/DELETE'
  },
  URL_API: {
    GET_PERSONALTAXRULE: `${BASE_URL}/api/personaltaxrule/get`,
    GET_PAGING_PERSONALTAXRULE_API: `${BASE_URL}/api/personaltaxrule/paging`,
    ADD_PERSONALTAXRULE: `${BASE_URL}/api/personaltaxrule/add`,
    UPDATE_PERSONALTAXRULE: `${BASE_URL}/api/personaltaxrule/edit`,
    DELETE_PERSONALTAXRULE: `${BASE_URL}/api/personaltaxrule/delete`
  }
}

//Master --->
export const TENANTS = {
  ACTION_TYPES: {
    GET_TENANTS: 'TENANTS/GETITEM',
    GET_DATA_LIST_TENANTS: 'TENANTS/GET_LIST_TENANTS',
    ADD_TENANTS: 'TENANTS/ADD',
    EDIT_TENANTS: 'TENANTS/EDIT',
    DELETE_TENANTS: 'TENANTS/DELETE'
  },
  URL_API: {
    GET_TENANTS: `${BASE_URL}/api/tenants/get`,
    GET_PAGING_TENANTS_API: `${BASE_URL}/api/tenants/paging`,
    ADD_TENANTS: `${BASE_URL}/api/tenants/add`,
    UPDATE_TENANTS: `${BASE_URL}/api/tenants/edit`,
    DELETE_TENANTS: `${BASE_URL}/api/tenants/delete`
  }
}

export const GROUPVENDOR = {
  ACTION_TYPES: {
    GET_PAGING: 'GROUPVENDOR/GET_PAGING',
    GET_ALL: 'GROUPVENDOR/GET_ALL',
    ADD: 'GROUPVENDOR/ADD',
    GET_BY_ID: 'GROUPVENDOR/GET_BY_ID',
    GET_LIST: 'GROUPVENDOR/GET_LIST',
    UPDATE: 'GROUPVENDOR/UPDATE',
    DELETE: 'GROUPVENDOR/DELETE',
    IMPORT_EXCEL: 'GROUPVENDOR/IMPORT_EXCEL',
    VALIDATE_EXCEL: 'GROUPVENDOR/VALIDATE_EXCEL'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/groupvendor/paging`,
    GET_ALL_API: `${BASE_URL}/api/groupvendor/get-all`,
    ADD_API: `${BASE_URL}/api/groupvendor/add`,
    GET_BY_ID_API: `${BASE_URL}/api/groupvendor/get-by-id`,
    GET_LIST_CBX_API: `${BASE_URL}/api/groupvendor/get-list-cbx`,
    UPDATE_API: `${BASE_URL}/api/groupvendor/edit`,
    DELETE_API: `${BASE_URL}/api/groupvendor/delete`,
    IMPORT_EXCEL_API: `${BASE_URL}/api/groupvendor/import-excel`,
    VALIDATE_EXCEL_API: `${BASE_URL}/api/groupvendor/validate-excel`
  }
}

export const EDITREQUEST = {
  ACTION_TYPES: {
    GET_PAGING: 'EDITREQUEST/GET_PAGING',
    GET_ALL: 'EDITREQUEST/GET_ALL',
    ADD: 'EDITREQUEST/ADD',
    GET_BY_ID: 'EDITREQUEST/GET_BY_ID',
    GET_LIST: 'EDITREQUEST/GET_LIST',
    UPDATE: 'EDITREQUEST/UPDATE',
    DELETE: 'EDITREQUEST/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/editrequest/paging`,
    GET_ALL_API: `${BASE_URL}/api/editrequest/get-all`,
    ADD_API: `${BASE_URL}/api/editrequest/add`,
    GET_BY_ID_API: `${BASE_URL}/api/editrequest/get-by-id`,
    GET_LIST_CBX_API: `${BASE_URL}/api/editrequest/get-list-cbx`,
    UPDATE_API: `${BASE_URL}/api/editrequest/edit`,
    DELETE_API: `${BASE_URL}/api/editrequest/delete`
  }
}

export const PRICELIST = {
  ACTION_TYPES: {
    GET_PAGING: 'PRICELIST/GET_PAGING',
    ADD: 'PRICELIST/ADD',
    GET_BY_ID: 'PRICELIST/GET_BY_ID',
    GETDETAIL_BY_ITEMID: 'PRICELIST/GETDETAIL_BY_ITEMID',
    GET_LIST: 'PRICELIST/GET_LIST',
    UPDATE: 'PRICELIST/UPDATE',
    DELETE: 'PRICELIST/DELETE',
    EXPORT_EXCEL: `${BASE_URL}/api/PRICELIST/EXPORT_EXCEL`,
    VALIDATE_EXCEL: `${BASE_URL}/api/PRICELISTDETAIL/VALIDATE_EXCEL`

  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/pricelist/paging`,
    ADD_API: `${BASE_URL}/api/pricelist/add`,
    GET_BY_ID_API: `${BASE_URL}/api/pricelist/get-by-id`,
    GETDETAIL_BY_ITEMID_API: `${BASE_URL}/api/pricelist/getdetail-by-itemid`,
    GET_LIST_CBX_API: `${BASE_URL}/api/pricelist/get-list-cbx`,
    UPDATE_API: `${BASE_URL}/api/pricelist/edit`,
    DELETE_API: `${BASE_URL}/api/pricelist/delete`,
    EXPORT_EXCEL_API: `${BASE_URL}/api/pricelist/export-excel`,
    VALIDATE_EXCEL_API: `${BASE_URL}/api/pricelistdetail/validate-excel`
  }
}
export const PURCHASERECOMMEND = {
  ACTION_TYPES: {
    ADD: 'PURCHASERECOMMEND/ADD',
    GET_BY_ID: 'PURCHASERECOMMEND/GET_BY_ID',
    UPDATE: 'PURCHASERECOMMEND/UPDATE',
    DELETE: 'PURCHASERECOMMEND/DELETE'

  },
  URL_API: {
    ADD_API: `${BASE_URL}/api/purchaserecommend/add`,
    GET_BY_ID_API: `${BASE_URL}/api/purchaserecommend/get-by-id`,
    UPDATE_API: `${BASE_URL}/api/purchaserecommend/edit`,
    DELETE_API: `${BASE_URL}/api/purchaserecommend/delete`
  }
}
export const PRICELISTDETAIL = {
  ACTION_TYPES: {
    GET_BY_ITEMID: 'PRICELISTDETAIL/GET_BY_ITEMID'
  },
  URL_API: {
    GET_BY_ITEMID_API: `${BASE_URL}/api/pricelistdetail/get-by-itemid`
  }
}

export const PURCHASEORDERDETAIL = {
  ACTION_TYPES: {
    GET_PAGING: 'PURCHASEORDERDETAIL/GET_PAGING',
    POST_PAGING: 'PURCHASEORDERDETAIL/POST_PAGING',
    GET_BY_ITEMID: 'PURCHASEORDERDETAIL/GET_BY_ITEMID',
    ProgressPurchase: 'PURCHASEORDERDETAIL/ProgressPurchase',
    EXPORT_EXCEL: 'PURCHASEORDERDETAIL/EXPORT_EXCEL',
    VALIDATE_EXCEL: 'PURCHASEORDERDETAIL/VALIDATE_EXCEL',
    GET_PRICE: 'PURCHASEORDERDETAIL/GET_PRICE'

  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/purchaseorderdetail/paging`,
    POST_PAGING_API: `${BASE_URL}/api/purchaseorderdetail/paging`,
    GET_BY_ITEMID_API: `${BASE_URL}/api/purchaseorderdetail/get-by-itemid`,
    ProgressPurchase_API: `${BASE_URL}/api/purchaseorderdetail/progress-purchase`,
    EXPORT_EXCEL_API: `${BASE_URL}/api/purchaseorderdetail/export-excel`,
    GET_PRICE_API: `${BASE_URL}/api/quotation/get-price`,
    VALIDATE_EXCEL_API: `${BASE_URL}/api/purchaseorderdetail/validate-excel`

  }
}

export const KEYWORD = {
  ACTION_TYPES: {
    GET_PAGING: 'KEYWORD/GET_PAGING',
    ADD: 'KEYWORD/ADD',
    GET_BY_ID: 'KEYWORD/GET_BY_ID',
    GET_LIST: 'KEYWORD/GET_LIST',
    UPDATE: 'KEYWORD/UPDATE',
    DELETE: 'KEYWORD/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/keyword/paging`,
    ADD_API: `${BASE_URL}/api/keyword/add`,
    GET_BY_ID_API: `${BASE_URL}/api/keyword/get-by-id`,
    GET_LIST_CBX_API: `${BASE_URL}/api/keyword/get-list-cbx`,
    UPDATE_API: `${BASE_URL}/api/keyword/edit`,
    DELETE_API: `${BASE_URL}/api/keyword/delete`
  }
}

export const VENDOR = {
  ACTION_TYPES: {
    GET_PAGING: 'VENDOR/GET_PAGING',
    ADD: 'VENDOR/ADD',
    ADD_MANY: 'VENDOR/ADD_MANY',
    GET_BY_ID: 'VENDOR/GET_BY_ID',
    GET_BY_CODE: 'VENDOR/GET_BY_CODE',
    GET_LIST: 'VENDOR/GET_LIST',
    UPDATE: 'VENDOR/UPDATE',
    DELETE: 'VENDOR/DELETE',
    EXPORT_EXCEL: 'VENDOR/EXPORT_EXCEL'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/vendor/paging`,
    ADD_API: `${BASE_URL}/api/vendor/add`,
    ADD_MANY_API: `${BASE_URL}/api/vendor/add-many`,
    GET_BY_ID_API: `${BASE_URL}/api/vendor/get-by-id`,
    GET_BY_CODE_API: `${BASE_URL}/api/vendor/get-by-code`,
    GET_LIST_CBX_API: `${BASE_URL}/api/vendor/get-list-cbx`,
    UPDATE_API: `${BASE_URL}/api/vendor/edit`,
    DELETE_API: `${BASE_URL}/api/vendor/delete`,
    EXPORT_EXCEL_API: `${BASE_URL}/api/vendor/export-excel`
  }
}

export const PURCHASECONTRACT = {
  ACTION_TYPES: {
    GET_PAGING: 'PURCHASECONTRACT/GET_PAGING',
    ADD: 'PURCHASECONTRACT/ADD',
    GET_BY_ID: 'PURCHASECONTRACT/GET_BY_ID',
    GET_LIST: 'PURCHASECONTRACT/GET_LIST',
    UPDATE: 'PURCHASECONTRACT/UPDATE',
    UPDATE_A_PART: 'PURCHASECONTRACT/UPDATE_A_PART',
    LIQUIDATION: 'PURCHASECONTRACT/LIQUIDATION',
    DELETE: 'PURCHASECONTRACT/DELETE',
    PROCESS: 'PURCHASECONTRACT/PROCESS',
    GET_ALL: 'PURCHASECONTRACT/GET_ALL',
    GET_PURCHASEORDERREFERENCE: 'PURCHASECONTRACT/GET_PURCHASEORDERREFERENCE',
    VALIDATE_EXCEL: 'PURCHASECONTRACT/VALIDATE_EXCEL'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/purchasecontract/paging`,
    ADD_API: `${BASE_URL}/api/purchasecontract/add`,
    GET_BY_ID_API: `${BASE_URL}/api/purchasecontract/get-by-id`,
    GET_LIST_CBX_API: `${BASE_URL}/api/purchasecontract/get-list-cbx`,
    UPDATE_API: `${BASE_URL}/api/purchasecontract/edit`,
    UPDATE_A_PART_API: `${BASE_URL}/api/purchasecontract/edit-a-part`,
    LIQUIDATION_API: `${BASE_URL}/api/purchasecontract/liquidation`,
    DELETE_API: `${BASE_URL}/api/purchasecontract/delete`,
    PROCESS_API: `${BASE_URL}/api/purchasecontract/process`,
    GET_ALL_API: `${BASE_URL}/api/purchasecontract/get-all`,
    VALIDATE_EXCEL_API: `${BASE_URL}/api/purchasecontract/validate-excel`,
    GET_PURCHASEORDERREFERENCE_API: `${BASE_URL}/api/purchasecontract/get-po-reference`
  }
}

export const IMPORTWAREHOUSE = {
  ACTION_TYPES: {
    GET_PAGING: 'IMPORTWAREHOUSE/GET_PAGING',
    GET_DETAIL_PAGING: 'IMPORTWAREHOUSEPRODUCT/GET_PAGING',
    ADD: 'IMPORTWAREHOUSE/ADD',
    GET_BY_ID: 'IMPORTWAREHOUSE/GET_BY_ID',
    GET_LIST: 'IMPORTWAREHOUSE/GET_LIST',
    UPDATE: 'IMPORTWAREHOUSE/UPDATE',
    DELETE: 'IMPORTWAREHOUSE/DELETE',
    PROCESS: 'IMPORTWAREHOUSE/PROCESS',
    GET_ALL: 'IMPORTWAREHOUSE/GET_ALL',
    EXPORT_EXCEL: 'IMPORTWAREHOUSE/EXPORT_EXCEL',
    VALIDATE_EXCEL: 'IMPORTWAREHOUSE/VALIDATE_EXCEL'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/importwarehouse/paging`,
    GET_DETAIL_PAGING_API: `${BASE_URL}/api/importwarehouseproduct/paging`,
    ADD_API: `${BASE_URL}/api/importwarehouse/add`,
    GET_BY_ID_API: `${BASE_URL}/api/importwarehouse/get-by-id`,
    GET_LIST_CBX_API: `${BASE_URL}/api/importwarehouse/get-list-cbx`,
    UPDATE_API: `${BASE_URL}/api/importwarehouse/edit`,
    DELETE_API: `${BASE_URL}/api/importwarehouse/delete`,
    GET_ALL_API: `${BASE_URL}/api/importwarehouse/get-all`,
    PROCESS_API: `${BASE_URL}/api/importwarehouse/process`,
    EXPORT_EXCEL_API: `${BASE_URL}/api/importwarehouse/export-excel`,
    VALIDATE_EXCEL_API: `${BASE_URL}/api/importwarehouse/validate-excel`
  }
}

export const PURCHASEORDER = {
  ACTION_TYPES: {
    GET_PAGING: 'PURCHASEORDER/GET_PAGING',
    APPROVAL: 'PURCHASEORDER/APPROVAL',
    CANCEL: 'PURCHASEORDER/CANCEL',
    UPDATE_RECEIPT_STATUS: 'PURCHASEORDER/UPDATE-RECEIPT-STATUS',
    ADD: 'PURCHASEORDER/ADD',
    GET_BY_ID: 'PURCHASEORDER/GET_BY_ID',
    GET_ITEM: 'PURCHASEORDER/GET_ITEM',
    GET_LIST: 'PURCHASEORDER/GET_LIST',
    UPDATE: 'PURCHASEORDER/UPDATE',
    DELETE: 'PURCHASEORDER/DELETE',
    EXPORT_EXCEL: 'PURCHASEORDER/EXPORT_EXCEL',
    GET_ALL: 'PURCHASEORDER/GET_ALL',
    GET_RELATED: 'GET_RELATED',
    EDIT_RANGE_INVOICE: 'EDIT_RANGE_INVOICE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/purchaseorder/paging`,
    APPROVAL_API: `${BASE_URL}/api/purchaseorder/approval`,
    CANCEL_API: `${BASE_URL}/api/purchaseorder/cancel`,
    UPDATE_RECEIPT_STATUS_API: `${BASE_URL}/api/purchaseorder/update-receipt-status`,
    ADD_API: `${BASE_URL}/api/purchaseorder/add`,
    GET_BY_ID_API: `${BASE_URL}/api/purchaseorder/get-by-id`,
    GET_ITEM_API: `${BASE_URL}/api/purchaseorder/get-item`,
    GET_LIST_CBX_API: `${BASE_URL}/api/purchaseorder/get-list-cbx`,
    UPDATE_API: `${BASE_URL}/api/purchaseorder/edit`,
    DELETE_API: `${BASE_URL}/api/purchaseorder/delete`,
    EXPORT_EXCEL_API: `${BASE_URL}/api/purchaseorder/export-excel`,
    GET_ALL_API: `${BASE_URL}/api/purchaseorder/get-all`,
    GET_RELATED_API: `${BASE_URL}/api/purchaseorder/get-related-by-id`,
    EDIT_RANGE_INVOICE_API: `${BASE_URL}/api/purchaseorder/edit-range-invoice`
  }
}

export const EXPECTEDDELIVERY = {
  ACTION_TYPES: {
    GET_BY_ORDER: 'EXPECTEDDELIVERY/GET_BY_ORDER',
    GET_PAGING: 'EXPECTEDDELIVERY/GET_PAGING',
    ADD: 'EXPECTEDDELIVERY/ADD',
    ADD_RANGE: 'EXPECTEDDELIVERY/ADD_RANGE',
    UPDATE: 'EXPECTEDDELIVERY/UPDATE',
    DELETE: 'EXPECTEDDELIVERY/DELETE'
  },
  URL_API: {
    GET_BY_ORDER_API: `${BASE_URL}/api/expecteddelivery/get-by-purchase-products`,
    GET_PAGING_API: `${BASE_URL}/api/expecteddelivery/paging`,
    ADD_API: `${BASE_URL}/api/expecteddelivery/add`,
    ADD_RANGE_API: `${BASE_URL}/api/expecteddelivery/add-range`,
    UPDATE_API: `${BASE_URL}/api/expecteddelivery/edit`,
    DELETE_API: `${BASE_URL}/api/expecteddelivery/delete`
  }
}

export const RETURNORDER = {
  ACTION_TYPES: {
    GET_PAGING: 'RETURNORDER/GET_PAGING',
    GET_DETAIL_PAGING: 'RETURNORDER/GET_DETAIL_PAGING',
    ADD: 'RETURNORDER/ADD',
    GET_BY_ID: 'RETURNORDER/GET_BY_ID',
    GET_LIST: 'RETURNORDER/GET_LIST',
    UPDATE: 'RETURNORDER/UPDATE',
    PROCESS: 'RETURNORDER/PROCESS',
    DELETE: 'RETURNORDER/DELETE',
    GET_ALL: 'RETURNORDER/GET_ALL',
    DUPLICATE:'RETURNORDER/DUPLICATE',
    EXPORT_EXCEL: 'RETURNORDER/EXPORT_EXCEL'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/returnorder/paging`,
    GET_DETAIL_PAGING_API: `${BASE_URL}/api/returnorderdetail/paging`,
    ADD_API: `${BASE_URL}/api/returnorder/add`,
    GET_BY_ID_API: `${BASE_URL}/api/returnorder/get-by-id`,
    GET_LIST_CBX_API: `${BASE_URL}/api/returnorder/get-list-cbx`,
    UPDATE_API: `${BASE_URL}/api/returnorder/edit`,
    PROCESS_API: `${BASE_URL}/api/returnorder/process`,
    DELETE_API: `${BASE_URL}/api/returnorder/delete`,
    GET_ALL_API: `${BASE_URL}/api/returnorder/get-all`,
    DUPLICATE_API: `${BASE_URL}/api/returnorder/duplicate`,
    EXPORT_EXCEL_API: `${BASE_URL}/api/returnorder/export-excel`
  }
}

export const PURCHASECONTRACTMEDIA = {
  ACTION_TYPES: {
    GET_PAGING: 'PURCHASECONTRACTMEDIA/GET_DATA_API',
    ADD: 'PURCHASECONTRACTMEDIA/ADD',
    EDIT_API: 'PURCHASECONTRACTMEDIA/EDIT_API',
    DELETE: 'PURCHASECONTRACTMEDIA/DELETE'
  },
  URL_API: {
    GET_PAGING: `${BASE_URL}/api/purchasecontractmedia/paging`,
    ADD_API: `${BASE_URL}/api/purchasecontractmedia/add`,
    EDIT_API: `${BASE_URL}/api/purchasecontractmedia/edit`,
    DELETE_API: `${BASE_URL}/api/purchasecontractmedia/delete`
  }
}

export const PURCHASEREQUESTMEDIA = {
  ACTION_TYPES: {
    GET_PAGING: 'PURCHASEREQUESTMEDIA/GET_DATA_API',
    ADD: 'PURCHASEREQUESTMEDIA/ADD',
    EDIT_API: 'PURCHASEREQUESTMEDIA/EDIT_API',
    DELETE: 'PURCHASEREQUESTMEDIA/DELETE'
  },
  URL_API: {
    GET_PAGING: `${BASE_URL}/api/purchaserequestmedia/paging`,
    ADD_API: `${BASE_URL}/api/purchaserequestmedia/add`,
    EDIT_API: `${BASE_URL}/api/purchaserequestmedia/edit`,
    DELETE_API: `${BASE_URL}/api/purchaserequestmedia/delete`
  }
}

export const PURCHASEREQUEST = {
  ACTION_TYPES: {
    GET_PAGING: 'PURCHASEREQUEST/GET_PAGING',
    ADD: 'PURCHASEREQUEST/ADD',
    GET_BY_ID: 'PURCHASEREQUEST/GET_BY_ID',
    GET_LIST: 'PURCHASEREQUEST/GET_LIST',
    UPDATE: 'PURCHASEREQUEST/UPDATE',
    PROCESS: 'PURCHASEREQUEST/PROCESS',
    CANCEL: 'PURCHASEREQUEST/CANCEL',
    APPROVAL: 'PURCHASEREQUEST/APPROVAL',
    DELETE: 'PURCHASEREQUEST/DELETE',
    GET_ALL: 'PURCHASEREQUEST/GET_ALL',
    EXCEL: 'PURCHASEREQUEST/EXCEL',
    VALIDATE_EXCEL: 'PURCHASEREQUEST/VALIDATE_EXCEL',
    DUPLICATE:'PURCHASEREQUEST/DUPLICATE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/purchaserequest/paging`,
    ADD_API: `${BASE_URL}/api/purchaserequest/add`,
    GET_BY_ID_API: `${BASE_URL}/api/purchaserequest/get-by-id`,
    GET_LIST_CBX_API: `${BASE_URL}/api/purchaserequest/get-list-cbx`,
    UPDATE_API: `${BASE_URL}/api/purchaserequest/edit`,
    PROCESS_API: `${BASE_URL}/api/purchaserequest/process`,
    CANCEL_API: `${BASE_URL}/api/purchaserequest/cancel`,
    APPROVAL_API: `${BASE_URL}/api/purchaserequest/approval`,
    DELETE_API: `${BASE_URL}/api/purchaserequest/delete`,
    GET_ALL_API: `${BASE_URL}/api/purchaserequest/get-all`,
    EXCEL_API: `${BASE_URL}/api/purchaserequest/export-excel`,
    VALIDATE_EXCEL_API: `${BASE_URL}/api/purchaserequest/validate-excel`,
    DUPLICATE_API: `${BASE_URL}/api/purchaserequest/duplicate`
  }
}

export const REQUESTQUOTE = {
  ACTION_TYPES: {
    GET_PAGING: 'REQUESTQUOTE/GET_PAGING',
    GET_LIST: 'REQUESTQUOTE/GET_LIST',
    GET_BY_ID: 'REQUESTQUOTE/GET_BY_ID',
    ADD: 'REQUESTQUOTE/ADD',
    UPDATE: 'REQUESTQUOTE/UPDATE',
    DELETE: 'REQUESTQUOTE/DELETE',
    UPDATE_STATUS: 'REQUESTQUOTE/UPDATE_STATUS',
    GET_PAGING_DETAIL: 'REQUESTQUOTE/PAGING_DETAIL',
    UPDATE_DETAIL: 'REQUESTQUOTE/UPDATE_DETAIL',
    GET_VERSION: 'REQUESTQUOTE/GET_VERSION',
    APPLY_VERSION: 'REQUESTQUOTE/APPLY_VERSION'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/requestquote/paging`,
    GET_LIST_API: `${BASE_URL}/api/requestquote/get-list-cbx`,
    GET_BY_ID_API: `${BASE_URL}/api/requestquote/get-by-id`,
    ADD_API: `${BASE_URL}/api/requestquote/add`,
    UPDATE_API: `${BASE_URL}/api/requestquote/edit`,
    DELETE_API: `${BASE_URL}/api/requestquote/delete`,
    UPDATE_STATUS_API: `${BASE_URL}/api/requestquote/update-status`,
    GET_PAGING_DETAIL_API: `${BASE_URL}/api/requestquote/paging-detail`,
    UPDATE_DETAIL_API: `${BASE_URL}/api/requestquote/edit-detail`,
    GET_VERSION_API: `${BASE_URL}/api/requestquote/get-version`,
    APPLY_VERSION_API: `${BASE_URL}/api/requestquote/apply-version`
  }
}

// DEFECTREPORT
export const DEFECTREPORT = {
  ACTION_TYPES: {
    GET_DEFECTREPORT: 'DEFECTREPORT/GET',
    GET_PAGING_DEFECTREPORT: 'DEFECTREPORT/PAGING',
    GET_DATA_LIST_DEFECTREPORT: 'DEFECTREPORT/GET_LIST',
    ADD_DEFECTREPORT: 'DEFECTREPORT/ADD',
    EDIT_DEFECTREPORT: 'DEFECTREPORT/EDIT',
    DELETE_DEFECTREPORT: 'DEFECTREPORT/DELETE'

  },
  URL_API: {
    GET_DEFECTREPORT_API: `${BASE_URL}/api/defectreport/get`,
    GET_PAGING_DEFECTREPORT_API: `${BASE_URL}/api/defectreport/paging`,
    GET_DATA_LIST_API: `${BASE_URL}/api/defectreport/get-list`,
    ADD_DEFECTREPORT_API: `${BASE_URL}/api/defectreport/add`,
    UPDATE_DEFECTREPORT_API: `${BASE_URL}/api/defectreport/edit`,
    DELETE_DEFECTREPORT_API: `${BASE_URL}/api/defectreport/delete`
  }
}

export const REQUEST_EDIT_CANCEL = {
  ACTION_TYPES: {
    ACTION: 'REQUEST_EDIT_CANCEL/ACTION'
  },
  URL_API: {
    ACTION_API: `${BASE_URL}/api/requesteditcancel/action`
  }
}

export const PAYMENTREQUEST = {
  ACTION_TYPES: {
    GET_PAGING: 'PAYMENTREQUEST/GET_PAGING',
    GET_DETAIL_PAGING: 'PAYMENTREQUEST/GET_DETAIL_PAGING',
    ADD: 'PAYMENTREQUEST/ADD',
    GET_BY_ID: 'PAYMENTREQUEST/GET_BY_ID',
    GET_LIST: 'PAYMENTREQUEST/GET_LIST',
    UPDATE: 'PAYMENTREQUEST/UPDATE',
    PROCESS: 'PAYMENTREQUEST/PROCESS',
    DELETE: 'PAYMENTREQUEST/DELETE',
    GET_ALL: 'PAYMENTREQUEST/GET_ALL',
    CONFIRM_PAYMENT: 'PAYMENTREQUEST/CONFIRM_PAYMENT',
    EXPORT_EXCEL:'PAYMENTREQUEST/EXPORT_EXCEL'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/paymentrequest/paging`,
    GET_DETAIL_PAGING_API: `${BASE_URL}/api/paymentrequestdetail/paging`,
    ADD_API: `${BASE_URL}/api/paymentrequest/add`,
    GET_BY_ID_API: `${BASE_URL}/api/paymentrequest/get-by-id`,
    GET_LIST_CBX_API: `${BASE_URL}/api/paymentrequest/get-list-cbx`,
    UPDATE_API: `${BASE_URL}/api/paymentrequest/edit`,
    PROCESS_API: `${BASE_URL}/api/paymentrequest/process`,
    DELETE_API: `${BASE_URL}/api/paymentrequest/delete`,
    GET_ALL_API: `${BASE_URL}/api/paymentrequest/get-all`,
    CONFIRM_PAYMENT_API: `${BASE_URL}/api/paymentrequest/confirm-payment`,
    EXPORT_EXCEL_API: `${BASE_URL}/api/paymentrequest/export-excel`

  }
}

export const PURCHASEREQUESTDETAIL = {
  ACTION_TYPES: {
    GET_PAGING: 'PURCHASEREQUEST/GET_PAGING',
    POST_PAGING: 'PURCHASEREQUEST/POST_PAGING',
    GET_PURCHASEORDERREFERENCE: 'PURCHASEREQUEST/GET_PURCHASEORDERREFERENCE',
    EDIT_MULTI: 'PURCHASEREQUEST/EDIT_MULTI',
    APPROVAL: 'PURCHASEREQUEST/APPROVAL'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/purchaserequestdetail/paging`,
    POST_PAGING_API: `${BASE_URL}/api/purchaserequestdetail/paging`,
    GET_PURCHASEORDERREFERENCE_API: `${BASE_URL}/api/purchaserequestdetail/get-po-reference`,
    EDIT_MULTI_API: `${BASE_URL}/api/purchaserequestdetail/edit-multi`,
    APPROVAL_API: `${BASE_URL}/api/purchaserequestdetail/approval`
  }
}

export const ORGANIZATION = {
  ACTION_TYPES: {
    GET_LIST: 'ORGANIZATION/GET_LIST'
  },
  URL_API: {
    GET_LIST_CBX_BY_TREE_API: `${BASE_URL}/api/organization/get-list-combobox-by-tree`
  }
}

export const STATEPROVINCES = {
  ACTION_TYPES: {
    GET_PAGING: 'STATEPROVINCE/GET_PAGING',
    GET_BY_ID: 'STATEPROVINCE/GET_BY_ID',
    GET_LIST: 'STATEPROVINCE/GET_LIST',
    ADD: 'STATEPROVINCE/ADD',
    UPDATE: 'STATEPROVINCE/UPDATE',
    DELETE: 'STATEPROVINCE/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/stateprovince/paging`,
    GET_BY_ID_API: `${BASE_URL}/api/stateprovince/getById`,
    GET_LIST_API: `${BASE_URL}/api/stateprovince/get-list?countryId=`,
    ADD_API: `${BASE_URL}/api/stateprovince/add`,
    UPDATE_API: `${BASE_URL}/api/stateprovince/edit`,
    DELETE_API: `${BASE_URL}/api/stateprovince/delete`
  }
}

export const WAREHOUSE = {
  ACTION_TYPES: {
    GET_DATA: 'WAREHOUSE/GET_DATA',
    GET_DATA_LIST_WAREHOUSE_COMBOBOX: 'WAREHOUSE/GET_LIST_COMBOBOX_WAREHOUSE',
    GET_LISTBOX: 'WAREHOUSE/GET_LISTBOX'
  },
  URL_API: {
    GET_DATA_API: `${BASE_URL}/api/warehouse/paging`,
    GET_DATA_LIST_WAREHOUSE_COMBOBOX: `${BASE_URL}/api/warehouse/get-list-cbx`,
    GET_LISTBOX_API: `${BASE_URL}/api/warehouse/get-listbox`
  }
}

export const REASONIMPORT = {
  ACTION_TYPES: {
    GET_PAGING: 'REASONIMPORT/GET_PAGING',
    ADD: 'REASONIMPORT/ADD',
    GET_BY_ID: 'REASONIMPORT/GET_BY_ID',
    GET_LIST: 'REASONIMPORT/GET_LIST',
    UPDATE: 'REASONIMPORT/UPDATE',
    DELETE: 'REASONIMPORT/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/reasonimport/paging`,
    ADD_API: `${BASE_URL}/api/reasonimport/add`,
    GET_BY_ID_API: `${BASE_URL}/api/reasonimport/get-by-id`,
    GET_LIST_CBX_API: `${BASE_URL}/api/reasonimport/get-list-cbx`,
    UPDATE_API: `${BASE_URL}/api/reasonimport/edit`,
    DELETE_API: `${BASE_URL}/api/reasonimport/delete`
  }
}

export const REASONRETURN = {
  ACTION_TYPES: {
    GET_PAGING: 'REASONRETURN/GET_PAGING',
    ADD: 'REASONRETURN/ADD',
    GET_BY_ID: 'REASONRETURN/GET_BY_ID',
    GET_LIST: 'REASONRETURN/GET_LIST',
    UPDATE: 'REASONRETURN/UPDATE',
    DELETE: 'REASONRETURN/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/reasonreturn/paging`,
    ADD_API: `${BASE_URL}/api/reasonreturn/add`,
    GET_BY_ID_API: `${BASE_URL}/api/reasonreturn/get-by-id`,
    GET_LIST_CBX_API: `${BASE_URL}/api/reasonreturn/get-list-cbx`,
    UPDATE_API: `${BASE_URL}/api/reasonreturn/edit`,
    DELETE_API: `${BASE_URL}/api/reasonreturn/delete`
  }
}

export const IMPORTMETHOD = {
  ACTION_TYPES: {
    GET_PAGING: 'IMPORTMETHOD/GET_PAGING',
    ADD: 'IMPORTMETHOD/ADD',
    GET_BY_ID: 'IMPORTMETHOD/GET_BY_ID',
    GET_LIST: 'IMPORTMETHOD/GET_LIST',
    UPDATE: 'IMPORTMETHOD/UPDATE',
    DELETE: 'IMPORTMETHOD/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/importmethod/paging`,
    ADD_API: `${BASE_URL}/api/importmethod/add`,
    GET_BY_ID_API: `${BASE_URL}/api/importmethod/get-by-id`,
    GET_LIST_CBX_API: `${BASE_URL}/api/importmethod/get-list-cbx`,
    UPDATE_API: `${BASE_URL}/api/importmethod/edit`,
    DELETE_API: `${BASE_URL}/api/importmethod/delete`
  }
}

export const INCOTERM = {
  ACTION_TYPES: {
    GET_PAGING: 'INCOTERM/GET_PAGING',
    ADD: 'INCOTERM/ADD',
    GET_BY_ID: 'INCOTERM/GET_BY_ID',
    GET_LIST: 'INCOTERM/GET_LIST',
    UPDATE: 'INCOTERM/UPDATE',
    DELETE: 'INCOTERM/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/incoterm/paging`,
    ADD_API: `${BASE_URL}/api/incoterm/add`,
    GET_BY_ID_API: `${BASE_URL}/api/incoterm/get-by-id`,
    GET_LIST_CBX_API: `${BASE_URL}/api/incoterm/get-list-cbx`,
    UPDATE_API: `${BASE_URL}/api/incoterm/edit`,
    DELETE_API: `${BASE_URL}/api/incoterm/delete`
  }
}

export const PAYMENTMETHOD = {
  ACTION_TYPES: {
    GET_DATA: 'PAYMENTMETHOD/GET_DATA',
    GET_LISTBOX: 'PAYMENTMETHOD/GET_LISTBOX',
    ADD: 'PAYMENTMETHOD/ADD',
    EDIT: 'PAYMENTMETHOD/EDIT',
    DELETE: 'PAYMENTMETHOD/DELETE',
    EDIT_PAYMENTMETHOD_SORT: 'PAYMENTMETHOD/EDITSORT',
    GET_ALL_PAYMENTMETHOD: "PAYMENTMETHOD/GETAll"
  },
  URL_API: {
    GET_DATA_API: `${BASE_URL}/api/paymentmethod/paging`,
    GET_ALL_PAYMENTMETHOD: `${BASE_URL}/api/paymentmethod/get-list`,
    GET_LISTBOX_API: `${BASE_URL}/api/paymentmethod/get-listbox`,
    ADD_API: `${BASE_URL}/api/paymentmethod/add`,
    EDIT_API: `${BASE_URL}/api/paymentmethod/edit`,
    DELETE_API: `${BASE_URL}/api/paymentmethod/delete`,
    UPDATE_PAYMENTMETHOD_SORT: `${BASE_URL}/api/paymentmethod/sort`
  }
}

export const SHIPPINGMETHOD = {
  ACTION_TYPES: {
    GET_LIST_CBX: 'SHIPPINGMETHOD/GET_LIST_CBX',
    GET_DATA: 'SHIPPINGMETHOD/GET_DATA',
    ADD: 'SHIPPINGMETHOD/ADD',
    EDIT: 'SHIPPINGMETHOD/EDIT',
    DELETE: 'SHIPPINGMETHOD/DELETE'
  },
  URL_API: {
    GET_LIST_CBX_API: `${BASE_URL}/api/shippingmethod/get-listbox`,
    GET_DATA_API: `${BASE_URL}/api/shippingmethod/paging`,
    ADD_API: `${BASE_URL}/api/shippingmethod/add`,
    EDIT_API: `${BASE_URL}/api/shippingmethod/edit`,
    DELETE_API: `${BASE_URL}/api/shippingmethod/delete`
  }
}

export const DELIVERYMETHOD = {
  ACTION_TYPES: {
    GET_LIST_CBX: 'DELIVERYMETHOD/GET_LIST_CBX',
    GET_DATA: 'DELIVERYMETHOD/GET_DATA',
    ADD: 'DELIVERYMETHOD/ADD',
    EDIT: 'DELIVERYMETHOD/EDIT',
    DELETE: 'DELIVERYMETHOD/DELETE'
  },
  URL_API: {
    GET_LIST_CBX_API: `${BASE_URL}/api/deliverymethod/get-listbox`,
    GET_DATA_API: `${BASE_URL}/api/deliverymethod/paging`,
    ADD_API: `${BASE_URL}/api/deliverymethod/add`,
    EDIT_API: `${BASE_URL}/api/deliverymethod/edit`,
    DELETE_API: `${BASE_URL}/api/deliverymethod/delete`
  }
}

export const PAYMENTTERM = {
  ACTION_TYPES: {
    GET_PAGING: 'PAYMENTTERM/GET_PAGING',
    ADD: 'PAYMENTTERM/ADD',
    GET_BY_ID: 'PAYMENTTERM/GET_BY_ID',
    GET_LIST: 'PAYMENTTERM/GET_LIST',
    UPDATE: 'PAYMENTTERM/UPDATE',
    DELETE: 'PAYMENTTERM/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/paymentterm/paging`,
    ADD_API: `${BASE_URL}/api/paymentterm/add`,
    GET_BY_ID_API: `${BASE_URL}/api/paymentterm/get-by-id`,
    GET_LIST_CBX_API: `${BASE_URL}/api/paymentterm/get-listbox`,
    UPDATE_API: `${BASE_URL}/api/paymentterm/edit`,
    DELETE_API: `${BASE_URL}/api/paymentterm/delete`
  }
}

export const PAYMENTLC = {
  ACTION_TYPES: {
    GET_PAGING: 'PAYMENTLC/GET_PAGING',
    ADD: 'PAYMENTLC/ADD',
    GET_BY_ID: 'PAYMENTLC/GET_BY_ID',
    GET_LIST: 'PAYMENTLC/GET_LIST',
    UPDATE: 'PAYMENTLC/UPDATE',
    DELETE: 'PAYMENTLC/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/paymentlc/paging`,
    ADD_API: `${BASE_URL}/api/paymentlc/add`,
    GET_BY_ID_API: `${BASE_URL}/api/paymentlc/get-by-id`,
    GET_LIST_CBX_API: `${BASE_URL}/api/paymentlc/get-list-cbx`,
    UPDATE_API: `${BASE_URL}/api/paymentlc/edit`,
    DELETE_API: `${BASE_URL}/api/paymentlc/delete`
  }
}

export const BANK = {
  ACTION_TYPES: {
    GET_PAGING: 'BANK/GET_PAGING',
    GET_LISTBOX: 'BANK/GET_LISTBOX',
    ADD: 'BANK/ADD',
    UPDATE: 'BANK/UPDATE',
    DELETE: 'BANK/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/bank/paging`,
    GET_LISTBOX_API: `${BASE_URL}/api/bank/get-listbox`,
    ADD_API: `${BASE_URL}/api/bank/add`,
    UPDATE_API: `${BASE_URL}/api/bank/edit`,
    DELETE_API: `${BASE_URL}/api/bank/delete`
  }
}

export const PORT = {
  ACTION_TYPES: {
    GET_PAGING: 'PORT/GET_PAGING',
    ADD: 'PORT/ADD',
    GET_BY_ID: 'PORT/GET_BY_ID',
    GET_LIST: 'PORT/GET_LIST',
    UPDATE: 'PORT/UPDATE',
    DELETE: 'PORT/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/port/paging`,
    ADD_API: `${BASE_URL}/api/port/add`,
    GET_BY_ID_API: `${BASE_URL}/api/port/get-by-id`,
    GET_LIST_CBX_API: `${BASE_URL}/api/port/get-list-cbx`,
    UPDATE_API: `${BASE_URL}/api/port/edit`,
    DELETE_API: `${BASE_URL}/api/port/delete`
  }
}

export const EMPLOYEES = {
  ACTION_TYPES: {
    GET_PAGING: 'EMPLOYEES/GET_PAGING',
    ADD: 'EMPLOYEES/ADD',
    GET_BY_ID: 'EMPLOYEES/GET_BY_ID',
    GET_LIST: 'EMPLOYEES/GET_LIST',
    UPDATE: 'EMPLOYEES/UPDATE',
    DELETE: 'EMPLOYEES/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/employee/paging`,
    ADD_API: `${BASE_URL}/api/employee/add`,
    GET_BY_ID_API: `${BASE_URL}/api/employee/get-by-id`,
    GET_LIST_CBX_API: `${BASE_URL}/api/employee/get-list-cbx`,
    UPDATE_API: `${BASE_URL}/api/employee/edit`,
    DELETE_API: `${BASE_URL}/api/employee/delete`
  }
}


export const EMPLOYEES_HRM = {
  ACTION_TYPES: {
    GET_PAGING_BY_TIMEKEEPINGID: 'EMPLOYEES/GET_PAGING_BY_TIMEKEEPINGID',
    GET_PAGING: 'EMPLOYEES/GET_PAGING',
    GET_BY_ID: 'EMPLOYEES/GET_BY_ID',
    GET_BY_USERID: 'EMPLOYEES/GET_BY_USERID',
    GET_LIST: 'EMPLOYEES/GET_LIST',
    GET_LIST_EMPLOYEE_API: 'EMPLOYEES/GET_LIST_EMPLOYEE',
    GET_LIST_COMBOBOX_EMPLOYEE_ID_API: 'EMPLOYEES/GET_LIST_EMPLOYEE_ID_API',
    ADD: 'EMPLOYEES/ADD',
    UPDATE: 'EMPLOYEES/UPDATE',
    DELETE: 'EMPLOYEES/DELETE',
    EXPORT: 'EMPLOYEES/EXPORT',
    RELATEDINFORMATION: 'EMPLOYEES/RELATEDINFORMATION',
    VALIDATE_EXCEL_EMPLOYEES: 'EMPLOYEES/VALIDATE_EXCEL',
    IMPORT_EXCEL_EMPLOYEES: 'EMPLOYEES/IMPORT_EXCEL',
    EXCEL_TEMPLATE_EMPLOYEES: 'EMPLOYEES/EXCEL_TEMPLATE',
    EMPLOYEES_BANK: 'EMPLOYEES/BANK'
  },
  URL_API: {
    GET_PAGING_BY_TIMEKEEPINGID: `${BASE_URL}/api/employee/paging-by-timekeepingid`,
    GET_PAGING_API: `${BASE_URL}/api/employee/paging`,
    GET_BY_ID_API: `${BASE_URL}/api/employee/getById`,
    GET_BY_USERID_API: `${BASE_URL}/api/employee/get-employee-by-userId`,
    GET_LIST_API: `${BASE_URL}/api/employee/get-listbox`,
    GET_LIST_EMPLOYEE_API: `${BASE_URL}/api/employee/get-list-employee`,
    GET_LIST_COMBOBOX_EMPLOYEE_ID_API: `${BASE_URL}/api/user/get-list-cbx`,
    ADD_API: `${BASE_URL}/api/employee/add`,
    UPDATE_API: `${BASE_URL}/api/employee/edit`,
    DELETE_API: `${BASE_URL}/api/employee/delete`,
    EXPORT_API: `${BASE_URL}/api/employee/export`,
    RELATEDINFORMATION_API: `${BASE_URL}/api/employee/get-related-information`,
    IMPORT_EXCEL_EMPLOYEES_API: `${BASE_URL}/api/employee/import-excel`,
    VALIDATE_EXCEL_EMPLOYEES_API: `${BASE_URL}/api/employee/validate-excel`,
    TEMPLATE_EXCEL_EMPLOYEES_API: `${BASE_URL}/api/employee/excel-template`,
    EMPLOYEES_BANK_API: `${BASE_URL}/api/employee/edit-bank`
  }
}

export const REQUEST_INSPECTION = {
  ACTION_TYPES: {
    GET_DATA: 'REQUEST_INSPECTION/GET_DATA',
    GET_BY_ID: 'REQUEST_INSPECTION/ GET_BY_ID',
    ADD: 'REQUEST_INSPECTION/ADD',
    EDIT: 'REQUEST_INSPECTION/EDIT',
    DELETE: 'REQUEST_INSPECTION/DELETE'
  },
  URL_API: {
    GET_DATA_API: `${BASE_URL}/api/requestinspection/paging`,
    GET_BY_ID_API: `${BASE_URL}/api/requestinspection/get-by-id`,
    ADD_API: `${BASE_URL}/api/requestinspection/add`,
    EDIT_API: `${BASE_URL}/api/requestinspection/edit`,
    DELETE_API: `${BASE_URL}/api/requestinspection/delete`
  }
}

export const CONTRACTTERM = {
  ACTION_TYPES: {
    GET_LIST_CBX: 'CONTRACTTERM/GET_LIST_CBX',
    GET_DATA: 'CONTRACTTERM/GET_DATA',
    GET_BY_ID: 'CONTRACTTERM/ GET_BY_ID',
    ADD: 'CONTRACTTERM/ADD',
    EDIT: 'CONTRACTTERM/EDIT',
    DELETE: 'CONTRACTTERM/DELETE'
  },
  URL_API: {
    GET_LIST_CBX_API: `${BASE_URL}/api/terms/get-listbox`,
    GET_DATA_API: `${BASE_URL}/api/terms/paging`,
    GET_BY_ID_API: `${BASE_URL}/api/terms/get-by-id`,
    ADD_API: `${BASE_URL}/api/terms/add`,
    EDIT_API: `${BASE_URL}/api/terms/edit`,
    DELETE_API: `${BASE_URL}/api/terms/delete`
  }
}

export const CONTRACTTYPE = {
  ACTION_TYPES: {
    GET_LIST_CBX: 'CONTRACTTYPE/GET_LIST_CBX',
    GET_DATA: 'CONTRACTTYPE/GET_DATA',
    ADD: 'CONTRACTTYPE/ADD',
    EDIT: 'CONTRACTTYPE/EDIT',
    DELETE: 'CONTRACTTYPE/DELETE'
  },
  URL_API: {
    GET_LIST_CBX_API: `${BASE_URL}/api/contracttype/get-list-cbx`,
    GET_DATA_API: `${BASE_URL}/api/contracttype/paging`,
    ADD_API: `${BASE_URL}/api/contracttype/add`,
    EDIT_API: `${BASE_URL}/api/contracttype/edit`,
    DELETE_API: `${BASE_URL}/api/contracttype/delete`
  }
}

export const DEPARTMENT = {
  ACTION_TYPES: {
    GET_DEPARTMENT: 'DEPARTMENT/GETITEM',
    GET_DATA_LIST_DEPARTMENT: 'DEPARTMENT/GET_LIST_DEPARTMENT',
    GET_DATA_LIST_DEPARTMENT_COMBOBOX_TREE: 'DEPARTMENT/GET_LIST_COMBOBOX_DEPARTMENT_TREE',
    ADD_DEPARTMENT: 'DEPARTMENT/ADD',
    EDIT_DEPARTMENT: 'DEPARTMENT/EDIT',
    UPDATE_DEPARTMENT_SORT: 'DEPARTMENT/EDITSORT',
    DELETE_DEPARTMENT: 'DEPARTMENT/DELETE',
    GET_LIST_COMBOBOX_API: 'DEPARTMENT/GET-LIST-COMBOBOX'
  },
  URL_API: {
    GET_DEPARTMENT: `${BASE_URL}/api/department/get`,
    GET_PAGING_DEPARTMENT_API: `${BASE_URL}/api/department/paging`,
    GET_DATA_LIST_DEPARTMENT: `${BASE_URL}/api/department/get-list-combobox`,
    GET_DATA_LIST_DEPARTMENT_COMBOBOX_TREE: `${BASE_URL}/api/department/get-list-combobox-by-tree?organizationId=`,
    ADD_DEPARTMENT: `${BASE_URL}/api/department/add`,
    UPDATE_DEPARTMENT: `${BASE_URL}/api/department/edit`,
    UPDATE_DEPARTMENT_SORT: `${BASE_URL}/api/department/edit`,
    DELETE_DEPARTMENT: `${BASE_URL}/api/department/delete`,
    GET_LIST_COMBOBOX_API: `${BASE_URL}/api/department/get-list-combobox`
  }
}

export const TAX_DECLARERATION_OBJECT = {
  ACTION_TYPES: {
    GET_TAX_DECLARERATION_OBJECT: 'taxdeclarationobject/getpaging'
  },
  URL_API: {
    GET_TAX_DECLARERATION_OBJECT_API: `${BASE_URL}/api/taxdeclarationobject/paging`
  }
}

export const PRODUCT = {
  ACTION_TYPES: {
    GET_PAGING: 'PRODUCT/GET_PAGING',
    GET_BY_ID: 'PRODUCT/GET_BY_ID',
    GET_IVENTORY: "PRODUCT/GET_IVENTORY",
    GET_INVENTORY_BY_LIST_ID: 'PRODUCT/GET_INVENTORY_BY_LIST_ID',
    GET_INVENTORY_DETAIL_BY_LIST_ID: 'PRODUCT/GET_INVENTORY_DETAIL_BY_LIST_ID',
    GET_INVENTORY_BY_WAREHOUSE_PRODUCT: 'PRODUCTS/GET_GET_INVENTORY_BY_WAREHOUSE',
    GET_INVENTORY_BY_ID: 'PRODUCT/GET_INVENTORY_BY_ID',
    GET_PAGING_COMPARE: 'PRODUCT/GET_PAGING_COMPARE',
    GET_PAGING_SUBJECT: 'PRODUCT/GET_PAGING_SUBJECT'
  },
  URL_API: {
    GET_PAGING_PRODUCT_API: `${BASE_URL}/api/product/paging`,
    GET_BY_ID_API: `${BASE_URL}/api/product/get-by-id`,
    GET_INVENTORY_BY_LIST_ID: `${BASE_URL}/api/product/inventory-by-list-id`,
    GET_INVENTORY_DETAIL_BY_LIST_ID: `${BASE_URL}/api/product/inventory-detail-by-list-id`,
    GET_INVENTORY_BY_ID: `${BASE_URL}/api/product/get-inventory-by-product-id`,
    GET_INVENTORY_BY_WAREHOUSE_PRODUCT_API: `${BASE_URL}/api/product/inventory-warehouse-by-id`,
    GET_INVENTORY_PRODUCT_API: `${BASE_URL}/api/product/inventory-warehouse-by-id`,
    GET_PAGING_COMPARE_PRODUCT_API: `${BASE_URL}/api/product/paging-compare`,
    GET_PAGING_SUBJECT_API: `${BASE_URL}/api/product/paging-subject`
  }
}

export const TIERPRICE = {
  ACTION_TYPES: {
    GET_PAGING: 'TIERPRICE/GET_DATA_API'
  },
  URL_API: {
    GET_PAGING: `${BASE_URL}/api/tierprice/paging`
  }
}

export const PRODUCTTYPE = {
  ACTION_TYPES: {
    GET_LISTBOX: 'PRODUCTTYPE/GET_LISTBOX'
  },
  URL_API: {
    GET_LISTBOX_API: `${BASE_URL}/api/producttype/get-listbox`
  }
}

export const PRODUCTATTRIBUTEMAPPING = {
  ACTION_TYPES: {
    GET_PAGING: 'PRODUCTATTRIBUTEMAPPING/GET_DATA_API'
  },
  URL_API: {
    GET_PAGING: `${BASE_URL}/api/productattributemapping/paging`
  }
}

export const PRODUCTCATEGORYMAPPING = {
  ACTION_TYPES: {
    GET_PAGING: 'PRODUCTCATEGORYMAPPING/GET_DATA_API'
  },
  URL_API: {
    GET_PAGING: `${BASE_URL}/api/productcategorymapping/paging`
  }
}

export const PRODUCTINVENTORY = {
  ACTION_TYPES: {
    GET_PAGING: 'PRODUCTINVENTORY/GET_DATA_API'
  },
  URL_API: {
    GET_PAGING: `${BASE_URL}/api/productinventory/paging`
  }
}

export const PRODUCTMANUFACTURERMAPPING = {
  ACTION_TYPES: {
    GET_PAGING: 'PRODUCTMANUFACTURERMAPPING/GET_DATA_API'
  },
  URL_API: {
    GET_PAGING: `${BASE_URL}/api/productmanufacturermapping/paging`
  }
}

export const PRODUCTMEDIA = {
  ACTION_TYPES: {
    GET_PAGING: 'PRODUCTMEDIA/GET_DATA_API'
  },
  URL_API: {
    GET_PAGING: `${BASE_URL}/api/productmedia/paging`
  }
}

export const PRODUCTPACKAGE = {
  ACTION_TYPES: {
    GET_PAGING: 'PRODUCTPACKAGE/GET_DATA_API'
  },
  URL_API: {
    GET_PAGING: `${BASE_URL}/api/productpackage/paging`
  }
}

export const PRODUCTSERVICEADD = {
  ACTION_TYPES: {
    GET_PAGING: 'PRODUCTSERVICEADD/GET_DATA_API'
  },
  URL_API: {
    GET_PAGING: `${BASE_URL}/api/productserviceadd/paging`
  }
}

export const PRODUCTSPECIFICATIONATTRIBUTEMAPPING = {
  ACTION_TYPES: {
    GET_PAGING: 'PRODUCTSPECIFICATIONATTRIBUTEMAPPING/GET_DATA_API'
  },
  URL_API: {
    GET_PAGING: `${BASE_URL}/api/productspecificationattributemapping/paging`
  }
}

export const PRODUCTVARIANTATTRIBUTECOMBINATION = {
  ACTION_TYPES: {
    GET_PAGING: 'PRODUCTVARIANTATTRIBUTECOMBINATION/GET_DATA_API'
  },
  URL_API: {
    GET_PAGING: `${BASE_URL}/api/productvariantattributecombination/paging`
  }
}

export const PRODUCTVARIANTATTRIBUTEVALUE = {
  ACTION_TYPES: {
    GET_PAGING: 'PRODUCTVARIANTATTRIBUTEVALUE/GET_DATA_API'
  },
  URL_API: {
    GET_PAGING: `${BASE_URL}/api/productvariantattributevalue/paging`
  }
}

export const RELATEDPRODUCT = {
  ACTION_TYPES: {
    GET_PAGING: 'RELATEDPRODUCT/GET_DATA_API'
  },
  URL_API: {
    GET_PAGING: `${BASE_URL}/api/relatedproduct/paging`
  }
}

export const GROUPCATEGORY = {
  ACTION_TYPES: {
    GET_LISTBOX: 'GROUPCATEGORY/GET_LISTBOX'
  },
  URL_API: {
    GET_LISTBOX_API: `${BASE_URL}/api/groupcategory/get-listbox`
  }
}

export const CATEGORY = {
  ACTION_TYPES: {
    GET_CBX: 'CATEGORY/GET_CBX'
  },
  URL_API: {
    GET_CBX_API: `${BASE_URL}/api/category/get-cbx`
  }
}

export const UNIT = {
  ACTION_TYPES: {
    GET_PAGING: 'UNIT/GET_PAGING',
    GET_LISTBOX: 'UNIT/GET_LISTBOX'
  },
  URL_API: {
    GET_PAGING_UNIT_API: `${BASE_URL}/api/unit/paging`,
    GET_LISTBOX_API: `${BASE_URL}/api/unit/get-listbox`
  }
}

export const GROUPUNIT = {
  ACTION_TYPES: {
    GET_PAGING: 'GROUPUNIT/GET_DATA',
    GET_LISTBOX: 'GROUPUNIT/GET_LISTBOX'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/groupunit/paging`,
    GET_LISTBOX_API: `${BASE_URL}/api/groupunit/get-listbox`
  }
}

export const PURCHASETYPE = {
  ACTION_TYPES: {
    GET_DATA: 'PURCHASETYPE/GET_DATA',
    GET_LISTBOX: 'PURCHASETYPE/GET_LISTBOX',
    ADD: 'PURCHASETYPE/ADD',
    EDIT: 'PURCHASETYPE/EDIT',
    DELETE: 'PURCHASETYPE/DELETE',
    EDIT_PURCHASETYPE_SORT: 'PURCHASETYPE/EDITSORT',
    GET_ALL_PURCHASETYPE: "PURCHASETYPE/GETAll"
  },
  URL_API: {
    GET_DATA_API: `${BASE_URL}/api/purchasetype/paging`,
    GET_ALL_PURCHASETYPE: `${BASE_URL}/api/purchasetype/get-list`,
    GET_LISTBOX_API: `${BASE_URL}/api/purchasetype/get-listbox`,
    ADD_API: `${BASE_URL}/api/purchasetype/add`,
    EDIT_API: `${BASE_URL}/api/purchasetype/edit`,
    DELETE_API: `${BASE_URL}/api/purchasetype/delete`,
    UPDATE_PURCHASETYPE_SORT: `${BASE_URL}/api/purchasetype/sort`
  }
}

export const ADVANCE_REQUEST = {
  ACTION_TYPES: {
    GET_PAGING: 'ADVANCE_REQUEST/GET_PAGING',
    GET_DETAIL_PAGING: 'ADVANCE_REQUEST/GET_DETAIL_PAGING',
    GET_LISTBOX: 'ADVANCE_REQUEST/GET_LISTBOX',
    GET_BY_ID: 'ADVANCE_REQUEST/GET_BY_ID',
    ADD: 'ADVANCE_REQUEST/ADD',
    EDIT: 'ADVANCE_REQUEST/EDIT',
    APPROVAL: 'ADVANCE_REQUEST/APPROVAL',
    UPDATESTATUS: 'ADVANCE_REQUEST/UPDATESTATUS',
    UPDATE_AMOUNT_PAYMENT: 'ADVANCE_REQUEST/UPDATE_AMOUNT_PAYMENT',
    DELETE: 'ADVANCE_REQUEST/DELETE',
    EXPORT_EXCEL: 'ADVANCE_REQUEST/EXPORT_EXCEL'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/advancerequest/po-paging`,
    GET_DETAIL_PAGING_API: `${BASE_URL}/api/advancerequestdetail/paging`,
    GET_LISTBOX_API: `${BASE_URL}/api/advancerequest/po-get-list-cbx`,
    GET_BY_ID_API: `${BASE_URL}/api/advancerequest/po-get-by-id`,
    ADD_API: `${BASE_URL}/api/advancerequest/po-add`,
    EDIT_API: `${BASE_URL}/api/advancerequest/po-edit`,
    APPROVAL_API: `${BASE_URL}/api/advancerequest/po-approval`,
    UPDATESTATUS_API: `${BASE_URL}/api/advancerequest/po-update-status`,
    UPDATES_AMOUNT_PAYMENT_API: `${BASE_URL}/api/advancerequest/po-update-amount-payment`,
    DELETE_API: `${BASE_URL}/api/advancerequest/po-delete`,
    EXPORT_EXCEL_API: `${BASE_URL}/api/advancerequest/po-export-excel`

  }
}
//asn
export const ASN = {
  ACTION_TYPES: {
    GET_ASN: "ASN/GETITEM",
    GET_ASN_ITEMRECEIPT: "ASN/GETITEM_ITEMRECEIPT",
    CONFIRM_ASN: "ASN/CONFIRM",
    GET_DATA_LIST_ASN: "ASN/GET_LIST_ASN",
    GET_DATA_LIST_ASN_COMBOBOX: "ASN/GET_LIST_COMBOBOX_ASN",
    ADD_ASN: "ASN/ADD",
    EDIT_ASN: "ASN/EDIT",
    EDIT_ASN_Sort: "ASN/EDITSORT",
    DELETE_ASN: "ASN/DELETE",
    CANCEL_ASN: "ASN/CANCEL",
    VALIDATE_EXCEL: 'ASN/VALIDATE_EXCEL',
    INSPECTION_REQUEST: "ASN/INSPECTION_REQUEST"
  },
  URL_API: {
    GET_ASN: `${BASE_URL}/api/advanceShippingNote/get`,
    GET_ASN_ITEMRECEIPT: `${BASE_URL}/api/advanceShippingNote/get-by-itemreceipt`,
    CONFIRM_ASN: `${BASE_URL}/api/advanceShippingNote/confirm`,
    GET_PAGING_ASN_API: `${BASE_URL}/api/advanceShippingNote/paging`,
    GET_DATA_LIST_ASN_COMBOBOX: `${BASE_URL}/api/advanceShippingNote/get-list-cbx`,
    ADD_ASN: `${BASE_URL}/api/advanceShippingNote/add`,
    UPDATE_ASN: `${BASE_URL}/api/advanceShippingNote/edit`,
    UPDATE_ASN_Sort: `${BASE_URL}/api/advanceShippingNote/edit`,
    DELETE_ASN: `${BASE_URL}/api/advanceShippingNote/delete`,
    CANCEL_ASN: `${BASE_URL}/api/advanceShippingNote/cancel`,
    GET_DEPARTMENT_COMBOBOX: `${BASE_URL}/api/advanceShippingNote/get-departments`,
    VALIDATE_EXCEL_API: `${BASE_URL}/api/advanceShippingNote/validate-excel`,
    INSPECTION_REQUEST_API: `${BASE_URL}/api/advanceShippingNote/inspection-request`
  }
}
export const SERVICEADD = {
  ACTION_TYPES: {
    GET_DATA: 'SERVICEADD/GET_DATA',
    GET_LISTBOX: 'SERVICEADD/GET_LISTBOX',
    ADD: 'SERVICEADD/ADD',
    EDIT: 'SERVICEADD/EDIT',
    SORT: 'SERVICEADD/SORT',
    DELETE: 'STSERVICEADDORE/DELETE'
  },
  URL_API: {
    GET_DATA_API: `${BASE_URL}/api/serviceadd/paging`,
    GET_LISTBOX_API: `${BASE_URL}/api/serviceadd/get-listbox`,
    ADD_API: `${BASE_URL}/api/serviceadd/add`,
    EDIT_API: `${BASE_URL}/api/serviceadd/edit`,
    SORT_API: `${BASE_URL}/api/serviceadd/sort`,
    DELETE_API: `${BASE_URL}/api/serviceadd/delete`
  }
}

export const COUNTRY = {
  ACTION_TYPES: {
    GET_PAGING: 'COUNTRY/GET_PAGING',
    GET_LIST_BOX: 'COUNTRY/GET_LIST_BOX',
    GET_BY_ID: 'COUNTRY/GET_BY_ID',
    ADD: 'COUNTRY/ADD',
    UPDATE: 'COUNTRY/UPDATE',
    SORT: 'COUNTRY/SORT',
    DELETE: 'COUNTRY/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/country/paging`,
    GET_LISTBOX_API: `${BASE_URL}/api/country/get-listbox`,
    GET_BY_ID_API: `${BASE_URL}/api/country/get-by-id`,
    ADD_API: `${BASE_URL}/api/country/add`,
    UPDATE_API: `${BASE_URL}/api/country/edit`,
    SORT_API: `${BASE_URL}/api/country/sort`,
    DELETE_API: `${BASE_URL}/api/country/delete`
  }
}

export const DISTRICT = {
  ACTION_TYPES: {
    GET_PAGING: 'DISTRICT/GET_PAGING',
    GET_LIST_BOX: 'DISTRICT/GET_LIST_BOX',
    GET_BY_ID: 'DISTRICT/GET_BY_ID',
    ADD: 'DISTRICT/ADD',
    UPDATE: 'DISTRICT/UPDATE',
    SORT: 'DISTRICT/SORT',
    DELETE: 'DISTRICT/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/district/paging`,
    GET_LISTBOX_API: `${BASE_URL}/api/district/get-listbox`,
    GET_BY_ID_API: `${BASE_URL}/api/district/get-by-id`,
    ADD_API: `${BASE_URL}/api/district/add`,
    UPDATE_API: `${BASE_URL}/api/district/edit`,
    SORT_API: `${BASE_URL}/api/district/sort`,
    DELETE_API: `${BASE_URL}/api/district/delete`
  }
}

export const STATEPROVINCE = {
  ACTION_TYPES: {
    GET_PAGING: 'STATEPROVINCE/GET_PAGING',
    GET_LIST_BOX: 'STATEPROVINCE/GET_LIST_BOX',
    GET_BY_ID: 'STATEPROVINCE/GET_BY_ID',
    ADD: 'STATEPROVINCE/ADD',
    UPDATE: 'STATEPROVINCE/UPDATE',
    SORT: 'STATEPROVINCE/SORT',
    DELETE: 'STATEPROVINCE/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/stateprovince/paging`,
    GET_LISTBOX_API: `${BASE_URL}/api/stateprovince/get-listbox`,
    GET_BY_ID_API: `${BASE_URL}/api/stateprovince/get-by-id`,
    ADD_API: `${BASE_URL}/api/stateprovince/add`,
    UPDATE_API: `${BASE_URL}/api/stateprovince/edit`,
    SORT_API: `${BASE_URL}/api/stateprovince/sort`,
    DELETE_API: `${BASE_URL}/api/stateprovince/delete`
  }
}
export const CATALOG = {
  ACTION_TYPES: {
    GET_PAGING_CATALOG: "CATALOG/GET_PAGING",
    GET_BY_ID: 'CATALOG/GET_BY_ID',
    ADD_CATALOG: "CATALOG/ADD",
    EDIT_CATALOG: "CATALOG/EDIT",
    GET_LIST: 'CATALOG/GET_LIST',
    DELETE_CATALOG: "CATALOG/DELETE"
  },
  URL_API: {
    GET_PAGING_CATALOG_API: `${BASE_URL}/api/catalog/paging`,
    GET_BY_ID_API: `${BASE_URL}/api/catalog/get`,
    ADD_CATALOG: `${BASE_URL}/api/catalog/add`,
    EDIT_CATALOG: `${BASE_URL}/api/catalog/edit`,
    GET_LIST_CBX_API: `${BASE_URL}/api/catalog/get-list-cbx`,
    DELETE_CATALOG: `${BASE_URL}/api/catalog/delete`
  }
}
export const WARD = {
  ACTION_TYPES: {
    GET_PAGING: 'WARD/GET_PAGING',
    GET_LIST_BOX: 'WARD/GET_LIST_BOX',
    GET_BY_ID: 'WARD/GET_BY_ID',
    ADD: 'WARD/ADD',
    UPDATE: 'WARD/UPDATE',
    SORT: 'WARD/SORT',
    DELETE: 'WARD/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/ward/paging`,
    GET_LISTBOX_API: `${BASE_URL}/api/ward/get-listbox`,
    GET_BY_ID_API: `${BASE_URL}/api/ward/get-by-id`,
    ADD_API: `${BASE_URL}/api/ward/add`,
    UPDATE_API: `${BASE_URL}/api/ward/edit`,
    SORT_API: `${BASE_URL}/api/ward/sort`,
    DELETE_API: `${BASE_URL}/api/ward/delete`
  }
}

export const CURRENCY = {
  ACTION_TYPES: {
    GET_DATA: 'CURRENCY/GET_DATA',
    GET_LIST_CBX: 'CURRENCY/GET_LIST_CBX',
    ADD: 'CURRENCY/ADD',
    EDIT: 'CURRENCY/EDIT',
    DELETE: 'CURRENCY/DELETE'
  },
  URL_API: {
    GET_DATA_API: `${BASE_URL}/api/currency/paging`,
    GET_LIST_CBX_API: `${BASE_URL}/api/currency/get-listbox`,
    ADD_API: `${BASE_URL}/api/currency/add`,
    EDIT_API: `${BASE_URL}/api/currency/edit`,
    DELETE_API: `${BASE_URL}/api/currency/delete`
  }
}

export const EXCHANGERATE = {
  ACTION_TYPES: {
    GET_DATA: 'EXCHANGERATE/GET_DATA',
    GET_LIST_CBX: 'EXCHANGERATE/GET_LIST_CBX',
    GET_LIST_TO: 'EXCHANGERATE/GET_LIST_TO',
    ADD: 'EXCHANGERATE/ADD',
    EDIT: 'EXCHANGERATE/EDIT',
    DELETE: 'EXCHANGERATE/DELETE'
  },
  URL_API: {
    GET_DATA_API: `${BASE_URL}/api/exchangerate/paging`,
    GET_LIST_CBX_API: `${BASE_URL}/api/exchangerate/get-listbox`,
    GET_LIST_TO_API: `${BASE_URL}/api/exchangerate/get-list-to`,
    ADD_API: `${BASE_URL}/api/exchangerate/add`,
    EDIT_API: `${BASE_URL}/api/exchangerate/edit`,
    DELETE_API: `${BASE_URL}/api/exchangerate/delete`
  }
}

export const REQUESTPURCHASE = {
  ACTION_TYPES: {
    UPDATE: 'REQUESTPURCHASE/UPDATE',
    PROCESS: 'REQUESTPURCHASE/PROCESS',
    APPROVAL: 'REQUESTPURCHASE/APPROVAL',
    DELETE: 'REQUESTPURCHASE/DELETE',
    PURCHASE: 'REQUESTPURCHASE/PURCHASE'
  },
  URL_API: {
    UPDATE_API: `${BASE_URL}/api/requestpurchase/edit`,
    PROCESS_API: `${BASE_URL}/api/requestpurchase/process`,
    APPROVAL_API: `${BASE_URL}/api/requestpurchase/approval`,
    DELETE_API: `${BASE_URL}/api/requestpurchase/delete`,
    PURCHASE_API: `${BASE_URL}/api/requestpurchase/purchase`
  }
}

export const CATEGORYROOT = {
  ACTION_TYPES: {
    GET_PAGING: 'CATEGORYROOT/GET_PAGING',
    GET_DATA_TREE: 'CATEGORYROOT/GET_DATA_TREE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/categoryroot/paging`,
    GET_DATA_TREE_API: `${BASE_URL}/api/categoryroot/paging-by-tree`
  }
}

export const TAXCATEGORY = {
  ACTION_TYPES: {
    GET_CBX: 'TAXCATEGORY/GET_CBX'
  },
  URL_API: {
    GET_CBX_API: `${BASE_URL}/api/taxcategory/get-listbox`
  }
}

export const VENDORADDRESS = {
  ACTION_TYPES: {
    ADD: 'VENDORADDRESS/ADD',
    EDIT: 'VENDORADDRESS/EDIT',
    DELETE: 'VENDORADDRESS/DELETE',
    GET_BY_VENDOR_ID: 'VENDORADDRESS/GET_BY_VENDOR_ID'
  },
  URL_API: {
    ADD_API: `${BASE_URL}/api/vendoraddress/add`,
    EDIT_API: `${BASE_URL}/api/vendoraddress/edit`,
    DELETE_API: `${BASE_URL}/api/vendoraddress/delete`,
    GET_BY_VENDOR_ID_API: `${BASE_URL}/api/vendoraddress/get-by-vendor`
  }
}

export const VENDORCONTACT = {
  ACTION_TYPES: {
    ADD: 'VENDORCONTACT/ADD',
    EDIT: 'VENDORCONTACT/EDIT',
    DELETE: 'VENDORCONTACT/DELETE'
  },
  URL_API: {
    ADD_API: `${BASE_URL}/api/vendorcontact/add`,
    EDIT_API: `${BASE_URL}/api/vendorcontact/edit`,
    DELETE_API: `${BASE_URL}/api/vendorcontact/delete`
  }
}

export const VENDORBANK = {
  ACTION_TYPES: {
    ADD: 'VENDORBANK/ADD',
    EDIT: 'VENDORBANK/EDIT',
    DELETE: 'VENDORBANK/DELETE',
    GET_BY_VENDOR_ID: 'VENDORBANK/GET_BY_VENDOR_ID',
    EXPORT_EXCEL: 'PURCHASEORDERDETAIL/EXPORT_EXCEL'
  },
  URL_API: {
    ADD_API: `${BASE_URL}/api/vendorbank/add`,
    EDIT_API: `${BASE_URL}/api/vendorbank/edit`,
    DELETE_API: `${BASE_URL}/api/vendorbank/delete`,
    GET_BY_VENDOR_ID_API: `${BASE_URL}/api/vendorbank/get-by-vendor`,
    EXPORT_EXCEL_API: `${BASE_URL}/api/vendorbank/export-excel`
  }
}

export const ORDERINVOICE = {
  ACTION_TYPES: {
    ADD: 'ORDERINVOICE/ADD',
    EDIT: 'ORDERINVOICE/EDIT',
    DELETE: 'ORDERINVOICE/DELETE',
    GET_BY_ORDER: 'ORDERINVOICE/GET_BY_ORDER'
  },
  URL_API: {
    ADD_API: `${BASE_URL}/api/orderinvoice/add`,
    EDIT_API: `${BASE_URL}/api/orderinvoice/edit`,
    DELETE_API: `${BASE_URL}/api/orderinvoice/delete`,
    GET_BY_ORDER_API: `${BASE_URL}/api/orderinvoice/get-by-order`
  }
}

export const PAYMENT_INFOMATION = {
  ACTION_TYPES: {
    GET_PAGING: 'PAYMENT_INFOMATION/GET_PAGING',
    GET_LIST: 'PAYMENT_INFOMATION/GET_LIST',
    GET_BY_ID: 'PAYMENT_INFOMATION/GET_BY_ID',
    ADD: 'PAYMENT_INFOMATION/ADD',
    UPDATE: 'PAYMENT_INFOMATION/UPDATE',
    ADD_RANGE: 'PAYMENT_INFOMATION/ADD_RANGE',
    UPDATE_RANGE: 'PAYMENT_INFOMATION/UPDATE_RANGE',
    DELETE: 'PAYMENT_INFOMATION/DELETE',
    CHANGE_LOCKED: 'PAYMENT_INFOMATION/CHANGE_LOCKED',
    GET_BY_ORDER: 'PAYMENT_INFOMATION/GET_BY_ORDER',
    ATTACH_FILE: 'PAYMENT_INFOMATION/ATTACH_FILE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/paymentinfomation/paging`,
    GET_LIST_API: `${BASE_URL}/api/paymentinfomation/get-list-box`,
    GET_BY_ID_API: `${BASE_URL}/api/paymentinfomation/get-by-id`,
    ADD_API: `${BASE_URL}/api/paymentinfomation/add`,
    UPDATE_API: `${BASE_URL}/api/paymentinfomation/edit`,
    UPDATE_RANGE_API: `${BASE_URL}/api/paymentinfomation/edit-range`,
    ADD_RANGE_API: `${BASE_URL}/api/paymentinfomation/add-range`,
    DELETE_API: `${BASE_URL}/api/paymentinfomation/delete`,
    CHANGE_LOCKED_API: `${BASE_URL}/api/paymentinfomation/change-locked`,
    GET_BY_ORDER_API: `${BASE_URL}/api/paymentinfomation/get-by-order`
  }
}

export const DASHBOARD = {
  ACTION_TYPES: {
    COUNT_VENDOR: 'DASHBOARD/COUNT_VENDOR',
    COUNT_WATING_PURCHASE: 'DASHBOARD/COUNT_WATING_PURCHASE',
    COUNT_OVERVIEW: 'DASHBOARD/COUNT_OVERVIEW',
    COUNT_PURCHASEVALUE: 'DASHBOARD/COUNT_PURCHASEVALUE',
    COUNT_PO_BY_TYPE_API: `COUNT_PO_BY_TYPE`,
    TOP_PRODUCT_PURCHASE_QTY_API: `TOP_PRODUCT_PURCHASE_QTY`,
    TOP_VENDOR_RETURN_VALUE_API: `TOP_VENDOR_RETURN_VALUE`,
    COUNT_PC_BY_TYPE_API: `COUNT_PC_BY_TYPE`,
    GET_PURCHASE_VALUE_MONTH: `GET_PURCHASE_VALUE_MONTH`,
    SITUATION_PAYMENT: `SITUATION_PAYMENT`,
    UPDATE_ACTION: `UPDATE_ACTION`,
    DASHBOARD_OVERVIEW:  'DASHBOARD/DASHBOARD_OVERVIEW'
  },
  URL_API: {
    COUNT_VENDOR_API: `${BASE_URL}/api/dashboard/count-vendor`,
    COUNT_WATING_PURCHASE_API: `${BASE_URL}/api/dashboard/count-waiting-purchase`,
    COUNT_OVERVIEW_API: `${BASE_URL}/api/dashboard/count-overview`,
    COUNT_PURCHASEVALUE_API: `${BASE_URL}/api/dashboard/count-purchasevalue`,
    COUNT_PO_BY_TYPE_API: `${BASE_URL}/api/dashboard/count-po-by-type`,
    TOP_PRODUCT_PURCHASE_QTY_API: `${BASE_URL}/api/dashboard/top-product-purchase-qty`,
    TOP_VENDOR_RETURN_VALUE_API: `${BASE_URL}/api/dashboard/top-vendor-return-value`,
    COUNT_PC_BY_TYPE_API: `${BASE_URL}/api/dashboard/count-pc-by-type`,
    GET_PURCHASE_VALUE_MONTH_API: `${BASE_URL}/api/dashboard/get-value-purchase-month`,
    SITUATION_PAYMENT_API: `${BASE_URL}/api/dashboard/situationpayment-month`,
    UPDATE_ACTION_API: `${BASE_URL}/api/dashboard/update-action`,
    GET_DATA_API: `${BASE_URL}/api/dashboard/get-data`,
    DASHBOARD_OVERVIEW_API: `${BASE_URL}/api/dashboard/dashboard-overview`
  }
}

export const GROUP_USER = {
  ACTION_TYPES: {
    GET_PAGING_BY_PRODUCT_CODE: 'GROUP_USER/GET_PAGING_BY_PRODUCT_CODE',
    GET_LIST_BOX_BY_PRODUCT_CODE: 'GROUP_USER/GET_LIST_BOX_BY_PRODUCT_CODE',
    ADD_BY_PRODUCT_CODE: 'GROUP_USER/ADD_USER_GROUP_USER_BY_PRODUCT_CODE',
    GET_PAGING: 'GROUP_USER/GET_PAGING',
    GET_LIST_BOX: 'GROUP_USER/GET_LIST_BOX',
    GET_PAGING_USERS_GROUP_USER: 'GROUP_USER/GET_PAGING_USERS_GROUP_USER',
    ADD: 'GROUP_USER/ADD',
    ADD_USER_GROUP_USER: 'GROUP_USER/ADD_USER_GROUP_USER',
    REMOVE_USER_GROUP_USER: 'GROUP_USER/REMOVE_USER_GROUP_USER',
    GET_PAGING_USERS: 'GROUP_USER/GET_USER_GROUP_USER',
    UPDATE: 'GROUP_USER/UPDATE',
    DELETE: 'GROUP_USER/DELETE'
  },
  URL_API: {
    GET_PAGING_BY_PRODUCT_CODE_API: `${BASE_URL}/api/roles/paging-by-product-code`,
    GET_LISTBOX_BY_PRODUCT_CODE_API: `${BASE_URL}/api/roles/get-listbox-by-product-code`,
    ADD_BY_PRODUCT_CODE_API: `${BASE_URL}/api/roles/add-by-product-code`,
    GET_PAGING_API: `${BASE_URL}/api/roles/paging`,
    GET_LISTBOX_API: `${BASE_URL}/api/roles/get-listbox`,
    GET_PAGING_USERS_GROUP_USER_API: `${BASE_URL}/api/roles/paging-users-role`,
    ADD_API: `${BASE_URL}/api/roles/add`,
    ADD_USERS_GROUP_USER_API: `${BASE_URL}/api/roles/add-users-role`,
    REMOVE_USER_GROUP_USER_API: `${BASE_URL}/api/roles/remove-user-role`,
    GET_PAGING_USERS_API: `${BASE_URL}/api/roles/paging-users-add`,
    UPDATE_API: `${BASE_URL}/api/roles/edit`,
    DELETE_API: `${BASE_URL}/api/roles/delete`
  }
}

export const PERMISSION = {
  ACTION_TYPES: {
    GET_PERMISSION_GROUP_USER_BY_PRODUCT: 'PERMISSION/GET_PERMISSION_GROUP_USER_BY_PRODUCT',
    GET_PERMISSION_USER_BY_PRODUCT: 'PERMISSION/GET_PERMISSION_USER_BY_PRODUCT',
    GET_TREE_PERMISSION: 'PERMISSION/GET_TREE_PERMISSION',
    GET_TREE_RESOURCE_PERMISSION: 'PERMISSION/GET_TREE_RESOURCE_PERMISSION',
    GET_PERMISSION_GROUP_USER: 'PERMISSION/GET_PERMISSION_GROUP_USER',
    GET_PAGING_GROUP_USERS_FOR_ADD: 'PERMISSION/GET_PAGING_GROUP_USERS_FOR_ADD',
    GET_PAGING_GROUP_USERS_FOR_ADD_BY_PRODUCT: 'PERMISSION/GET_PAGING_GROUP_USERS_FOR_ADD_BY_PRODUCT',
    GET_PAGING_USERS_FOR_ADD: 'PERMISSION/GET_PAGING_USERS_FOR_ADD',
    GET_PAGING_USERS_FOR_ADD_BY_PRODUCT: 'PERMISSION/GET_PAGING_USERS_FOR_ADD_BY_PRODUCT',
    GET_PERMISSION_FUNCTION: 'PERMISSION/GET_PERMISSION_FUNCTION',
    GET_PERMISSION_USER: 'PERMISSION/GET_PERMISSION_USER',
    ADD_PERMISSION_GROUP_USER: 'PERMISSION/ADD_PERMISSION_GROUP_USER',
    DELETE_PERMISSION_GROUP_USER: 'PERMISSION/DELETE_PERMISSION_GROUP_USER',
    ADD_PERMISSION_USER: 'PERMISSION/ADD_PERMISSION_USER',
    DELETE_PERMISSION_USER: 'PERMISSION/DELETE_PERMISSION_USER'
  },
  URL_API: {
    GET_PERMISSION_GROUP_USER_BY_PRODUCT_API: `${BASE_URL}/api/privileges/get-permission-role-by-product-code`,
    GET_PERMISSION_USER_BY_PRODUCT_API: `${BASE_URL}/api/privileges/get-permission-user-by-product-code`,
    GET_TREE_PERMISSION_API: `${BASE_URL}/api/resource/get-tree-permission`,
    GET_TREE_RESOURCE_PERMISSION_API: `${BASE_URL}/api/privileges/get-tree-permission-info`,
    GET_PERMISSION_GROUP_USER_API: `${BASE_URL}/api/privileges/get-permission-role`,
    GET_PAGING_GROUP_USERS_FOR_ADD_API: `${BASE_URL}/api/privileges/get-roles-for-add`,
    GET_PAGING_GROUP_USERS_FOR_ADD_BY_PRODUCT_API: `${BASE_URL}/api/privileges/get-roles-for-add-by-product`,
    GET_PAGING_USERS_FOR_ADD_API: `${BASE_URL}/api/privileges/get-users-for-add`,
    GET_PAGING_USERS_FOR_ADD_BY_PRODUCT_API: `${BASE_URL}/api/privileges/get-users-for-add-by-product`,
    GET_PERMISSION_FUNCTION_API: `${BASE_URL}/api/privileges/get-permission-function`,
    GET_PERMISSION_USER_API: `${BASE_URL}/api/privileges/get-permission-user`,
    ADD_PERMISSION_GROUP_USER_API: `${BASE_URL}/api/privileges/add-permission-role`,
    DELETE_PERMISSION_GROUP_USER_API: `${BASE_URL}/api/privileges/delete-permission-role`,
    ADD_PERMISSION_USER_API: `${BASE_URL}/api/privileges/add-permission-user`,
    DELETE_PERMISSION_USER_API: `${BASE_URL}/api/privileges/delete-permission-user`
  }
}

export const USER = {
  ACTION_TYPES: {
    GET_PAGING: 'USERS/GET_PAGING'
  },
  URL_API: {
    GET_PAGING: `${BASE_URL}/api/user-core/paging`
  }
}

export const SYSTEM_USER = {
  ACTION_TYPES: {
    GET_PAGING_BY_PRODUCT_ID: 'SYSTEM_USER/GET_PAGING_BY_PRODUCT_ID',
    GET_USERS_BY_PRODUCT_ID: 'SYSTEM_USER/GET_USERS_BY_PRODUCT_ID',
    ADD_BY_PRODUCT_ID: 'SYSTEM_USER/ADD_BY_PRODUCT_ID',
    GET_PAGING: 'SYSTEM_USER/GET_PAGING',
    GET_USERS: 'SYSTEM_USER/GET_USERS',
    ADD: 'SYSTEM_USER/ADD',
    UPDATE: 'SYSTEM_USER/UPDATE',
    DELETE: 'SYSTEM_USER/DELETE'
  },
  URL_API: {
    GET_PAGING_BY_PRODUCT_ID: `${BASE_URL}/api/productuser/paging-by-product-id`,
    GET_USERS_BY_PRODUCT_ID: `${BASE_URL}/api/productuser/get-users-add-by-product-id`,
    ADD_BY_PRODUCT_ID: `${BASE_URL}/api/productuser/add-by-product-id`,
    GET_PAGING_API: `${BASE_URL}/api/productuser/paging`,
    GET_USERS_API: `${BASE_URL}/api/productuser/get-users-add`,
    ADD_API: `${BASE_URL}/api/productuser/add`,
    UPDATE_API: `${BASE_URL}/api/productuser/edit`,
    DELETE_API: `${BASE_URL}/api/productuser/delete`
  }
}

export const PURCHASEDISCOUNT = {
  ACTION_TYPES: {
    GET_PAGING: 'PURCHASEDISCOUNT/GET_PAGING',
    GET_DETAIL_PAGING: 'PURCHASEDISCOUNT/GET_DETAIL_PAGING',
    ADD: 'PURCHASEDISCOUNT/ADD',
    GET_BY_ID: 'PURCHASEDISCOUNT/GET_BY_ID',
    UPDATE: 'PURCHASEDISCOUNT/UPDATE',
    PROCESS: 'PURCHASEDISCOUNT/PROCESS',
    DELETE: 'PURCHASEDISCOUNT/DELETE',
    GET_ALL: 'PURCHASEDISCOUNT/GET_ALL',
    DUPLICATE:'PURCHASEDISCOUNT/DUPLICATE',
    EXPORT_EXCEL: 'PURCHASEDISCOUNT/EXPORT_EXCEL',
    VALIDATE_EXCEL: 'PURCHASEDISCOUNT/VALIDATE_EXCEL'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/purchasediscount/paging`,
    GET_DETAIL_PAGING_API: `${BASE_URL}/api/purchasediscountdetail/paging`,
    ADD_API: `${BASE_URL}/api/purchasediscount/add`,
    GET_BY_ID_API: `${BASE_URL}/api/purchasediscount/get-by-id`,
    UPDATE_API: `${BASE_URL}/api/purchasediscount/edit`,
    PROCESS_API: `${BASE_URL}/api/purchasediscount/process`,
    DELETE_API: `${BASE_URL}/api/purchasediscount/delete`,
    GET_ALL_API: `${BASE_URL}/api/purchasediscount/get-all`,
    DUPLICATE_API: `${BASE_URL}/api/purchasediscount/duplicate`,
    EXPORT_EXCEL_API: `${BASE_URL}/api/purchasediscount/export-excel`,
    VALIDATE_EXCEL_API: `${BASE_URL}/api/purchasediscountdetail/validate-excel`
  }
}
export const GENERALSETTING = {
  ACTION_TYPES: {
    GET_LIST_BOX: "GENERALSETTING/GET_LIST",
    UPDATE: "GENERALSETTING/UPDATE",
    PRINT_DOC: "GENERALSETTING/PRINT_DOC",
    PRINT: "GENERALSETTING/PRINT",
    DELETE: "GENERALSETTING/DELETE",
    GET: "GENERAL_SETTING/GET_DOCUMENT"
  },
  URL_API: {
    GET_LIST_BOX_API: `${BASE_URL}/api/generalsetting/get-listbox`,
    UPDATE_API: `${BASE_URL}/api/generalsetting/update`,
    PRINT_DOC_API: `${BASE_URL}/api/generalsetting/print-doc`,
    PRINT_API: `${BASE_URL}/api/generalsetting/print-doc`,
    DELETE_API: `${BASE_URL}/api/generalsetting/delete`,
    GET_API: `${BASE_URL}/api/generalsetting/get`
  }
}
export const REPORT = {
  ACTION_TYPES: {
    PAGING: 'REPORT/PAGING',
    PAGING_DETAIL: 'REPORT/PAGING_DETAIL',
    ADD: 'REPORT/ADD',
    EDIT: 'REPORT/EDIT',
    DELETE: 'REPORT/DELETE',
    GET_BY_ID: 'REPORT/GET_BY_ID',
    UPDATE_DETAIL: 'REPORT/UPDATE_DETAIL',
    LOAD_NOW: 'REPORT/LOAD_NOW',
    RP_GET_DATA_STORE_API: 'REPORT/RP_GET_DATA_STORE_API',
    RP_EXPORT: 'REPORT/RP_TDMH_EXPORT'
  },
  URL_API: {
    PAGING_API: `${BASE_URL}/api/report/paging`,
    PAGING_DETAIL_API: `${BASE_URL}/api/report/paging-detail`,
    ADD_API: `${BASE_URL}/api/report/add`,
    EDIT_API: `${BASE_URL}/api/report/edit`,
    DELETE_API: `${BASE_URL}/api/report/delete`,
    GET_BY_ID_API: `${BASE_URL}/api/report/get-by-id`,
    UPDATE_DETAIL_API: `${BASE_URL}/api/report/update-detail`,
    LOAD_NOW_API: `${BASE_URL}/api/report/loadnow`,
    RP_GET_DATA_STORE_API: `${BASE_URL}/api/report/get-data`,
    RP_EXPORT_API: `${BASE_URL}/api/report/export`
  }
}

export const IMPORTWAREHOUSERECEIPT = {
  ACTION_TYPES: {
    GET_PAGING: 'IMPORTWAREHOUSERECEIPT/GET_PAGING',
    ADD: 'IMPORTWAREHOUSERECEIPT/ADD',
    GET_BY_ID: 'IMPORTWAREHOUSERECEIPT/GET_BY_ID',
    UPDATE: 'IMPORTWAREHOUSERECEIPT/UPDATE',
    DELETE: 'IMPORTWAREHOUSERECEIPT/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/importwarehousereceipt/paging`,
    ADD_API: `${BASE_URL}/api/importwarehousereceipt/add`,
    GET_BY_ID_API: `${BASE_URL}/api/importwarehousereceipt/get-by-id`,
    UPDATE_API: `${BASE_URL}/api/importwarehousereceipt/edit`,
    DELETE_API: `${BASE_URL}/api/importwarehousereceipt/delete`
  }
}

export const TARGETSETUP = {
  ACTION_TYPES: {
    GET_PAGING: 'TARGETSETUP/GET_PAGING',
    ADD: 'TARGETSETUP/ADD',
    SORT: 'TARGETSETUP/SORT',
    GET_BY_ID: 'TARGETSETUP/GET_BY_ID',
    UPDATE: 'TARGETSETUP/UPDATE',
    DELETE: 'TARGETSETUP/DELETE',
    GETLISTBOX: 'TARGETSETUP/GETLISTBOX',
    GET_BY_PARENT_ID: 'TARGETSETUP/GET_BY_PAREN_ID',
    GET_ALL: 'TARGETSETUP/GET_ALL'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/targetsetup/paging`,
    ADD_API: `${BASE_URL}/api/targetsetup/add`,
    SORT_API: `${BASE_URL}/api/targetsetup/sort`,
    GET_BY_ID_API: `${BASE_URL}/api/targetsetup/get`,
    UPDATE_API: `${BASE_URL}/api/targetsetup/edit`,
    DELETE_API: `${BASE_URL}/api/targetsetup/delete`,
    GETLISTBOX_API: `${BASE_URL}/api/targetsetup/get-listbox`,
    GET_BY_PARENT_ID_API: `${BASE_URL}/api/targetsetup/get-by-parentid`,
    GET_ALL_API: `${BASE_URL}/api/targetsetup/get-all`
  }
}

export const SUPPLIERREVIEWS = {
  ACTION_TYPES: {
    GET_PAGING: 'SUPPLIERREVIEWS/GET_PAGING',
    ADD: 'SUPPLIERREVIEWS/ADD',
    GET_BY_ID: 'SUPPLIERREVIEWS/GET_BY_ID',
    UPDATE: 'SUPPLIERREVIEWS/UPDATE',
    DELETE: 'SUPPLIERREVIEWS/DELETE',
    EXPORT: 'SUPPLIERREVIEWS/EXPORT'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/supplierreview/paging`,
    ADD_API: `${BASE_URL}/api/supplierreview/add`,
    GET_BY_ID_API: `${BASE_URL}/api/supplierreview/get`,
    UPDATE_API: `${BASE_URL}/api/supplierreview/edit`,
    DELETE_API: `${BASE_URL}/api/supplierreview/delete`,
    EXPORT_API: `${BASE_URL}/api/supplierreview/export`
  }
}
export const CRITERIAGROUP = {
  ACTION_TYPES: {
    GET_PAGING: 'CRITERIAGROUP/GET_PAGING',
    ADD: 'CRITERIAGROUP/ADD',
    GET_BY_ID: 'CRITERIAGROUP/GET_BY_ID',
    UPDATE: 'CRITERIAGROUP/UPDATE',
    DELETE: 'CRITERIAGROUP/DELETE',
    COMBOBOX: 'CRITERIAGROUP/COMBOBOX'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/criteriagroup/paging`,
    ADD_API: `${BASE_URL}/api/criteriagroup/add`,
    GET_BY_ID_API: `${BASE_URL}/api/criteriagroup/get`,
    UPDATE_API: `${BASE_URL}/api/criteriagroup/edit`,
    DELETE_API: `${BASE_URL}/api/criteriagroup/delete`,
    COMBOBOX_API: `${BASE_URL}/api/criteriagroup/combobox`
  }
}
export const EXCEL = {
  ACTION_TYPES: {
    GET_SHEET: 'EXCEL/GET_SHEET',
    GET_COLUMN: 'EXCEL/GET_COLUMN'
  },
  URL_API: {
    GET_SHEET_API: `${BASE_URL}/api/excel/get-info-sheet`,
    GET_COLUMN_API: `${BASE_URL}/api/excel/get-info-column`,
    GET_TEMPLATE_API: `${BASE_URL}/api/excel/export-template`
  }
}
//File template
export const TEMPLATE = {
  ACTION_TYPES: {
    GET_BY_NAME: "TEMPLATE/GET_BY_ID"
  },
  URL_API: {
    GET_BY_NAME_API: `${BASE_URL}/api/template/get-file-by-name`
  }
}

export const MASTER_CONFIG = {
  ACTION_TYPES: {
    GET_BY_CODE: 'CONFIG/GET_BY_CODE',
    GET_DATAVIEW: 'CONFIG/GET_DATAVIEW',
    TABLECONFIG_ADD_EDIT_DELETE: 'CONFIG/TABLECONFIG_ADD_EDIT_DELETE',
    OPTIONCONFIG_ADD_EDIT_DELETE: 'CONFIG/OPTIONCONFIG_ADD_EDIT_DELETE',
    GET_COLUMN: 'CONFIG/GET_COLUMN',
    GET_CONFIG_OPTION: 'CONFIG_OPTION/GET_CONFIG_OPTION',
    GET_OPTION_FIXED: 'CONFIG/GET_OPTION_FIXED',
    GET_CODE: 'CONFIG/GET_CODE'
  },
  URL_API: {
    GET_BY_CODE_API: `${BASE_URL}/api/config/get-by-code-config`,
    GET_DATAVIEW: `${BASE_URL}/api/config/get-dataview`,
    TABLECONFIG_ADD_EDIT_DELETE: `${BASE_URL}/api/config/tableconfig-add-edit-delete`,
    OPTIONCONFIG_ADD_EDIT_DELETE: `${BASE_URL}/api/config/optionconfig-add-edit-delete`,
    GET_COLUMN: `${BASE_URL}/api/config/get-table-config`,
    GET_OPTION: `${BASE_URL}/api/config/get-option-config`,
    GET_OPTION_FIXED_API: `${BASE_URL}/api/config/get-option`,
    GET_CODE_API: `${BASE_URL}/api/config/get-code-manual`
  }
}


//
export const OBJECT = {
  ACTION_TYPES: {
    GET_PAGING: 'OBJECT/GET_PAGING',
    GET_ACC_LIST: 'OBJECT/GET_ACC_LIST',
    ADD: 'OBJECT/ADD',
    IMPORT_EXCEL: 'OBJECT/IMPORT_EXCEL',
    GET_BY_ID: 'OBJECT/GET_BY_ID',
    GET_BY_CODE: 'OBJECT/GET_BY_CODE',
    GET_BY_ACCOUNT_ID: 'OBJECT/GET_BY_ACCOUNT_ID',
    GET_LIST: 'OBJECT/GET_LIST',
    UPDATE: 'OBJECT/UPDATE',
    DELETE: 'OBJECT/DELETE',
    EXPORT_EXCEL: 'OBJECT/EXPORT_EXCEL'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/object/paging`,
    ADD_API: `${BASE_URL}/api/object/add`,
    GET_LIST_CBX_ACC_API: `${BASE_URL}/api/object/get-listbox`,
    IMPORT_EXCEL_API: `${BASE_URL}/api/object/import-excel`,
    GET_BY_ID_API: `${BASE_URL}/api/object/get`,
    GET_BY_CODE_API: `${BASE_URL}/api/object/get-by-code`,
    GET_BY_ACCOUNT_ID_API: `${BASE_URL}/api/object/get-by-account-id`,
    GET_LIST_CBX_API: `${BASE_URL}/api/object/get-listbox`,
    UPDATE_API: `${BASE_URL}/api/object/edit`,
    DELETE_API: `${BASE_URL}/api/object/delete`,
    EXPORT_EXCEL_API: `${BASE_URL}/api/object/export-excel`
  }
}


export const OBJECTADDRESS = {
  ACTION_TYPES: {
    ADD: 'OBJECTADDRESS/ADD',
    EDIT: 'OBJECTADDRESS/EDIT',
    DELETE: 'OBJECTADDRESS/DELETE',
    GET_BY_OBJECT_ID: 'OBJECTADDRESS/GET_BY_OBJECT_ID',
    EDIT_BY_OBJECT: `OBJECTADDRESS/EDIT_BY_OBJECT`
  },
  URL_API: {
    ADD_API: `${BASE_URL}/api/objectaddress/add`,
    EDIT_API: `${BASE_URL}/api/objectaddress/edit`,
    DELETE_API: `${BASE_URL}/api/objectaddress/delete`,
    GET_BY_OBJECT_ID_API: `${BASE_URL}/api/objectaddress/get-by-object`,
    EDIT_BY_OBJECT_API: `${BASE_URL}/api/objectaddress/edit-by-object`
  }
}

export const OBJECTCONTACT = {
  ACTION_TYPES: {
    ADD: 'OBJECTCONTACT/ADD',
    EDIT: 'OBJECTCONTACT/EDIT',
    DELETE: 'OBJECTCONTACT/DELETE',
    EDIT_BY_OBJECT: `OBJECTCONTACT/EDIT_BY_OBJECT`
  },
  URL_API: {
    ADD_API: `${BASE_URL}/api/objectcontact/add`,
    EDIT_API: `${BASE_URL}/api/objectcontact/edit`,
    DELETE_API: `${BASE_URL}/api/objectcontact/delete`,
    EDIT_BY_OBJECT_API: `${BASE_URL}/api/objectcontact/edit-by-object`
  }
}

export const OBJECTBANK = {
  ACTION_TYPES: {
    ADD: 'OBJECTBANK/ADD',
    EDIT: 'OBJECTBANK/EDIT',
    DELETE: 'OBJECTBANK/DELETE',
    GET_BY_OBJECT_ID: 'OBJECTBANK/GET_BY_OBJECT_ID',
    EXPORT_EXCEL: 'PURCHASEORDERDETAIL/EXPORT_EXCEL',
    EDIT_BY_OBJECT: `OBJECTBANK/EDIT_BY_OBJECT`
  },
  URL_API: {
    ADD_API: `${BASE_URL}/api/objectbank/add`,
    EDIT_API: `${BASE_URL}/api/objectbank/edit`,
    DELETE_API: `${BASE_URL}/api/objectbank/delete`,
    GET_BY_OBJECT_ID_API: `${BASE_URL}/api/objectbank/get-by-object`,
    EXPORT_EXCEL_API: `${BASE_URL}/api/objectbank/export-excel`,
    EDIT_BY_OBJECT_API: `${BASE_URL}/api/objectbank/edit-by-object`
  }
}
export const ADVANCEREIMBURSEMENT = {
  ACTION_TYPES: {
    GET_DATA: 'ADVANCEREIMBURSEMENT/GET_DATA',
    GET_BY_ID: 'ADVANCEREIMBURSEMENT/GET_BY_ID',
    GET_ALL: "ADVANCEREIMBURSEMENT/GETAll",
    GET_LISTBOX: 'ADVANCEREIMBURSEMENT/GET_LISTBOX',
    ADD: 'ADVANCEREIMBURSEMENT/ADD',
    EDIT: 'ADVANCEREIMBURSEMENT/EDIT',
    DELETE: 'ADVANCEREIMBURSEMENT/DELETE',
    UPDATE_STATUS: 'ADVANCEREIMBURSEMENT/UPDATESTATUS'
  },
  URL_API: {
    GET_DATA_API: `${BASE_URL}/api/advancereimbursement/paging`,
    GET_BY_ID_API: `${BASE_URL}/api/advancereimbursement/get-by-id`,
    GET_ALL_API: `${BASE_URL}/api/advancereimbursement/get-list`,
    GET_LISTBOX_API: `${BASE_URL}/api/advancereimbursement/get-listbox`,
    ADD_API: `${BASE_URL}/api/advancereimbursement/add`,
    EDIT_API: `${BASE_URL}/api/advancereimbursement/edit`,
    DELETE_API: `${BASE_URL}/api/advancereimbursement/delete`,
    UPDATE_STATUS_API: `${BASE_URL}/api/advancereimbursement/update-status`
  }
}

export const NOTIFICATIONSUBSCRIPTION = {
  ACTION_TYPES: {
    ADD: 'NOTIFICATIONSUBSCRIPTION/ADD',
    DELETE: 'NOTIFICATIONSUBSCRIPTION/DELETE'
  },
  URL_API: {
    ADD_API: `${BASE_URL}/api/notificationsubscription/add`,
    DELETE_API: `${BASE_URL}/api/notificationsubscription/delete`
  }
}

export const NOTIFICATIONUSER = {
  ACTION_TYPES: {
    GET_PAGING: 'NOTIFICATIONUSER/PAGING',
    COUNT: 'NOTIFICATIONUSER/COUNT',
    READ: 'NOTIFICATIONUSER/READ',
    DELETE: 'NOTIFICATIONUSER/DELETE'
  },
  URL_API: {
    GET_PAGING_API: `${BASE_URL}/api/notificationuser/paging`,
    COUNT_API: `${BASE_URL}/api/notificationuser/count`,
    READ_API: `${BASE_URL}/api/notificationuser/read`,
    DELETE_API: `${BASE_URL}/api/notificationuser/read`
  }
}