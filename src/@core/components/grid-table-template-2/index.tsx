import {
  ColumnDirective,
  ColumnsDirective,
  CommandColumn,
  Filter,
  Page,
  PageSettingsModel,
  PagerComponent,
  Pager,
  PagerDropDown,
  Sort,
  GridComponent,
  Toolbar,
  ColumnChooser,
  VirtualScroll,
  Freeze,
  ContextMenu,
  Edit,
  Group,
  EditSettingsModel,
  Inject,
  ExcelExport,
  Search,
  Resize,
  Aggregate,
  AggregateColumnDirective,
  AggregateColumnsDirective,
  AggregateDirective,
  AggregatesDirective,
  LazyLoadGroup,
  SelectionSettingsModel
} from "@syncfusion/ej2-react-grids"
import moment from "moment"
Pager.Inject(PagerDropDown)
import { Fragment, useEffect, memo, useRef, useState } from "react"
import { IColumnsAggregate, ITable2 } from "@src/domain/models/ITableGrid"
import { useTranslation } from "react-i18next"
import { direction, operator, predicate } from "@src/domain/constants/constantOperator"
import {
  DropDownList,
  MultiSelect,
  CheckBoxSelection,
  DropDownTree
} from "@syncfusion/ej2-react-dropdowns"
import { DataManager } from "@syncfusion/ej2-data"
import { createElement, L10n, loadCldr, setCulture, setCurrencyCode } from '@syncfusion/ej2-base'
import { MaskedTextBox, TextBox } from "@syncfusion/ej2-inputs"
import { DatePicker, DateRangePicker } from "@syncfusion/ej2-react-calendars"
import themeConfig from "@configs/themeConfig"
import ReactInput from "@components/react-input"
import { generateUUID, isObjEmpty, numericFormatted } from "@utils/Utils"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { defaultNumericConfig } from "@src/domain/constants/constantConfigNumeric"
import { getOption } from "@src/utility/stores/getOption"

const localConfig = localStorage.getItem('configNumeric')
const config = localConfig ? JSON.parse(localConfig) : defaultNumericConfig

MultiSelect.Inject(CheckBoxSelection)

interface IFPageSize {
  pageSize: number
  name: string
}

interface IFCurrentPage {
  currentPage: number
}

interface IFCurrentPageConfig {
  currentPage: number
  newProp: IFCurrentPage
  oldProp: IFCurrentPage
  cancel: boolean
  name: string
}

const GridTableTemplate = (props: ITable2) => {
  const { t } = useTranslation()
  // let dataGrid: GridComponent | null

  const dataGrid: any = useRef(null)
  // const searchRef: any = useRef(null)

  // const layoutStore = useSelector((state: any) => state.layout)
  // const lang = layoutStore.language ? layoutStore.language : 'vi'
  const lag = window.localStorage.getItem('i18nextLng')
  const lang = lag ? lag : 'vi'

  const {
    // resource,
    idTable,
    columns,
    dataTable,
    showToolbar,
    allowFilter,
    allowSort,
    allowPaging,
    pageSize,
    totalItem,
    setCurrentPage,
    setPageSize,
    setToolbarAction,
    setCommandData,
    showContextMenu,
    contextMenuItems,
    rowHeight,
    contextMenuOpen,
    listContextShow,
    listContextHide,
    recordDoubleClick,
    allowGrouping,
    allowExcelExport,
    groupBy,
    templateGroup,
    searchTerm,
    setSearchTerm,
    queryFilter,
    setQueryFilter,
    dataSourceFilter,
    dataSelected,
    listDateRange,
    allowResizing,
    setQueryOrder,
    handleDoubleClick,
    enablePersistence,
    currentPage,
    height,
    toolbarTemplate,
    showDropArea,
    showColumnChooser,
    searchForm,
    columnsAggregate,
    rowSelected,
    typeSelect,
    handleContextMenuClick,
    selectionSettings,
    rowDataBound,
    gridLines,
    isRefreshGrid,
    hasWorkflow
  } = props

  const statusBoolean = getOption({ name: 'StatusBoolean' })
  const groupSettings: any = isNullOrUndefined(templateGroup) ? {
    columns: !groupBy || groupBy === '' ? [] : [groupBy],
    showDropArea: groupBy !== '' && showDropArea
  } : {
    columns: !groupBy || groupBy === '' ? [] : [groupBy],
    showDropArea: groupBy !== '' && showDropArea,
    captionTemplate: templateGroup
  }

  const settingsSelection: SelectionSettingsModel = {
    enableSimpleMultiRowSelection: !!(typeSelect && typeSelect === 'Multiple'),
    checkboxMode: typeSelect && typeSelect === 'Multiple' ? 'Default' : 'ResetOnRowClick',
    type: typeSelect ? typeSelect : 'Single',
    ...selectionSettings
  }

  const servicesWithToolbar = [VirtualScroll, Page, Search, Filter, Sort, Edit, CommandColumn, Freeze, ContextMenu, Toolbar, ColumnChooser, Group, LazyLoadGroup, ExcelExport, Resize, Aggregate]
  const servicesWithoutToolbar = [VirtualScroll, Page, Search, Filter, Sort, Edit, CommandColumn, Freeze, ContextMenu, ColumnChooser, Group, LazyLoadGroup, ExcelExport, Resize, Aggregate]

  const injectServices: any = showToolbar ? servicesWithToolbar : servicesWithoutToolbar

  loadCldr()
  L10n.load(require(`@public/assets/data/locales/${lang}.json`)) // load corresponding culture text
  useEffect(() => {
    loadCldr(
      require(`@src/assets/cldr-data/main/${lang}/ca-gregorian.json`),
      require(`@src/assets/cldr-data/main/${lang}/numbers.json`),
      require(`@src/assets/cldr-data/main/${lang}/timeZoneNames.json`),
      require("@src/assets/supplemental/numberingSystems.json")
      // require(`cldr-data/main/${lang}/currencies.json`),
    )
    // L10n.load(require(`@src/assets/data/locales/${lang}.json`)) // load corresponding culture text
    dataGrid.locale = lang ? lang : 'vi' // need to change the locale dynamically for grid
    // L10n.load(require('@syncfusion/ej2-locale/src/vi.json')) // load corresponding culture text
    setCulture(lang) // Change the Grid culture
    setCurrencyCode('VND')// Change the currency code
  }, [lang])

  const [rowIndex, setRowIndex] = useState<number | null>(null)

  useEffect(() => {
    if (dataGrid && dataSelected?.length === 0) {
      dataGrid.current?.clearSelection()
    }
    if (typeSelect === 'Single') {
      if (!isObjEmpty(dataSelected)) {
        setRowIndex(dataSelected?.index)
      } else {
        setRowIndex(null)
      }
    }
  }, [dataSelected])

  useEffect(() => {
    if (isRefreshGrid === true) {
      clearFilterAndSort()
    }
  }, [isRefreshGrid])

  useEffect(() => {
    if (!isNullOrUndefined(rowIndex) && typeSelect === 'Single') {
      dataGrid.current?.selectRow(rowIndex)
    }
  }, [rowIndex])

  useEffect(() => {
    if (dataGrid) {
      if (listContextShow?.type === 'SHOW') {
        dataGrid?.current.contextMenuModule?.contextMenu.showItems(listContextShow.list, true)
      }
      if (listContextHide?.type === 'HIDE') {
        dataGrid?.current.contextMenuModule?.contextMenu.hideItems(listContextHide.list, true)
      }
    }
  }, [listContextShow, listContextHide])

  // const captionTemplates = (props: any) => {
  //   return props.items[0][groupBy ? groupBy : ""]
  // }

  const pageOptions: PageSettingsModel = {
    currentPage: currentPage ? currentPage : 1,
    pageSize,
    pageSizes: true
  }

  // const handleBlur = (val: any) => {
  //   setSearchTerm(val.target.value)
  //   setCurrentPage(1)
  // }

  const handleKeyPress = (val: any) => {
    if (val.key === 'Enter') {
      setSearchTerm((val.target.value ?? '').trim())
      if (setCurrentPage) {
        setCurrentPage(1)
      }
    }
  }

  const handelClear = (val: any) => {
    setSearchTerm(val)
    if (setCurrentPage) {
      setCurrentPage(1)
    }
  }

  const searchTemplate = () => {

    return (
      <Fragment>
        <ReactInput
          id={`grid-template-table-2-${idTable ?? generateUUID()}`}
          style={{ width: '230px' }}
          value={searchTerm}
          setSearchTerm={setSearchTerm}
          placeholder={t('Search')}
          onKeyPress={handleKeyPress}
          handelClear={handelClear}
        />
      </Fragment>
    )


  }

  const defaultToolbarOption: any[] = searchForm !== false ? [{ template: searchTemplate }] : []
  let toolbarOption: any[] = []
  if (toolbarTemplate) {
    toolbarOption = [...defaultToolbarOption, ...toolbarTemplate]
  } else {
    toolbarOption = [...defaultToolbarOption]
  }

  if (showColumnChooser !== false) {
    toolbarOption.push('ColumnChooser')
  }

  const searchOptions = {
    ignoreCase: true,
    ignoreAccent: true
  }

  const filterOptions: any = { type: "Menu" }

  const editOptions: EditSettingsModel = {
    allowAdding: true,
    allowEditing: true,
    allowDeleting: true,
    showDeleteConfirmDialog: false,
    allowEditOnDblClick: false
  }

  // const groupOptions: Object = {
  //   showGroupedColumn: true,
  //   columns: groupBy ? groupBy : [],
  //   showDropArea: false,
  //   captionTemplate: captionTemplates
  // }

  const onChangePage = (args: IFCurrentPageConfig) => {
    if (args.newProp.currentPage === args.oldProp.currentPage) {
      return
    }
    if (setCurrentPage) {
      setCurrentPage(args.currentPage)
    }
  }

  const onChangePageSize = (args: IFPageSize) => {
    if (allowPaging) {
      if (pageSize !== args.pageSize) {
        setPageSize(args.pageSize)
        if (setCurrentPage) {
          setCurrentPage(1)
        }
      }
    }
  }

  const contextMenuClick = (args: any) => {
    args.cancel = true
    // setContextMenuClick(args)
    if (handleContextMenuClick) {
      handleContextMenuClick(args)
    }
  }

  const cellEdit = (args: any) => {
    if (args.type === "add") {
      if (args.columnName === "Commands") {
        args.cancel = true
      }
    }
  }

  const onRowSelected = (args: any) => {
    if (dataGrid && rowSelected) {

      if (typeSelect === 'Multiple') {
        const selectedRecords = dataGrid.current?.getSelectedRecords()
        rowSelected({
          rowData: args.data,
          selected: selectedRecords,
          rightClick: args.target === null
        })
      } else {
        setRowIndex(args.rowIndex)
        rowSelected({
          rowData: args.data,
          selected: args.data,
          rightClick: args.target === null
        })
      }
    }
  }

  const rowDeselected = (args: any) => {
    if (dataGrid && rowSelected) {

      if (typeSelect === 'Multiple') {
        const selectedRecords = dataGrid.current?.getSelectedRecords()
        rowSelected({
          rowData: args.data,
          selected: selectedRecords,
          rightClick: args.target === null
        })
      } else {
        rowSelected({
          rowData: args.data,
          selected: null,
          rightClick: args.target === null
        })
      }
    }
  }

  const recordDoubleClickEvent = (arg: any) => {
    if (handleDoubleClick) {
      handleDoubleClick(arg)
    }
  }

  const commandClick = (args: any) => {
    if (
      dataGrid &&
      (args.commandColumn.type === "Edit" ||
        args.commandColumn.type === "Delete" ||
        args.commandColumn.type === "Detail" || args.commandColumn.type === "Edit111"
      )
    ) {
      args.cancel = true
      setCommandData({
        type: args.commandColumn.type,
        data: args.rowData
      })
    }
  }


  const customFilter = (props: any) => {

    let dropInstance: any
    let dropTreeInstance: any
    let DateRangInstance: any
    let DateInstance: any
    let TimeInstance: any
    let checkBoxInstance: any
    let NumberInstance: any

    const dropListFilter: any = {
      ui: {
        create: (args: any) => {
          const flValInput: any = createElement('input', { className: 'flm-input' })
          args.target.appendChild(flValInput)

          const dataSource = dataSourceFilter?.find((a: any) => a.key === args.column.field)

          dropInstance = new DropDownList({
            dataSource: new DataManager(dataSource?.data),
            fields: { text: 'label', value: 'value' },
            placeholder: t('Select'),
            popupHeight: '200px'
          })
          dropInstance?.appendTo(flValInput)
        },
        read: (args: any) => {
          args.fltrObj.filterByColumn(args.column.field, 'equal', dropInstance?.value, 'and')
        },
        write: (args: any) => {
          dropInstance.value = args.filteredValue
        },
        destroy: () => {
          if (dropInstance) {
            dropInstance.destroy()
          }
        }
      }
    }

    const dropTreeFilter: any = {
      ui: {
        create: (args: any) => {
          const flValInput: any = createElement('input', { className: 'flm-input' })
          args.target.appendChild(flValInput)

          const dataSource = dataSourceFilter?.find((a: any) => a.key === args.column.field)

          dropTreeInstance = new DropDownTree({
            fields: { dataSource: dataSource.data, value: 'value', text: 'label', child: 'children' },
            placeholder: t('Select'),
            popupHeight: '300px',
            showClearButton: false,
            select(e) {
              window[`${args.column.field}Text` as any] = e.itemData.text
            }
          })
          dropTreeInstance.appendTo(flValInput)
        },
        destroy: () => {
          if (dropTreeInstance) {
            dropTreeInstance.destroy()
          }
        },
        read: (args: any) => {
          args.fltrObj.filterByColumn(args.column.field, 'equal', dropTreeInstance?.value[0], 'and')
        },
        write: (args: any) => {
          if (args.filteredValue) {
            dropTreeInstance.value = args.filteredValue
            dropTreeInstance.text = window[`${args.column.field}Text` as any]
          } else {
            dropTreeInstance.text = ''
          }
        }
      }
    }

    const CheckboxFilter: any = {
      ui: {
        create: (args: any) => {
          const flValInput: any = createElement('input', { className: 'flm-input' })
          args.target.appendChild(flValInput)
          const dataSource = props.type === 'boolean' ? { data: statusBoolean } : dataSourceFilter?.find((a: any) => a.key === args.column.field)

          checkBoxInstance = new MultiSelect({
            dataSource: new DataManager(dataSource?.data),
            fields: { text: 'label', value: 'value' },
            placeholder: t('Select'),
            popupHeight: '200px',
            allowFiltering: true,
            mode: 'CheckBox'
          })
          checkBoxInstance.appendTo(flValInput)
        },
        read: (args: any) => {
          dataGrid.current.removeFilteredColsByField(args.column.field)
          if (checkBoxInstance) {
            args.fltrObj.filterByColumn(args.column.field, 'equal', checkBoxInstance.value, 'or')
          }
        },
        write: (args: any) => {
          const filteredValue: any[] = []
          dataGrid.current.filterSettings.columns?.map((item: any) => {
            if (item.field === args.column.field && item.value !== undefined) {
              filteredValue.push(item.value)
            }
          })
          if (filteredValue.length > 0) {
            checkBoxInstance.value = filteredValue
          }
        },
        destroy: () => {
          if (checkBoxInstance) {
            checkBoxInstance.destroy()
          }
        }
      }
    }

    const NumberFilter: any = {
      operator: 'equal',
      ui: {
        create: (args: any) => {
          const flValInput = createElement('input', { className: 'flm-input' })
          args.target.appendChild(flValInput)
          NumberInstance = new TextBox({
            placeholder: t('EnterValue')
          })
          NumberInstance.appendTo(flValInput)
          let value: any
          flValInput.oninput = (a: any) => {
            const valueChange: string = (a.target as any)?.value.toString().replaceAll(config.thousandSeparatorDisplay, '')
            let valueCheck: string
            if (a.data === ',' && valueChange.includes(',')) {
              valueCheck = valueChange.slice(0, -1)
            } else if (a.data === '.') {
              valueCheck = `${valueChange},`
            } else {
              valueCheck = valueChange
            }

            const split = valueCheck.split(',').filter(a => a && !isNullOrUndefined(a) && a !== '')
            const beforeComma = numericFormatted({ value: Number(split?.[0]), type: 'quantity', decimalScale: 0 })
            const afterComma = split?.[1]
            value = afterComma ? `${beforeComma},${afterComma ?? ''}` : a.data === '.' ? `${beforeComma},` : beforeComma
            NumberInstance.value = value
          }

        },
        destroy: () => {
          if (NumberInstance) {
            NumberInstance.destroy()
          }
        },
        read: (args: any) => {
          const numb = ((NumberInstance.value ?? '').toString() as string).replaceAll(config.thousandSeparatorDisplay, '').replace(',', '.')
          args.fltrObj.filterByColumn(args.column.field, args.operator, Number(numb), 'and')
        },
        write: (args: any) => {
          if (args.filteredValue) {
            NumberInstance.value = numericFormatted({
              type: 'quantity',
              value: Number(args.filteredValue)
            })
          } else {
            NumberInstance.value = ''
          }
        }
      }
    }

    const DateFilter: any = {
      ui: {
        create: (args: any) => {
          const flValInput = createElement('input', { className: 'flm-input' })
          args.target.appendChild(flValInput)

          DateInstance = new DatePicker({
            format: themeConfig.system.dateFormat
          })
          DateInstance.appendTo(flValInput)
        },
        destroy: () => {
          if (DateInstance) {
            DateInstance.destroy()
          }
        },
        read: (args: any) => {
          args.fltrObj.filterByColumn(args.column.field, args.operator, DateInstance.value, 'and')
        },
        write: (args: any) => {
          if (args.filteredValue) {
            DateInstance.value = args.filteredValue
          } else {
            DateInstance.value = ''
          }
        }
      }
    }

    const TimeFilter: any = {
      ui: {
        create: (args: any) => {
          const flValInput = createElement('input', { className: 'flm-input' })
          args.target.appendChild(flValInput)

          TimeInstance = new MaskedTextBox({
            mask: '00:00'
          })
          TimeInstance.appendTo(flValInput)
        },
        destroy: () => {
          if (TimeInstance) {
            TimeInstance.destroy()
          }
        },
        read: (args: any) => {
          args.fltrObj.filterByColumn(args.column.field, args.operator, TimeInstance.preEleVal, 'and')
        },
        write: (args: any) => {
          if (args.filteredValue) {
            TimeInstance.value = args.filteredValue
          } else {
            TimeInstance.value = ''
          }
        }
      }
    }

    const DateRangeFilter: any = {
      ui: {
        create: (args: any) => {
          window[`${args.column.field}` as any] = args.column.field
          const flValInput = createElement("input", { className: "flm-input" })
          args.target.appendChild(flValInput)
          const fdate: any = []
          dataGrid.current.filterSettings.columns.forEach((col: any) => {
            // if (col.field === 'startDate) {
            if (col.field === args.column.field) {
              fdate.push(col.value)
            }
          })
          DateRangInstance = new DateRangePicker({
            locale: lang,
            format: themeConfig.system.dateFormat,
            change(e: any) {
              if (e !== undefined && e !== null && e.value) {
                const grid = dataGrid.current
                window[`${args.column.field}StartDateValue` as any] = e.value[0]
                window[`${args.column.field}EndDateValue` as any] = e.value[1]

                // @ts-ignore
                window[`${args.column.field}StartDate` as any] = moment(e.value[0]).format('YYYY-MM-DDTHH:mm:ss').toString()
                // @ts-ignore
                window[`${args.column.field}EndDate` as any] = moment(e.value[1]).format('YYYY-MM-DDTHH:mm:ss').toString()
                if (window[`${args.column.field}StartDate` as any] === fdate[0]) {
                  grid.filterByColumn(args.column.field, "lessthanorequal", moment(e.value[1]).format('YYYY-MM-DDTHH:mm:ss').toString())
                } else {
                  grid.filterByColumn(args.column.field, "greaterthanorequal", moment(e.value[0]).format('YYYY-MM-DDTHH:mm:ss').toString())
                }

              }
            }
          })
          if (fdate.length > 0) {
            DateRangInstance.startDate = window[`${args.column.field}StartDateValue` as any]
            DateRangInstance.endDate = window[`${args.column.field}EndDateValue` as any]
          }
          DateRangInstance.appendTo(flValInput)
        },
        read: () => {
          // args.fltrObj.filterByColumn(args.column.field, 'greaterthanorequal', moment(DateRangInstance.startDate).format('YYYY-MM-DDTHH:mm:ss').toString())
        },

        write: () => { },

        destroy: () => {
          if (DateRangInstance) {
            DateRangInstance.destroy()
          }
        }
      }
    }

    const defaultFilter: any = {
      operator: 'contains',
      ui: {
        create: (args: any) => {
          const flValInput = createElement('input', { className: 'flm-input' })
          args.target.appendChild(flValInput)

          dropInstance = new TextBox({
            placeholder: t('Enter Keyword')
          })
          dropInstance.appendTo(flValInput)
        },
        destroy: () => {
          if (dropInstance) {
            dropInstance.destroy()
          }
        },
        read: (args: any) => {
          args.fltrObj.filterByColumn(args.column.field, args.operator, dropInstance?.value, 'and')
        },
        write: (args: any) => {
          if (args.filteredValue) {
            dropInstance.value = args.filteredValue
          } else {
            dropInstance.value = ''
          }
        }
      }
    }

    if (props.typeFilter === 'Dropdown') {
      return dropListFilter
    } else if (props.typeFilter === 'Number') {
      return NumberFilter
    } else if (props.typeFilter === 'DropTree') {
      return dropTreeFilter
    } else if (props.typeFilter === 'Date') {
      return DateFilter
    } else if (props.typeFilter === 'Time') {
      return TimeFilter
    } else if (props.typeFilter === 'DateRange') {
      return DateRangeFilter
    } else if (props.typeFilter === 'Checkbox') {
      return CheckboxFilter
    } else {
      return defaultFilter
    }
  }

  const clearFilterAndSort = () => {
    // Xoá trạng thái lọc
    if (dataGrid.current && dataGrid.current.filterModule) {
      dataGrid.current.filterModule.clearFiltering()
      setQueryFilter([])
    }

    // Xoá trạng thái sắp xếp
    if (dataGrid.current && dataGrid.current.sortModule) {
      dataGrid.current.sortModule.clearSorting()
      setQueryOrder('')
    }
  }

  const actionComplete = (args: any) => {
    if (args && args?.filterModel?.col?.hideOperator) {
      args.filterModel.dlgObj.element.children[0].firstElementChild.children[0].style.display = "none"
      // setCurrentColumn(args.columnName)
    }
    if (args.requestType === "beginEdit") {
      // focus cell the column without freeze
      // args.form.elements[dataGrid.element.getAttribute('id') + fieldName].focus()
      // focus cell the column with freeze
      // if (fieldName !== undefined) {
      //   args.movableForm[dataGrid.element.getAttribute('id') + fieldName].focus()
      // }
    }
    if (args.requestType === "beginEdit" || args.requestType === "add") {
      //hide the command buttons when frozen left
      if (
        args.movableForm &&
        args.movableForm.querySelector(".e-unboundcell")
      ) {
        args.movableForm
          .querySelector(".e-unboundcell")
          .querySelector("button[title='Detail']").ej2_instances[0].disabled =
          true
        args.movableForm
          .querySelector(".e-unboundcell")
          .querySelector("button[title='Detail']").ej2_instances[0].cssClass =
          "e-hide e-flat"
      }
      //hide the command buttons when don't frozen
      if (args.form && args.form.querySelector(".e-unboundcell")) {
        args.form
          .querySelector(".e-unboundcell")
          .querySelector("button[title='Detail']").ej2_instances[0].disabled =
          true
        args.form
          .querySelector(".e-unboundcell")
          .querySelector("button[title='Detail']").ej2_instances[0].cssClass =
          "e-hide e-flat"
      }
      //hide the command buttons when frozen right
      if (
        args.frozenRightForm &&
        args.frozenRightForm.querySelector(".e-unboundcell")
      ) {
        args.frozenRightForm
          .querySelector(".e-unboundcell")
          .querySelector("button[title='Detail']").ej2_instances[0].disabled =
          true
        args.frozenRightForm
          .querySelector(".e-unboundcell")
          .querySelector("button[title='Detail']").ej2_instances[0].cssClass =
          "e-hide e-flat"
      }
    }
    if (args.action === "edit" || (args.action === "add" && args.isFrozen)) {
      setToolbarAction(args)
    }
  }

  const actionBegin = (args: any) => {

    // if (!initialAbility.can('EDIT', resource)) {
    //   if (args.requestType === 'beginEdit') {
    //     args.cancel = true
    //   }
    // }

    if (args.requestType === "filtering" && listDateRange?.includes(args.currentFilteringColumn)) {
      const grid = dataGrid.current
      if (window[`${args.currentFilteringColumn}StartDate` as any] && window[`${args.currentFilteringColumn}EndDate` as any]) {
        args.columns = args.columns.filter((object: any) => {
          return object.field !== args.currentFilteringColumn
        })
        args.columns.push(
          {
            actualFilterValue: {},
            actualOperator: {},
            field: args.currentFilteringColumn,
            ignoreAccent: false,
            isForeignKey: false,
            matchCase: false,
            operator: "greaterthanorequal",
            predicate: "and",
            uid: grid.getColumnByField(args.currentFilteringColumn).uid,
            // value: window[`${args.currentFilteringColumn}EndDate` as any]
            value: window[`${args.currentFilteringColumn}StartDate` as any]
          },
          {
            actualFilterValue: {},
            actualOperator: {},
            field: args.currentFilteringColumn,
            ignoreAccent: false,
            isForeignKey: false,
            matchCase: false,
            operator: "lessthanorequal",
            predicate: "and",
            uid: grid.getColumnByField(args.currentFilteringColumn).uid,
            // value: window[`${args.currentFilteringColumn}EndDate` as any]
            value: window[`${args.currentFilteringColumn}EndDate` as any]
          })
      }


    }

    if (args.requestType === "filtering" && args.currentFilteringColumn === "premiumSalary") {

    }


    if (args.requestType === "filtering" && args.action === 'filter') {
      // args.cancel = true
      const colQuery = args.columns.map((item: any) => (
        {
          key: item.field,
          value: item.value,
          ope: operator[item.operator],
          predicate: predicate[item.predicate]
        }
      ))
      // const newArr = colQuery.filter((object: any) => {
      //   return object.key !== rangeMax.key
      // })

      // const rs = [...newArr, rangeMin, rangeMax]
      let queryDateRange: any[] = []
      listDateRange?.forEach((a: any) => {
        if (colQuery?.filter((b: any) => b.key === a)?.length < 2) {
          const list = queryFilter.filter((b: any) => b.key === a)
          queryDateRange = [...queryDateRange, ...list]
        } else {
          const list = colQuery.filter((b: any) => b.key === a)
          queryDateRange = [...queryDateRange, ...list]
        }
      })
      setQueryFilter([...colQuery?.filter((a: any) => !listDateRange?.includes(a.key)), ...queryDateRange])
      if (setCurrentPage) {
        setCurrentPage(1)
      }
    }

    if (args.requestType === "sorting") {
      if (args.columnName && args.direction) {
        setQueryOrder(`${args.columnName};${direction[args.direction]}`)
      } else {
        setQueryOrder('')
      }
      if (setCurrentPage) {
        setCurrentPage(1)
      }
    }


    if (args.requestType === "filtering" && args.action === 'clearFilter') {
      // args.cancel = false
      const rs = queryFilter.filter((object: any) => {
        return object.key !== args.currentFilterColumn.field
      })

      setQueryFilter([...rs])
      if (setCurrentPage) {
        setCurrentPage(1)
      }
    }


    if (args.requestType === "searching") {
      // args.cancel = true
      // setSearchTerm(args.searchString)
    }

    if (args.requestType === "refresh" && searchTerm !== '') {
      // args.cancel = false
    }

    if (args.requestType === "beginEdit") {
      args.cancel = true
    }

    if (args.requestType === 'delete') {
      args.cancel = true

      if (handleContextMenuClick) {
        handleContextMenuClick({
          item: {
            id: 'DELETE'
          },
          rowInfo: {
            rowData: args.data[0]
          }
        })
      }

    }

  }

  const footerTemplate = (args: any, col: IColumnsAggregate) => {
    const value = numericFormatted({ value: args[col?.type], type: col.currency?.currencyCode === 'VND' ? 'exchangeMoney' : 'overseaMoney', currency: col.showCurrency ? col.currency?.currencyCode : '' })
    return (
      <Fragment>
        <div
          style={{
            width: '100%',
            display: "flex",
            alignItems: 'right',
            justifyContent: "end",
            fontWeight: "600",
            fontSize: '14px',
            color: '#0000008a',
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: 'nowrap'
          }}
        >
          {col.label && <span style={{ marginRight: '1px' }}>{col.label}: </span>}
          {/* <TooltipComponent content={value ? value : ''}>  */}
          <span title={value}>{value}</span>
          {/* </TooltipComponent> */}
        </div>
      </Fragment>
    )
  }
  const customAggregateFn = (_: any, val: any) => {
    return val
  }

  const keyPressed = (args: any) => {
    if (args.keyCode === 45) {
      args.cancel = true
    }
  }
  return (
    <Fragment>
      <div className="grid-table-component">
        <GridComponent
          ref={dataGrid}
          id={idTable}
          locale={lang}
          rowHeight={rowHeight ? rowHeight : null}
          dataSource={dataTable}
          toolbar={showToolbar && toolbarOption.length > 0 ? toolbarOption : undefined}
          pageSettings={pageOptions}
          commandClick={commandClick}
          editSettings={editOptions}
          actionComplete={actionComplete}
          actionBegin={actionBegin}
          allowFiltering={allowFilter}
          filterSettings={filterOptions}
          allowSorting={allowSort}
          allowMultiSorting={true}
          showColumnChooser={showToolbar}
          cellEdit={cellEdit}
          enableHover={false}
          allowResizing={allowResizing ?? true}
          resizeSettings={{ mode: 'Auto' }}
          allowExcelExport={allowExcelExport}
          allowGrouping={allowGrouping}
          groupSettings={groupSettings}
          searchSettings={searchOptions}
          recordDoubleClick={recordDoubleClick ? recordDoubleClickEvent : undefined}
          contextMenuOpen={contextMenuOpen}
          contextMenuItems={showContextMenu ? contextMenuItems?.map((x: any) => ({ ...x, text: t(x.text) })) : undefined}
          contextMenuClick={showContextMenu ? contextMenuClick : undefined}
          selectionSettings={settingsSelection}
          rowSelected={onRowSelected}
          rowDeselected={rowDeselected}
          allowPaging={false}
          gridLines={gridLines ? gridLines : 'Both'}
          enablePersistence={enablePersistence}// kích hoạt lưu tất cả trạng thái của table
          height={height}
          rowDataBound={rowDataBound}
          keyPressed={keyPressed}
        >
          <Inject services={injectServices}
          />

          {/*<ColumnsDirective>*/}
          {/*  {columns.map((col: any, index: number) => {*/}
          {/*    const col2 = col.columns ? col.columns.map((item: any) => (*/}
          {/*      {*/}
          {/*        ...item,*/}
          {/*        headerText: t(item.headerText)*/}
          {/*      }*/}
          {/*    )) : undefined*/}
          {/*    return (*/}
          {/*      <ColumnDirective*/}
          {/*        key={index}*/}
          {/*        {...col}*/}
          {/*        headerText={t(col.headerText)}*/}
          {/*        filter={customFilter(col)}*/}
          {/*        columns={col2}*/}

          {/*      />*/}
          {/*    )*/}
          {/*  })}*/}
          {/*</ColumnsDirective>*/}
          <ColumnsDirective>
            {columns.filter(x => {
              if (!hasWorkflow) {
                return x.field !== "currentProcess"
              }
              return true
            }).filter(Boolean).map((col: any, index: number) => (
              <ColumnDirective
                key={index}
                {...col}
                clipMode={col.clipMode ? col.clipMode : 'EllipsisWithTooltip'}
                headerText={t(col.headerText)}
                filter={customFilter(col)}
              />
            ))}
          </ColumnsDirective>
          {columnsAggregate && columnsAggregate.length > 0 && <AggregatesDirective>
            <AggregateDirective>
              <AggregateColumnsDirective>
                {columnsAggregate?.map((col: IColumnsAggregate, index: any) => {
                  return <AggregateColumnDirective
                    key={index}
                    {...col}
                    type={col?.type}
                    customAggregate={(args: any) => customAggregateFn(args, col.value)}
                    footerTemplate={(args: any) => footerTemplate(args, col)}
                  />
                })}
              </AggregateColumnsDirective>
            </AggregateDirective>
          </AggregatesDirective>}
        </GridComponent>

        {allowPaging ? <PagerComponent
          locale={lang}
          click={onChangePage}
          pageSize={pageSize}
          currentPage={currentPage}
          pageSizes={themeConfig.system.pageSizes}
          totalRecordsCount={totalItem ? totalItem : undefined}
          pageCount={5}
          dropDownChanged={onChangePageSize}
        /> : ''}

      </div>

    </Fragment>
  )
}

export default memo(GridTableTemplate)
