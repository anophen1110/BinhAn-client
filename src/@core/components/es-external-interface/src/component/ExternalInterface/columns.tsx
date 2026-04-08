/* eslint-disable no-unused-vars */
import { MoreVertical, Trash2 } from "becoxy-icons"
import { ColumnTable } from "es-grid-template"
import { Input } from "reactstrap"
import React from "react"
import { isStringNullOrEmpty, typeDecimal } from "../../func"

export const renderColumns = ({
  optionFreeze, optionType, watch, optionTree, optionTypeTemplate, typeModal, t, optionColumn, allScreen, optionTextAlign, isParent
}: {
  allScreen: any[],
  optionColumn: any,
  optionFreeze: any[],
  optionType: any[]
  watch: any,
  optionTree: any[],
  optionTextAlign: any[],
  optionTypeTemplate: any[]
  typeModal: string
  t: any
  isParent: boolean
}) => {
  const commandList: any[] = [{ id: 'MORE', title: '', icon: <MoreVertical fontSize={16} />, tooltip: t("Extend") }]
  if (isParent) {
    commandList.unshift({ id: 'DELETE', title: '', icon: <Trash2 fontSize={16} />, tooltip: t("Delete") })
  }
  const headerColumns: ColumnTable<RowI>[] = [
    {
      field: '#',
      headerText: 'STT',
      textAlign: 'center',
      width: 50,
      minWidth: 50,
      maxWidth: 50,
      fixedType: 'left'
    },
    {
      field: 'tblFrom',
      editType: 'selectTable',
      headerText: 'Table data name',
      editEnable:  true,
      visible: isParent,
      isClearable: true,
      editSelectSettings: {
        options: watch('table'),
        columns: columnsSelectTable,
        menuWidth: 1000,
        fieldKey: "value",
        inputKey: "label"
      },
      width: 200,
      minWidth: 150,
      maxWidth: 400,
      fixedType: 'left'
    },
    {
      field: 'colOriginal',
      editType: 'selectTable',
      headerText: 'Data field name',
      editEnable: true,
      visible: isParent,
      isClearable: true,
      editSelectSettings: {
        options: (a: any) => optionColumn[(a.tblFrom ?? '').toLowerCase()],
        columns: columnsSelectColumn,
        menuWidth: 1000,
        fieldKey: "ColumnName",
        inputKey: "ColumnName",
        searchTextAsValue: true
      },
      width: 200,
      minWidth: 150,
      maxWidth: 400,
      fixedType: 'left'
    },
    {
      field: 'colVirtual',
      editType: 'text',
      headerText: 'Field name',
      editEnable: true,
      visible: isParent,
      width: 200,
      minWidth: 150,
      maxWidth: 400,
      fixedType: 'left'
    },
    {
      field: 'title',
      editType: 'text',
      headerText: 'Header',
      editEnable: true,
      visible: true,
      width: 200,
      minWidth: 150,
      maxWidth: 400,
      fixedType: 'left'
    },
    {
      field: 'description',
      editType: 'text',
      headerText: 'Header tooltip',
      editEnable: true,
      visible: isParent,
      width: 200,
      minWidth: 150,
      maxWidth: 400
    },
    {
      field: 'sortOrder',
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: 0
      },
      headerText: 'Arrange order',
      textAlign: 'right',
      editEnable: true,
      visible: true,
      width: 120,
      minWidth: 120,
      maxWidth: 120,
      fixedType: 'left'
    },
    {
      field: 'type',
      editType: 'select',
      headerText: 'Column type',
      editEnable: true,
      visible: isParent,
      width: 120,
      minWidth: 120,
      maxWidth: 120,
      isClearable: true,
      editSelectSettings: {
        options: optionType
      }
    },
    {
      field: 'isFilterOr',
      headerText: 'Allows searching for multiple values',
      type: 'checkbox',
      editType: 'checkbox',
      textAlign: "center",
      visible: isParent,
      editEnable: true,
      template: (item) => {
        return <Input
          className='form-check-input'
          type='checkbox'
          disabled={true}
          checked={item.rowData.isFilterOr}
          value={item.rowData.isFilterOr}
        />
      },
      width: 120,
      minWidth: 120
    },
    {
      field: 'isSearchKeyword',
      headerText: 'Search using the search bar',
      type: 'checkbox',
      editType: 'checkbox',
      textAlign: "center",
      editEnable: true,
      template: (item) => {
        return <Input
          className='form-check-input'
          type='checkbox'
          disabled={true}
          checked={item.rowData.isSearchKeyword}
          value={item.rowData.isSearchKeyword}
        />
      },
      width: 120,
      minWidth: 120
    },
    {
      field: 'minWidth',
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('quantity')
      },
      headerText: 'Min width column',
      textAlign: 'right',
      editEnable: true,
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    {
      field: 'maxWidth',
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('quantity')
      },
      headerText: 'Max width column',
      textAlign: 'right',
      editEnable: true,
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    {
      field: 'width',
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('quantity')
      },
      headerText: 'Column width',
      textAlign: 'right',
      editEnable: true,
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    {
      field: 'isHidden',
      headerText: 'Hide column in list',
      type: 'checkbox',
      editType: 'checkbox',
      textAlign: "center",
      editEnable: true,
      template: (item) => {
        return <Input
          className='form-check-input'
          type='checkbox'
          disabled={true}
          checked={item.rowData.isHidden}
          value={item.rowData.isHidden}
        />
      },
      width: 120,
      minWidth: 120
    },
    {
      field: 'textAlign',
      editType: 'select',
      headerText: 'Text align',
      editSelectSettings: {
        options: optionTextAlign
      },
      isClearable: true,
      editEnable: true,
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    {
      field: 'typeDecimal',
      editType: 'select',
      headerText: 'Template type',
      visible: isParent,
      isClearable: true,
      editSelectSettings: {
        options: optionTypeTemplate,
        menuWidth: 300
      },
      template: (e) => {
        return e.value === 'link' ? <div title={'Cột tên Field liên kết là Id phiếu, Tên Option là màn hình sẽ mở lên khi click vào link'}>{e.value}</div> : e.value
      },
      editEnable: true,
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    {
      field: 'colTemplate',
      editType: 'select',
      headerText: 'Linked field name',
      visible: isParent,
      isClearable: true,
      editSelectSettings: {
        options: watch('detail')?.map((a: any) => ({ value: a.colVirtual, label: a.colVirtual })),
        menuWidth: 300
      },
      editEnable: true,
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    {
      field: 'optionTemplate',
      editType: 'select',
      visible: isParent,
      isClearable: true,
      editSelectSettings: {
        options: (props) => {
          return props.typeDecimal === 'link' ? allScreen : watch('optionTemplate')
        },
        menuWidth: 300
      },
      headerText: 'Option name',
      editEnable: true,
      width: 200,
      minWidth: 150,
      maxWidth: 400
    },
    {
      field: 'isSumary',
      headerText: 'Hide total column',
      type: 'checkbox',
      editType: 'checkbox',
      textAlign: "center",
      editEnable: true,
      template: (item) => {
        return <Input
          className='form-check-input'
          type='checkbox'
          disabled={true}
          checked={item.rowData.isSumary}
          value={item.rowData.isSumary}
        />
      },
      width: 120,
      minWidth: 120
    },
    {
      field: 'freeze',
      editType: 'select',
      isClearable: true,
      headerText: 'Freeze direction',
      editSelectSettings: {
        options: optionFreeze
      },
      editEnable: true,
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    {
      field: 'isActive',
      headerText: 'Use to create column',
      type: 'checkbox',
      editType: 'checkbox',
      textAlign: "center",
      editEnable: true,
      template: (item) => {
        return <Input
          className='form-check-input'
          type='checkbox'
          disabled={true}
          checked={item.rowData.isActive}
          value={item.rowData.isActive}
        />
      },
      width: 120,
      minWidth: 120
    },
    {
      field: 'colMerge',
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('quantity')
      },
      headerText: 'Column merge',
      textAlign: 'right',
      editEnable: true,
      visible: isParent,
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    {
      field: 'rowMerge',
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('quantity')
      },
      headerText: 'Row merge',
      textAlign: 'right',
      editEnable: true,
      visible: isParent,
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    {
      field: 'tree',
      editType: 'select',
      isClearable: true,
      headerText: 'Create data tree',
      editSelectSettings: {
        options: optionTree
      },
      template: (props) => optionTree?.find(a => a.value === props.rowData.tree)?.label,
      editEnable: true,
      visible: isParent,
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    //Xóa
    {
      field: 'command',
      visible: typeModal !== 'View',
      textAlign: "center",
      commandItems: commandList,
      fixedType: 'right',
      width: 80,
      minWidth: 80,
      maxWidth: 80
    }
  ]
  return headerColumns
}
export const renderColumnsSort = ({
  watch, t
}: {
  watch: any
  optionColumn: any
  t: (key: string) => string
}) => {
  const commandList: any = [{ id: 'DELETE', title: '', icon: <Trash2 fontSize={16} />, tooltip: t("Delete") }]
  const list = watch('detail')?.filter((a:any) => isStringNullOrEmpty(a?.optionTemplate) || a.TypeDecimal === 'link')?.map((a: any) => ({ 
    value: a.colOriginal, 
    label: [a.tblFrom, a.colOriginal].filter(a => !isStringNullOrEmpty(a)).join('.'),
    tblFrom: a.tblFrom,
    colVirtual: a.colVirtual,
    tblAlias: a.tblAlias
  }))
  const headerColumns: ColumnTable<RowI>[] = [
    {
      field: '#',
      headerText: 'STT',
      textAlign: 'center',
      width: 50,
      minWidth: 50,
      maxWidth: 50,
      fixedType: 'left'
    },
    {
      field: 'tblFrom',
      editType: 'text',
      headerText: 'Tên bảng dữ liệu',
      editEnable: false,
      visible: true,
      width: 200,
      minWidth: 150,
      maxWidth: 400
    },
    {
      field: 'colOriginal',
      editType: 'select',
      headerText: 'Tên trường dữ liệu',
      editEnable: true,
      visible: true,
      isClearable: true,
      editSelectSettings: {
        options: list,
        fieldLabel: 'label'
      },
      width: 200,
      minWidth: 150,
      maxWidth: 400,
      fixedType: 'left'
    },
    {
      field: 'colVirtual',
      editType: 'text',
      headerText: 'Tên Field',
      editEnable: false,
      visible: true,
      width: 200,
      minWidth: 150,
      maxWidth: 400,
      fixedType: 'left'
    },
    {
      field: 'orderBy',
      editType: 'select',
      isClearable: true,
      headerText: 'Sắp xếp',
      editSelectSettings: {
        options: [{ value: 'Asc', label: 'Asc' }, { value: 'Desc', label: 'Desc' }]
      },
      editEnable: true,
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 150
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
  ]
  return headerColumns
}
const columnsSelectColumn: any[] = [
  { field: 'ColumnName', headerText: 'TableName', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 160, minWidth: 160 },
  { field: 'TableName', headerText: 'TableName', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 160, minWidth: 160 },
  { field: 'SchemaName', headerText: 'SchemaName', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 160, minWidth: 160 },
  { field: 'Description', headerText: 'Description', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 160, minWidth: 160 }
]
const columnsSelectTable: any[] = [
  { field: 'value', headerText: 'TableName', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 160, minWidth: 160 },
  { field: 'alias', headerText: 'Alias', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 160, minWidth: 160 }
]
export const renderColumnsTable = ({
  optionTable,
  t
}: {
  optionTable: any[],
  t: any
}) => {
  const commandList: any = [{ id: 'DELETE', title: '', icon: <Trash2 fontSize={16} />, tooltip: t("Delete") }]

  const headerColumns: ColumnTable<any>[] = [
    {
      field: '#',
      headerText: 'STT',
      textAlign: 'center',
      width: 50,
      minWidth: 50,
      maxWidth: 50,
      fixedType: 'left'
    },
    {
      field: 'value',
      editType: 'select',
      isClearable: true,
      headerText: 'Table',
      editSelectSettings: {
        options: optionTable
      },
      editEnable: true,
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    {
      field: 'alias',
      headerText: 'Alias',
      textAlign: 'center',
      editType: 'text',
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    {
      field: 'join',
      headerText: 'Join',
      textAlign: 'center',
      editType: 'text',
      editEnable: true,
      width: 250,
      minWidth: 150,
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
  ]
  return headerColumns
}
export const renderColumnsTableGroup = ({
  optionTable,
  t
}: {
  optionTable: any[],
  t: any
}) => {
  const commandList: any = [{ id: 'DELETE', title: '', icon: <Trash2 fontSize={16} />, tooltip: t("Delete") }]

  const headerColumns: ColumnTable<any>[] = [
    {
      field: '#',
      headerText: 'STT',
      textAlign: 'center',
      width: 50,
      minWidth: 50,
      maxWidth: 50,
      fixedType: 'left'
    },
    {
      field: 'field',
      editType: 'selectTable',
      isClearable: true,
      headerText: 'Tên trường dữ liệu',
      editSelectSettings: {
        options: optionTable,
        fieldKey: 'colVirtual',
        inputKey: 'colVirtual',
        fieldValue: 'colVirtual',
        fieldLabel: 'colVirtual',
        columns: [
          { field: 'colVirtual', headerText: 'Tên cột', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 160, minWidth: 160 },
          { field: 'title', headerText: 'Tiêu đề', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 160, minWidth: 160, template: (props) => t(props.rowData.title) }
        ]
      },
      editEnable: true,
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    {
      field: 'orderBy',
      editType: 'select',
      isClearable: true,
      headerText: 'Sắp xếp',
      editSelectSettings: {
        options: [{ value: 'Asc', label: 'Asc' }, { value: 'Desc', label: 'Desc' }]
      },
      editEnable: true,
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 150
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
  ]
  return headerColumns
}
export interface RowI {
  id?: any
  viewId?: any
  colVirtual?: any
  colOriginal?: any
  dataTypeOriginnal?: any
  tblFrom?: any
  tblAlias?: any
  leftJoin?: any
  type?: any
  title?: any
  description?: any
  isSearchKeyword?: any
  isFilterOr?: any
  sortOrder?: any
  minWidth?: any
  maxWidth?: any
  width?: any
  isHidden?: any
  textAlign?: any
  colMerge?: any
  rowMerge?: any
  isActive?: any
  colTemplate?: any
  optionTemplate?: any
  typeDecimal?: any
  freeze?: any
  isOrderBy?: any
  isOrderByDesc?: any
  tree?: any
  isSumary?: any
  value?: string
  alias?: string
  join?: string
  index?: number
  more?: string
  widthPicture?: string
  heightPicture?: string
}