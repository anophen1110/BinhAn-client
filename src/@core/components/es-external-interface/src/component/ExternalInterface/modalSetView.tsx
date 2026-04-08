import { useForm } from "react-hook-form"
import { Button, Col, Form, Modal, ModalBody, Row, TabContent, TabPane } from "reactstrap"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import * as Icon from "becoxy-icons"
import React, { Fragment, useEffect, useState } from "react"
import { TabComponent, TabItemDirective, TabItemsDirective } from '@syncfusion/ej2-react-navigations'
import { GridComponent } from "es-grid-template"
import { CellChangeArgs } from "es-grid-template/lib/grid-component/type"
import { apiAddResource, apiDeleteResource, apiEditResource, apiGetDataView, apiGetViewPermission, apiTableconfigAddEditDelete } from "../../ultility/request"
import { configNumber, connectString, findItem, flattenTree, generateUUID, getCurrentOrganizationId, isNullOrUndefined, isObjEmpty, isStringNullOrEmpty, lowercaseFirstLetter, PermissionResolveTree, screenView, typeDecimal } from "../../func"
import { messageBox, notificationError, notificationSuccess } from "../../libs/notifications"
import ModalHeader from "../../libs/modal-header"
import TextInput from "../../libs/input-text"
import { Scrollbars } from "react-custom-scrollbars-2"
import SelectTableBox from "../../libs/select-table"
import { IDataView, MoreChild } from "../table_configs/modalSetting"
import CheckboxInput from "../../libs/input-checkbox"
import { renderColumns, renderColumnsSort, renderColumnsTableGroup, RowI } from "./columns"
import api from "../../ultility/api"

interface IData extends IDataView {
  id?: string
  viewId?: string
  viewName?: string
  subSystem?: string
  storeProcedure?: string
  dbName?: string
  typeSubmit?: string
  detail: any[]
  listActive: any[]
  listInactive: any[]
  table: any[]
  optionTable: any[]
  optionTemplate: any[]
}
const ModalComponentSetView = (props: {
  typeModal: 'Edit' | 'Del' | 'Add'
  setTypeModal: any
  openModalOrder: any
  handleModalOrder: any
  windowSize: any
  viewId: string
  setLoadView: any
  initAbility?: any
  processEnv?: any
  t: any
  thisView: string
}) => {
  const {
    typeModal,
    setTypeModal,
    openModalOrder,
    handleModalOrder,
    windowSize,
    viewId,
    thisView,
    setLoadView,
    initAbility,
    processEnv,
    t
  } = props
  const [parent, setParent] = useState<any>({})
  const [activeTab, setActiveTab] = useState<number>(0)
  const [optionView, setOptionView] = useState<any[]>([])
  const [dataView, setdataView] = useState<any[]>([])
  //Quyền View
  const [viewPrivileges, setViewPrivileges] = useState<any>({})
  //Quyền chức năng
  const hasPerAdd = initAbility?.can('ADD_VIEW', viewId as any)
  const hasPerEdit = initAbility?.can('EDIT_VIEW', viewId as any)
  const hasPerDelete = initAbility?.can('DELETE_VIEW', viewId as any)

  console.log(viewPrivileges)

  const productCode = processEnv?.REACT_APP_PRODUCT_CODE ?? process.env.REACT_APP_PRODUCT_CODE

  const defaultValues: IData = {
    id: generateUUID(),
    viewId: "",
    detail: [],
    optionTemplate: [],
    optionTable: [],
    table: [],
    listActive: [],
    listInactive: [],
    groupData: "{}",
    more: '{}',
    isGroup: false,
    isTree: false,
    tableGroup: [],
    tableSort: [],
    parentIdDefaultIsNull: true,
    showGroupIcon: true,
    showSumTotal: true,
    showSum: false,
    showView: false
  }

  const formSchema = yup.object().shape({
    viewId: yup
      .string()
      .required(t(`${t("Mã viewId")} ${t("isRequired")}`))
  })

  const {
    control,
    handleSubmit,
    clearErrors,
    setValue,
    reset,
    watch,
    setError,
    getValues,
    formState: { errors }
  } = useForm<IData>({
    defaultValues,
    mode: "onChange",
    resolver: yupResolver(formSchema)
  })

  const [optionColumn, setOptionColumn] = useState<any>({})
  const [optionMenu, setOptionMenu] = useState<any[]>([])

  useEffect(() => {
    if (!isStringNullOrEmpty(watch('product'))) {
      api.getMenuTreeApi(`${watch('product')}`)
        .then((r: any) => {
          if (Array.isArray(r)) {
            setOptionMenu(flattenTree(r).map(x => ({ value: x.code, label: x.name })))
          }
        })
    }
  }, [watch('product')])

  const getColumn = (table: any[]) => {
    const _ = table?.map((a: any) => (a?.value ?? '')).filter(a => !isStringNullOrEmpty(a))
    if (_.length > 0) {
      api.configApi.getSystemOption({ stateId: _.join() }).then((rs: any) => {
        const __: any[] = JSON.parse(rs?.[0]?.text ?? '[]')?.map((a: any) => ({ ...a, table: `${a.SchemaName}.${a.TableName}`, value: a.ColumnName, label: a.ColumnName }))
        const _c: any = {}
        table?.forEach((a: any) => {
          if (!isStringNullOrEmpty(a.value?.toLowerCase())) {
            _c[a.value.toLowerCase()] = __.filter((b: any) => b.table.toLowerCase() === a.value.toLowerCase())
          }
        })
        setOptionColumn(_c)
      })
    }
  }
  interface IOption {
    OPTION_CHA_CON: any[],
    OPTION_FREEZE: any[],
    TABLE_TYPE: any[],
    LOAI_TEMPLATE_COLUMN: any[],
    OPTION_TEXTALIGN: any[]
  }
  const [option, setOption] = useState<IOption>({
    OPTION_CHA_CON: [],
    OPTION_FREEZE: [],
    TABLE_TYPE: [],
    LOAI_TEMPLATE_COLUMN: [],
    OPTION_TEXTALIGN: []
  })

  const headerColumns = renderColumns({
    t,
    typeModal,
    watch,
    optionFreeze: option.OPTION_FREEZE,
    optionType: option.TABLE_TYPE,
    optionTypeTemplate: option.LOAI_TEMPLATE_COLUMN,
    optionTree: option.OPTION_CHA_CON,
    optionColumn,
    optionTextAlign: option.OPTION_TEXTALIGN,
    allScreen: optionMenu,
    isParent: false
  })


  const setValueForm = (_: any, detail: any, parentDetail: any, view: any) => {
    if (!isObjEmpty(_)) {
      Object.entries(_).forEach(
        ([name, value]: any) => {
          setValue(name, value)
        }
      )
      let more: any = {}
      try {
        more = JSON.parse(isStringNullOrEmpty(_?.more) ? '{}' : _?.more)
      } catch (e) {
        more = {}
        console.log(e, 'lỗi parseJson More')
      }
      setValue('tableSort', JSON.parse(more?.columnSort ?? '[]') ?? [])
      setValue('displayChildSidebar', more?.displayChildSidebar ?? '')
      setValue('whereKeyOrKey', more?.whereKeyOrKey ?? '')
      setValue('product', more?.product ?? '')
      setValue('breakText', more?.breakText ?? undefined)
      setValue('showSumTotal', more?.showSumTotal ?? true)
      setValue('showSum', more?.showSum ?? false)
      setValue('showView', more?.showView ?? false)
      setValue('isTree', more?.isTree ?? false)
      setValue('parentIdDefaultIsNull', more?.parentIdDefaultIsNull ?? true)
      setValue('parentIdDefault', more?.parentIdDefault ?? null)
      setValue('tree_isGetParent', more?.tree_isGetParent ?? false)
      let groupData: any = {}
      try {
        groupData = JSON.parse(isStringNullOrEmpty(_?.groupData) ? '{}' : _?.groupData)
      } catch (e) {
        groupData = {}
        console.log(e, 'lỗi parseJson groupData')
      }
      setValue('isGroup', groupData?.isGroup ?? false)
      setValue('isGroupClient', groupData?.isGroupClient ?? false)
      setValue('tableGroup', JSON.parse(isStringNullOrEmpty(groupData?.tableGroup) ? '[]' : groupData?.tableGroup))
      let tb: any = {}
      try {
        tb = JSON.parse(isStringNullOrEmpty(_?.dbName) ? '[]' : _?.dbName)
      } catch (e) {
        tb = {}
        console.log(e, 'lỗi parseJson dbName')
      }

      setValue('table', tb)
      getColumn(tb)

      setValue('detail', detail?.filter((a: any) => findItem(parentDetail, 'id', a.originId)?.isActive === true || (viewId === view && a?.isActive === true)))
      setValue('listActive', detail?.filter((a: any) => findItem(parentDetail, 'id', a.originId)?.isActive === true || (viewId === view && a?.isActive === true)))
      setValue('listInactive', detail?.filter((a: any) => !(findItem(parentDetail, 'id', a.originId)?.isActive === true || (viewId === view && a?.isActive === true))))

    }
  }
  const handleFormOpened = () => {
    const optionTemplates = ['OPTION_CHA_CON', 'OPTION_FREEZE', 'TABLE_TYPE', 'LOAI_TEMPLATE_COLUMN', 'OPTION_TEXTALIGN']
    api.configApi.getSystemOption({ stateId: `ListView${optionTemplates.join()}` }).then((rs: any) => {
      const list = JSON.parse(rs?.[0]?.text ?? '[]')
      list?.map((a: any) => {
        try {
          option[a.Name as keyof IOption] = JSON.parse(a?.Text ?? '[]')?.map((b: any) => ({ ...b, label: t(b.label) }))
        } catch {
        }
      }
      )
      setOption({ ...option })
    })
    setLoadView(false)

    const render = async () => {

      const q = [{ keyCode: 'viewId', key: 'viewId', ope: '==', value: viewId, predicate: ';' }]
      const x = await apiGetDataView({
        ParaJson: JSON.stringify({
          Filter: JSON.stringify(q),
          Order: '',
          PageNumber: 1,
          PageSize: 200,
          ViewId: 'sys_table_config_views',
          StateId: 'sys_table_config_views',
          OrganizationId: getCurrentOrganizationId()
        }),
        note: 'Lấy chi tiết View hiện tại'
      }, processEnv?.REACT_APP_BASE_URL
      )

      const parentDetail = x.data?.map((a: any) => {
        a.orderBy = a?.isOrderBy === true ? 'Asc' : a?.isOrderByDesc === true ? 'Desc' : undefined
        a.rowId = a.id
        return a
      })
      
      const q2: any[] = [{ keyCode: 'viewId', key: 'viewId', ope: '==', value: thisView, predicate: ';' }]
      if (thisView !== viewId) {
        q2.push({ keyCode: 'organizationId', key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' })
      }

      const x2 = await apiGetDataView({
        ParaJson: JSON.stringify({
          Filter: JSON.stringify(q2),
          Order: '',
          PageNumber: 1,
          PageSize: 200,
          ViewId: thisView === viewId ? 'sys_table_config_views' : 'sys_table_config_views_sub',
          StateId: thisView === viewId ? 'sys_table_config_views' : 'sys_table_config_views_sub',
          OrganizationId: getCurrentOrganizationId()
        }),
        note: 'Lấy chi tiết View gốc'
      }, processEnv?.REACT_APP_BASE_URL
      )

      const currentDetail = x2.data?.map((a: any) => {
        a.orderBy = a?.isOrderBy === true ? 'Asc' : a?.isOrderByDesc === true ? 'Desc' : undefined
        a.rowId = a.id
        return a
      })

      const x3 = await apiGetDataView({
        ParaJson: JSON.stringify({
          Filter: JSON.stringify([{ keyCode: 'viewId', key: 'viewId', ope: '==', value: viewId, predicate: ';' }]),
          Order: '',
          PageNumber: 1,
          PageSize: 200,
          ViewId: 'sys_table_config_viewId',
          StateId: 'sys_table_config_viewId',
          OrganizationId: getCurrentOrganizationId()
        }),
        note: 'Lấy danh sách View'
      }, processEnv?.REACT_APP_BASE_URL
      )

      const q1 = [
        { keyCode: 'parentView', key: 'parentView', ope: '==', value: viewId, predicate: ';' },
        { keyCode: 'viewId', key: 'viewId', ope: '!=', value: viewId, predicate: ';' },
        { keyCode: 'organizationId', key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' },
        { keyCode: 'organizationId', key: 'organizationId', ope: '==', value: null, predicate: ';' }
      ]
      const x1 = await apiGetDataView({
        ParaJson: JSON.stringify({
          Filter: JSON.stringify(q1),
          Order: '',
          PageNumber: 1,
          PageSize: 200,
          ViewId: 'sys_table_config_viewId',
          StateId: 'sys_table_config_viewId',
          OrganizationId: getCurrentOrganizationId()
        }),
        note: 'Lấy danh sách View'
      }, processEnv?.REACT_APP_BASE_URL
      )

      const lv1 = (x1.data?.map((a: any) => ({ ...a, value: a?.viewId, key: a?.viewId, label: a?.viewName ?? a?.viewId })) ?? [])
      const lv2 = (x3.data?.map((a: any) => ({ ...a, value: a?.viewId, key: a?.viewId, label: a?.viewName ?? a?.viewId })) ?? [])
      let lv = [...lv1, ...lv2]

      await apiGetViewPermission({
        productCode: productCode ?? "",
        code: viewId,
        organizationId: getCurrentOrganizationId()
      }, processEnv?.REACT_APP_BASE_URL).then((rs: any) => {
        if (rs?.length === 0) {
          const defaultView = lv?.find((x: any) => x.viewId === thisView)
          setOptionView([defaultView])
        } else {
          
          const listView = PermissionResolveTree(rs)
          const filtered = listView.filter((x: any) => x?.privileges?.OPEN === true || isNullOrUndefined(x.parent)) ?? []
          const map2 = new Map(filtered.map(item => [item.code, item]))
          lv = lv?.map((x: any) => {
            const matched = map2.get(x.viewId)
            return {
              ...x,
              privileges: matched?.privileges || {}
            }
          })
          
          setOptionView(
            filtered.map((x: any) => ({
              ...x,
              viewId: x.code,
              viewName: x.name,
              value: x.code,
              key: x.code,
              label: x.name ?? x.code
            }))
          )
        }
      })
        .catch(() => {
          const defaultView = lv?.find((x: any) => x.viewId === (typeModal === 'Add' ? viewId : thisView))
          setOptionView([defaultView])
        })

      setdataView(lv)
      const parentView = lv?.find((a: any) => a?.viewId === viewId)
      setParent({
        ...parentView,
        detail: parentDetail,
        listActive: parentDetail?.filter((a: any) => a?.isActive === true),
        listInactive: parentDetail?.filter((a: any) => a?.isActive !== true)
      })

      const _ = lv?.find((a: any) => a?.viewId === (typeModal === 'Add' ? viewId : thisView))
      if (_) {
        setValueForm(_, currentDetail, parentDetail, thisView)
      }
    }
    render()

  }

  const handleFormClosed = () => {
    reset()
    clearErrors()
    setActiveTab(0)
  }

  const dataSourceChange = (props: any, type?: string) => {
    if (type === 'sort') {
      setValue('tableSort', props)
      return
    }
    setValue('detail', props)
  }

  const onSubmit = (data: IData) => {
    const organizationId = getCurrentOrganizationId()
    const loginId = localStorage.getItem('sub')
    const keyscreen = `${loginId}_${organizationId}_${viewId}_${window.location.pathname}`

    const action = (data.typeSubmit === 'Add-new-view' ||  data.typeSubmit === 'Add-new-view-continue') ? 'Add' : typeModal === 'Del' ? 'Delete' : 'Edit'
    let obj: any = {}
    let detail: any[] = []
    if (action === 'Add') {
      if (optionView.some((a: any) => a.viewName === data.viewName)) {
        setError(
          'viewName',
          { type: 'custom', message: 'Tên view đã tồn tại!' }
        )
        return
      }
      const key = (optionView?.map((a: any) => {
        return isStringNullOrEmpty(a?.value?.replace(parent?.viewId, '')) ? 0 : Number(a?.value?.replace(parent?.viewId, ''))
      }).sort((a, b) => b - a)?.[0] ?? 0) + 1

      obj = {
        id: generateUUID(),
        parentView: parent?.viewId,
        organizationId: getCurrentOrganizationId(),
        viewId: `${parent?.viewId}${key}`,
        dbName: parent?.dbName,
        storeProcedure: data.storeProcedure,
        viewName: data.viewName,
        subSystem: data.subSystem,
        isChild: 1,
        detail: [],
        optionTable: [],
        optionTemplate: [],
        table: [],
        tableGroup: [],
        tableSort: [],
        groupData: JSON.stringify({
          isGroup: data.isGroup,
          hiddenColumnGroup: data.hiddenColumnGroup ?? false,
          isGroupClient: data.isGroupClient ?? false,
          showGroupIcon: data.showGroupIcon,
          tableGroup: JSON.stringify(data.tableGroup.map((a, b) => ({ ...a, sortOrder: b + 1, countLevel: data.tableGroup.length })))
        }),
        more: JSON.stringify({
          isTree: data.isTree,
          parentIdDefaultIsNull: data.parentIdDefaultIsNull,
          tree_isGetParent: data.tree_isGetParent,
          product: data.product,
          breakText: data.breakText,
          showSum: data.showSum,
          showSumTotal: data.showSumTotal,
          showView: data.showView,
          parentIdDefault: data?.parentIdDefault,
          columnSort: JSON.stringify(data.tableSort.map((a: any, i: number) => ({
            ...a,
            sortOrder: i,
            tblAlias: findItem(data.table, 'value', a?.tblFrom)?.alias ?? undefined
          }))),
          whereKeyOrKey: data.whereKeyOrKey,
          displayChildSidebar: data.displayChildSidebar
        }),
        parentIdDefaultIsNull: true,
        isTree: false,
        isGroup: false
      }
      detail = [...(parent?.listInactive ?? []), ...(data.detail)]?.map((a: any) => ({ ...a, viewId: obj.viewId, originId: a.id, id: generateUUID() }))

    } else if (action === 'Edit') {
      obj = {
        storeProcedure: data.storeProcedure,
        viewName: data.viewName,
        subSystem: data.subSystem,
        tableGroup: [],
        tableSort: [],
        groupData: JSON.stringify({
          isGroup: data.isGroup,
          hiddenColumnGroup: data.hiddenColumnGroup ?? false,
          isGroupClient: data.isGroupClient ?? false,
          showGroupIcon: data.showGroupIcon,
          tableGroup: JSON.stringify(data.tableGroup.map((a, b) => ({ ...a, sortOrder: b + 1, countLevel: data.tableGroup.length })))
        }),
        more: JSON.stringify({
          isTree: data.isTree,
          parentIdDefaultIsNull: data.parentIdDefaultIsNull,
          tree_isGetParent: data.tree_isGetParent,
          product: data.product,
          breakText: data.breakText,
          showSum: data.showSum,
          showSumTotal: data.showSumTotal,
          parentIdDefault: data?.parentIdDefault,
          columnSort: JSON.stringify(data.tableSort.map((a: any, i: number) => ({
            ...a,
            sortOrder: i,
            tblAlias: findItem(data.table, 'value', a?.tblFrom)?.alias ?? undefined
          }))),
          whereKeyOrKey: data.whereKeyOrKey,
          displayChildSidebar: data.displayChildSidebar
        }),
        parentIdDefaultIsNull: true,
        isTree: false,
        isGroup: false,
        viewId: data.viewId,
        id: data.id,
        detail: [],
        optionTable: [],
        optionTemplate: [],
        table: [],
        dbName: parent?.dbName,
        organizationId: getCurrentOrganizationId(),
        parentView: parent?.viewId,
        isChild: parent?.viewId === data.viewId ? 0 : 1
      }
      detail = [...(data?.listInactive ?? []), ...(data.detail)]
    } else if (action === 'Delete') {
      detail = optionView.filter((a) => !dataView.some((b: any) => b.viewId === a.viewId)).map(a => a.viewId)
      obj = {
        viewDelete: detail.join(),
        organizationId
      }
    }

    const removeDefaultScreen = () => {
      if (detail.some(a => a === thisView)) {
        delete screenView?.[keyscreen]
        localStorage.setItem('screenView', JSON.stringify({ ...screenView, [keyscreen]: parent?.viewId }))
      }
    }

    // return
    apiTableconfigAddEditDelete({
      Action: action,
      JData: JSON.stringify(obj),
      JDetail: JSON.stringify(detail)
    }, processEnv?.REACT_APP_BASE_URL
    ).then((rs) => {
      if (rs.errors === "") {
        if (!(data.typeSubmit === 'continue' || data.typeSubmit === 'Add-new-view-continue')) {
          handleFormClosed()
          handleModalOrder()
        } 

        const resource = {
          id: obj.id,
          code: obj.viewId,
          name: obj.viewName,
          parent: isStringNullOrEmpty(obj?.organizationId) ? parent?.id : `${parent?.id.substring(0, 19)}${obj?.organizationId.substring(19)}`,
          parentCode: parent?.viewId,
          parentName: parent?.viewName,
          sortOrder: optionView?.length + 1,
          status: 1,
          productCode,
          organizationId: obj?.organizationId,
          type: "View"
        }
        if (action === 'Add') {
          apiAddResource(resource, processEnv?.REACT_APP_BASE_URL)
          notificationSuccess(t('Thêm mới thành công !!!'))
          setTypeModal('Edit')
        } else if (action === 'Delete') {
          const listId = optionView.filter((a) => !dataView.some((b: any) => b.viewId === a.viewId)).map(a => a.id)
          apiDeleteResource(listId, processEnv?.REACT_APP_BASE_URL)
          notificationSuccess(t('Xóa thành công !!!'))
          removeDefaultScreen()
        } else {
          apiEditResource(resource, processEnv?.REACT_APP_BASE_URL)
          notificationSuccess(t('Sửa thành công !!!'))
        }
        setLoadView(true)
      } else {
        messageBox({
          t,
          message: rs.errors,
          icon: 'error',
          showConfirm: false,
          textCancel: 'Đóng'
        })
      }
    }).catch((rs) => notificationError(rs))
  }

  const renderFooterButtons = () => {
    return <Fragment>
      {typeModal === 'Add' && (hasPerAdd) && <Button
        color="primary"
        className="update-btn update-todo-item me-1"
        onClick={() => {
          setValue('typeSubmit', 'Add-new-view-continue')
          handleSubmit(onSubmit)()
        }}
      >
        {t("Apply")}
      </Button>}
      {typeModal === 'Add' && (hasPerAdd) && <Button
        color="primary"
        className="update-btn update-todo-item me-1"
        onClick={() => {
          setValue('typeSubmit', 'Add-new-view')
          handleSubmit(onSubmit)()
        }}
      >
        {t("Save")}
      </Button>}
      {((typeModal === 'Edit' && hasPerEdit)) && <div onClick={() => setValue('typeSubmit', 'continue')}>
        <Button
          color="primary"
          className="update-btn update-todo-item me-1"
        >
          {t("Apply")}
        </Button>
      </div>}
      {((typeModal === 'Edit' && hasPerEdit) || (typeModal === 'Del' && hasPerDelete)) && <div onClick={() => setValue('typeSubmit', 'not-continue')}>
        <Button
          color="primary"
          className="update-btn update-todo-item me-1"
        >
          {t("Save")}
        </Button>
      </div>}
      <Button color="secondary" onClick={handleModalOrder} outline>
        {t("Close")}
      </Button>
    </Fragment>
  }

  const commandList: any[] = [
    {
      id: 'DELETE',
      title: '',
      icon: <Icon.Trash2 fontSize={16} />,
      tooltip: t("Delete"),
      visible: (props: any) => {
        return props?.viewId !== parent?.viewId && hasPerDelete === true && props?.privileges?.DELETE
      }
    }
  ]

  const c = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k']
  const onCellChange = (props: CellChangeArgs<RowI>, handleCallback: any, table: 1 | 2 | 3 | 4) => {
    const { rowData, indexRow, rowsData, value, option, field } = props
    if (table === 1) {
      if (props.field === 'colVirtual') {
        rowData.colVirtual = lowercaseFirstLetter(props.value)
      }
      if (props.field === 'tree') {
        if (!isNullOrUndefined(value)) {
          const roww = rowsData.map((a, i) => ({ ...a, rowIndex: i })).filter(a => a.tree === value && a.colVirtual !== field)
          roww?.forEach((a) => handleCallback({ ...a, tree: undefined }, a.rowIndex))
        }
      }
      if (props.field === 'colOriginal') {
        rowData.colVirtual = lowercaseFirstLetter(option?.ColumnNameVirtual ?? '')
        rowData.title = lowercaseFirstLetter(option?.ColumnNameVirtual ?? '')
        rowData.dataTypeOriginnal = option?.DataType
        // rowData.tblFrom = option?.table
        if (option?.DataType?.includes('decimal') || option?.DataType?.includes('numeric') || option?.DataType?.includes('float') || option?.DataType?.includes('money')) {
          rowData.textAlign = 'right'
          rowData.type = 'number'
        } else if (option?.DataType?.includes('date')) {
          rowData.type = 'date'
        }
      }
      if (props.field === 'tblFrom') {
      }
    } else if (table === 2) {
      if (props.field === 'value') {
        rowData.alias = c[indexRow] ?? 'a'
        setTimeout(() => {
          getColumn(getValues('table'))
        }, 500)
      }
    } else if (table === 3) {
      if (props.field === 'field') {
        rowData.colOriginal = option?.colOriginal
        rowData.tblAlias = option?.tblAlias
      }
    } else if (table === 4) {
      if (props.field === 'colOriginal') {
        rowData.colVirtual = option?.colVirtual
        rowData.tblAlias = option?.tblAlias
        rowData.tblFrom = option?.tblFrom
      }
    }
    handleCallback(rowData, indexRow)
  }

  const toolbarBottomItems: any[] = [
    { key: 'ADD', label: 'Thêm 1 hàng', align: 'left', position: 'Bottom' },
    { key: 'INSERT_BEFORE', label: 'Insert item before', align: 'left', position: 'Bottom' },
    { key: 'INSERT_AFTER', label: 'Insert item after', align: 'left', position: 'Bottom' },
    { key: 'DUPLICATE', label: 'Duplicate', align: 'left', position: 'Bottom' },
    { key: 'DELETE', label: 'Xóa hết hàng', align: 'left', position: 'Bottom' }
  ]

  const [disablePrintIdDefault, setdisablePrintIdDefault] = useState(true)
  const [openMore, setOpenMore] = useState(false)
  const handleOpenMore = () => {
    setOpenMore(!openMore)
  }
  const [selectedDetail, setSelectedDetail] = useState<any>({})
  const commandClick = (val: any, setData: any) => {
    if (val.id === 'DELETE') {
      setData(val.rows)
    }
    if (val.id === 'MORE') {
      setSelectedDetail({ ...val.rowData, index: val.index })
      handleOpenMore()
    }
  }
  return (
    <Modal
      isOpen={openModalOrder}
      toggle={handleModalOrder}
      className='modal-dialog-centered modal-fullscreen'
      contentClassName='p-0'
      onOpened={handleFormOpened}
      onClosed={handleFormClosed}
      backdrop='static'
      keyboard={false}
    >
      <Form
        id="form-general-info"
        className="todo-modal"
        onSubmit={handleSubmit(onSubmit)}
      >
        <ModalHeader icon={<Icon.Settings fontSize={17} className="me-1" />} handleModal={handleModalOrder} title={`${typeModal === 'Del' ? 'Xóa View' : `Quản lý View: ${t(typeModal)}`}`} />
        <Scrollbars
          autoHeight
          autoHeightMin={(windowSize?.innerHeight ?? 200) - 107}
          autoHeightMax={(windowSize?.innerHeight ?? 200) - 107}>
          <ModalBody>
            {typeModal === 'Del' && <>
              <GridComponent
                id={'delete'}
                key={'delete'}
                dataSource={dataView?.filter((a: any) => a?.privileges?.DELETE === true) ?? []}
                height={(windowSize?.innerHeight ?? 490) - 500}
                editAble={true}
                commandClick={(args) => {
                  if (args.id === 'DELETE') {
                    setdataView(args.rows ?? [])
                  }
                }}
                columns={[
                  {
                    headerText: "STT",
                    field: "#",
                    fixed: 'left',
                    align: 'center',
                    width: 50
                  },
                  {
                    headerText: "Mã View",
                    field: "viewId",
                    width: 250,
                    minWidth: 100,
                    maxWidth: 400
                  },
                  {
                    headerText: "Tên View",
                    field: "viewName",
                    width: 250,
                    minWidth: 100,
                    maxWidth: 400
                  },
                  //Xóa
                  {
                    field: 'command',
                    visible: true,
                    textAlign: "center",
                    commandItems: commandList,
                    fixedType: 'right',
                    width: 80,
                    minWidth: 80,
                    maxWidth: 80
                  }
                ]}
                t={t}
                allowResizing
                showEmptyText={false}
              />
            </>}
            {!(typeModal === 'Del') && <Fragment>
              <div className="box form-box__border mb-1">
                <h5 className="m-0 form-box__border--title">
                  {t("Thông tin chung")}
                </h5>
                <Row className="gy-1 mb-1">
                  {typeModal === 'Edit' && <Col lg={3} md={6} xs={12}>
                    <SelectTableBox
                      options={optionView?.filter((a: any) => a?.privileges?.EDIT === true) ?? []}
                      control={control}
                      name="viewId"
                      inLine={false}
                      isClearable
                      label={t("Danh sách view")}
                      labelSize="label-medium"
                      callback={(val: any) => {
                        if (val?.viewId) {
                          setViewPrivileges(val?.privileges)
                          setValue('viewName', val?.viewName)
                          setValue('id', val?.id)
                          const render = async () => {

                            const q1 = [
                              { keyCode: 'parentView', key: 'parentView', ope: '==', value: viewId, predicate: ';' },
                              { keyCode: 'organizationId', key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' },
                              { keyCode: 'organizationId', key: 'organizationId', ope: '==', value: null, predicate: ';' }
                            ]

                            const x1 = await apiGetDataView({
                              ParaJson: JSON.stringify({
                                Filter: JSON.stringify(q1),
                                Order: '',
                                PageNumber: 1,
                                PageSize: 200,
                                ViewId: 'sys_table_config_viewId',
                                StateId: 'sys_table_config_viewId',
                                OrganizationId: getCurrentOrganizationId()
                              }),
                              note: 'Lấy danh sách View'
                            }, processEnv?.REACT_APP_BASE_URL
                            )

                            const lv = x1.data?.map((a: any) => ({ ...a, value: a?.viewId, key: a?.viewId, label: a?.viewName ?? a?.viewId }))

                            const q: any[] = [{ keyCode: 'viewId', key: 'viewId', ope: '==', value: val?.viewId, predicate: ';' }]
                            if (viewId !== val?.viewId) {
                              q.push({ keyCode: 'organizationId', key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' })
                            }
                            const x = await apiGetDataView({
                              ParaJson: JSON.stringify({
                                Filter: JSON.stringify(q),
                                Order: '',
                                PageNumber: 1,
                                PageSize: 200,
                                ViewId: viewId !== val?.viewId ? 'sys_table_config_views_sub' : 'sys_table_config_views',
                                StateId: viewId !== val?.viewId ? 'sys_table_config_views_sub' : 'sys_table_config_views',
                                OrganizationId: getCurrentOrganizationId()
                              })
                            }, processEnv?.REACT_APP_BASE_URL
                            )

                            const detail = x.data?.map((a: any) => {
                              a.orderBy = a?.isOrderBy === true ? 'Asc' : a?.isOrderByDesc === true ? 'Desc' : undefined
                              a.rowId = a.id
                              return a
                            })

                            const _ = lv?.find((a: any) => a?.viewId === val?.viewId)
                            setValueForm(_, detail, parent.detail, val?.viewId)
                          }
                          render()
                        }
                      }}
                    />
                  </Col>}
                  <Col lg={3} md={6} xs={12}>
                    <TextInput
                      control={control}
                      name="viewName"
                      required={true}
                      inLine={false}
                      label={t("Tên view")}
                      labelSize="label-medium"
                      errors={errors.viewName}
                    />
                  </Col>
                  <Col lg={2} md={4} xs={12}>
                    <CheckboxInput
                      control={control}
                      name='isGroup'
                      reverse={true}
                      inLine={false}
                      label={t('Show as aggregate')}
                      labelSize="label-medium"
                      callback={(val: any) => {
                        if (val && getValues('isTree')) {
                          setValue('isTree', false)
                        }
                      }}
                    />
                  </Col>
                  <Col lg={2} md={4} xs={12}>
                    <CheckboxInput
                      control={control}
                      name='isTree'
                      reverse={true}
                      inLine={false}
                      label={t('Show as tree')}
                      labelSize="label-medium"
                      callback={(val: any) => {
                        if (val && getValues('isGroup')) {
                          setValue('isGroup', false)
                        }
                      }}
                    />
                  </Col>
                  <Col lg={2} md={4} xs={12}>
                    <SelectTableBox
                      control={control}
                      name="breakText"
                      options={[
                        { code: 'Both' },
                        { code: 'Header' },
                        { code: 'Content' }
                      ]}
                      fieldLabel="code"
                      fieldValue="code"
                      required={false}
                      inLine={false}
                      isClearable
                      label={'Ngắt văn bản'}
                      labelSize="label-medium"
                    />
                  </Col>
                  <Col lg={2} md={4} xs={12}>
                    <CheckboxInput
                      control={control}
                      name='showSum'
                      reverse={true}
                      inLine={false}
                      label={t('Hiển thị hàng tính tổng')}
                      labelSize="label-medium"
                    />
                  </Col>
                  {watch('showSum') && <Col lg={2} md={4} xs={12}>
                    <CheckboxInput
                      control={control}
                      name='showSumTotal'
                      reverse={true}
                      inLine={false}
                      label={t('Hiển thị tính tổng tất cả')}
                      labelSize="label-medium"
                    />
                  </Col>}
                </Row>
              </div>

              <section>
                <TabComponent
                  overflowMode='Popup'
                  heightAdjustMode='Auto'
                  className="mb-0"
                  animation={{ next: { effect: 'None' }, previous: { effect: 'None' } }}
                  selected={(e) => {
                    setActiveTab(e.selectedIndex)
                  }}>
                  <TabItemsDirective>
                    <TabItemDirective headerText={connectString(t, ['List', 'Detail'])} />
                    <TabItemDirective headerText={connectString(t, ['List', 'Sort'])} />
                    <TabItemDirective visible={false} headerText={connectString(t, ['List', 'Table'])} />
                    <TabItemDirective headerText={connectString(t, [watch('isGroup') ? 'Cài đặt Group' : 'Cài đặt Tree'])} visible={watch('isGroup') || watch('isTree')} />
                    {/* <TabItemDirective headerText={connectString(t, ['Cài đặt Tree'])} visible={watch('isTree')} /> */}
                  </TabItemsDirective>
                </TabComponent>
                <div className="box form-box__border d-flex flex-column h-100">
                  <TabContent activeTab={activeTab}>
                    <TabPane tabId={0}>
                      <div className='mt-1'>
                        <GridComponent
                          key={'setting'}
                          rowKey={'rowId'}
                          dataSource={watch('detail')}
                          height={(windowSize?.innerHeight ?? 490) - 400}
                          editAble={true}
                          onDataChange={dataSourceChange}
                          showToolbar={false}
                          columns={headerColumns}
                          commandClick={(x) => commandClick(x, (a: any) => setValue('detail', a))}
                          onCellChange={(x, y) => onCellChange(x, y, 1)}
                          t={t}
                          allowResizing
                          format={{
                            decimalSeparator: configNumber.decimalSeparatorDisplay,
                            thousandSeparator: configNumber.thousandSeparatorDisplay,
                            decimalScale: typeDecimal('quantity')
                          }}
                          showEmptyText={false}
                          wrapSettings={{
                            wrapMode: 'Header'
                          }}
                        />
                      </div>
                    </TabPane>
                    <TabPane tabId={1}>
                      <div className=''>
                        <Row className="gy-1 mb-1">
                          {/* <Col xs={12}>
                            <TextInput
                              control={control}
                              name="whereKeyOrKey"
                              required={false}
                              inLine={false}
                              label={t("Where kiểu userid='a' or created = 'b': ví dụ: userid, created; name, code")}
                              labelSize="label-medium"
                            />
                          </Col> */}
                          <Col xs={12}>
                            <GridComponent
                              key={'sort'}
                              rowKey={'rowId'}
                              dataSource={watch('tableSort')}
                              height={(windowSize?.innerHeight ?? 490) - 450}
                              editAble={true}
                              onDataChange={(x) => dataSourceChange(x, 'sort')}
                              showToolbar={false}
                              toolbarItems={toolbarBottomItems as any}
                              columns={renderColumnsSort({ watch, t, optionColumn })}
                              onCellChange={(x, y) => onCellChange(x, y, 4)}
                              commandClick={(x) => commandClick(x, (a: any) => setValue('tableSort', a))}
                              t={t}
                              allowResizing
                              format={{
                                decimalSeparator: configNumber.decimalSeparatorDisplay,
                                thousandSeparator: configNumber.thousandSeparatorDisplay,
                                decimalScale: typeDecimal('quantity')
                              }}
                              showEmptyText={false}
                            />
                          </Col>
                        </Row>
                      </div>
                    </TabPane>
                    <TabPane tabId={2} hidden={true}>
                      {/* <div className='mt-1'>
                        <GridComponent
                          key={'table'}
                          dataSource={watch('table')}
                          height={(windowSize?.innerHeight ?? 490) - 400}
                          editAble={true}
                          onDataChange={(x) => setValue('table', x)}
                          showToolbar={false}
                          toolbarItems={toolbarBottomItems as any}
                          columns={renderColumnsTable({
                            optionTable: watch('optionTable'),
                            t
                          })}
                          commandClick={(x) => commandClick(x, (a: any) => setValue('table', a))}
                          onCellChange={(x, y) => onCellChange(x, y, 2)}
                          t={t}
                          allowResizing
                          format={{
                            decimalSeparator: configNumber.decimalSeparatorDisplay,
                            thousandSeparator: configNumber.thousandSeparatorDisplay,
                            decimalScale: typeDecimal('quantity')
                          }}
                          showEmptyText={false}
                        />
                      </div> */}
                    </TabPane>
                    <TabPane tabId={3} hidden={!watch('isGroup') && !watch('isTree')}>
                      {watch('isGroup') && <div className=''>
                        <Row className="gy-1 mb-1">
                          <Col lg={2} md={4} xs={12}>
                            <CheckboxInput
                              control={control}
                              name='isGroupClient'
                              reverse={true}
                              inLine={false}
                              label={t('Gộp client')}
                              labelSize="label-medium"
                            />
                          </Col>
                          <Col lg={2} md={4} xs={12}>
                            <CheckboxInput
                              control={control}
                              name='hiddenColumnGroup'
                              reverse={true}
                              inLine={false}
                              label={t('Ẩn cột gộp')}
                              labelSize="label-medium"
                            />
                          </Col>
                          <Col lg={2} md={4} xs={12}>
                            <CheckboxInput
                              control={control}
                              name='showGroupIcon'
                              reverse={true}
                              inLine={false}
                              label={t('Show Group Icon')}
                              labelSize="label-medium"
                            />
                          </Col>
                        </Row>
                        <GridComponent
                          key={'tableGroup'}
                          dataSource={watch('tableGroup')}
                          height={(windowSize?.innerHeight ?? 490) - 490}
                          editAble={true}
                          onDataChange={(x) => setValue('tableGroup', x)}
                          showToolbar={false}
                          toolbarItems={toolbarBottomItems as any}
                          columns={renderColumnsTableGroup({
                            optionTable: watch('detail').filter((a) => a.isActive && !a.isHidden && !isStringNullOrEmpty(a.tblFrom) && !isStringNullOrEmpty(a.colOriginal)).sort((a, b) => a.sortOrder - b.sortOrder).map(a => ({ ...a, label: t(a.title) })),
                            t
                          })}
                          commandClick={(x) => commandClick(x, (a: any) => setValue('tableGroup', a))}
                          onCellChange={(x, y) => onCellChange(x, y, 3)}
                          t={t}
                          allowResizing
                          format={{
                            decimalSeparator: configNumber.decimalSeparatorDisplay,
                            thousandSeparator: configNumber.thousandSeparatorDisplay,
                            decimalScale: typeDecimal('quantity')
                          }}
                          showEmptyText={false}
                        />
                      </div>}
                      {watch('isTree') && <div className=''>
                        <Row className="gy-1 mb-1">
                          <Col lg={2} md={4} xs={12}>
                            <CheckboxInput
                              control={control}
                              name='tree_isGetParent'
                              reverse={true}
                              inLine={false}
                              label={t('Lấy dữ liệu từng cấp')}
                              labelSize="label-medium"
                              callback={(val: any) => {
                                if (val && getValues('isGroup')) {
                                  setValue('isGroup', false)
                                }
                              }}
                            />
                          </Col>
                          <Col lg={2} md={4} xs={12}>
                            <TextInput
                              control={control}
                              name="parentIdDefault"
                              inLine={false}
                              disabled={disablePrintIdDefault}
                              label={t("Parent Id Default")}
                              labelSize="label-medium"
                            />
                          </Col>
                          <Col lg={2} md={4} xs={12}>
                            <CheckboxInput
                              control={control}
                              name='parentIdDefaultIsNull'
                              reverse={true}
                              inLine={false}
                              label={t('Parent Id Default Null')}
                              labelSize="label-medium"
                              callback={(val: any) => {
                                setdisablePrintIdDefault(val)
                                if (val) {
                                  setValue('parentIdDefault', undefined)
                                }
                              }}
                            />
                          </Col>
                        </Row>
                      </div>}
                    </TabPane>
                  </TabContent>
                </div>
              </section>
              <MoreChild
                data={selectedDetail}
                setValueParent={setValue as any}
                getValueParent={getValues as any}
                t={t}
                handleModal={handleOpenMore}
                openModal={openMore}
                windowSize={windowSize}
              />
            </Fragment>}
          </ModalBody>
        </Scrollbars>
        <div
          className="d-flex justify-content-end p-1"
          style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}
        >
          {renderFooterButtons()}
        </div>
      </Form>
    </Modal>
  )

}

export default ModalComponentSetView