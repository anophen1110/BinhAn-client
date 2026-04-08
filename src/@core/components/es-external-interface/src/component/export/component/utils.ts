//** React Imports
// eslint-disable-next-line unused-imports/no-unused-imports
import React, { useEffect } from 'react'

const lag = window.localStorage.getItem('i18nextLng')
export const lang = lag ? lag : 'vi'
export const localeLanguage = require(`@public/assets/data/locales/${lang}.json`)

export const useOnClickOutside = (ref: any, handler: any) => {
  useEffect(
    () => {
      const listener = (event: any) => {
        // ** Do nothing if clicking ref's element or descendent elements
        if (!ref.current || ref.current.contains(event.target)) {
          return
        }

        // ** Call passed function on click outside
        handler(event)
      }

      document.addEventListener('mousedown', listener)
      document.addEventListener('touchstart', listener)

      return () => {
        document.removeEventListener('mousedown', listener)
        document.removeEventListener('touchstart', listener)
      }
    },
    // ** Add ref and handler to effect dependencies
    // ** It's worth noting that because passed in handler is a new ...
    // ** ... function on every render that will cause this effect ...
    // ** ... callback/cleanup to run every render. It's not a big deal ...
    // ** ... but to optimize you can wrap handler in useCallback before ...
    // ** ... passing it into this hook.
    [ref, handler]
  )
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

export const isNullOrUndefined = (d: any) => {
  if (d === null || d === undefined) {
    return true
  }
  return false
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
/**
 * format chuỗi kí tự số
 * @param str chuỗi số cần format
 * @param decimalSeparator kí tự thập phân
 * @param thousandSeparator kí tự phân cách hàng nghìn
 * @param fraction số kí tự thập phân
 * @param isDone đã nhập xong
 * @returns 
 */

export const formartNumberic = (str: string | number, decimalSeparator: string, thousandSeparator: string, fraction: number = 10, isDone?: boolean, haveNegative: boolean = true) => {
  if (isDone) {
    str = roundNumber(Number(str), fraction)
  }
  // eslint-disable-next-line
  if (str || str == '0') {
    str = str.toString()
    const value = decimalSeparator !== '.' ? str.toString().replaceAll(".", decimalSeparator ?? '') : str
    const arr = value.toString().split(decimalSeparator ?? '', 2)
    let flag = value.toString().includes(decimalSeparator ?? '')

    if (arr[0].length < 3) {
      return flag ? `${arr[0]}${decimalSeparator}${arr[1]?.substring(0, fraction) ?? ''}` : arr[0]
    } else {
      let flagNegative = false
      if (arr[0][0] === '-') {
        flagNegative = true
        arr[0] = arr[0].substring(1, arr[0].length)
      }
      let count = 0
      for (let i = arr[0].length - 2; i >= 0; i--) {
        if ((arr[0].length - i - count) % 3 === 0 && i > 0) {
          arr[0] = `${arr[0].substring(0, i)}${thousandSeparator}${arr[0].substring(i, arr[0].length)}`
          count++
        }
      }
      if (arr[0].lastIndexOf(thousandSeparator ?? '') === arr[0].length - 1) {
        arr[0] = arr[0].slice(0, arr[0].length - 1)
      }
      if (isDone) {
        flag = (arr[1]?.substring(0, fraction) ?? '') !== ''
      }
      if (flagNegative && haveNegative) {
        arr[0] = ('-').concat(arr[0])
      }
      return flag ? `${arr[0]}${decimalSeparator}${arr[1]?.substring(0, fraction) ?? ''}` : arr[0]
    }
  } else {
    return ''
  }
}

export const roundNumber = (num: number, fraction: number) => {
  const base: number = 10 ** fraction
  const result: number = Math.round(num * base) / base
  return result
}

export const formatDateTime = (data: any, format: string = 'dd/MM/yyyy') => {
  if (!data) {
    return ''
  }
  const date = new Date(data)
  const map: any = {
    dd: String(date.getDate()).padStart(2, '0'),
    MM: String(date.getMonth() + 1).padStart(2, '0'),
    yyyy: date.getFullYear(),
    HH: String(date.getHours()).padStart(2, '0'),
    mm: String(date.getMinutes()).padStart(2, '0')
  }

  return format.replace(/dd|MM|yyyy|HH|mm/g, (match: any) => map[match])
}
