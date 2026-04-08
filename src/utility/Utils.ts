import { IContextMenu, IIdContext } from '@src/domain/models/IContextMenu'
import { lazy } from 'react'
import { DefaultRoute } from '../router/routes'
import moment from 'moment'
import { isNullOrUndefined, isStringNullOrEmpty } from './hooks/isNullOrUndefined'
import {CDN_URL_VIEW, REPLACE_STRING_CDN} from "@src/domain/constants"
import axios from 'axios'
import {
  currencies,
  defaultNumericConfig,
  INumericFormatted,
  ITypeNumericFormatted
} from "@src/domain/constants/constantConfigNumeric"
import { numericFormatter } from 'react-number-format'
import { currencySymbols } from './hooks/currency-code'
import { userAction } from '@src/configs/acl/ability'
import initAbility from '@src/configs/acl/initialAbility'
import { IColumnSelectTable, ICommandSettings, IWrapSettings } from 'be-table-template'
import { t } from 'i18next'

export const getSelectOrganization: any = () => (JSON.parse(localStorage.getItem('organization') ?? '{}'))
export const getCurrentOrganizationId: any = () => (JSON.parse(localStorage.getItem('organization') ?? '{}'))?.id

const localConfig = localStorage.getItem('configNumeric')
export const configNumber = localConfig ? JSON.parse(localConfig) : defaultNumericConfig

const allMenuString:any = localStorage.getItem('resources') ?? '[]'
const allMenu:any[] = allMenuString ? JSON.parse(allMenuString) : []

export const loginId = localStorage.getItem('sub')
const lag = window.localStorage.getItem('i18nextLng')
export const lang = lag ? lag : 'vi'
export const localeLanguage = require(`@public/assets/data/locales/${lang}.json`)

export const wrapSettingsDefault: IWrapSettings = { wrapMode: 'Header' }
export const commandSettingsDefault: ICommandSettings = {
  confirmDialog: true
}
export const convertDate = (listDate: string[], key: string, param: any) => {
  const object = listDate.find((d) => d === key)
  if (object) {
    return moment(param).format('YYYY/MM/DD')
  }
  return param
}
// ** Checks if an object is empty (returns boolean)
export const isObjEmpty = (obj: any) => {
  if (isNullOrUndefined(obj)) {
    return true
  } else {
    return Object.keys(obj).length === 0
  }
}

export const findItem = (array:any[] = [], key: string, value: any) => {
  for (const item of array) {
    const result:any = item[key] === value ? item : findItem(item.children, key, value)
    if (result) {
      return result
    }
  }
}
export const renderAddress = (arr:any[]) => {
  return arr.filter(a => !isNullOrUndefined(a) && a !== '').join(', ')
}

export const connectAddress = (item:any) => {
  const arr = [item?.address, item?.ward, item.province, item.country]
  return arr.filter(a => !isStringNullOrEmpty(a)).join(', ')
}

export const setDataNull = (data: any) => {
  return data && data !== null ? `, ${data}` : ''
}

// ** Returns K format from a number
export const kFormatter = (num: any) => (num > 999 ? `${(num / 1000).toFixed(1)}k` : num)

// ** Converts HTML to string
export const htmlToString = (html: any) => html.replace(/<\/?[^>]+(>|$)/g, '')

// ** Checks if the passed date is today
const isToday = (date: any) => {
  const today = new Date()
  return (
    /* eslint-disable operator-linebreak */
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
    /* eslint-enable */
  )
}

/**
 ** Format and return date in Humanize format
 ** Intl docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/format
 ** Intl Constructor: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat
 * @param {String} value date to format
 * @param {Object} formatting Intl object to format with
 */
// export const formatDate = (value: any, formatting: any = { month: 'short', day: 'numeric', year: 'numeric' }) => {
//   if (!value) { return value }
//   return new Intl.DateTimeFormat('en-US', formatting).format(new Date(value))
// }

// ** Returns short month of passed date
export const formatDateToMonthShort = (value: any, toTimeForCurrentDay = true) => {
  const date = new Date(value)
  let formatting: any = { month: 'short', day: 'numeric' }

  if (toTimeForCurrentDay && isToday(date)) {
    formatting = { hour: 'numeric', minute: 'numeric' }
  }

  return new Intl.DateTimeFormat('en-US', formatting).format(new Date(value))
}

function padTo2Digits(num: any) {
  return num.toString().padStart(2, '0')
}

export const formatDate = (date: any) => {
  const d = new Date(date)
  const rs = isNullOrUndefined(date) ? null : [
    padTo2Digits(d.getDate()),
    padTo2Digits(d.getMonth() + 1),
    d.getFullYear()
  ].join('/')
  return rs
}

export const formatDateTime = (date: any) => {
  const d = new Date(date)
  const rs = isNullOrUndefined(date) ? null : [
    padTo2Digits(d.getDate()),
    padTo2Digits(d.getMonth() + 1),
    d.getFullYear()
  ].join('/').concat(' ', padTo2Digits(d.getHours())).concat(':', padTo2Digits(d.getMinutes()))
  return rs
}

export const mapObject = (data: any, listObjectDate?: any) => {
  const newObj: any = {}
  for (const [k, v] of Object.entries(data)) {
    newObj[k] = v === '' ? undefined : v
    if (listObjectDate?.length > 0) {
      if (listObjectDate.find((x: any) => x === k) && v) {
        newObj[k] = v ? moment(v).format() : undefined
      }
    }
  }
  return newObj
}

export const mapObjectDate = (data: any, listObjectDate: any) => {
  const newObj: any = {}
  for (const [name, value] of Object.entries(data)) {
    newObj[name] = value
    if (listObjectDate.includes(name) && value) {
      const date = moment(value).toDate()
      newObj[name] = new Date(date.getTime() + Math.abs(date.getTimezoneOffset() * 60000))
    }
  }
  return newObj
}

export const findItemInTree: any = (items: any[], filter: string, keyFilter: string = 'value', keyChildren: string = 'children') => {
  for (let index = 0; index < items.length; index++) {
    const item = items[index]
    if (item[keyFilter] === filter) {
      return { ...item }
    } else if (item[keyChildren]?.length > 0) {
      const itemFilter = findItemInTree(item[keyChildren], filter, keyFilter, keyChildren)
      if (itemFilter) {
        return itemFilter
      }
    }
  }
}
export const mapTree = (nodes: any[], callback:any) => {
  return nodes.map(node => {
    const newNode = callback(node) // xử lý node hiện tại
    if (node.children && node.children.length > 0) {
      newNode.children = mapTree(node.children, callback) // đệ quy với children
    } 
    return newNode
  })
}

export const flattenTree = (nodes:any[]) => {
  let result:any[] = []
  for (const node of nodes) {
    result.push(node) // thêm node hiện tại
    if (node.children && node.children.length > 0) {
      result = result.concat(flattenTree(node.children)) // đệ quy children
    }
  }

  return result
}

export const convertToLocalDate = (data: Date | undefined | null) => {
  const date = moment(data).toDate()
  return isNullOrUndefined(data) ? undefined : new Date(date.getTime() + Math.abs(date.getTimezoneOffset() * 60000))
}
/**
 ** Return if user is logged in
 ** This is completely up to you and how you want to store the token in your frontend application
 *  ? e.g. If you are using cookies to store the application please update this function
 */
export const isUserLoggedIn = () => localStorage.getItem('userData')
// export const getUserData = () => JSON.parse(localStorage.getItem('userData'))
export const getUserData = () => (localStorage.getItem('userData'))

/**
 ** This function is used for demo purpose route navigation
 ** In real app you won't need this function because your app will navigate to same route for each users regardless of ability
 ** Please note role field is just for showing purpose it's not used by anything in frontend
 ** We are checking role just for ease
 * ? NOTE: If you have different pages to navigate based on user ability then this function can be useful. However, you need to update it.
 * @param {String} userRole Role of user
 */
export const getHomeRouteForLoggedInUser = (user: any) => {
  if (user) { return DefaultRoute }
  // if (userRole === 'client') { return '/access-control' }
  return '/login'
}

// ** React Select Theme Colors
export const selectThemeColors = (theme: any) => ({
  ...theme,
  colors: {
    ...theme.colors,
    primary25: '#7367f01a', // for option hover bg-color
    primary: '#7367f0', // for selected option bg-color
    neutral10: '#7367f0', // for tags bg-color
    neutral20: '#ededed', // for input border-color
    neutral30: '#ededed' // for input hover border-color
  }
})

export const setCookie = (cName: string, cValue: any, exDays: any) => {
  const d = new Date()
  d.setTime(d.getTime() + (exDays * 24 * 60 * 60 * 1000))
  const expires = `expires=${d.toUTCString()}`
  document.cookie = `${cName}=${cValue}; ${expires};path=/`
}

export const getCookie = (cname: any) => {
  const name = `${cname}=`
  const decodedCookie = decodeURIComponent(document.cookie)
  const ca = decodedCookie.split(';')
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i]
    while (c.charAt(0) === ' ') {
      c = c.substring(1)
    }
    if (c.indexOf(name) === 0) {
      return c.substring(name.length, c.length)
    }
  }
  return ""
}

export const deleteAllCookie = () => {
  const cookies = document.cookie.split(";")

  for (let i = 0; i < cookies.length; i++) {
    const cookie = cookies[i]
    const eqPos = cookie.indexOf("=")
    const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie
    document.cookie = `${name}=;expires=0"`
  }
}

const clean = (obj: any) => {
  if (!isObjEmpty(obj)) {
    for (const propName in obj) {
      if (obj[propName] === null || obj[propName] === undefined || obj[propName].length === 0) {
        delete obj[propName]
      }
    }
    return obj
  }
}

export const recurseList = (obj: any) => {
  return Object.keys(obj).reduce((acc: Object[], cur) => {
    if (obj[cur] instanceof Object) {
      const data: Object[] = {
        ...obj[cur]
      }
      clean(data)
      const children = recurseList(obj[cur])
      if (children.length) {
        clean(obj[cur])
      }
      acc.push(data)
    }
    return acc
  }, [])
}

export const nestArray = (items: any, id = null, link = 'parent') => {
  return items
    .filter((item: any) => item[link] === id)
    .map((item: any) => ({
      ...item,
      children: nestArray(items, item.id)
    }))
}

const rs: any = []
export const listPermission = (arr: any) => {
  arr.map((item: any) => {
    if (item.children) {
      rs.push({
        code: item.code,
        privileges: item.privileges
      })
      listPermission(item.children)
    } else {
      rs.push({
        code: item.code,
        privileges: item.privileges
      })
    }
  })
  return rs
}

const getPermission: any = []
export const listPermission2 = (arr: any) => {
  arr.map((item: any) => {
    if (item.children) {
      getPermission.push({
        code: item.code,
        privileges: item.privileges
      })
      listPermission2(item.children)
    } else {
      getPermission.push({
        code: item.code,
        privileges: item.privileges
      })
    }
  })
  return getPermission
}

export const formatBytes = (props: any, decimals = 2) => {
  if (!+props.size) {
    return '0 Bytes'
  }
  const k = 1024
  const dm = decimals < 0 ? 0 : decimals
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']
  const i = Math.floor(Math.log(props.size) / Math.log(k))
  return `${parseFloat((props.size / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`
}

// export const getContext = (arr1: IIdContext[], array2: IContextMenu[]) => {
//   if (arr1) {
//     return arr1.map((item: IIdContext) => {
//       const rs = array2.find((i: IContextMenu) => item.id === i.id)
//       return {...rs}
//     })
//   }
// }
export const getContext = (arr1: IIdContext[], array2: IContextMenu[]) => {
  if (arr1) {
    return arr1.map((item: IIdContext) => {
      const rs = array2.find((i: IContextMenu) => item.id === i.key)
      return {...rs, label: t(rs?.label ?? '')}
    })
  }
}

export const getDuplicate2Array = (source: any, target: any) => {
  const dup: any = []
  const rs = [...target]
  for (let i = 0; i < source.length; i++) {
    const srcObj: any = source[i]
    const tarObj: any = rs.find(function (obj: any) {
      return obj.name === srcObj.name
    })
    if (tarObj) {
      dup.push(srcObj)
    }
  }
  return dup
}

export const getDjf2Array = (source: any, target: any) => {
  const rs = [...target]
  for (let i = 0; i < source.length; i++) {
    const srcObj: any = source[i]
    const tarObj: any = rs.find(function (obj: any) {
      return obj.name === srcObj.name
    })

    if (!tarObj) {
      rs.push(srcObj)
    }
  }
  return rs
}

// find object by value of key
export const getObject = (array: any, key: any, value: any) => {
  let o
  array.some(function iter(a: any) {
    if (a[key] === value) {
      o = a
      return true
    }
    return Array.isArray(a.children) && a.children.some(iter)
  })
  return o
}
export const loadComponent = (name: string) => {
  if (name === undefined || name === null || name === '') {
    return require("./../views/charts/components/defaultTemplate").default
  }
  return require(`./../views/charts/components/${name}.tsx`).default
}
export const importView = (name: string) => {
  const Data = lazy(() => import(`./../views/charts/components/${name}`)
    .catch(() => import(`./../views/charts/components/defaultTemplate`)))

  return Data
}
export const deleteObjByValue = (arr: any[], field: any) => {
  const rs = arr.filter(function (el) {
    if (!el[field] || el[field] === '') {

    } else  {
      return el[field]
    }

  })
  return rs
}
// export const msToHMS = (ms: number) => {
//   const seconds : number = ms / 1000
//   const hours : number = parseInt(seconds / )
//   seconds = seconds % 3600
//   const minutes : number = parseInt(seconds / 60)
//   seconds = seconds % 60
//   return seconds
// }
// ** Checks if an object is empty (returns boolean)


export const reverseString = (str: any): string => {
  return (str === '') ? '' : reverseString(str.substr(1)) + str.charAt(0)
}

export const getString = (str: string, regex: any) => {
  if (str.length > 0) {
    const revers = reverseString(str)
    const index = revers.search(regex)
    const preRs = revers.substring(0, index)
    const rs = reverseString(preRs)
    return rs
  }
  return ''
}

export const lowercaseFirstLetter = (str: any) => {
  const s = str.toString()
  return s.substring(0, 1).toLowerCase() + s.substring(1)
}

export const generateUUID = () => { // Public Domain/MIT
  let d = new Date().getTime()//Timestamp
  let d2 = ((typeof performance !== 'undefined') && performance.now && (performance.now() * 1000)) || 0//Time in microseconds since page-load or 0 if unsupported
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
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

export const editorBeforeUpload = (str: string) => {
  const search: any = CDN_URL_VIEW
  const replace: any = REPLACE_STRING_CDN
  const rs = str ? str.replace(search, replace) : ''
  return rs

}

export const editorBeforeView = (str: string) => {
  const search: any = REPLACE_STRING_CDN
  const replace: any = CDN_URL_VIEW

  const rs = str ? str.replace(search, replace) : ''
  return rs
}


export const flattenArray = (arr:any) => {
  if (!arr) { return [] }
  return arr.reduce((r:any, { children, ...rest}:any) => {
    r.push(rest)
    if (children) { r.push(...flattenArray(children)) }
    return r
  }, [])
}

export const arrayToString = (arr?:any[], char?: string) => {
  if (isNullOrUndefined(arr)) {
    return undefined
  } else {
    const res = arr?.reduce((a: any, b:any) => {
      return a === '' ? b : `${a}${char ?? ','}${b}`
    }, '')
    return res
  }
}

export const convertArrayWithIndent = (inputArray: any[], parentIndent = 0) => {
  if (inputArray) {
    return inputArray.map(item => {
      const indent = parentIndent

      if (item.children && item.children.length > 0) {
        item.children = convertArrayWithIndent(item.children, indent + 1)
      }

      return { ...item, indent }
    })
  } else {
    return []
  }
}

export const downloadFile = async (path: string, fileName: string) => {
  const url = `${CDN_URL_VIEW}/${path}`
  try {
    const response = await axios.get(url, { responseType: 'blob' })
    const dataUrl = URL.createObjectURL(new Blob([response.data]))

    const a = document.createElement('a')
    a.href = dataUrl
    a.download = fileName
    document.body.appendChild(a)
    a.click()
    a.remove()
  } catch (error) {
    console.error('Error downloading file:', error)
  }
}

export const getFirstLetter = (name?: string | undefined): string | undefined => {
  const normalizedString = name?.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d")
  const firstLetters = normalizedString?.split(' ').map((word) => word[0]).join('').toUpperCase()
  return firstLetters ?? undefined
}

export const newGuid = () => {
  for (let i = 0; i < 20; i++) {
    const id = crypto.randomUUID()
    return id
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

export const calculateExchange = (value?: any, calculation?: string, rate?: any) => {
  if (calculation === '*') {
    return (value ?? 0) * (rate ?? 1)
  } else if (calculation === '/') {
    return (value ?? 0) / (rate ?? 1)
  } else {
    return (value ?? 0)
  }
}
export const handleCaculater = (val: any, currency: any) => {
  if (currency === 'VND') {
    return Math.round(val)
  } else {
    return val
  }
}
export const typeDecimal = (type: ITypeNumericFormatted) => {
  if (type) {
    switch (type) {
    case 'allocationRatio':
      return (configNumber.allocationRatio || configNumber.allocationRatio === 0) ? Number(configNumber.allocationRatio) : 0
    case 'exchangeMoney':
      return (configNumber.exchangeMoney || configNumber.exchangeMoney === 0) ? Number(configNumber.exchangeMoney) : 0
    case 'overseaMoney':
      return (configNumber.overseaMoney || configNumber.overseaMoney === 0) ? Number(configNumber.overseaMoney) : 0
    case 'quantity':
      return (configNumber.quantity || configNumber.quantity === 0) ? Number(configNumber.quantity) : 0
    case 'rate':
      return (configNumber.rate || configNumber.rate === 0) ? Number(configNumber.rate) : 0
    case 'ratio':
      return (configNumber.ratio || configNumber.ratio === 0) ? Number(configNumber.ratio) : 0
    case 'unitPriceExchange':
      return (configNumber.unitPriceExchange || configNumber.unitPriceExchange === 0) ? Number(configNumber.unitPriceExchange) : 0
    case 'so_cong':
      return (configNumber.so_cong || configNumber.so_cong === 0) ? Number(configNumber.so_cong) : 0
    case 'unitPriceOversea':
      return (configNumber.unitPriceOversea || configNumber.unitPriceOversea === 0) ? Number(configNumber.unitPriceOversea) : 0
    default:
      return 0
    }
  } else {
    return 0
  }
}

export const numericFormatted = ({value, type, currency, decimalScale, suffix} : INumericFormatted) => {

  const after = value?.toString()?.split('.')

  const dec = !Number(after?.[1]) ? 0 : (decimalScale || decimalScale === 0) ? decimalScale : typeDecimal(type)

  const values = !isNullOrUndefined(value) ? ((dec || dec === 0) ? parseFloat(Number(value).toFixed(dec)).toString() : value.toString()) : '0'

  const numericFormatProps = {
    thousandSeparator: checkThousandSeparator(configNumber.thousandSeparatorDisplay, configNumber.decimalSeparatorDisplay),
    decimalSeparator: checkDecimalSeparator(configNumber.thousandSeparatorDisplay, configNumber.decimalSeparatorDisplay),
    prefix: currency && currency !== 'VND' ? currencies[currency]?.symbol : undefined, //symbol currency phía trước
    suffix: suffix ?? (currency && currency === 'VND' ? ` ${currencies[currency]?.symbol}` : undefined), //symbol currency phía sau
    decimalScale: dec
    // fixedDecimalScale: fixedDecimalScale ?? false
  }
  return  numericFormatter(values, numericFormatProps)
}

export const numberFormatCurrency = (value: any, currency?:string, fraction?: number) => {

  const currencyCode = currency ?? 'VND'
  // Làm tròn số với số chữ số thập phân mong muốn
  const formattedAmount = Number(value).toFixed(fraction ?? typeDecimal('quantity'))

  // Phân tách phần nguyên và phần thập phân
  // eslint-disable-next-line prefer-const
  let [integerPart, decimalPart] = formattedAmount.split('.')

  // Thêm dấu phân cách phần nghìn
  integerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, configNumber?.thousandSeparator)

  // Ghép phần nguyên và phần thập phân với ký hiệu tiền tệ
  return `${currencyCode === 'VND' ? '' : `${currencySymbols[currencyCode] ?? ''} `}${integerPart}${decimalPart ? configNumber?.decimalSeparator : ''}${decimalPart ?? ''}${currencyCode !== 'VND' ? '' : ` ${currencySymbols[currencyCode] ?? ''}`}`
}
export const roundNumber = (num: number | undefined | null, fraction: number) => {
  if (isNullOrUndefined(num)) {
    return null
  } else {
    const base: number = 10 ** fraction
    const result: number = Math.round((num ?? 0) * base) / base
    return result
  }
}
export const roundOversea = (value: number | undefined | null) => {
  return roundNumber(value, typeDecimal('overseaMoney')) ?? 0
}
export const roundExchangeMoney = (value: number | undefined | null) => {
  return roundNumber(value, typeDecimal('exchangeMoney')) ?? 0
}
export const roundExchangeUnitPrice = (value: number | undefined | null) => {
  return roundNumber(value, typeDecimal('unitPriceExchange')) ?? 0
}
export const roundOverseaUnitPrice = (value: number | undefined | null) => {
  return roundNumber(value, typeDecimal('unitPriceOversea')) ?? 0
}
export const roundQuantity = (value: number | undefined | null) => {
  return roundNumber(value, typeDecimal('quantity')) ?? 0
}
export const roundRatio = (value: number | undefined | null) => {
  return roundNumber(value, typeDecimal('ratio')) ?? 0
}
export const roundRate = (value: number | undefined | null) => {
  return roundNumber(value, typeDecimal('rate')) ?? 0
}
export const numberConvertRate = (value: any, calculation: any, exchangeRate: any, reverse?: boolean, fraction?: number) => {
  if (fraction || fraction === 0) {
    return value ? roundNumber(eval(`${value ?? 0} ${(reverse ? (calculation ?? "*") === "*" ? "/" : "*" : calculation ?? "*")} ${exchangeRate ? exchangeRate : 1}`), fraction) : 0
  } else {
    return value ? eval(`${value ?? 0} ${(reverse ? (calculation ?? "*") === "*" ? "/" : "*" : calculation ?? "*")} ${exchangeRate ? exchangeRate : 1}`) : 0
  }
}

export const cleanObject = (obj: any) => {
  if (!isObjEmpty(obj)) {
    for (const propName in obj) {
      if (obj[propName] === null || obj[propName] === undefined || obj[propName].length === 0) {
        delete obj[propName]
      }
    }
    return obj
  }
}

interface IReturnGetPermissionByUserSubject {
  hasPerRead: boolean
  hasPerApprove: boolean
  hasPerCancel: boolean
  fullControl: boolean
  hasPerDelete: boolean
  hasPerAdd: boolean
  hasPerEdit: boolean
  fullControlDept: boolean
}
export const getPermissionByUserSubject = (userSubject: any): IReturnGetPermissionByUserSubject => {
  const hasPerAdd = initAbility.can(userAction.ADD, userSubject)
  const hasPerEdit = initAbility.can(userAction.EDIT, userSubject)
  const hasPerRead = initAbility.can(userAction.OPEN, userSubject)
  const hasPerApprove = initAbility.can(userAction.APPROVE, userSubject)
  const hasPerCancel = initAbility.can(userAction.CANCEL, userSubject)
  const hasPerDelete = initAbility.can(userAction.DELETE, userSubject)
  const fullControl = initAbility.can(userAction.FULLCONTROL, userSubject)
  const fullControlDept = initAbility.can(userAction.FULLCONTROL_DEPT, userSubject)
  return {hasPerAdd, hasPerEdit, hasPerRead, hasPerApprove, hasPerCancel, hasPerDelete, fullControl, fullControlDept}
}

export const renderLink = (userSubject: any) => {  
  const _ = flattenArray(allMenu)  
  return _?.find((a:any) => a.code === userSubject)?.url
}

export const filterIncludes = (arr: any[], arrFilter: any[], s: string) => {  
  return arr.filter(a => arrFilter.some(b => (a?.[b]?.toLowerCase())?.includes(s.toLowerCase())))
}

export const getFormatColumnsPrint = (type: any): "dd/MM/yyyy" | "dd/MM/yyyy HH:mm" | undefined => {
  if (type === 'date') {
    return 'dd/MM/yyyy'
  } else if (type === 'datetime') {
    return 'dd/MM/yyyy HH:mm'
  }
  return undefined
}

export const getDataTypeColumnsPrint = (type: any): "number" | "date" | undefined => {
  if (type === 'date' || type === 'datetime') {
    return type === 'datetime' ? 'date' : type
  } else if (type === 'numeric') {
    return 'number'
  }
  return undefined
}

export const toLowerCase = (text: any) => {
  if (isStringNullOrEmpty(text)) {
    return text
  } else if (typeof text !== 'string') {
    return JSON.stringify(text).toLowerCase()
  } else {
    return text.toLowerCase()
  }
}

export const columnsSelectTable_OrderCode: IColumnSelectTable[] = [
  {
    field: 'code',
    headerText: 'Số ĐH nội bộ',
    headerTextAlign: 'left',
    showTooltip: true,
    textAlign: 'left',
    width: 100,
    minWidth: 50,
    fixedType: 'left'
  }
]

export const columnsSelectTable_Employee: IColumnSelectTable[] = [
  {
    field: 'key',
    headerText: 'Employee code',
    headerTextAlign: 'left',
    showTooltip: true,
    textAlign: 'left',
    width: 150,
    fixedType: 'left'
  },
  {
    field: 'name',
    headerText: 'Employee name',
    headerTextAlign: 'left',
    showTooltip: true,
    textAlign: 'left',
    tooltipDescription: (row: any) => {
      return row.label
    },
    width: 300
  }
]

export const columnsSelectTable_Vendor: IColumnSelectTable[] = [
  {
    field: 'key',
    headerText: 'vendorCodeDes',
    headerTextAlign: 'left',
    showTooltip: true,
    textAlign: 'left',
    width: 150,
    fixedType: 'left'
  },
  {
    field: 'name',
    headerText: 'vendorNameDes',
    headerTextAlign: 'left',
    showTooltip: true,
    textAlign: 'left',
    tooltipDescription: (row: any) => {
      return row.label
    },
    width: 300
  }
]

export const columnsSelectTable_ProductKH_NB: IColumnSelectTable[] = [
  {
    field: 'customerProductCode',
    headerText: 'productCodeKH',
    headerTextAlign: 'left',
    showTooltip: true,
    textAlign: 'left',
    width: 200,
    minWidth: 200,
    fixedType: 'left'
  },
  {
    field: 'customerProductName',
    headerText: 'productNameKH',
    headerTextAlign: 'left',
    showTooltip: true,
    textAlign: 'left',
    tooltipDescription:(row:any) => {
      return row.label
    },
    width: 300,
    minWidth: 300
  },
  {
    field: 'code',
    headerText: 'productCodeInternal',
    headerTextAlign: 'left',
    showTooltip: true,
    textAlign: 'left',
    width: 200,
    minWidth: 200,
    fixedType: 'left'
  },
  {
    field: 'name',
    headerText: 'productNameInternal',
    headerTextAlign: 'left',
    showTooltip: true,
    textAlign: 'left',
    tooltipDescription:(row:any) => {
      return row.label
    },
    width: 300,
    minWidth: 300
  }
]

export const columnsSelectTable_ProductNB: IColumnSelectTable[] = [
  {
    field: 'code',
    headerText: 'productCodeInternal',
    headerTextAlign: 'left',
    showTooltip: true,
    textAlign: 'left',
    width: 200,
    minWidth: 200,
    fixedType: 'left'
  },
  {
    field: 'name',
    headerText: 'productNameInternal',
    headerTextAlign: 'left',
    showTooltip: true,
    textAlign: 'left',
    tooltipDescription: (row: any) => {
      return row.label
    },
    width: 300,
    minWidth: 300
  }
]

export const mapAndExpandTree = (nodes: any[]): any[] => {
  return nodes.map(node => {
    const mappedNode = {
      ...node,
      value: node.id,
      key: node.code,
      label: node.name
    }

    if (Array.isArray(node.children) && node.children.length > 0) {
      mappedNode.expanded = true
      mappedNode.children = mapAndExpandTree(node.children)
    } else {
      mappedNode.children = []
    }

    return mappedNode
  })
}

export const getCultName = (name: string) => {
  const cultureName = (name?.includes("-CN") || name?.includes("China") || name?.includes("cn")) ? "zh-CN" : (name?.includes("-eng") || name?.includes("-ENG")) ? "en-US" : (name?.includes("-jp") || name?.includes("-JP")) ? 'ja-JP' : "vi-VN"
  return cultureName
}

export const getLineNumber = (path?: string) => {
  const match = path?.match(/\[(\d+)\]/)
  return match ? Number(match[1]) + 1 : ''
}

export const formatCompactNumber = (num: number, locale?: 'vi'): string => {
  const absNum = Math.abs(num)
  let value = num
  let suffix = ""

  if (absNum >= 1_000_000_000) {
    value = num / 1_000_000_000
    suffix =  locale === 'vi' ? 'tỷ đồng' : "B"
  } else if (absNum >= 1_000_000) {
    value = num / 1_000_000
    suffix =  locale === 'vi' ? 'triệu đồng' : "M"
  } else if (absNum >= 1_000) {
    value = num / 1_000
    suffix =  locale === 'vi' ? 'nghìn đồng' : "K"
  } else {
    return num.toString()
  }
  
  return `${numericFormatted({value, decimalScale: 2})} ${suffix}`
}