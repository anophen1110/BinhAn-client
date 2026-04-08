import { notificationError } from "@components/notifications"
import { getCurrentOrganizationId } from "@src/utility/Utils"
import { TFunction } from "react-i18next"

let timeOut:any
export const loadOptionProduct = (keyword: any, callback: any, dataItem:any, t: TFunction, getProductPagingApi:any) => {
  const listproduct = dataItem?.productId?.split(',')
  clearTimeout(timeOut)
  timeOut = setTimeout(() => {
    getProductPagingApi({
      Filter: `status==1;deleted==false;organizationId==${getCurrentOrganizationId()}`,
      Order: '',
      PageNumber: 1,
      PageSize: 100 + (listproduct?.length ?? 0),
      Keyword: keyword
    })
      .unwrap()
      .then((rs: any) => {
        const newrs = rs.items.map((a: any) => ({ ...a, value: a.id, label: `${a.code} - ${a.name}` }))
        setTimeout(() => {
          const filterList = newrs.filter((a: any) => {
            return !listproduct?.includes(a.value)
          })
          callback(filterList)
        }, 100)
      })
      .catch(() => {
        notificationError(t('getDataError'))
      })
  }, 700)
}

export   const loadOptionsCategoryRoot = (keyword: any, callback: any, dataItem:any, t: TFunction, getPagingCategoryRootApi:any) => {
  const list = dataItem?.categoryRootId?.split(',')
  clearTimeout(timeOut)
  timeOut = setTimeout(() => {
    getPagingCategoryRootApi({
      $skip: 0,
      $top: 100 + (list?.length ?? 0),
      $status: 1,
      $keyword: keyword
    }).unwrap()
      .then((rs: any) => {
        if (rs?.items) {
          const newrs = (rs?.items?.map((a: any) => ({
            ...a, value: a.id, label: a.fullName
          })))
          setTimeout(() => {
            const filterList = newrs.filter((a: any) => {
              return !list?.includes(a.value)
            })
            callback(filterList)
          }, 100)
        }
      }).catch(() => {
        notificationError(t('getDataError'))
      })
  }, 700)
}

export const loadOptionsVendor = (keyword: any, callback: any, dataItem:any, t: TFunction, getVendorPagingApi:any) => {
  const list = dataItem?.vendorId?.split(',')  
  clearTimeout(timeOut)
  timeOut = setTimeout(() => {
    getVendorPagingApi({
      Filter: 'isVendor==true;status==1;and',
      Order: 'createdDate;desc',
      PageNumber: 0,
      PageSize: 100 + (list?.length ?? 0),
      Keyword: keyword
    })
      .unwrap()
      .then((rs: any) => {
        setTimeout(() => {
          const newrs = rs.items?.map((x: any) => ({ ...x, value: x.id, label: `${x.code} - ${x.name}`, key: x.code }))
          const filterList = newrs.filter((a: any) => {
            return !list?.includes(a.value)
          })
          callback(filterList)
        }, 100)
      })
      .catch(() => {
        notificationError(t('getDataError'))
      })
  }, 700)
}

export   const loadOptionsUser = (keyword: any, callback: any, dataItem:any, t: TFunction, getEmployeePagingApi:any) => {
  const list = dataItem?.employeePurchaseId?.split(',')
  clearTimeout(timeOut)
  timeOut = setTimeout(() => {
    getEmployeePagingApi({
      Filter: 'isEmployee==true;status==1;and',
      Order: 'createdDate;desc',
      PageNumber: 1,
      PageSize: 100 + (list?.length ?? 0),
      Status: 1,
      Keyword: keyword,
      GroupId: ''
    })
      .unwrap()
      .then((rs: any) => {
        setTimeout(() => {
          const newrs = rs?.items.map((a: any) => ({ ...a, value: a.id, label: `${a.code} - ${a.name}`, key: a.code }))
          const filterList = newrs.filter((a: any) => {
            return !list?.includes(a.value)
          })
          callback(filterList)
        }, 100)
      })
      .catch(() => {
        notificationError(t('getDataError'))
      })
  }, 700)
}