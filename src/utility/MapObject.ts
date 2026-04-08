import { ERRORCODE } from "@src/domain/constants"
import moment from "moment"
import { UseFormSetError } from "react-hook-form"
import Swal from 'sweetalert2'
import withReactContent from "sweetalert2-react-content"
import { connectString } from "./context/map-object"
const MySwal = withReactContent(Swal)

export const mapObjectError = (rs: any, setError: UseFormSetError<any>, t: Function) => {
  for (let i = 0; i < rs.errors.length; i++) {
    if (rs.errors[i].propertyName === '') {
      MySwal.fire({
        title: t('Errors'),
        text: connectString(t, [rs.errors[i].propertyName, rs.errors[i].errorMessage]),
        allowOutsideClick: false,
        showCancelButton: true,
        showConfirmButton: false,
        cancelButtonText: t("Ok"),
        customClass: {
          cancelButton: "btn btn-danger ms-1"
        },
        buttonsStyling: false
      })
      break
    }
    const name = rs.errors[i].propertyName[0].toLowerCase() + rs.errors[i].propertyName.slice(1)
    setError(name, { type: 'custom', message: connectString(t, [rs.errors[i].propertyName, rs.errors[i].errorMessage]) })
  }
}


export const mapObjectError2 = (rs: any, t: Function) => {
  MySwal.fire({
    title: t('Errors'),
    html: t(rs).replace(/\n/g, '<br/>'),
    allowOutsideClick: false,
    showCancelButton: true,
    showConfirmButton: false,
    cancelButtonText: t('Ok'),
    customClass: {
      cancelButton: 'btn btn-danger ms-1'
    },
    buttonsStyling: false
  })

}

export const mapObjectErrorMessage = (rs: any, t: Function) => {
  if (rs.errors?.length > 0) {
    MySwal.fire({
      title: t('Errors'),
      text: connectString(t, [rs.errors[0].propertyName, rs.errors[0].errorMessage]),
      allowOutsideClick: false,
      showCancelButton: true,
      showConfirmButton: false,
      cancelButtonText: t("Ok"),
      customClass: {
        cancelButton: "btn btn-danger ms-1"
      },
      buttonsStyling: false
    })
  }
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

export const mapObjectDateTime = (data: any, listObjectDate: any, listObjectTime: any) => {
  const newObj: any = {}
  for (const [name, value] of Object.entries(data)) {
    newObj[name] = value
    if (listObjectDate.includes(name) && value) {
      const date = moment(value).toDate()
      newObj[name] = new Date(date.getTime() + Math.abs(date.getTimezoneOffset() * 60000))
    } else if (listObjectTime && listObjectTime.includes(name) && value) {
      newObj[name] = moment(value).format('HH:mm:ss')
    }
  }
  return newObj
}

export const mapObjectTime = (data: any, listObjectTime: any) => {
  const newObj: any = {}
  for (const [name, value] of Object.entries(data)) {
    newObj[name] = value
    if (listObjectTime && listObjectTime.includes(name) && value) {
      newObj[name] = moment(value).format('HH:mm:ss')
    }
  }
  return newObj
}

export const SetTimeWithoutTimeZone = (date: any) => {
  const tempTime = date.split(":")
  const dt = new Date()
  dt.setHours(tempTime[0])
  dt.setMinutes(tempTime[1])
  dt.setSeconds(tempTime[2])
  return dt
}

export const msToHMS = (date: any) => {
  return date && date !== null ? moment(date).format('HH:mm:ss') : undefined
}

export const getLocalDate = (value: any) => {
  const date = moment(value).toDate()
  return new Date(date.getTime() + Math.abs(date.getTimezoneOffset() * 60000))
}

export const mapObjectErrorHandle = (rs: any, setError: UseFormSetError<any>, t: Function, handle: any, data: any) => {
  const validCode = rs.errors.find((item: any) => item.propertyName === 'Code' && item.errorCode === ERRORCODE.TRUNGMA)
  if (validCode) {
    MySwal.fire({
      title: t('Confirm'),
      text: t('The code has been used, the system will automatically generate a new code. Do you want to continue saving?'),
      allowOutsideClick: false,
      showCancelButton: true,
      confirmButtonText: t('Continue'),
      cancelButtonText: t("Cancel"),
      customClass: {
        confirmButton: "btn btn-primary",
        cancelButton: "btn btn-danger ms-1"
      },
      buttonsStyling: false
    }).then(async (result) => {
      if (result.value) {
        handle(data)
      }
    })
  } else {
    for (let i = 0; i < rs.errors.length; i++) {
      if (rs.errors[i].propertyName === '') {
        MySwal.fire({
          title: t('Errors'),
          text: rs.errors[i].errorMessage,
          allowOutsideClick: false,
          showCancelButton: true,
          showConfirmButton: false,
          cancelButtonText: t("Ok"),
          customClass: {
            cancelButton: "btn btn-danger ms-1"
          },
          buttonsStyling: false
        })
        break
      }
      const name = rs.errors[i].propertyName[0].toLowerCase() + rs.errors[i].propertyName.slice(1)
      setError(name, { type: 'custom', message: connectString(t, [rs.errors[i].propertyName, rs.errors[i].errorMessage]) })
    }
  }
}

// nếu có 2 nút lưu
export const mapObjectErrorHandleType = (rs: any, setError: UseFormSetError<any>, t: Function, handle: any, data: any, typeSubmit: number) => {
  const validCode = rs.errors.find((item: any) => (item.propertyName === 'Code' || item.propertyName === 'Name') && item.errorCode === ERRORCODE.TRUNGMA)
  if (validCode) {
    MySwal.fire({
      title: t('Confirm'),
      text: t('The code has been used, the system will automatically generate a new code. Do you want to continue saving?'),
      allowOutsideClick: false,
      showCancelButton: true,
      confirmButtonText: t('Continue'),
      cancelButtonText: t("Cancel"),
      customClass: {
        confirmButton: "btn btn-primary",
        cancelButton: "btn btn-danger ms-1"
      },
      buttonsStyling: false
    }).then(async (result) => {
      if (result.value) {
        handle(data, typeSubmit)
      }
    })
  } else {
    for (let i = 0; i < rs.errors.length; i++) {
      if (rs.errors[i].propertyName === '') {
        MySwal.fire({
          title: t('Errors'),
          text: rs.errors[i].errorMessage,
          allowOutsideClick: false,
          showCancelButton: true,
          showConfirmButton: false,
          cancelButtonText: t("Ok"),
          customClass: {
            cancelButton: "btn btn-danger ms-1"
          },
          buttonsStyling: false
        })
        break
      }
      const name = rs.errors[i].propertyName[0].toLowerCase() + rs.errors[i].propertyName.slice(1)
      setError(name, { type: 'custom', message: connectString(t, [rs.errors[i].propertyName, rs.errors[i].errorMessage]) })
    }
  }
}


//Dat: bắt lỗi theo tab
export const handleTabErrors = <T extends Record<string, any>>(
  fieldsToCheck: Array<keyof T>,                         //Những trường bắt lỗi 
  fieldToTabMapping: Record<number, Array<keyof T>>,     //Tab chứa trường bắt lỗi 
  errors:any,                                             
  messageHtmlBoxError: any,
  setActiveTabHeader: any,
  t: any,
  getVisibleTabs: () => number[]
): void => {
  const getTabHeaderFromField = (field: keyof T): number | undefined => {
    for (const [tabHeader, fields] of Object.entries(fieldToTabMapping)) {
      if (fields.includes(field)) {
        return Number(tabHeader)
      }
    }
  }
  const visibleTabs = getVisibleTabs()
  const errorsList = fieldsToCheck
    .filter(field => errors[field]?.message)
    .map(field => ({
      message: errors[field]?.message as string,
      tabHeader: getTabHeaderFromField(field)
    }))

  if (errorsList.length > 0) {
    messageHtmlBoxError(t, errorsList.map(error => error.message))
    // Chọn tab đầu tiên trong visibleTabs mà có lỗi
    const firstErrorTab = visibleTabs.find(tab => errorsList.some(error => error.tabHeader === tab))
    if (firstErrorTab !== undefined) {
      setActiveTabHeader(firstErrorTab)
    }
  }
}
