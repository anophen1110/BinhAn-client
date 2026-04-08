/* eslint-disable no-unused-vars */
import {
  buildTree,
  convertDateTimeRangeToString,
  findItem,
  getCurrentOrganizationId,
  isNullOrUndefined,
  isStringNullOrEmpty,
  renderResponse
} from "../../func"
import { IQueryFilter, ISettingTable } from "../../interface"
import { notificationError } from "../../libs/notifications"
import { operator, predicate } from "../../ultility/any/constantOperator"
import { IToolbarTemplate } from "../../ultility/Export"
import { apiGetDataView } from "../../ultility/request"
// eslint-disable-next-line unused-imports/no-unused-imports
import React from "react"

export const getStorage = (stateId: string) => {
  const jsonStorageTable = localStorage.getItem(`grid${stateId}`)
  const storageTable = jsonStorageTable ? JSON.parse(jsonStorageTable) : null
  const storageSearchTerm = storageTable?.searchSettings?.key
  const storageQueryFilter =
    storageTable?.filterSettings?.columns?.map((item: any) => {
      return {
        key: item.fieldOriginal,
        keyCode: item.fieldOriginal,
        value: item.value,
        ope: operator[item.operator],
        predicate: predicate[item.predicate]
      }
    }) ?? []

  return { storageSearchTerm, storageQueryFilter }
}

const lag = window.localStorage.getItem("i18nextLng")
export const lang = lag ? lag : "vi"
export const localeLanguage = require(`@public/assets/data/locales/${lang}.json`)

export const sort: Record<string, string> = {
  ascend: "asc",
  descend: "desc",
  asc: "asc",
  desc: "desc"
}

type TRenderDataParams = {
  id: string
  processEnv?: any
  more?: {
    queryGroup: IQueryFilter[]
    fieldGroup: string
    lastLevel: boolean
    id: string
  }
  more_tree?: {
    parentId: string
  }
  more1: {
    dataSource: any
    setIsLoading: (value: boolean) => void
    paramToolbar: IToolbarTemplate[] | undefined
    querySelectDefault: any
    queryFilter: any[]
    searchTerm: any
    rowsPerPage: any
    currentPage: any
    queryOrder: any[]
    stateId: any
    productCode: any
    hasWorkflow: any
    setDataView: (value: any) => void
    dataView: any
    columns: any
    callback?: (value: { total: number }) => void
    setParaJson?: (value: any) => void
    settingTable?: ISettingTable
    setSumTotal: (value: any) => void
  }
}

const buildToolbarQuerySelect = (
  querySelectDefault: IQueryFilter[],
  paramToolbar: IToolbarTemplate[] | undefined
) => {
  let querySelect: IQueryFilter[] = [...(querySelectDefault ?? [])]

  paramToolbar
    ?.filter((item) => {
      return !isStringNullOrEmpty(item.keyCode)
    })
    ?.forEach((item) => {
      if (item.template) {
        querySelect = querySelect.filter((x) => {
          return x.key !== item.keyCode
        })
        querySelect.unshift({
          key: item.keyCode ?? "",
          value: item.data,
          ope: "==",
          predicate: ";"
        })
      } else       if (item.type === "daterange" && item.data?.length > 0) {
        querySelect = querySelect.filter((x) => {
          return x.key !== item.keyCode
        })
        querySelect.unshift({
          key: item.keyCode ?? "",
          value: convertDateTimeRangeToString(item.data[0], ">="),
          ope: ">=",
          predicate: ";"
        })
        querySelect.unshift({
          key: item.keyCode ?? "",
          value: convertDateTimeRangeToString(item.data[1], "<="),
          ope: "<=",
          predicate: ";"
        })
      } else if (item.type === "listDate" && item.data?.type?.length > 0) {
        const listKeyCode =
          item.keyCode?.split(",")?.map((a) => {
            return a.trim()
          }) ?? []

        querySelect = querySelect.filter((x) => {
          return !listKeyCode.includes(x.key)
        })

        listKeyCode.forEach((key) => {
          querySelect.unshift({
            key,
            value: convertDateTimeRangeToString(item.data?.type?.[1], "<="),
            ope: "<=",
            predicate: ";"
          })
          querySelect.unshift({
            key,
            value: convertDateTimeRangeToString(item.data?.type?.[0], ">="),
            ope: ">=",
            predicate: ";"
          })
        })
      } else if (item.type === "select" && item.isMulti && item.data?.length > 0) {
        querySelect = querySelect.filter((x) => { return x.key !== item.keyCode })

        ;(item.data as any[]).forEach((val: any) => {
          querySelect.unshift({
            key: item.keyCode ?? "",
            value: val,
            ope: "==",
            predicate: ";"
          })
        })
      } else if (item.type === "select" && !item.isMulti && !isNullOrUndefined(item.data)) {
        querySelect = querySelect.filter((x) => {
          return x.key !== item.keyCode
        })
        querySelect.unshift({
          key: item.keyCode ?? "",
          value: item.data,
          ope: "==",
          predicate: ";"
        })
      } 
    })

  return querySelect
}

const buildQuery = (
  queryFilter: any[],
  querySelectDefault: IQueryFilter[],
  paramToolbar: IToolbarTemplate[] | undefined,
  more?: {
    queryGroup: IQueryFilter[]
    fieldGroup: string
    lastLevel: boolean
    id: string
  }
) => {
  let querySelect = buildToolbarQuerySelect(querySelectDefault, paramToolbar)

  if (more?.queryGroup && Array.isArray(more.queryGroup) && more.queryGroup.length > 0) {
    const groupKeys = more.queryGroup.map((a) => {
      return a.key
    })

    querySelect = querySelect.filter((x) => {
      return !groupKeys.some((key) => {
        return key === x.key
      })
    })

    querySelect = [...querySelect, ...more.queryGroup]
  }

  querySelect = querySelect.filter((x) => {
    return !queryFilter?.some((y: any) => {
      return y.key === x.key
    })
  })

  return [...(queryFilter ?? []), ...querySelect]
    .filter((x) => {
      return ((!isNullOrUndefined(x.value) && x.value !== "") || x?.isFilterNull === true)
    })
    .map((x) => {
      return {
        keyCode: x.key,
        value: x.value,
        ope: x.ope,
        predicate: x.predicate
      }
    })
}

const buildPara = ({
  id,
  more,
  more1,
  more_tree,
  query
}: {
  id: string
  more?: TRenderDataParams["more"]
  more_tree?: TRenderDataParams["more_tree"]
  more1: TRenderDataParams["more1"]
  query: any[]
}) => {
  return {
    ViewId: id,
    StateId: id,
    Filter: JSON.stringify(query),
    Order: more1?.queryOrder
      ?.map((b: any) => {
        return `${b?.fieldOriginal ?? b.field},${sort[b.order as any]}`
      })
      .join(";"),
    PageNumber: more1?.currentPage,
    PageSize: more1?.rowsPerPage,
    Keyword: more1?.searchTerm,
    FieldGroup: more?.fieldGroup ?? undefined,
    LastLevel: more?.lastLevel ? 1 : undefined,
    GetChild: more_tree?.parentId ? 1 : undefined,
    GetDefault:
      more1.queryFilter?.length === 0 && isStringNullOrEmpty(more1?.searchTerm),
    OrganizationId: getCurrentOrganizationId()
  }
}

const buildRequestPayload = ({
  id,
  more1,
  para
}: {
  id: string
  more1: TRenderDataParams["more1"]
  para: any
}) => {
  let obj: any = {
    ParaJson: JSON.stringify(para),
    HasWorkflow: more1?.hasWorkflow
  }

  if (!isStringNullOrEmpty(more1?.productCode)) {
    obj = {
      ...obj,
      ParaView: JSON.stringify({
        ViewId: id,
        ProductCode: more1?.productCode,
        Code: more1?.stateId,
        OrganizationId: getCurrentOrganizationId()
      }),
      IsGetView: true
    }
  }

  return obj
}

const buildDataTable = ({
  id,
  res,
  more,
  more_tree,
  more1
}: {
  id: string
  res: any
  more?: TRenderDataParams["more"]
  more_tree?: TRenderDataParams["more_tree"]
  more1: TRenderDataParams["more1"]
}) => {
  if (isNullOrUndefined(more) || more?.lastLevel) {
    if (res?.status !== "01") {
      notificationError(`Lấy dữ liệu không thành công!! StateId: ${id}`)
    }

    more1.setSumTotal(res?.sumTotal)

    const settingTree: any = JSON.parse(res?.more ?? "[]")?.[0]
    const dataTable = {
      Data:
        res?.data?.map((a: any, i: number) => {
          a.STT = i + 1
          a.children = !(a?.isGroupServer !== 1 || more?.lastLevel) || (settingTree?.tree_isTree && settingTree?.tree_isGetParent && a?.hasChild === 1) ? [] : undefined
          return a
        }) ?? [],
      Total: res?.total ?? 0,
      Tree: settingTree
    }

    if (isNullOrUndefined(more)) {
      if (settingTree?.tree_isTree) {
        const fieldParent = settingTree?.tree_ParentField ?? ""
        const fieldChild = settingTree?.tree_ChildField ?? ""

        if (fieldParent !== "" && fieldChild !== "") {
          const treeData = buildTree({
            fieldChild,
            fieldParent,
            list: dataTable.Data,
            parentValue: "00000000-0000-0000-0000-000000000000",
            isGetParent: settingTree?.tree_isGetParent
          })

          if (more_tree?.parentId) {
            const node = findItem(more1?.dataView.Data, fieldChild, more_tree?.parentId)
            if (node) {
              node.children = dataTable.Data
            }
            return more1?.dataView
          }

          dataTable.Data = treeData
        }
      }

      return dataTable
    }

    const groupNode = findItem(more1?.dataView.Data, "id", more?.id)
    if (groupNode) {
      groupNode.children = dataTable.Data
    }
    return more1?.dataView
  }

  if (more && !more.lastLevel) {
    const groupNode = findItem(more1?.dataView.Data, "id", more?.id)
    if (groupNode) {
      groupNode.children = renderResponse(res)?.map((a: any) => {
        return {
          ...a,
          children: a?.isGroupServer === 1 ? [] : undefined
        }
      })
    }
    return more1?.dataView
  }

  return {
    Data: [],
    Total: 0,
    Tree: {}
  }
}

export const renderData = async ({
  id,
  processEnv,
  more,
  more1,
  more_tree
}: TRenderDataParams) => {
  if (!id || !isNullOrUndefined(more1?.dataSource)) {
    return
  }

  more1?.setIsLoading(true)

  const query = buildQuery(
    more1?.queryFilter,
    more1?.querySelectDefault,
    more1?.paramToolbar,
    more
  )

  const para = buildPara({
    id,
    more,
    more1,
    more_tree,
    query
  })

  if (more1?.setParaJson) {
    more1.setParaJson({
      ...para,
      PageSize: 9999999
    })
  }

  const payload = buildRequestPayload({
    id,
    more1,
    para
  })

  const res = await apiGetDataView(payload, processEnv?.REACT_APP_BASE_URL)
    .then((rs) => {
      return rs
    })
    .catch((ex) => {
      return ex
    })

  if (res?.errorMessage) {
    notificationError(res?.errorMessage)
    more1?.setIsLoading(false)
    more1?.setDataView({
      Data: [],
      Total: 0,
      Tree: {}
    })
    return
  }

  const nextData = buildDataTable({
    id,
    res,
    more,
    more_tree,
    more1
  })

  setTimeout(() => {
    if (more1?.callback) {
      more1.callback({
        total: nextData?.Total ?? 0
      })
    }

    more1?.setIsLoading(false)
    more1?.setDataView({ ...nextData })
  }, 150)
}
