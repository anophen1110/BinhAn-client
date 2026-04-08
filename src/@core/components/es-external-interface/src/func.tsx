import moment from "moment"
import { INumericFormatted, ITypeNumericFormatted } from "./interface"
import themeConfig from "./ultility/any/themeConfig"
import { currencies, defaultNumericConfig } from "./ultility/any/constantConfigNumeric"
import { numericFormatter } from 'react-number-format'
import { useEffect, useState } from "react"
import { IIdContext } from "./ultility/any/IUseContext"
import { IContextMenu } from "./ultility/any/ITableGrid"
import { ColumnType } from "rc-master-ui/es/table"
import { ColumnSelectTable } from "es-grid-template/lib/grid-component/type"

export const loginId = localStorage.getItem('sub')
export const screenView = JSON.parse(localStorage.getItem('screenView') ?? '{}')
export const getCurrentOrganization: any = () => (JSON.parse(localStorage.getItem('organization') ?? '{}'))
export const getCurrentOrganizationId: any = () => getCurrentOrganization()?.id

const allResouce: any = localStorage.getItem('resources') ?? '[]'
const allMenu: any[] = JSON.parse(allResouce)

const localConfig = localStorage.getItem('configNumeric')
export const configNumber = localConfig ? JSON.parse(localConfig) : defaultNumericConfig

export const useDebounce = (value: string, milliSeconds: any) => {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, milliSeconds)

    return () => {
      clearTimeout(handler)
    }
  }, [value, milliSeconds])

  return debouncedValue
}

export const renderResponse = (rs: any) => {
  return rs?.data
}

export const findItem = (array: any[] = [], key: string, value: any) => {
  for (const item of array) {
    const result: any = item[key] === value ? item : findItem(item.children, key, value)
    if (result) {
      return result
    }
  }
}
export const sumValue = (array:any[], name: string, defaultValue: number) => {
  const value = array?.reduce((a:any, b:any) => {
    return Number(a ?? 0) + Number(b[name] ?? 0)
  }, defaultValue)
  return value ?? defaultValue
}
export const isNullOrUndefined = (d: any) => {
  if (d === null || d === undefined) {
    return true
  }
  return false
}
export const isStringNullOrEmpty = (d: any) => {  
  if (d === null || d === undefined || d === '' || (d ?? '').toString().trim() === '') {
    return true
  }
  return false
}
export const isNumberEmptyOrZero = (number: number | undefined | null) => {
  return isNullOrUndefined(number) || number === 0 || isNaN(number ?? 0)
}
export const convertDate = (data: any) => {
  return isNullOrUndefined(data) ? '' : moment(data).format(themeConfig.system.dateFormatMoment)
}

export const convertDateTime = (data: any) => {
  return isNullOrUndefined(data) ? '' : moment(data).format(themeConfig.system.dateTimeFormatMoment)
}
export const convertDateTimeRangeToString = (date: Date, ope: string) => {
  if (ope === '>=') {
    return moment(date).startOf('day').format('YYYY-MM-DDTHH:mm:ss').toString()
  } else {
    return moment(date).endOf('day').format('YYYY-MM-DDTHH:mm:ss').toString()
  }
}
export const dateTemplate = (props: any) => {
  return moment(props[props.column.field]).isValid() && props[props.column.field] ? moment(props[props.column.field]).format(themeConfig.system.dateFormatMoment) : undefined
}
export const isObjEmpty = (obj: any) => {
  if (isNullOrUndefined(obj)) {
    return true
  } else {
    return Object.keys(obj).length === 0
  }
}
export const isNumber = (val: any) => {
  return typeof (val) === 'number' || (!isNaN(Number(val)) && val?.toString().trim() !== '')
}
export const isBoolean = (val: any) => {
  return typeof (val) === 'boolean'
}
export const generateUUID = () => { // Public Domain/MIT
  let d = new Date().getTime()//Timestamp
  let d2 = ((typeof performance !== 'undefined') && performance.now && (performance.now() * 1000)) || 0//Time in microseconds since page-load or 0 if unsupported
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    let r = Math.random() * 16//random number between 0 and 16
    if (d > 0) { //Use timestamp until depleted
      r = (d + r) % 16 | 0
      d = Math.floor(d / 16)
    } else { //Use microseconds since page-load if supported
      r = (d2 + r) % 16 | 0
      d2 = Math.floor(d2 / 16)
    }
    return (c === 'x' ? r : 0x3).toString(16)
  })
}

export const typeDecimal = (type: ITypeNumericFormatted) => {
  if (type) {
    switch (type) {
    case 'allocationRatio':
      return (configNumber.allocationRatio || configNumber.allocationRatio === 0) ? configNumber.allocationRatio : undefined
    case 'exchangeMoney':
      return (configNumber.exchangeMoney || configNumber.exchangeMoney === 0) ? configNumber.exchangeMoney : undefined
    case 'overseaMoney':
      return (configNumber.overseaMoney || configNumber.overseaMoney === 0) ? configNumber.overseaMoney : undefined
    case 'quantity':
      return (configNumber.quantity || configNumber.quantity === 0) ? configNumber.quantity : undefined
    case 'rate':
      return (configNumber.rate || configNumber.rate === 0) ? configNumber.rate : undefined
    case 'ratio':
      return (configNumber.ratio || configNumber.ratio === 0) ? configNumber.ratio : undefined
    case 'unitPriceExchange':
      return (configNumber.unitPriceExchange || configNumber.unitPriceExchange === 0) ? configNumber.unitPriceExchange : undefined
    case 'so_cong':
      return (configNumber.so_cong || configNumber.so_cong === 0) ? configNumber.so_cong : undefined
    case 'unitPriceOversea':
      return (configNumber.unitPriceOversea || configNumber.unitPriceOversea === 0) ? configNumber.unitPriceOversea : undefined
    default:
      return undefined
    }
  } else {
    return undefined
  }
}

export const checkThousandSeparator = (thousandSeparator: any, decimalSeparator: any) => {
  if (thousandSeparator) {
    if (decimalSeparator) {
      if (
        thousandSeparator === decimalSeparator
      ) {
        return ','
      } else {
        return thousandSeparator
      }
    } else {
      return thousandSeparator
    }
  } else {
    return ','
  }
}

export const checkDecimalSeparator = (thousandSeparator: any, decimalSeparator: any) => {
  if (decimalSeparator) {
    if (thousandSeparator) {
      if (
        thousandSeparator === decimalSeparator
      ) {
        return '.'
      } else {
        return decimalSeparator
      }
    } else {
      return decimalSeparator
    }
  } else {
    return '.'
  }
}
export const numericFormatted = ({ value, type, currency, decimalScale }: INumericFormatted) => {

  const after = value?.toString()?.split('.')

  const dec = !Number(after?.[1]) ? 0 : (decimalScale || decimalScale === 0) ? decimalScale : typeDecimal(type)

  const values = !isNullOrUndefined(value) ? ((dec || dec === 0) ? parseFloat(Number(value).toFixed(dec)).toString() : value.toString()) : '0'

  const numericFormatProps = {
    thousandSeparator: checkThousandSeparator(configNumber.thousandSeparatorDisplay, configNumber.decimalSeparatorDisplay),
    decimalSeparator: checkDecimalSeparator(configNumber.thousandSeparatorDisplay, configNumber.decimalSeparatorDisplay),
    prefix: currency && currency !== 'VND' ? currencies[currency].symbol : undefined, //symbol currency phía trước
    suffix: currency && currency === 'VND' ? ` ${currencies[currency].symbol}` : undefined, //symbol currency phía sau
    decimalScale: dec
    // fixedDecimalScale: fixedDecimalScale ?? false
  }
  return numericFormatter(values, numericFormatProps)
}
const nbTemplate = (props: any, type: ITypeNumericFormatted) => {
  return numericFormatted({ value: isObjEmpty(props) ? 0 : props[props.column.field], type })
}
export const numberQuantityTemplate = (props: any) => {
  return nbTemplate(props, 'quantity')
}

export const numberOverseaMoneyTemplate = (props: any) => {
  return nbTemplate(props, 'overseaMoney')
}

export const numberExchangeMoneyTemplate = (props: any) => {
  return nbTemplate(props, 'exchangeMoney')
}

export const numberUnitpriceExchangeTemplate = (props: any) => {
  return nbTemplate(props, 'unitPriceExchange')
}

export const numberUnitpriceOverseaTemplate = (props: any) => {
  return nbTemplate(props, 'unitPriceOversea')
}

export const numberRateTemplate = (props: any) => {
  return nbTemplate(props, 'rate')
}

export const numberRatioTemplate = (props: any) => {
  return nbTemplate(props, 'ratio')
}

export const numberAllocationRatioTemplate = (props: any) => {
  return nbTemplate(props, 'allocationRatio')
}

export const numberSo_CongTemplate = (props: any) => {
  return nbTemplate(props, 'so_cong')
}

export const columnsSelectTable_Key_Label: any[] = [
  { field: 'key', headerText: 'Code', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 160, minWidth: 160, fixedType: 'left' },
  { field: 'label', headerText: 'Name', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 300, minWidth: 300 }
]
export const columnsSelectTableLabel: ColumnSelectTable[] = [
  {
    field: 'label',
    headerText: 'Label',
    textAlign: 'left',
    width: 300,
    minWidth: 300
  }
]
export const renderColumn = (columns: ColumnSelectTable[] | undefined, t: any) => {
  if (columns === undefined) {
    return undefined
  }
  const c = [...columns].map((a: ColumnSelectTable) => {
    const b: ColumnType = {}
    b.dataIndex = a.field
    b.key = a.field
    b.title = t(a?.headerText)
    b.align = a?.textAlign
    b.width = a?.width
    b.minWidth = a?.minWidth ?? a?.width
    b.fixed = a?.fixedType
    if (a.template) {
      b.render = (value, record, index) => {
        return a.template?.({
          value,
          rowData: record,
          field: a.field,
          column: a,
          index
        })
      }
    }
    b.format = a.format
    b.hidden = a.visible === false
    return b
  })
  return c
}
export const flattenArray = (arr: any) => {
  if (!arr) { return [] }
  return arr.reduce((r: any, { children, ...rest }: any) => {
    r.push(rest)
    if (children) { r.push(...flattenArray(children)) }
    return r
  }, [])
}
export const renderLink = (userSubject: any) => {
  const _ = flattenArray(allMenu)
  return _?.find((a: any) => a.code === userSubject)?.url
}
export const renderCodeScreen = () => {
  const _ = flattenArray(allMenu)
  return _?.find((a: any) => a.url === window.location.pathname)?.code
}

export const lowercaseFirstLetter = (str: any) => {
  const s = str.toString()
  return s.substring(0, 1).toLowerCase() + s.substring(1)
}

export const connectString = (t: any, props: string[]) => {
  if (props.length > 1) {
    const s = props.reduce((a: string, b: string) => `${t(a)} ${t(b)}`)
    return s
  } else {
    return t(props.toString())
  }
}

const PermissionResolveChildren = (resource: any, result: any[], parent: any[]) => {

  const list = parent.filter((x: any) => x)
  list.push(resource.name)
  resource.children.map((ele: any) => {
    PermissionResolveChildren(ele, result, list)
  })
  result.push({ ...resource, children: {}, title: list })

}

export const PermissionResolveTree = (data: any) => {
  const result: any[] = []
  data.map((item: any) => {
    PermissionResolveChildren(item, result, [])
  })
  return result
}

export const getFormatColumnsPrint = (type: any): "dd/MM/yyyy" | "dd/MM/yyyy HH:mm" | undefined => {
  if (type === 'date') {
    return 'dd/MM/yyyy'
  } else if (type === 'datetime') {
    return 'dd/MM/yyyy HH:mm'
  }
  return undefined
}

export const getContext = (arr1: IIdContext[], array2: IContextMenu[]) => {
  if (arr1) {
    return arr1.map((item: IIdContext) => {
      const rs = array2.find((i: IContextMenu) => item.id === i.key)
      return { ...rs, label: rs?.label ?? '' }
    })
  }
}
export const mapTree = (nodes: any[], callback: any) => {
  return nodes.map(node => {
    const newNode = callback(node) // xử lý node hiện tại
    if (node.children && node.children.length > 0) {
      newNode.children = mapTree(node.children, callback) // đệ quy với children
    }
    return newNode
  })
}

export const flattenTree = (nodes: any[]) => {
  let result: any[] = []
  for (const node of nodes) {
    result.push(node) // thêm node hiện tại
    if (node.children && node.children.length > 0) {
      result = result.concat(flattenTree(node.children)) // đệ quy children
    }
  }

  return result
}

export const getDataTypeColumnsPrint = (type: any): "number" | "date" | undefined => {
  if (type === 'date' || type === 'datetime') {
    return type === 'datetime' ? 'date' : type
  } else if (type === 'numeric') {
    return 'number'
  }
  return undefined
}

type Node = {
  [key: string]: any;
};

export const buildTree = (props: {
  list: Node[],
  parentValue: string | null,
  fieldParent: string,
  fieldChild: string,
  isGetParent?: boolean
}): Node[] => {
  const { list, parentValue, fieldParent, fieldChild, isGetParent } = props
  return list
    .filter(item => (item?.[fieldParent] ?? "") === (parentValue ?? "") &&
      item?.[fieldChild] !== parentValue // chặn tự tham chiếu trực tiếp
    )
    .map(item => {
      const currentId = item?.[fieldChild]
      let children: any
      if (isGetParent) {
        children = isNullOrUndefined(item?.children) ? undefined : buildTree({ fieldChild, fieldParent, list, parentValue: currentId }) ?? []
      } else {
        children = buildTree({ fieldChild, fieldParent, list, parentValue: currentId })
      }
      return {
        ...item,
        children: isGetParent ? children : (children?.length > 0 ? children : undefined)
      }
    })
}
