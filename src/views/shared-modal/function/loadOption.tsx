import { notificationError } from "@components/notifications"
import { TFunction } from "react-i18next"
import { getOptionsEmployeeHrm, getOptionsObject, getOptionsVendor, getSaleOrderSOCbx } from "./getData"
import api from "@src/infra/api"
import { IQueryFilter } from "@src/domain/models/IModel"
import { getCurrentOrganizationId } from "@src/utility/Utils"

let timeOut: any
export const loadSaleOrderSOCbx = (a: any, callback: any) => {
  clearTimeout(timeOut)
  timeOut = setTimeout(() => {
    getSaleOrderSOCbx({
      keyword: a ?? '',
      setOption: callback
    })
  }, 500)
}
export const loadOptionsVendor = (a: any, callback: any) => {
  clearTimeout(timeOut)
  timeOut = setTimeout(() => {
    getOptionsVendor({
      keyword: a ?? '',
      setOption: callback
    })
  }, 500)
}

export const loadOptionsObject = (a: any, callback: any, typeObject: number) => {
  clearTimeout(timeOut)
  timeOut = setTimeout(() => {
    getOptionsObject({
      keyword: a ?? '',
      setOption: callback,
      typeObject
    })
  }, 500)
}

export const loadOptionsEmployee = (a: any, callback: any, getObjectPagingApi: any, t: TFunction) => {
  clearTimeout(timeOut)
  timeOut = setTimeout(() => {
    getObjectPagingApi({
      PageNumber: 1,
      PageSize: 100,
      Filter: 'isEmployee==true;status==1;and',
      Order: 'name;desc',
      Keyword: a
    })
      .unwrap()
      .then((rs: any) => {
        if (rs?.items) {
          const newrs = rs?.items.map((a: any) => ({ ...a, value: a.id, key: a.code, label: `${a.code} - ${a.name}` }))
          setTimeout(() => {
            callback(newrs)
          }, 100)
        }
      })
      .catch(() => notificationError(t('getDataError')))
  }, 500)
}

export const loadOptionProduct = (a: any, callback: any, getProductPagingApi: any, t: TFunction) => {
  clearTimeout(timeOut)
  timeOut = setTimeout(() => {
    getProductPagingApi({
      Filter: `deleted==false;status==1;organizationId==${getCurrentOrganizationId()}`,
      Order: '',
      PageNumber: 1,
      PageSize: 100,
      Keyword: a
    })
      .unwrap()
      .then((rs: any) => {
        const newrs = rs.items.map((a: any) => ({ ...a, value: a.id, label: `${a.code} - ${a.name}`, key: a.code }))
        setTimeout(() => {
          callback(newrs)
        }, 100)
      })
      .catch(() => {
        notificationError(t('getDataError'))
      })
  }, 500)
}
export const loadOptionGetDataView = ({
  setOption, filter, order, pageNumber, pageSize, keyword, viewId
}: { setOption: any, pageSize?: number, pageNumber?: number, filter?: IQueryFilter[], order?: string, keyword?: string, viewId: string }) => {
  clearTimeout(timeOut)
  timeOut = setTimeout(() => {
    const f = filter ?? []
    api.configApi.getdataview({
      ParaJson: JSON.stringify({
        PageNumber: pageNumber ?? 1,
        PageSize: pageSize ?? 100,
        Order: order ?? '',
        Filter: JSON.stringify(f),
        Keyword: keyword,
        ViewId: viewId,
        StateId: viewId
      })
    })
      .then((rs: any) => {
        setOption(rs?.data ?? [])
      })
      .catch((x) => notificationError(x))
  }, 500)
}
export const loadOptionsRequestEmp = (a: any, callback: any, api: any, t: TFunction) => {
  clearTimeout(timeOut)
  timeOut = setTimeout(() => {
    api({
      $filter: 'status==1',
      $order: 'createdDate;desc',
      $pageIndex: 1,
      $pageSize: 100,
      $keyword: a
    })
      .then((rs: any) => {
        const options = rs.items.map((a: any) => ({ ...a, value: a.loginID, label: `${a.firstName} ${a.lastName}`, key: a.loginName }))
        callback(options)
      })
      .catch(() => {
        notificationError(t('getDataError'))
      })
  }, 500)
}
export const loadOptionsEmployeeHrm = (a: any, callback: any, api: any, t: TFunction) => {
  clearTimeout(timeOut)
  timeOut = setTimeout(() => {
    getOptionsEmployeeHrm({ getEmployeePagingApi: api, t, setOption: callback, keyword: a })
  }, 500)
}

export const loadOptionProductCustomer = (a: any, callback: any, productCodeInternal?: string | undefined) => {
  clearTimeout(timeOut)
  timeOut = setTimeout(() => {
    api.productApi.getPagingSubjectApi({
      $filter: !!productCodeInternal ? `code==${productCodeInternal}` : '',
      $order: '',
      $pageNumber: 1,
      $pageSize: 100,
      $keyword: a,
      $type: 1
    })
      .then((rs: any) => {
        const newrs = rs?.items?.map((x: any) => ({ ...x, value: x.customerProductCode, label: `${x.customerProductCode} - ${x.customerProductName}` })) ?? []
        setTimeout(() => {
          callback(newrs)
        }, 100)
      })
      .catch((ex: any) => {
        console.log(ex)
      })
  }, 500)
}

export const loadOptionEmployee = (a: any, callback: any) => {
  clearTimeout(timeOut)
  timeOut = setTimeout(() => {
    api.employeeHrmApi.getPagingApi({
      PageNumber: 1,
      PageSize: 100,
      Filter: 'status!=6;status!=7;and',
      Order: '',
      Keyword: a
    })
      .then((rs: any) => {
        setTimeout(() => {
          const newrs = rs?.items?.map((a: any) => ({ ...a, value: a.id, label: `${a.code} - ${a.name}`, key: a.code }))
          callback(newrs)
        }, 100)
      })
      .catch((ex: any) => {
        console.log(ex)
      })
  }, 500)
}

export const loadOptionCustomer = (a: any, callback: any) => {
  clearTimeout(timeOut)
  timeOut = setTimeout(() => {
    api.objectApi.getlistApi({
      $isCustomer: true,
      $status: 1,
      $keyword: a
    })
      .then((rs: any) => {
        setTimeout(() => {
          callback(rs?.map((a: any) => ({ ...a, code: a.key })))
        }, 100)
      })
      .catch((ex: any) => {
        console.log(ex)
      })
  }, 500)
}

export const loadOptionVendor = (a: any, callback: any) => {
  clearTimeout(timeOut)
  timeOut = setTimeout(() => {
    api.objectApi.getlistApi({
      $isVendor: true,
      $status: 1,
      $keyword: a
    })
      .then((rs: any) => {
        setTimeout(() => {
          callback(rs?.map((a: any) => ({ ...a, code: a.key, id: a.value })))
        }, 100)
      })
      .catch((ex: any) => {
        console.log(ex)
      })
  }, 500)
}

export const loadOptionProduct2 = (a: any, callback: any) => {
  clearTimeout(timeOut)
  timeOut = setTimeout(() => {
    api.productApi.getPagingProductApi({
      Filter: 'status==1',
      Order: '',
      PageNumber: 1,
      PageSize: 100,
      Keyword: a
    })
      .then((rs: any) => {
        const newrs = rs.items.map((x: any) => ({ ...x, value: x.code, label: `${x.code} - ${x.name}` }))
        setTimeout(() => {
          callback(newrs)
        }, 100)
      })
      .catch((ex: any) => {
        console.log(ex)
      })
  }, 500)
}