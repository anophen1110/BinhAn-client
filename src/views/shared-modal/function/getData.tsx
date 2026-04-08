/* eslint-disable no-unused-vars */
import { notificationError } from "@components/notifications"
import { IQueryFilter } from "@src/domain/models/IModel"
import api from "@src/infra/api"
import { renderResponse } from "@src/utility/hooks/getdataview"
import { getCurrentOrganizationId } from "@src/utility/Utils"
import { t } from "i18next"
import { TFunction } from "react-i18next"
import { listView, listView_ASG } from "./state"
import { UseFormSetValue } from "react-hook-form"
import { isStringNullOrEmpty } from "@src/utility/hooks/isNullOrUndefined"
import { IFListBoxObjectApi } from "@src/domain/models/IObject"

export const getOptionsVendor = async ({
  setOption, filter, filterExtends, order, pageNumber, pageSize, keyword, defaultValue, codes
}: {
  setOption: any, pageSize?: number, pageNumber?: number, filter?: IQueryFilter[], filterExtends?: IQueryFilter[], order?: string, keyword?: string,
  defaultValue?: { id: string, code: string, name: string }, codes?: string[]
}) => {
  const def = [
    { key: 'isEmployee', keyCode: 'isEmployee', ope: '==', value: false, predicate: ';' },
    { key: 'isVendor', keyCode: 'isVendor', ope: '==', value: true, predicate: ';' },
    { key: 'status', keyCode: 'status', ope: '==', value: 1, predicate: ';' },
    { key: 'module', keyCode: 'module', ope: '==', value: 'PO', predicate: ';' },
    { key: 'organizationId', keyCode: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }
  ]
  if (codes && codes.length > 0) {
    codes.forEach(code => {
      def.push({ key: 'code', keyCode: 'code', ope: '==', value: code, predicate: ';' })
    })
  }
  const f = [...(filter ?? def), ...(filterExtends ?? [])]
  const rs = await api.configApi.getdataview({
    ParaJson: JSON.stringify({
      ViewId: listView.Vendor,
      StateId: listView.Vendor,
      PageNumber: pageNumber ?? 1,
      PageSize: pageSize ?? 100,
      Order: order ?? 'createdDate,desc',
      Filter: JSON.stringify(f),
      Keyword: keyword
    })
  })
    .then((rs: any) => {
      const arr = renderResponse(rs)?.map((a: any) => ({ ...a, value: a.id, key: a.code, label: a.name })) ?? []
      if (!isStringNullOrEmpty(defaultValue?.id)) {
        const exists = arr.some((x: any) => x.id === defaultValue?.id)
        if (!exists) {
          arr.unshift({ value: defaultValue?.id, key: defaultValue?.code, label: defaultValue?.name, id: defaultValue?.id, code: defaultValue?.code, name: defaultValue?.name })
        }
      }

      setOption(arr)
      return arr
    })
    .catch((x) => {
      notificationError(t(x))
      return []
    })
  return rs
}

export const getOptionsUnit = async ({
  setOption, filter, order, pageNumber, pageSize, keyword, defaultValue, codes
}: {
  setOption: any, pageSize?: number, pageNumber?: number, filter?: IQueryFilter[], order?: string, keyword?: string,
  defaultValue?: { id: string, code: string, name: string }, codes?: string[]
}) => {
  const def = [
    { key: 'status', keyCode: 'status', ope: '==', value: 1, predicate: ';' },
    { key: 'organizationId', keyCode: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }
  ]
  if (codes && codes.length > 0) {
    codes.forEach(code => {
      def.push({ key: 'code', keyCode: 'code', ope: '==', value: code, predicate: ';' })
    })
  }
  const f = filter ?? def
  const rs = await api.configApi.getdataview({
    ParaJson: JSON.stringify({
      PageNumber: pageNumber ?? 1,
      PageSize: pageSize ?? 100,
      Order: order ?? 'createdDate,desc',
      Filter: JSON.stringify(f),
      Keyword: keyword,
      ViewId: listView.CatalogsUnit,
      StateId: listView.CatalogsUnit
    })
  })
    .then((rs: any) => {
      const arr = renderResponse(rs)?.map((a: any) => ({ ...a, value: a.id, key: a.code, label: a.name })) ?? []
      if (!isStringNullOrEmpty(defaultValue?.id)) {
        const exists = arr.some((x: any) => x.id === defaultValue?.id)
        if (!exists) {
          arr.unshift({ value: defaultValue?.id, key: defaultValue?.code, label: defaultValue?.name, id: defaultValue?.id, code: defaultValue?.code, name: defaultValue?.name })
        }
      }

      setOption(arr)
      return arr
    })
    .catch((x) => {
      notificationError(t(x))
      return []
    })
  return rs
}

export const getDataTargetSetup = ({
  setOption, filter, order, pageNumber, pageSize, keyword
}: {
  setOption: any, pageSize?: number, pageNumber?: number, filter?: IQueryFilter[], order?: string, keyword?: string
}) => {
  const f = filter ?? [
    { key: 'status', keyCode: 'status', ope: '==', value: 1, predicate: ';' },
    { key: 'organizationId', keyCode: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }
  ]
  api.configApi.getdataview({
    ParaJson: JSON.stringify({
      PageNumber: pageNumber ?? 1,
      PageSize: pageSize ?? 100,
      Order: order,
      Filter: JSON.stringify(f),
      Keyword: keyword,
      ViewId: listView_ASG.TargetSetup,
      StateId: listView_ASG.TargetSetup
    })
  })
    .then((rs: any) => {
      setOption(renderResponse(rs) ?? [])
    })
    .catch((x) => notificationError(t(x)))
}
export const getDataPositionHr = ({
  setOption, filter, order, pageNumber, pageSize, keyword
}: {
  setOption: any, pageSize?: number, pageNumber?: number, filter?: IQueryFilter[], order?: string, keyword?: string
}) => {
  const f = filter ?? [
    { key: 'status', keyCode: 'status', ope: '==', value: 1, predicate: ';' },
    { key: 'organizationId', keyCode: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }
  ]
  api.configApi.getdataview({
    ParaJson: JSON.stringify({
      PageNumber: pageNumber ?? 1,
      PageSize: pageSize ?? 100,
      Order: order,
      Filter: JSON.stringify(f),
      Keyword: keyword,
      ViewId: listView.Hr_Position,
      StateId: listView.Hr_Position
    })
  })
    .then((rs: any) => {
      setOption(renderResponse(rs) ?? [])
    })
    .catch((x) => notificationError(t(x)))
}

export const getOptionsObject = async ({
  setOption, typeObject, filter, order, pageNumber, pageSize, keyword, codes
}: {
  setOption: any, typeObject?: number, pageSize?: number, pageNumber?: number, filter?: IQueryFilter[], order?: string, keyword?: string, codes?: string[]
}) => {
  const objectFilter: IQueryFilter[] = []
  if (codes && codes.length > 0) {
    codes.forEach(code => {
      objectFilter.push({ key: 'code', keyCode: 'code', ope: '==', value: code, predicate: ';' })
    })
  }
  if (typeObject === 0) {
    objectFilter.push({ key: 'isVendor', keyCode: 'isVendor', ope: '==', value: true, predicate: ';' })
  } else if (typeObject === 1) {
    objectFilter.push({ key: 'isEmployee', keyCode: 'isEmployee', ope: '==', value: true, predicate: ';' })
  } else if (typeObject === 2) {
    objectFilter.push({ key: 'isCustomer', keyCode: 'isCustomer', ope: '==', value: true, predicate: ';' })
  }
  objectFilter.push({ key: 'status', keyCode: 'status', ope: '==', value: 1, predicate: ';' })
  objectFilter.push({ key: 'organizationId', keyCode: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' })
  const f: IQueryFilter[] = filter ?? objectFilter

  const rs = await api.configApi.getdataview({
    ParaJson: JSON.stringify({
      PageNumber: pageNumber ?? 1,
      PageSize: pageSize ?? 100,
      Order: order ?? 'createdDate,desc',
      Filter: JSON.stringify(f),
      Keyword: keyword,
      ViewId: listView.Vendor,
      StateId: listView.Vendor
    })
  })
    .then((rs: any) => {
      const x = renderResponse(rs)?.map((a: any) => ({ ...a, value: a.id, key: a.code, label: a.name })) ?? []
      setOption(x)
      return x
    })
    .catch((x) => {
      notificationError(t(x))
      return []
    })
  return rs
}

export const getSaleOrderSOCbx = async ({
  setOption, filter, order, pageNumber, pageSize, keyword, socode
}: {
  setOption: any, pageSize?: number, pageNumber?: number, filter?: IQueryFilter[], order?: string, keyword?: string, socode?: string[]
}) => {
  const fDef = [{ key: 'organizationId', keyCode: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }]
  if (socode && socode?.length > 0) {
    socode.forEach(code => {
      fDef.push({ key: 'code', keyCode: 'code', ope: '==', value: code, predicate: ';' })
    })
  }
  const f = filter ?? fDef
  const rs = await api.configApi.getdataview({
    ParaJson: JSON.stringify({
      PageNumber: pageNumber ?? 1,
      PageSize: pageSize ?? 100,
      Order: order ?? '',
      Filter: JSON.stringify(f),
      Keyword: keyword,
      ViewId: listView_ASG.GET_CBX_SALE_ORDER,
      StateId: listView_ASG.GET_CBX_SALE_ORDER
    })
  })
    .then((rs: any) => {
      const x = renderResponse(rs)
      setOption(x)
      return x
    })
    .catch((x) => {
      notificationError(t(x))
      return []
    })
  return rs
}

export const getProductSOnumberCbx = async ({
  setOption, filter, order, pageNumber, pageSize, keyword, socode, soId
}: {
  setOption: any, pageSize?: number, pageNumber?: number, filter?: IQueryFilter[], order?: string, keyword?: string, socode?: string[], soId?: string[]
}) => {
  const fDef = [{ key: 'organizationId', keyCode: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }]
  if (socode && socode?.length > 0) {
    socode.forEach(code => {
      fDef.push({ key: 'code', keyCode: 'code', ope: '==', value: code, predicate: ';' })
    })
  }
  if (soId?.length) {
    soId.forEach(id => {
      fDef.push({
        key: 'id',
        keyCode: 'id',
        ope: '==',
        value: id,
        predicate: ';'   // backend hiểu OR
      })
    })
  }
  const f = filter ?? fDef
  const rs = await api.configApi.getdataview({
    ParaJson: JSON.stringify({
      PageNumber: pageNumber ?? 1,
      PageSize: pageSize ?? 100,
      Order: order ?? '',
      Filter: JSON.stringify(f),
      Keyword: keyword,
      ViewId: 'GET_CBX_SO_ORDER',
      StateId: 'GET_CBX_SO_ORDER'
    })
  })
    .then((rs: any) => {
      const x = renderResponse(rs)
      setOption(x)
      return x
    })
    .catch((x) => {
      notificationError(t(x))
      return []
    })
  return rs
}

export const getReceiptGoodsCbx = ({
  setOption, order, pageNumber, pageSize, keyword, purchaseOrderIds
}: {
  setOption: any, pageSize?: number, pageNumber?: number, filter?: IQueryFilter[], order?: string, keyword?: string, purchaseOrderIds: string
}) => {
  const listPurchaseOrderId = purchaseOrderIds.split(',').map((x) => x.trim()).filter((x) => !!x)
  const f: IQueryFilter[] = listPurchaseOrderId.map((id) => ({
    key: 'purchaseOrderId',
    keyCode: 'purchaseOrderId',
    ope: '==',
    value: id,
    predicate: ';'
  }))

  f.unshift({ key: 'organizationId', keyCode: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' })
  api.configApi.getdataview({
    ParaJson: JSON.stringify({
      PageNumber: pageNumber ?? 1,
      PageSize: pageSize ?? 100,
      Order: order ?? '',
      Filter: JSON.stringify(f),
      Keyword: keyword,
      ViewId: listView_ASG.GET_CBX_RECEIPT_GOODS,
      StateId: listView_ASG.GET_CBX_RECEIPT_GOODS
    })
  })
    .then((rs: any) => {
      setOption(renderResponse(rs))
    })
    .catch((x) => notificationError(t(x)))
}

export const getSaleOrderDetail = ({
  setOption, order, pageNumber, pageSize, keyword, orderId
}: {
  setOption?: any, pageSize?: number, pageNumber?: number, filter?: IQueryFilter[], order?: string, keyword?: string, orderId: string
}) => {
  const _ = orderId.split(',')
  let f: any[] = []
  _.forEach(a => {
    f = [
      ...f,
      { key: 'orderId', keyCode: 'orderId', ope: '==', value: a, predicate: ';' }
    ]
  })
  return api.configApi.getdataview({
    ParaJson: JSON.stringify({
      PageNumber: pageNumber ?? 1,
      PageSize: pageSize ?? 5000,
      Order: order ?? 'orderDate,desc',
      Filter: JSON.stringify(f),
      Keyword: keyword,
      ViewId: listView_ASG.SALE_ORDER_DETAIL_GET_PRODUCT_NAME,
      StateId: listView_ASG.SALE_ORDER_DETAIL_GET_PRODUCT_NAME
    })
  })
    .then((rs: any) => {
      const r = renderResponse(rs)
      if (setOption) {
        setOption()
      }
      return r
    })
    .catch((x) => {
      notificationError(x)
      return []
    })
}

export const getDataProductSpecialKind = async ({
  setOption, filter, order, pageNumber, pageSize, keyword, codes
}: {
  setOption: any, pageSize?: number, pageNumber?: number, filter?: IQueryFilter[], order?: string, keyword?: string, codes?: string[]
}) => {
  const def: any[] = [
    { key: 'status', keyCode: 'status', ope: '==', value: 1, predicate: ';' },
    { key: 'type', keyCode: 'type', ope: '==', value: 0, predicate: ';' },
    { key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }
  ]
  if (codes && codes.length > 0) {
    codes.forEach(code => {
      def.push({ key: 'code', keyCode: 'code', ope: '==', value: code, predicate: ';' })
    })
  }
  const f = filter ?? def
  const rs = await api.configApi.getdataview({
    ParaJson: JSON.stringify({
      PageNumber: pageNumber ?? 1,
      PageSize: pageSize ?? 100,
      Order: order ?? '',
      Filter: JSON.stringify(f),
      Keyword: keyword,
      ViewId: listView_ASG.ProductSpeciesKind,
      StateId: listView_ASG.ProductSpeciesKind
    })
  })
    .then((rs: any) => {
      const x = renderResponse(rs)
      setOption(x.map((a: any) => ({ ...a, value: a.id, key: a.code, label: a.name })))
      return x
    })
    .catch((x) => {
      notificationError(t(x))
      return []
    })
  return rs
}

export const getDataManufacturer = ({
  setOption, filter, order, pageNumber, pageSize, keyword
}: {
  setOption: any, pageSize?: number, pageNumber?: number, filter?: IQueryFilter[], order?: string, keyword?: string
}) => {
  const f = filter ?? [{ key: 'status', keyCode: 'status', ope: '==', value: 1, predicate: ';' }]
  return api.configApi.getdataview({
    ParaJson: JSON.stringify({
      PageNumber: pageNumber ?? 1,
      PageSize: pageSize ?? 100,
      Order: order ?? 'name,asc',
      Filter: JSON.stringify(f),
      Keyword: keyword,
      ViewId: listView_ASG.Manufacturer,
      StateId: listView_ASG.Manufacturer
    })
  })
    .then((rs: any) => {
      const _: any[] = renderResponse(rs) ?? []
      setOption(_)
      return _
    })
    .catch((x) => {
      notificationError(t(x))
      return []
    })
}

export const getFulfillmentRequestCombobox = ({
  setOption, filter, order, pageNumber, pageSize, keyword
}: {
  setOption: any, pageSize?: number, pageNumber?: number, filter?: IQueryFilter[], order?: string, keyword?: string
}) => {
  const f = filter ?? []
  api.configApi.getdataview({
    ParaJson: JSON.stringify({
      PageNumber: pageNumber ?? 1,
      PageSize: pageSize ?? 100,
      Order: order ?? '',
      Filter: JSON.stringify(f),
      Keyword: keyword,
      ViewId: listView.FulfillmentRequestCombobox,
      StateId: listView.FulfillmentRequestCombobox
    })
  })
    .then((rs: any) => {
      setOption(renderResponse(rs))
    })
    .catch((x) => notificationError(t(x)))
}

export const getDataView = async ({
  setOption, filter, order, pageNumber, pageSize, keyword, viewId
}: {
  setOption: any, pageSize?: number, pageNumber?: number, filter?: IQueryFilter[], order?: string, keyword?: string, viewId: string
}) => {
  const f = filter ?? []
  const res = await api.configApi.getdataview({
    ParaJson: JSON.stringify({
      ViewId: viewId,
      StateId: viewId,
      PageNumber: pageNumber ?? 1,
      PageSize: pageSize ?? 100,
      Order: order ?? '',
      Filter: JSON.stringify(f),
      Keyword: keyword
    })
  })
    .then((rs: any) => {
      setOption(renderResponse(rs))
      return renderResponse(rs)
    })
    .catch((x) => {
      notificationError(t(x))
      return []
    })
  return res
}

export const getAdvanceShippingNoteCombobox = ({
  setOption, filter, order, pageNumber, pageSize, keyword
}: {
  setOption: any, pageSize?: number, pageNumber?: number, filter?: IQueryFilter[], order?: string, keyword?: string
}) => {
  const f = filter ?? []
  api.configApi.getdataview({
    ParaJson: JSON.stringify({
      PageNumber: pageNumber ?? 1,
      PageSize: pageSize ?? 100,
      Order: order ?? '',
      Filter: JSON.stringify(f),
      Keyword: keyword,
      ViewId: listView.AdvanceShippingNoteCombobox,
      StateId: listView.AdvanceShippingNoteCombobox
    })
  })
    .then((rs: any) => {
      setOption(renderResponse(rs))
    })
    .catch((x) => notificationError(t(x)))
}

export const getEmployeeHrmData = ({
  setOption, loginId, filter, order, pageNumber, pageSize, keyword
}: {
  setOption: any, loginId?: any, pageSize?: number, pageNumber?: number, filter?: IQueryFilter[], order?: string, keyword?: string
}) => {
  const f = filter ?? [
    { key: 'organizationId', keyCode: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' },
    { key: 'userId', keyCode: 'userId', ope: '==', value: loginId, predicate: ';' }
  ]
  api.configApi.getdataview({
    ParaJson: JSON.stringify({
      ViewId: listView_ASG.EmployeeHrm,
      StateId: listView_ASG.EmployeeHrm,
      PageNumber: pageNumber ?? 1,
      PageSize: pageSize ?? 100,
      Order: order ?? '',
      Filter: JSON.stringify(f),
      Keyword: keyword
    })
  })
    .then((rs: any) => {
      setOption(renderResponse(rs))
    })
    .catch((x) => notificationError(t(x)))
}

export const getUnitPriceLastData = ({
  setOption, purchaseDate, filter, order, pageNumber, pageSize, keyword
}: {
  setOption: any, purchaseDate: any, pageSize?: number, pageNumber?: number, filter?: IQueryFilter[], order?: string, keyword?: string
}) => {
  const f = filter ?? [
    { key: 'organizationId', keyCode: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' },
    { key: 'status', keyCode: 'status', ope: '==', value: 2, predicate: ';' },
    { key: 'purchaseDate', keyCode: 'purchaseDate', ope: '<=', value: purchaseDate, predicate: ';' }
  ]
  api.configApi.getdataview({
    ParaJson: JSON.stringify({
      ViewId: listView_ASG.GET_UNIT_PRICE_LAST,
      StateId: listView_ASG.GET_UNIT_PRICE_LAST,
      PageNumber: pageNumber ?? 1,
      PageSize: pageSize ?? 200,
      Order: order ?? '',
      Filter: JSON.stringify(f),
      Keyword: keyword
    })
  })
    .then((rs: any) => {
      setOption(renderResponse(rs))
    })
    .catch((x) => notificationError(t(x)))
}

interface IgetOptionsDepartmentHrm {
  api: any
  setOption: any
  t: TFunction
  pageSize?: number
  pageNumber?: number
  filter?: string
  order?: string
}

export const getOptionsDepartmentHrm = (props: IgetOptionsDepartmentHrm) => {
  const { api, pageNumber, pageSize, filter, order, setOption, t } = props
  api({
    PageNumber: pageNumber ?? 1,
    PageSize: pageSize ?? 1000,
    Filter: filter ?? '',
    Order: order ?? 'SortOrder;asc',
    Status: 1
  })
    .unwrap()
    .then((rs: any) => {
      if (rs?.items) {
        const newrs = rs?.items
        setTimeout(() => {
          setOption(newrs)
        }, 100)
      }
    })
    .catch(() => notificationError(t('getDataError')))
}

export const getOptionsTaxDeclarerationObjectHrm = (props: IgetOptionsDepartmentHrm) => {
  const { api, pageNumber, pageSize, filter, order, setOption, t } = props
  api({
    PageNumber: pageNumber ?? 1,
    PageSize: pageSize ?? 100,
    Filter: filter ?? '',
    Order: order ?? ''
  })
    .unwrap()
    .then((rs: any) => {
      if (rs?.items) {
        const newrs = rs?.items?.map((a: any) => ({ ...a, value: a.id, key: a.code, label: a.name }))
        setTimeout(() => {
          setOption(newrs)
        }, 100)
      }
    })
    .catch(() => notificationError(t('getDataError')))
}

export const getOptionsEmployee = (getObjectPagingApi: any, setOption: any, t: TFunction) => {
  getObjectPagingApi({
    PageNumber: 1,
    PageSize: 100,
    Filter: 'isEmployee==true;status==1;and',
    Order: 'name;desc'
  })
    .unwrap()
    .then((rs: any) => {
      if (rs?.items) {
        const newrs = rs?.items.map((a: any) => ({ ...a, value: a.id, key: a.code, label: a.name }))
        setTimeout(() => {
          setOption(newrs)
        }, 100)
      }
    })
    .catch(() => notificationError(t('getDataError')))
}

export const getFopPagingData = (api: any, t: TFunction, setOption: any, size?: number, filter?: string, order?: string, keyword?: string) => {
  api({
    PageNumber: 1,
    PageSize: size ?? 100,
    Filter: filter ?? '',
    Order: order ?? '',
    Keyword: keyword ?? ''
  })
    .unwrap()
    .then((rs: any) => {
      if (rs?.items) {
        const newrs = rs?.items.map((a: any) => ({ ...a, value: a?.id, key: a?.code, label: a?.name }))
        setTimeout(() => {
          setOption(newrs)
        }, 100)
      }
    })
    .catch(() => notificationError(t('getDataError')))
}

export const getBusinessindustryPagingData = (api: any, t: TFunction, setOption: any, typeRecord?: number, status?: number, keyword?: string) => {
  api({
    Skip: 0,
    Top: 500,
    TypeRecord: typeRecord,
    Status: status ?? 1,
    Keyword: keyword ?? ''
  })
    .unwrap()
    .then((rs: any) => {
      if (rs) {
        setTimeout(() => {
          setOption(rs?.items?.map((a: any) => ({ ...a, value: a.id, key: a.code, label: a.name })) ?? [])
        }, 100)
      }
    })
    .catch(() => notificationError(t('getDataError')))
}

export const getListExchangeRate = (currency: string, getListExchangeRateApi: any, setOptionCurrency: any) => {
  getListExchangeRateApi({
    $status: 1,
    $currencyTo: currency
  }).unwrap()
    .then((rs: any) => {
      const newrs = rs?.map((a: any) => ({ ...a, value: a.fromCurrency, key: a.fromCurrency, label: a.fromCurrency, code: a.fromCurrency, name: a.fromCurrencyName }))
      setOptionCurrency(newrs ?? [])
    })
}

export const getWarehousePagingData = (t: TFunction, setOption: any, size?: number, filter?: string, order?: string, keyword?: string) => {
  const f = filter ?? [
    { key: 'status', keyCode: 'status', ope: '==', value: 1, predicate: ';' },
    { key: 'organizationId', keyCode: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }
  ]
  api.configApi.getdataview({
    ParaJson: JSON.stringify({
      PageNumber: 1,
      PageSize: size ?? 100,
      Order: order ?? 'createdDate,desc',
      Filter: JSON.stringify(f),
      Keyword: keyword,
      ViewId: 'GET_CBX_Warehouse',
      StateId: 'GET_CBX_Warehouse'
    })
  })
    .then((rs: any) => {
      setOption(renderResponse(rs)?.map((a: any) => ({ ...a, value: a.code, label: a.name })))
    })
    .catch((x) => notificationError(t(x)))
}
export const getPurchaseContactPaging = (t: TFunction, setOption: any, keyword: any) => {
  const f = [
    keyword !== null ? { key: 'vendorId', keyCode: 'vendorId', ope: '==', value: keyword, predicate: ';' } : {},
    { key: 'organizationId', keyCode: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }, { key: 'module', value: 'PO', ope: '==', predicate: ';' }
  ]
  api.configApi.getdataview({
    ParaJson: JSON.stringify({
      PageNumber: 1,
      PageSize: 100,
      Order: 'signDate,desc',
      Filter: JSON.stringify(f),
      Keyword: '',
      ViewId: 'PurchaseContract',
      StateId: 'PurchaseContract'
    })
  })
    .then((rs: any) => {
      const data = renderResponse(rs)
      if (Array.isArray(data)) {
        setOption(data.map((a: any) => ({ ...a, value: a.code, label: a.code })))
      } else {
        setOption([])
      }
    })
    .catch((x) => notificationError(t(x)))
}
export const getPurchaseOrderDetailData = (
  t: TFunction,
  setOption: (data: any[]) => void,
  keyword?: string
) => {
  const filters = []
  if (typeof keyword === 'string' && keyword.trim() !== '') {
    filters.push({
      key: 'purchaseOrderCode',
      keyCode: 'purchaseOrderCode',
      ope: '==',
      value: keyword,
      predicate: ';'
    })
  }

  filters.push({
    key: 'organizationId',
    keyCode: 'organizationId',
    ope: '==',
    value: getCurrentOrganizationId(),
    predicate: ';'
  })

  api.configApi
    .getdataview({
      ParaJson: JSON.stringify({
        PageNumber: 1,
        PageSize: 1000,
        Order: 'displayOrder,desc',
        Filter: JSON.stringify(filters),
        Keyword: '',
        ViewId: 'PurchaseOrderDetailViewExternal',
        StateId: 'PurchaseOrderDetailViewExternal'
      })
    })
    .then((rs: any) => {
      const data = renderResponse(rs)
      if (Array.isArray(data)) {
        setOption(data.map((a: any) => ({ ...a, value: a.code, label: a.name })))
      } else {
        setOption([])
      }
    })
    .catch((x) => notificationError(t(x)))
}
//  const getPurchaseOrderDetailData = (t: TFunction, setOption: any, keyword?: string) => {
//   const f = [
//     { key: 'purchaseOrderCode', keyCode: 'purchaseOrderCode', ope: '==', value: keyword, predicate: ';' },
//     { key: 'organizationId', keyCode: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }
//   ]
//   api.configApi.getdataview({
//     ParaJson: JSON.stringify({
//       PageNumber: 1,
//       PageSize: 100,
//       Order:  'displayOrder,desc',
//       Filter: JSON.stringify(f),
//       Keyword: '',
//       ViewId: 'PurchaseOrderDetailViewExternal',
//       StateId: 'PurchaseOrderDetailViewExternal'
//     })
//   })
//     .then((rs: any) => {
//       setOption(renderResponse(rs)?.map((a: any) => ({ ...a, value: a.code, label: a.name })))
//     })
//     .catch((x) => notificationError(t(x)))
// }
export const getHrFacilityData = (setOption: any) => {
  const f = [{ key: 'organizationId', keyCode: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }]
  api.configApi.getdataview({
    ParaJson: JSON.stringify({
      ViewId: listView_ASG.HR_FACILITY,
      PageNumber: 1,
      PageSize: 100,
      Order: 'SortOrder,asc',
      Filter: JSON.stringify(f),
      Keyword: '',
      StateId: listView_ASG.HR_FACILITY
    })
  })
    .then((rs: any) => {
      setOption(renderResponse(rs)?.map((a: any) => ({ ...a, value: a?.address, label: a?.address })))
    })
    .catch((x) => notificationError(t(x)))
}

export const getPimProductOriginData = ({ setOption }: { setOption: any }) => {
  const f = [{ key: 'status', keyCode: 'status', ope: '==', value: 1, predicate: ';' }]
  return api.configApi.getdataview({
    ParaJson: JSON.stringify({
      ViewId: listView_ASG.ProductOrigin,
      PageNumber: 1,
      PageSize: 100,
      Order: 'DisplayOrder,asc',
      Filter: JSON.stringify(f),
      Keyword: '',
      StateId: listView_ASG.ProductOrigin
    })
  })
    .then((rs: any) => {
      const _: any[] = renderResponse(rs) ?? []
      setOption(_)
      return _
    })
    .catch((x) => {
      notificationError(t(x))
      return []
    })
}

export const getProductPagingData = (t: TFunction, getProductPagingApi: any, setOptionProduct: any, option?: { size?: number, filter?: string, order?: string, keyword?: string }) => {
  getProductPagingApi({
    Filter: option?.filter ?? `deleted==false;status==1;organizationId==${getCurrentOrganizationId()}`,
    Order: option?.order ?? 'createdDate;desc',
    PageNumber: 1,
    PageSize: option?.size ?? 100,
    Keyword: option?.keyword ?? ''
  })
    .unwrap()
    .then((rs: any) => {
      const newrs = rs.items.map((a: any) => ({ ...a, value: a.id, label: a.name, key: a.code }))
      setTimeout(() => {
        setOptionProduct(newrs)
      }, 100)
    })
    .catch(() => {
      notificationError(t('getDataError'))
    })
}


export const getExchangeRate = (code: string, getListExchangeRateToApi: any) => {
  return getListExchangeRateToApi({ $currency: code, $currencyTo: "VND" })
    .unwrap()
    .then((rs: any) => {
      return rs
    })
    .catch(() => {
      notificationError(t('getDataError'))
      return null
    })
}

export const getOptionsEmployeeHrm = async ({ getEmployeePagingApi, setOption, t, keyword, filter, stringFilter, order }: {
  getEmployeePagingApi: any
  setOption: any
  t: TFunction
  filter?: string
  stringFilter?: string
  order?: string
  keyword?: string
}) => {
  const rs = await getEmployeePagingApi({
    PageNumber: 1,
    PageSize: 1000,
    Filter: filter ?? `status!=6;status!=7;organizationId==${getCurrentOrganizationId()};${stringFilter ?? ''}and`,
    Keyword: keyword ?? '',
    Order: order ?? 'name;asc'
  }).unwrap().then((rs: any) => {
    const x = rs?.items?.map((a: any) => ({ ...a, value: a.id, key: a.code, label: a.name, accountId: a.userId })) ?? []
    setOption(x)
    return x
  }).catch(() => {
    notificationError(t('GetStaff_Failure'))
    return []
  })
  return rs
}
export const getOptionsEmployeeHr = (getListEmployeeApi: any, setOption: any, t: TFunction, date?: Date, params?: any) => {
  getListEmployeeApi({
    $organizationId: getCurrentOrganizationId(),
    $differentStatus: 7,
    $departments: JSON.stringify(params?.listDepartmentId),
    $currentEmployee: params?.currentEmployee,
    //Sử dụng để lọc nhân viên theo các ngày nghỉ việc, ngày chính thức, ngày học việc và ngày thử việc
    $date: date ? date : undefined
  })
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
export const getPurchaseTypePaging = (getOption: any) => {
  api.purchaseTypeApi.getPagingApi({
    $skip: 1,
    $top: 100,
    $status: 1
  })
    .then((rs: any) => {
      if (rs) {
        const _ = rs.items?.map((x: any) => ({ ...x, value: x.id, label: x.name, key: x.code }))
        setTimeout(() => {
          getOption(_)
        }, 100)
      }
    })
    .catch(() => {
    })
}

export const getOptionsCountry = (setOption: any, t: TFunction) => {
  api.countryApi.getListBoxApi({
    $keyword: '',
    $status: 1
  })
    .then((rs: any) => {
      if (rs) {
        const newrs = rs?.map((a: any) => ({ ...a }))
        setTimeout(() => {
          setOption(newrs)
        }, 100)
      }
    })
    .catch(() => notificationError(t('getDataError')))
}

export const getOptionEmployee = (setOption: any, setValue?: UseFormSetValue<any>, typeModal?: any, listDefaultValues?: any) => {
  api.employeeHrmApi.getPagingApi({
    PageNumber: 1,
    PageSize: 10000,
    Filter: `organizationId==${getCurrentOrganizationId()};status!=6;status!=7;and`,
    Order: ''
  })
    .then((rs: any) => {
      if (rs?.items) {
        const newrs = rs?.items?.map((a: any) => ({ ...a, value: a.id, label: `${a.code} - ${a.name}`, key: a.code }))
        setTimeout(() => {
          setOption(newrs ?? [])
          //focus vào tk đăng nhập
          if (typeModal === 'Add') {
            const userId = localStorage.getItem('sub') ?? ''
            const user = newrs.find((item: any) => item.userId === userId)
            if (user && setValue) {
              listDefaultValues.forEach((field: any) => {
                if (field && user[field] !== undefined) {
                  setValue(field, user[field])
                }
              })
              if (listDefaultValues[0]) {
                setValue(listDefaultValues[0], user.id)
              }
              if (listDefaultValues[1]) {
                setValue(listDefaultValues[1], user.name)
              }
              if (listDefaultValues[2]) {
                setValue(listDefaultValues[2], user.code)
              }

            }
          }
        }, 100)
      }
    })
    .catch((ex: any) => console.log(ex))
}

export const getOptionUnit = (setOptionUnit: any, t: TFunction) => {
  api.unitApi.getPagingUnitApi({
    Filter: 'status==1',
    Order: '',
    PageNumber: 1,
    PageSize: 200
  })
    .then((rs: any) => {
      const newrs = rs.items.map((a: any) => ({ ...a, value: a.code, label: a.name, key: a.code }))
      setTimeout(() => {
        setOptionUnit(newrs)
      }, 100)
    })
    .catch(() => {
      notificationError(t('getDataError'))
    })
}

export const getListCurrency = (setListCurrency: any, t: TFunction) => {
  api.currencyApi.getlistApi({
    $status: 1
  })
    .then((rs: any) => {
      setListCurrency(rs?.map((a: any) => ({ ...a, value: a.key, label: a.key, name: a.label })))
    })
    .catch(() => {
      notificationError(t('getDataError'))
    })
}

export const getOptionDepartment = (setOptionDepartment: any, organizationId: string) => {
  api.departmentApi.getDepartmentOptionTreeApi(
    organizationId
  )
    .then((rs: any) => {
      setOptionDepartment(rs?.map((a: any) => ({ ...a, name: a.label, code: a.key })))
    })
    .catch((ex: any) => {
      console.log(ex)

    })
}

export const getOptionProductCustomer = (setOptionProduct: any, productCodeInternal?: string | undefined) => {
  api.productApi.getPagingSubjectApi({
    //$customerId: customerId,
    //$supplierProductCode: supplierProductCode,
    $filter: !!productCodeInternal ? `code==${productCodeInternal}` : '',
    $order: '',
    $pageNumber: 1,
    $pageSize: 100,
    $type: 1
  })
    .then((rs: any) => {
      const newrs = rs?.items?.map((x: any) => ({ ...x, value: x.customerProductCode, label: `${x.customerProductCode} - ${x.customerProductName}` })) ?? []
      setTimeout(() => {
        setOptionProduct(newrs)
      }, 100)
    })
    .catch((ex: any) => {
      console.log(ex)
    })
}

export const getOptionCustomer = (setOption: any, props?: IFListBoxObjectApi) => {
  api.objectApi.getlistApi({
    ...props,
    $isCustomer: true,
    $status: 1,
    organizationId: getCurrentOrganizationId()
  })
    .then((rs: any) => {
      setTimeout(() => {
        setOption(rs?.map((a: any) => ({ ...a, code: a.key })))
      }, 100)
    })
    .catch((ex) => console.log(ex))
}

export const getOptionVendor = (setOption: any) => {
  api.objectApi.getlistApi({
    $isVendor: true,
    $status: 1
  })
    .then((rs: any) => {
      setTimeout(() => {
        setOption(rs?.map((a: any) => ({ ...a, code: a.key, id: a.value })))
      }, 100)
    })
    .catch((ex: any) => console.log(ex)
    )
}

export const getOptionProduct = (setOptionProduct: any, t: TFunction) => {
  api.productApi.getPagingProductApi({
    Filter: `status==1`,
    Order: '',
    PageNumber: 1,
    PageSize: 200
  })
    .then((rs: any) => {
      const newrs = rs.items.map((a: any) => ({ ...a, value: a.code, label: `${a.code} - ${a.name}` }))
      setTimeout(() => {
        setOptionProduct(newrs)
      }, 100)
    })
    .catch(() => {
      notificationError(t('getDataError'))
    })
}

export const getOptionTax = (setOptionTax: any) => {
  api.taxCategoryApi.getOptionApi({
    $status: 1
  })
    .then((rs: any) => {
      setOptionTax(rs?.map((a: any) => ({ ...a, value: a.key })))
    })
    .catch((ex: any) => {
      console.log(ex)
    })
}