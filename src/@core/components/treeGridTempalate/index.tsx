import themeConfig from "@src/configs/themeConfig"
import { operator } from "@src/domain/constants/constantOperator"
import { ITable } from "@src/domain/models/ITableGrid"
import { DatePicker, DateRangePicker } from "@syncfusion/ej2-react-calendars"
import { CheckBoxSelection, DropDownList, DropDownTree, MultiSelect } from "@syncfusion/ej2-react-dropdowns"
import { Pager, PagerDropDown } from "@syncfusion/ej2-react-grids"
import { ColumnDirective, ColumnsDirective, Inject, PageSettingsModel, TreeGridComponent } from "@syncfusion/ej2-react-treegrid"
import moment from "moment"
import { Fragment, JSX, memo, useEffect, useRef, useState } from "react"
import { DataManager } from "@syncfusion/ej2-data"
import { useTranslation } from "react-i18next"
import { MaskedTextBox, TextBox } from "@syncfusion/ej2-inputs"
import { numericFormatted } from "@src/utility/Utils"
import { createElement, L10n, loadCldr, setCulture, setCurrencyCode } from '@syncfusion/ej2-base'
import ReactInput from "@components/react-input"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { defaultNumericConfig } from "@src/domain/constants/constantConfigNumeric"
import { getOption } from "@src/utility/stores/getOption"
Pager.Inject(PagerDropDown)
MultiSelect.Inject(CheckBoxSelection)
interface IlistContext {
  list: string[],
  status?: boolean,
  type?: string
}

interface IFCurrentPage {
  currentPage: number
}
interface IFPageSize {
  pageSize: number
  name: string
}
interface IFCurrentPageConfig {
  currentPage: number
  newProp: IFCurrentPage
  oldProp: IFCurrentPage
  cancel: boolean
  name: string
}

const TreGridTableTemplate = memo((props: ITable) => {
  const dataGrid: any = useRef(null)
  const { t } = useTranslation()
  const [rangeMin, setRangeMin] = useState<any>({})
  const [rangeMax, setRangeMax] = useState<any>({})
  const filterOptions: any = { type: "Menu" }

  const localConfig = localStorage.getItem('configNumeric')
  const config = localConfig ? JSON.parse(localConfig) : defaultNumericConfig

  const lag = window.localStorage.getItem('i18nextLng')
  const lang = lag ? lag : 'vi'
  const {
    dataTable,
    //pageSettings, 
    contextMenuItems,
    dataInjectServices,
    childMapping,
    columns,
    //setContextMenuClick,
    allowFilter,
    listContextShow,
    listContextHide,
    contextMenuOpen,
    editOptions,
    handleClick,
    //setPageSize,
    //setCurrentPage,
    pageSize,
    //totalItem,
    //allowPaging,
    listDateRange,
    queryFilter,
    setQueryFilter,
    setSearchTerm,
    searchTerm,
    dataSourceFilter,
    showToolbar,
    height,
    searchForm,
    toolbarTemplate,
    searchColumnsOptions,
    allowResizing
  } = props
  const statusBoolean = getOption({ name: 'StatusBoolean' })
  loadCldr(
    // require('cldr-data/supplemental/weekdata.json') // To load the culture based first day of week
  )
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

  const handleKeyPress = (val: any) => {
    if (val.key === 'Enter') {
      setSearchTerm(val.target.value)
    }
  }
  const handelClear = (val: any) => {
    setSearchTerm(val)
  }
  const searchTemplate = (): JSX.Element => {
    return (
      <Fragment>
        <div className="me-50">
          <ReactInput
            style={{ width: '230px' }}
            value={searchTerm}
            setSearchTerm={setSearchTerm}
            placeholder={t('Search')}
            onKeyPress={handleKeyPress}
            handelClear={handelClear}
          />
        </div>
      </Fragment >
    )
  }
  const defaultToolbarOption: any[] = searchForm !== false ? [{ template: searchTemplate }] : []
  let toolbarOption: any[] = []
  if (toolbarTemplate) {
    toolbarOption = [...defaultToolbarOption, ...toolbarTemplate]
  } else {
    toolbarOption = [...defaultToolbarOption]
  }

  useEffect(() => {
    if (dataGrid) {
      if (listContextShow?.type === 'SHOW') {
        dataGrid.grid.contextMenuModule.contextMenu.showItems(listContextShow.list, true)
      }
      if (listContextHide?.type === 'HIDE') {
        dataGrid.grid.contextMenuModule.contextMenu.hideItems(listContextHide.list, true)
      }
    }

  }, [listContextShow, listContextHide])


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
  }

  const actionBegin = (args: any) => {
    if (args.requestType === "filterbeforeopen" && listDateRange?.includes(args.currentFilteringColumn)) {
      const grid = dataGrid.current

      const indexOfObject = args.columns.findIndex((object: any) => {
        return (object.field === args.currentFilteringColumn) && (object.operator === 'lessthanorequal')
      })
      if (indexOfObject === 1) {
        args.columns.splice(indexOfObject, 1)
        args.columns.push({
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
      } else {
        args.columns.push({
          actualFilterValue: {},
          actualOperator: {},
          field: args.currentFilteringColumn,
          ignoreAccent: false,
          isForeignKey: false,
          matchCase: false,
          operator: "lessthanorequal",
          predicate: "and",
          uid: grid.getColumnByField(args.currentFilteringColumn).uid,
          value: window[`${args.currentFilteringColumn}EndDate` as any]
        })
      }

    }
    if (args.requestType === "filterbeforeopen" && args.action === 'filter') {
      // args.cancel = true
      const colQuery = args.columns.map((item: any) => (
        {
          key: item.field,
          value: item.value,
          ope: operator[item.operator]
        }
      ))
      setQueryFilter(colQuery)
    }

    if (args.requestType === "filterbeforeopen" && args.action === 'clearFilter') {
      // args.cancel = false
      const rs = queryFilter.filter((object: any) => {
        return object.key !== args.currentFilterColumn.field
      })

      if (args.currentFilterColumn.field === rangeMin.key) {
        setRangeMin({})
        setRangeMax({})
      }

      setQueryFilter([...rs, rangeMin, rangeMax])

    }
    if (args.requestType === "searching") {
      // args.cancel = true
      setSearchTerm(args.searchString)
    }

    if (args.requestType === "refresh" && searchTerm !== '') {
      // args.cancel = true
    }

    if (args.requestType === "beginEdit") {
      args.cancel = true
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
  // const onChangePage = (args: IFCurrentPageConfig) => {
  //   if (args.newProp.currentPage === args.oldProp.currentPage) {
  //     return
  //   }
  //   setCurrentPage(args.currentPage)
  // }

  // const onChangePageSize = (args: IFPageSize) => {
  //   if (allowPaging) {
  //     if (pageSize !== args.pageSize) {
  //       setPageSize(args.pageSize)
  //       setCurrentPage(1)
  //     }
  //   }
  // }

  const pageOptions: PageSettingsModel = {
    currentPage: 1,
    pageSize,
    pageSizes: true
  }


  return (
    <>
      <div id="timeWorking_toolbarItems" className="e-control e-toolbar e-lib e-keyboard border border-bottom-0" role="toolbar" aria-disabled="false" aria-haspopup="false" aria-orientation="horizontal" >
        <div className="e-toolbar-items e-tbar-pos">
          <div className="e-toolbar-left">
            <div className="e-toolbar-item e-template" aria-disabled="false">
              {toolbarOption.map((item: any, index: number) => {
                return (<div key={index}>
                  {item.template()}
                </div>)
              })}
            </div>
          </div>
        </div>
      </div>
      <TreeGridComponent
        height={height}
        locale='vi-VI'
        dataSource={dataTable}
        treeColumnIndex={0}
        toolbar={showToolbar ? toolbarOption : undefined}
        childMapping={childMapping}
        pageSettings={pageOptions}
        searchSettings={{ fields: searchColumnsOptions ?? [], key: searchTerm, ignoreCase: true }}
        contextMenuItems={contextMenuItems ? contextMenuItems?.map((x: any) => ({ ...x, text: t(x.text) })) : undefined}
        contextMenuClick={(e: any) => handleClick(e)}
        contextMenuOpen={contextMenuOpen}
        ref={dataGrid}
        editSettings={editOptions}
        selectionSettings={{ type: 'Single' }}
        gridLines={allowResizing ? 'Both' : 'Default'}
        actionComplete={actionComplete}
        actionBegin={actionBegin}
        showColumnChooser={showToolbar}
        allowFiltering={allowFilter}
        filterSettings={filterOptions}
      >
        <ColumnsDirective>
          {columns.map((col: any, index: number) => (
            <ColumnDirective
              key={index}
              {...col}
              headerText={t(col.headerText)}
              filter={customFilter(col)}
            />
          ))}
        </ColumnsDirective>
        <Inject services={dataInjectServices} />
      </TreeGridComponent><div>
        {/* <PagerComponent
          locale='vi-VI'
          click={onChangePage}
          pageSize={pageSize}
          pageSizes={[20, 30, 50, 100]}
          totalRecordsCount={totalItem ? totalItem : undefined}
          pageCount={5}
          dropDownChanged={onChangePageSize} /> */}
      </div></>
  )
})

export default TreGridTableTemplate
