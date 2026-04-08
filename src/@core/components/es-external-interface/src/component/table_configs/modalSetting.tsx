import { useForm, UseFormGetValues, UseFormSetValue } from "react-hook-form"
import { Button, Col, Form, Modal, ModalBody, Row, TabContent, TabPane } from "reactstrap"
import { yupResolver } from "@hookform/resolvers/yup"
import { useTranslation } from "react-i18next"
import * as yup from "yup"
import React, { Fragment, useEffect, useState } from "react"
import { TabComponent, TabItemDirective, TabItemsDirective } from '@syncfusion/ej2-react-navigations'
import Scrollbars from "react-custom-scrollbars-2"
import { GridComponent } from "es-grid-template"
import { CellChangeArgs } from "es-grid-template/lib/grid-component/type"
import { apiGetDataView } from "../../ultility/request"
import { configNumber, connectString, findItem, flattenTree, generateUUID, getCurrentOrganizationId, isNullOrUndefined, isObjEmpty, isStringNullOrEmpty, loginId, lowercaseFirstLetter, renderResponse, typeDecimal } from "../../func"
import SelectTableBox from "../../libs/select-table"
import { Settings } from "becoxy-icons"
import { renderColumns, renderColumnsSort, renderColumnsTable, renderColumnsTableGroup, RowI } from "../ExternalInterface/columns"
import api from "../../ultility/api"
import { notificationError, notificationSuccess } from "../../libs/notifications"
import ModalHeader from "../../libs/modal-header"
import TextInput from "../../libs/input-text"
import CheckboxInput from "../../libs/input-checkbox"
import NumericInputCustom from "../../libs/numeric-input"

export interface IDataView {
  createdBy?: string
  id?: string
  organizationId?: string
  parentId?: string
  oldViewId?: string
  viewId?: string
  viewName?: string
  subSystem?: string
  storeProcedure?: string
  dbName?: string
  parentView?: string
  continue?: boolean
  detail: any[]
  table: any[]
  optionTable: any[]
  optionTemplate: any[]
  tableGroup: any[]
  tableSort: any[]
  isTree: boolean
  parentIdDefaultIsNull?: boolean
  parentIdDefault?: string
  tree_isGetParent?: boolean
  isGroup: boolean
  isGroupClient?: boolean
  hiddenColumnGroup?: boolean
  showGroupIcon?: boolean
  disablePrint?: boolean
  disableExcelList?: boolean
  displayChildSidebar?: boolean
  showSum?: boolean
  showSumTotal?: boolean
  showView?: boolean
  groupData: string
  more: string
  product?: string
  breakText?: string
  whereKeyOrKey?: string
}
const ModalComponentSetting = (props: {
  getOption: any
  useConfig: any
  typeModal: any
  openModalOrder: any
  handleModalOrder: any
  windowSize: any
  viewId: string
  optionSchema: any[]
  checkInit: number
  setCheckInit: any
}) => {
  const { t } = useTranslation()
  const {
    useConfig,
    getOption,
    typeModal,
    openModalOrder,
    handleModalOrder,
    windowSize,
    viewId, optionSchema, checkInit, setCheckInit
  } = props

  const { configOption, getConfigOptionApi } = useConfig()
  const optionTree = getOption({ name: 'OPTION_CHA_CON' })
  const optionFreeze = getOption({ name: 'OPTION_FREEZE' })
  const optionType = getOption({ name: 'TABLE_TYPE' })
  const optionTypeTemplate = getOption({ name: 'LOAI_TEMPLATE_COLUMN' })
  const optionTextAlign = getOption({ name: 'OPTION_TEXTALIGN' })
  const [activeTab, setActiveTab] = useState<number>(0)
  const [optionColumn, setOptionColumn] = useState<any>({})
  const [optionMenu, setOptionMenu] = useState<any[]>([])
  const [optionProduct, setOptionProduct] = useState<any[]>([])
  const [selectedDetail, setSelectedDetail] = useState<any>({})
  const [disablePrintIdDefault, setdisablePrintIdDefault] = useState(true)
  const [openMore, setOpenMore] = useState(false)
  const handleOpenMore = () => {
    setOpenMore(!openMore)
  }
  const defaultValuesDetail: any = {
    type: 'string',
    isFilterOr: false,
    isSearchKeyword: false,
    isHidden: false,
    width: 150,
    isActive: 1
  }

  const defaultValues: IDataView = {
    id: generateUUID(),
    viewId: "",
    detail: [],
    optionTemplate: [],
    optionTable: [],
    table: [],
    tableGroup: [],
    tableSort: [],
    isGroup: false,
    isTree: false,
    parentIdDefaultIsNull: true,
    showGroupIcon: true,
    showSumTotal: true,
    showSum: false,
    showView: false,
    groupData: "{}",
    more: '{}'
  }
  const formSchema = yup.object().shape({
    viewId: yup
      .string()
      .required(t(`${t("Mã chức năng")} ${t("isRequired")}`)),
    viewName: yup
      .string()
      .required(t(`${t("Tên chức năng")} ${t("isRequired")}`))

  })

  const {
    control,
    handleSubmit,
    clearErrors,
    setValue,
    getValues,
    reset,
    watch,
    formState: { errors }
  } = useForm<IDataView>({
    defaultValues,
    mode: "onChange",
    resolver: yupResolver(formSchema)
  })

  const headerColumns = renderColumns({
    t,
    typeModal,
    watch,
    optionFreeze,
    optionType,
    optionTypeTemplate,
    optionTree,
    optionColumn,
    optionTextAlign,
    allScreen: optionMenu,
    isParent: true
  })

  const toolbarBottomItems: any[] = [
    { key: 'ADD', label: 'Thêm 1 hàng', align: 'left', position: 'Bottom' },
    { key: 'INSERT_BEFORE', label: 'Insert item before', align: 'left', position: 'Bottom' },
    { key: 'INSERT_AFTER', label: 'Insert item after', align: 'left', position: 'Bottom' },
    { key: 'DUPLICATE', label: 'Duplicate', align: 'left', position: 'Bottom' },
    { key: 'DELETE', label: 'Xóa hết hàng', align: 'left', position: 'Bottom' }
  ]

  const commandClick = (val: any, setData: any) => {
    if (val.id === 'DELETE') {
      setData(val.rows)
    }
    if (val.id === 'MORE') {
      setSelectedDetail({ ...val.rowData, index: val.index })
      handleOpenMore()
    }
  }
  const handleFormOpened = () => {
    api.configApi.getSystemOption({ stateId: 'GetMasterProduct' })
      .then((rs: any) => {
        setOptionProduct(JSON.parse(rs?.[0]?.text ?? '[]'))
      }
      )
    setValue('optionTemplate', configOption?.map((a: any) => ({ value: a.name, label: a.name })))
    if (typeModal !== 'Add') {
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
          note: 'Lấy thông tin View'
        }
        )
        const detail = renderResponse(x)

        setValue('detail', detail?.map((a: any) => {
          a.orderBy = a?.isOrderBy === true ? 'Asc' : a?.isOrderByDesc === true ? 'Desc' : undefined
          a.rowId = a.id
          return a
        }))

        const q1 = [{ keyCode: 'viewId', key: 'viewId', ope: '==', value: viewId, predicate: ';' }]
        const x1 = await apiGetDataView({
          ParaJson: JSON.stringify({
            Filter: JSON.stringify(q1),
            Order: '',
            PageNumber: 1,
            PageSize: 200,
            ViewId: 'sys_table_config_viewId',
            StateId: 'sys_table_config_viewId'
          })
        })
        const _ = renderResponse(x1)?.[0]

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
          setValue('oldViewId', _?.viewId)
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
        }
      }
      render()
    }

    getConfigOptionApi({ stateId: 'GetDB' }).unwrap().then((rs: any) => {
      const _: any[] = JSON.parse(rs?.[0]?.text ?? '[]')?.map((a: any) => ({ ...a, value: `${a.SchemaName}.${a.TableName}`, label: `${a.SchemaName}.${a.TableName}` }))
      setValue('optionTable', _)
    })
  }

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

  const handleFormClosed = () => {
    reset()
    clearErrors()
    setActiveTab(0)
  }

  const getColumn = (table: any[]) => {
    const _ = table?.map((a: any) => (a?.value ?? '')).filter(a => !isStringNullOrEmpty(a))
    if (_.length > 0) {
      getConfigOptionApi({ stateId: _.join() }).unwrap().then((rs: any) => {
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
  const dataSourceChange = (props: any, type?: string) => {
    if (type === 'sort') {
      setValue('tableSort', props)
      return
    }
    setValue('detail', props)
  }

  const onSubmit = (data: IDataView) => {
    if (data.isGroup && data.isTree) {
      notificationError(t('Chọn 1 trong 2 dạng hiển thị là Tree hoặc Gộp'))
      return
    }
    const updatedDataDetail = data?.detail?.map((x: any) => {
      x.viewId = data.viewId
      x.id = typeModal === 'Add' ? (x.rowId ? x.rowId : (x.Id === '' ? x.rowId : '')) : x.rowId
      x.sortOrder = x.sortOrder ?? 0
      x.isOrderBy = x?.orderBy === 'Asc'
      x.isOrderByDesc = x?.orderBy === 'Desc'
      x.tblAlias = findItem(data.table, 'value', x?.tblFrom)?.alias ?? undefined
      x.leftJoin = findItem(data.table, 'value', x?.tblFrom)?.join ?? ''
      return x
    })

    const obj: IDataView = {
      oldViewId: data.oldViewId,
      viewId: data.viewId,
      detail: [],
      optionTable: [],
      optionTemplate: [],
      table: [],
      tableGroup: [],
      tableSort: [],
      createdBy: loginId ?? '',
      dbName: JSON.stringify(data.table),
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
      storeProcedure: data.storeProcedure,
      viewName: data.viewName,
      parentView: data.viewId,
      subSystem: data.subSystem,
      id: data.id,
      parentIdDefaultIsNull: true,
      isTree: false,
      isGroup: false,
      organizationId: getCurrentOrganizationId()
    }

    setCheckInit(0)
    api.configApi.tableconfigAddEditDelete({
      Action: typeModal,
      JData: JSON.stringify(obj),
      JDetail: JSON.stringify(updatedDataDetail)
    }).then((rs) => {
      if (rs.errors === "") {
        if (!data.continue) {
          handleFormClosed()
          handleModalOrder()
        }
        if (typeModal === 'Add') {
          notificationSuccess(t('addSuccess'))
        } else {
          notificationSuccess(t('editSuccess'))
        }
        setCheckInit(1)
      } else {
        setCheckInit(2)
        notificationError(t(rs.errors))
      }
    }).catch(() => {
      setCheckInit(2)
      notificationError(typeModal === 'Add' ? t('addFailed') : t('editFailed'))
    })
  }
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <div onClick={() => setValue('continue', true)}>
          <Button
            disabled={checkInit === 0}
            hidden={typeModal === 'View'}
            color="primary"
            className="update-btn update-todo-item me-1"
          >
            {t("Apply")}
          </Button>
        </div>
        <div onClick={() => setValue('continue', false)}>
          <Button
            disabled={checkInit === 0}
            hidden={typeModal === 'View'}
            color="primary"
            className="update-btn update-todo-item me-1"
          >
            {t("Save")}
          </Button>
        </div>
        <Button color="secondary" onClick={handleModalOrder} outline>
          {t("Close")}
        </Button>
      </Fragment>
    )
  }

  return <Fragment>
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
        <ModalHeader icon={<Settings fontSize={17} className="me-1" />} handleModal={handleModalOrder} title='Quản lý bảng' />
        <Scrollbars
          autoHeight
          autoHeightMin={(windowSize?.innerHeight ?? 200) - 107}
          autoHeightMax={(windowSize?.innerHeight ?? 200) - 107}>
          <ModalBody>
            <section>
              <div className="box form-box__border mb-1">
                <h5 className="m-0 form-box__border--title">
                  {t("Thông tin chung")}
                </h5>
                <Row className="gy-1 mb-1">
                  <Col lg={2} md={4} xs={12}>
                    <TextInput
                      control={control}
                      name="viewId"
                      required={true}
                      inLine={false}
                      label={t("Mã chức năng")}
                      labelSize="label-medium"
                      errors={errors.viewId}
                    />
                  </Col>
                  <Col lg={2} md={4} xs={12}>
                    <TextInput
                      control={control}
                      name="viewName"
                      required={true}
                      inLine={false}
                      label={t("Tên chức năng")}
                      labelSize="label-medium"
                      errors={errors.viewName}
                    />
                  </Col>
                  <Col lg={2} md={4} xs={12}>
                    <SelectTableBox
                      control={control}
                      name="subSystem"
                      options={optionSchema}
                      required={false}
                      inLine={false}
                      isClearable
                      label={t("Phân hệ")}
                      labelSize="label-medium"
                    />
                  </Col>
                  <Col lg={2} md={4} xs={12}>
                    <SelectTableBox
                      control={control}
                      name="product"
                      options={optionProduct}
                      fieldLabel="code"
                      fieldValue="code"
                      required={false}
                      inLine={false}
                      label={t("Product")}
                      labelSize="label-medium"
                    />
                  </Col>
                  <Col lg={4} md={4} xs={12}>
                    <TextInput
                      control={control}
                      name="storeProcedure"
                      required={false}
                      inLine={false}
                      disabled={typeModal === 'View'}
                      label={t("Store Procedure lấy dữ liệu")}
                      labelSize="label-medium"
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
                      name='isGroup'
                      reverse={true}
                      inLine={false}
                      label={t('Show as aggregate')}
                      labelSize="label-medium"
                      disabled={typeModal === 'View'}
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
                      disabled={typeModal === 'View'}
                      callback={(val: any) => {
                        if (val && getValues('isGroup')) {
                          setValue('isGroup', false)
                        }
                      }}
                    />
                  </Col>
                  <Col lg={2} md={4} xs={12}>
                    <CheckboxInput
                      control={control}
                      name='displayChildSidebar'
                      reverse={true}
                      inLine={false}
                      label={t('Hiển thị Sidebar chi tiết')}
                      labelSize="label-medium"
                      disabled={typeModal === 'View'}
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
                      disabled={typeModal === 'View'}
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
                      disabled={typeModal === 'View'}
                    />
                  </Col>}
                  <Col lg={2} md={4} xs={12}>
                    <CheckboxInput
                      control={control}
                      name='showView'
                      reverse={true}
                      inLine={false}
                      label={t('Quản lý View')}
                      labelSize="label-medium"
                      disabled={typeModal === 'View'}
                    />
                  </Col>
                </Row>
              </div>
            </section>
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
                  <TabItemDirective headerText={connectString(t, ['List', 'Table'])} />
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
                        defaultValue={defaultValuesDetail}
                        showToolbar={false}
                        toolbarItems={toolbarBottomItems as any}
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
                      />
                    </div>
                  </TabPane>
                  <TabPane tabId={1}>
                    <div className=''>
                      <Row className="gy-1 mb-1">
                        <Col xs={12}>
                          <TextInput
                            control={control}
                            name="whereKeyOrKey"
                            required={false}
                            inLine={false}
                            disabled={typeModal === 'View'}
                            label={t("Where kiểu userid='a' or created = 'b': ví dụ: userid, created; name, code")}
                            labelSize="label-medium"
                          />
                        </Col>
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
                  <TabPane tabId={2}>
                    <div className='mt-1'>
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
                    </div>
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
                            disabled={typeModal === 'View'}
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
                            disabled={typeModal === 'View'}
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
                            disabled={typeModal === 'View'}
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
                            disabled={typeModal === 'View'}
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
                            disabled={typeModal === 'View'}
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
    <MoreChild
      data={selectedDetail}
      setValueParent={setValue}
      getValueParent={getValues}
      t={t}
      handleModal={handleOpenMore}
      openModal={openMore}
      windowSize={windowSize}
    />
  </Fragment>
}
export const MoreChild = ({ t, handleModal, openModal, data, getValueParent, setValueParent, windowSize }: {
  t: any
  data: RowI
  windowSize: any
  setValueParent: UseFormSetValue<IDataView>
  getValueParent: UseFormGetValues<IDataView>
  handleModal: any
  openModal: boolean
}) => {
  const {
    control,
    watch,
    handleSubmit,
    setValue,
    reset
  } = useForm<RowI>({
    mode: "onChange"
  })
  const _handleModal = () => {
    handleModal()
  }
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button
          color="primary"
          className="update-btn update-todo-item me-1"
        >
          {t("Apply")}
        </Button>
        <Button color="secondary" onClick={_handleModal} outline>
          {t("Close")}
        </Button>
      </Fragment>
    )
  }
  const listMore: any[] = [
    'heightPicture',
    'widthPicture'
  ]
  const handleFormOpened = () => {
    if (!isObjEmpty(data)) {
      setValue('index', data.index)
      setValue('colVirtual', data.colVirtual)
      setValue('typeDecimal', data.typeDecimal)
      const more = JSON.parse(isStringNullOrEmpty(data.more) ? '{}' : data.more ?? '{}')
      listMore.forEach(a => {
        setValue(a, more?.[a])
      })
    }
  }
  const handleFormClosed = () => {
    reset()
  }
  const onSubmit = (dataSub: RowI) => {
    const obj: any = {}
    listMore.forEach(a => {
      obj[a] = dataSub[a as keyof RowI]
    })
    const o = getValueParent('detail')
    o[dataSub.index ?? 0].more = JSON.stringify(obj)
    setValueParent('detail', o)
    _handleModal()
  }

  return <Modal
    isOpen={openModal}
    toggle={_handleModal}
    className='modal-dialog-centered modal-lg'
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
      <ModalHeader icon={<Settings fontSize={17} className="me-1" />} handleModal={_handleModal} title='Mở rộng' />
      <Scrollbars
        autoHeight
        autoHeightMin={windowSize?.innerHeight - 200}
        autoHeightMax={windowSize?.innerHeight - 200}>
        <ModalBody>
          <Row className="gy-1 mb-1">
            {watch('typeDecimal') === 'picture' && <Fragment>
              <Col lg={2} md={4} xs={12}>
                <NumericInputCustom
                  control={control}
                  name="widthPicture"
                  inLine={false}
                  label={t("Chiều rộng ảnh")}
                  decimalScale={typeDecimal('quantity')}
                  labelSize="label-medium"
                />
              </Col>
              <Col lg={2} md={4} xs={12}>
                <NumericInputCustom
                  control={control}
                  name="heightPicture"
                  inLine={false}
                  label={t("Chiều cao ảnh")}
                  decimalScale={typeDecimal('quantity')}
                  labelSize="label-medium"
                />
              </Col>
            </Fragment>}
          </Row>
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
}
export default ModalComponentSetting