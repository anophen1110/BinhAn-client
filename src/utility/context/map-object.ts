import moment from "moment"
import { UseFormSetError } from "react-hook-form"
import Swal from "sweetalert2"
import withReactContent from "sweetalert2-react-content"
const MySwal = withReactContent(Swal)

export const mapObjectError = (rs: any, setError: UseFormSetError<any>, t: Function) => {
  for (let i = 0; i < rs.errors.length; i++) {
    setError(
      rs.errors[i].propertyName[0].toLowerCase() + rs.errors[i].propertyName.slice(1),
      { type: 'custom', message: `${t(rs.errors[i].propertyName)} ${t(rs.errors[i].errorMessage)}` }
    )
  }
}
export const mapObjectErrorMessage = (rs: any, t: Function) => {
  if (rs.errors?.length > 0) {
    MySwal.fire({
      title: t('Error'),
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

export const connectString = (t:any, props:string[]) => {
  if (props.length > 1) {
    const s = props.reduce((a:string, b: string) => `${t(a)} ${t(b)}`)
    return s
  } else {
    return t(props.toString())
  }
}
