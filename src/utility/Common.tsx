import { Fragment } from "react"
import { useTranslation } from "react-i18next"
import { Badge, Input } from "reactstrap"
import * as Icon from 'becoxy-icons'
import moment from "moment"
import { convertToLocalDate, isObjEmpty } from "./Utils"
import { statusObjApproved, statusObjDefault } from "@src/domain/constants/constantSelect"
import styled from "styled-components"
import Avatar from "@components/avatar"
import { ContextMenuItems } from "@src/domain/constants/constantContextMenu"
import { IContextMenu } from "@src/domain/models/IContextMenu"
import initAbility from "@src/configs/acl/initialAbility"
import { userAction, userSubject } from "@src/configs/acl/ability"
import themeConfig from "@src/configs/themeConfig"
import { isNullOrUndefined, isStringNullOrEmpty } from "./hooks/isNullOrUndefined"
import api from "@src/infra/api"
import { getOption } from "./stores/getOption"

export const convertDateString = (date: Date) => {
  return new Date(date).toLocaleDateString('en-GB')
}
// export const phoneRegNormal = /^0\d{10}$|^0\d{9}$|^$/
export const phoneRegNormal = /^(0[3|5|7|8|9][0-9]{8}|\+84[3|5|7|8|9][0-9]{8})$/
export const phoneRegExp = /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/
export const numberRegExp = /^-?\\d*(\\.\\d+)?$/
export const emailRegExp = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/

const statusTemplate = (props: any) => {
  const { t } = useTranslation()
  const optionStatusActive = getOption({name: 'STATUS_USE'})
  return (
    <Badge className='text-capitalize' color={statusObjDefault[props?.status]} pill>
      {t(optionStatusActive.find((a: any) => a.value === props?.status)?.label ?? '')}
    </Badge>
  )
}

export const approvedStatusTemplate = (props: any) => {
  const { t } = useTranslation()
  const ApprovedStatus = getOption({name: 'TRANG_THAI_DUYET'})
  return (
    <Badge className='text-capitalize' color={statusObjApproved[props.status]} pill>
      {t(ApprovedStatus.find((a: any) => a.value === props.status)?.label ?? '')}
    </Badge>
  )
}
export const headerPreviewTemplate = (onClick:any) => {
  return (
    <div className="todo-item-action d-flex align-items-center w-100">
      <Icon.X
        className="fw-normal mt-25 cursor-pointer ms-auto text-white"
        fontSize={30}
        onClick={onClick}
      />
    </div>
  )
}

export const mapToOrderString = (data:any) => {
  return data
    .map((item:any) => {
      const field = item.field || ''
      const orderRaw = item.order || ''
      const order = orderRaw === 'ascend' ? 'asc' : orderRaw === 'descend' ? 'desc' : ''
      return `${field};${order}`
    })
    .join(',') // Gộp thành 1 chuỗi với dấu ;
}

const dateTimeTemplate = (props: any) => {
  return (
    <Fragment>
      {moment(props[props.column.field]).isValid() && props[props.column.field] ? moment(props[props.column.field]).format(themeConfig.system.dateTimeFormatMoment) : undefined}
    </Fragment>
  )
}
const headerTemplate = (props: any, t:any) => {
  return <div>{t(props.headerText)}</div>
}

const colorTemplate = (props: any) => {
  return props[props.column.field] ? <Input type="color" value={props[props.column.field]} /> : ''
}

export const convertDateTimeRangeToString = (date: Date, ope: string) => {
  if (ope === '>=') {
    return moment(date).startOf('day').format('YYYY-MM-DDTHH:mm:ss').toString()
  } else {
    return moment(date).endOf('day').format('YYYY-MM-DDTHH:mm:ss').toString()
  }
}
export const convertDateToString = (date: Date) => {
  return moment(date).format('YYYY-MM-DD').toString()
}

export const convertDateTimeRange = (date: Date, ope: string) => {
  if (ope === '>=') {
    return convertToLocalDate(new Date(moment(date).startOf('day').format('YYYY-MM-DDTHH:mm:ss')))
  } else {
    return convertToLocalDate(new Date(moment(date).endOf('day').format('YYYY-MM-DDTHH:mm:ss')))
  }
}

export const expressionAnd = (dictionaryAnd: any, dictionaryOr: any, listDate: any, listDateRange?: any): string => {
  const result: any[] = []
  for (const key in dictionaryAnd) {
    const items = dictionaryAnd[key]
    const conditions = items.map((item: any) => {
      return `${item.key}${item.ope}${listDateRange?.find((d: any) => d === item.key) ?  (isStringNullOrEmpty(item.value) ? null : convertDateTimeRangeToString(item.value, item.ope)) : listDate.find((d: any) => d === item.key) ? moment(item.value).format('YYYY/MM/DD') : item.value}${item.predicate}`
    })
    result.push(conditions)
  }
  return result.length > 0 ? `${result.join('').replaceAll(',', '')}and${!isObjEmpty(dictionaryOr) ? '$' : ''}` : ''
}

export const expressionOr = (dictionary: any): string => {
  let result: any = ''
  for (const key in dictionary) {
    const items = dictionary[key]
    const conditions = items.map((item: any) => {
      return `${item.key}${item.ope}${item.value}`
    })
    let joinedConditions = ''
    if (result !== '') {
      joinedConditions += `$${conditions.join(';')};or`
    } else {
      joinedConditions += `${conditions.join(';')};or`
    }
    result += joinedConditions
  }
  return result
}


const checkObj: any = {
  false: 'danger',
  true: 'success'
}

const checkTemplate = (props: any) => {
  return (
    <Fragment>
      <Badge className='icon-capitalize p-25' color={checkObj[props[props.column.field]]} pill>
        {props[props.column.field] ? <Icon.Check fontSize={12} /> : <Icon.X fontSize={12} />}
      </Badge>
    </Fragment>
  )
}

const extractContent = (s: any) => {
  const span = document.createElement('span')
  span.innerHTML = s
  return span.textContent || span.innerText
}

const sizeTemplate = (props: any) => {
  const size = props?.rowData?.size / (1024 ** 2)
  
  return (
    <Fragment>
      {size.toFixed(2)}MB
    </Fragment>
  )
}


const LabelCompoent = styled.div`
.avatar .avatar-content {
  width: 23px;
  height: 23px;
}
`
const renderLabelComponent = (props: any) => {  
  return (
    <LabelCompoent className="d-flex align-items-center">
      <Avatar img={props.image || (props.photo ?? '')} initials content={props.label ?? ''} imgHeight='23' imgWidth='23' />
      <span className='ms-50'>{props.label}</span>
    </LabelCompoent>)
}

const validateEmail = (data: string) => {
  if (emailRegExp.test(data)) {
    return (true)
  }
  return (false)
}

const validatePhone = (data: string) => {
  if (phoneRegExp.test(data)) {
    return (true)
  }
  return (false)
}

const checkIsNumber = (data: any) => {
  if (data === '') {
    return (true)
  } else {
    return !isNaN(data)
  }
}
export const isNumber = (val: any) => {
  return typeof (val) === 'number' || (!isNaN(Number(val)) && val?.toString().trim() !== '')
}
export const isBoolean = (val: any) => {
  return typeof (val) === 'boolean'
}
const checkValidateDate = (data: string) => {
  return !isNaN(+(new Date(data)))
}

const excelDateToJSDate = (serial: any) => {
  const utc_days : any = Math.floor(serial - 25569)
  const utc_value : any = utc_days * 86400
  const date_info: any = new Date(utc_value * 1000)
  const fractional_day: any = serial - Math.floor(serial) + 0.0000001
  let total_seconds: any = Math.floor(86400 * fractional_day)
  const seconds: any = total_seconds % 60
  total_seconds -= seconds
  const hours: any = Math.floor(total_seconds / (60 * 60))
  const minutes: any = Math.floor(total_seconds / 60) % 60
  return new Date(date_info.getFullYear(), date_info.getMonth(), date_info.getDate(), hours, minutes, seconds)
}

const renderFilter = (qFilter:any[], qSelect:any[], lKeyOr:any[], lDataRange:any[]) => {
  const dictOr:any = {}
  const dictAnd:any = {}
  const arr = [...qFilter, ...qSelect]
  arr.filter((x: any) => lKeyOr.includes(x.key)).forEach((item: any) => {
    if (dictOr[item.key]) {
      dictOr[item.key].push({ ...item })
    } else {
      dictOr[item.key] = [{ ...item }]
    }
  })
  arr.filter((x: any) => !lKeyOr.includes(x.key)).forEach((item: any) => {
    if (dictAnd[item.key]) {
      dictAnd[item.key].push({ ...item })
    } else {
      dictAnd[item.key] = [{ ...item }]
    }
  })

  return `${expressionAnd(dictAnd, dictOr, [], lDataRange)}${expressionOr(dictOr)}`
}

export  const listContext = (actions: string[], subject: keyof typeof userSubject) => {
  const result = actions.map(x => {
    const perm = ContextMenuItems.find((a: IContextMenu) => a.key === x)
    if (perm) {
      return initAbility.can(userAction.FULLCONTROL ?? userAction[perm?.action as keyof typeof userAction], userSubject[subject]) && x
    } else {
      return false
    }
  })
  return result.filter(Boolean)
}

interface IDataAdress {
  address?:string | undefined
  ward?:string | undefined
  district?:string | undefined
  province?:string | undefined
  country?:string | undefined
}
const setAddress = (data:IDataAdress) => {
  if (isObjEmpty(data)) {
    return ''
  }
  const address = []
  if (data.address) {
    address.push(data.address)
  }
  if (data.ward) {
    address.push(data.ward)
  }
  if (data.district) {
    address.push(data.district)
  }
  if (data.province) {
    address.push(data.province)
  }
  if (data.country) {
    address.push(data.country)
  }
  return address.join(', ')
}

export const convertDate = (data:any) => {
  return isNullOrUndefined(data) ? '' : moment(data).format(themeConfig.system.dateFormatMoment)
} 

export const convertDateTime = (data:any) => {
  return isNullOrUndefined(data) ? '' : moment(data).format(themeConfig.system.dateTimeFormatMoment)
} 
export const apiExternalInterface:any = {
  apiGetColumns: api.configApi.getcolumn,
  apiGetOption: api.configApi.getoption,
  apiGetDataView: api.configApi.getdataview
}
export {
  renderLabelComponent,
  statusTemplate,
  headerTemplate,
  dateTimeTemplate,
  checkTemplate,
  colorTemplate,
  extractContent,
  sizeTemplate,
  validateEmail,
  validatePhone,
  checkIsNumber,
  checkValidateDate,
  excelDateToJSDate,
  renderFilter,
  setAddress
}
