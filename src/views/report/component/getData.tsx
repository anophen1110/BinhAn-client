import { notificationError } from "@components/notifications"
import { TFunction } from "react-i18next"

export const getProductData = (dataItem: any, setOption: any, t: TFunction, getProductPagingApi: any) => {
  const listproduct: any[] = dataItem?.productId?.split(',')
  const listproductCode: any[] = dataItem?.productCode?.split(',')
  const listproductName: any[] = dataItem?.productName?.split(';')
  const queryParma = [
    { key: 'status', ope: '==', value: 1, predicate: ';' },
    { key: 'deleted', ope: '==', value: false, predicate: '' }
  ]

  const rs = queryParma.map((x: any) => `${x.key}${x.ope}${x.value}${x.predicate}`).join('')
  const rs_2 = (rs.slice(-1) === '$' || rs.slice(-1) === ';') ? rs.slice(0, -1) : rs
  getProductPagingApi({
    Filter: rs_2,
    Order: '',
    PageNumber: 1,
    PageSize: 100 + (listproduct?.length ?? 0),
    Keyword: ''
  })
    .unwrap()
    .then((rs: any) => {
      const newrs: any[] = rs.items?.map((a: any) => ({ ...a, value: a.id, label: `${a.code} - ${a.name}` }))
      setTimeout(() => {
        if (listproduct?.length > 0) {
          const products = listproduct?.map((a: any, i: number) => ({
            value: a,
            label: `${listproductCode[i]} - ${listproductName[i]}`,
            id: a,
            code: listproductCode[i],
            name: listproductName[i]
          }))
          products?.map((a: any) => {
            if (!newrs.find((b: any) => b.value === a.value)) {
              newrs.unshift(a)
            }
          })
          // const newData = listproduct?.length > 0 ? [...products, ...filterList] : [...filterList]
          setOption(newrs)
        } else {
          setOption(newrs)
        }
      }, 100)
    })
    .catch(() => notificationError(t('getDataError')))
}

export const getCategoryRootData = (dataItem: any, setOption: any, t: TFunction, getPagingCategoryRootApi: any) => {
  const listCR: any[] = dataItem?.categoryRootId?.split(',')
  const listCRName: any[] = dataItem?.categoryRootName?.split(';')
  getPagingCategoryRootApi({
    $skip: 0,
    $top: 500,
    $status: 1
  }).unwrap()
    .then((rs: any) => {
      if (rs?.items) {
        setTimeout(() => {
          const newrs = (rs?.items?.map((a: any) => ({
            ...a, value: a.id, label: a.fullName
          })))
          if (listCR?.length > 0) {
            const products = listCR?.map((a: any, i: number) => ({
              value: a,
              label: listCRName[i],
              id: a,
              name: listCRName[i]
            }))
            products?.map((a: any) => {
              if (!newrs.find((b: any) => b.value === a.value)) {
                newrs.unshift(a)
              }
            })
            setOption(newrs)
          } else {
            setOption(newrs)
          }
        }, 100)
      }
    })
    .catch(() => notificationError(t('getDataError')))
}

export const getPurchaseTypeData = (setOption: any, t: TFunction, getListPurchaseTypeApi: any) => {
  getListPurchaseTypeApi({ $status: 1 })
    .unwrap()
    .then((rs: any) => {
      if (rs) {
        setTimeout(() => {
          setOption(rs)
        }, 100)
      }
    })
    .catch(() => notificationError(t('getDataError')))
}

export const getEmployeeData = (dataItem: any, setOption: any, t: TFunction, getEmployeePagingApi: any) => {
  const listEmp: any[] = dataItem?.employeePurchaseId?.split(',')
  const listEmpName: any[] = dataItem?.employeePurchaseName?.split(';')
  getEmployeePagingApi({
    Filter: 'isEmployee==true;status==1;and',
    Order: 'createdDate;desc',
    PageNumber: 1,
    PageSize: 100,
    Status: 1,
    Keyword: '',
    GroupId: ''
  })
    .unwrap()
    .then((rs: any) => {
      setTimeout(() => {
        const newrs = rs?.items.map((a: any) => ({ ...a, value: a.id, label: `${a.code} - ${a.name}`, key: a.code }))
        if (listEmp?.length > 0) {
          const products = listEmp?.map((a: any, i: number) => ({
            value: a,
            label: listEmpName[i],
            id: a,
            name: listEmpName[i]
          }))
          products?.map((a: any) => {
            if (!newrs.find((b: any) => b.value === a.value)) {
              newrs.unshift(a)
            }
          })
          setOption(newrs)
        } else {
          setOption(newrs)
        }
      }, 100)
    })
    .catch(() => notificationError(t('getDataError')))
}

export const getVendorData = (dataItem: any, setOption: any, t: TFunction, getVendorPagingApi: any) => {
  const listVendor: any[] = dataItem?.vendorId?.split(',')
  const listVendorCode: any[] = dataItem?.vendorCode?.split(',')
  const listVendorName: any[] = dataItem?.vendorName?.split(';')
  getVendorPagingApi({
    Filter: 'isVendor==true;status==1;and',
    Order: 'createdDate;desc',
    PageNumber: 0,
    PageSize: 100
  })
    .unwrap()
    .then((rs: any) => {
      setTimeout(() => {
        const newrs = rs.items?.map((x: any) => ({ ...x, value: x.id, label: `${x.code} - ${x.name}`, key: x.code }))
        setTimeout(() => {
          if (dataItem?.productId?.split(',')?.length > 0) {
            const products = listVendor?.map((a: any, i: number) => ({
              value: a,
              label: `${listVendorCode[i]} - ${listVendorName[i]}`,
              id: a,
              code: listVendorCode[i],
              name: listVendorName[i]
            }))
            products?.map((a: any) => {
              if (!newrs.find((b: any) => b.value === a.value)) {
                newrs.unshift(a)
              }
            })
            setOption(newrs)
          } else {
            setOption(newrs)
          }
        }, 100)
      }, 100)
    })
    .catch(() => notificationError(t('getDataError')))
}

export const getCurrencyData = (setOption: any, t: TFunction, getListCurrencyApi: any) => {
  getListCurrencyApi({ $status: 1 })
    .unwrap()
    .then((rs: any) => {
      if (rs) {
        const newrs = rs?.map((a: any) => ({ ...a, value: a.key, label: a.key, id: a.value, code: a.key, name: a.label }))
        setTimeout(() => {
          setOption(newrs)
        }, 100)
      }
    })
    .catch(() => notificationError(t('getDataError')))
}
