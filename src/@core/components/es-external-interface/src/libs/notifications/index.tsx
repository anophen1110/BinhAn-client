// ** React Imports
import React, { Fragment } from 'react'
import toast from 'react-hot-toast'
import Swal, { SweetAlertIcon } from 'sweetalert2'
import withReactContent from "sweetalert2-react-content"
import { TFunction } from 'react-i18next'
const MySwal = withReactContent(Swal)
export const mapObjectError = (rs: any, setError: any, t: Function) => {
  for (let i = 0; i < rs.errors.length; i++) {
    setError(
      rs.errors[i].propertyName[0].toLowerCase() + rs.errors[i].propertyName.slice(1),
      { type: 'custom', message: `${t(rs.errors[i].propertyName)} ${t(rs.errors[i].errorMessage)}` }
    )
  }
}
export const notificationError = (param: string) => {
  return (
    toast.error(
      <Fragment>
        <div onClick={() => toast.dismiss()} style={{cursor:'Pointer'}}>
          <div className="toastify-header">
            <div className="title-wrapper">
              <h6 className="toast-title">{param}</h6>
            </div>
          </div>
          <div className="toastify-body">
            <ul className="list-unstyled mb-0">
              <li></li>
            </ul>
          </div>
        </div>
      </Fragment>
    )
  )
}

export const notificationSuccess = (param: string) => {
  return (
    toast.success(
      <Fragment>
        <div onClick={() => toast.dismiss()} style={{cursor:'Pointer'}}>
          <div className="toastify-header">
            <div className="title-wrapper">
              <h6 className="toast-title">{param}</h6>
            </div>
          </div>
          <div className="toastify-body">
            <ul className="list-unstyled mb-0">
              <li></li>
            </ul>
          </div>
        </div>  
      </Fragment >
    )
  )
}
export const messageBoxConfirm = (t: TFunction<"translation", undefined>, handle: any, data: any) => {
  MySwal.fire({
    title: t('Confirm'),
    text: t('confirmCancelText'),
    allowOutsideClick: false,
    showCancelButton: true,
    confirmButtonText: t('Confirm'),
    cancelButtonText: t("Cancel"),
    customClass: {
      confirmButton: "btn btn-primary",
      cancelButton: "btn btn-danger ms-1"
    },
    buttonsStyling: false
  }).then(async (result) => {
    if (result.value) {
      handle(data)
    } else if (result.dismiss === MySwal.DismissReason.cancel) {
    }
  })
}
export const messageBoxConfirmDelete = (t: TFunction<"translation", undefined>, handle: any, data: any) => {
  MySwal.fire({
    title: t('Confirm'),
    text: t('confirmDeleteText'),
    allowOutsideClick: false,
    showCancelButton: true,
    confirmButtonText: t('Delete'),
    cancelButtonText: t("Cancel"),
    customClass: {
      confirmButton: "btn btn-primary",
      cancelButton: "btn btn-danger ms-1"
    },
    buttonsStyling: false
  }).then(async (result) => {
    if (result.value) {
      handle(data)
    } else if (result.dismiss === MySwal.DismissReason.cancel) {
    }
  })
}

export const messageBoxConfirmDeleteAll = (t: TFunction<"translation", undefined>, handle: any, data: any) => {
  MySwal.fire({
    title: t('Confirm'),
    text: t('confirmDeleteAllText'),
    allowOutsideClick: false,
    showCancelButton: true,
    confirmButtonText: t('Delete'),
    cancelButtonText: t("Cancel"),
    customClass: {
      confirmButton: "btn btn-primary",
      cancelButton: "btn btn-danger ms-1"
    },
    buttonsStyling: false
  }).then(async (result) => {
    if (result.value) {
      handle(data)
    } else if (result.dismiss === MySwal.DismissReason.cancel) {
    }
  })
}

export const messageBoxError = (t: TFunction<"translation", undefined>, message: string) => {
  MySwal.fire({
    title: t(''),
    width: 'fit-content',
    icon: 'error',
    text: t(message),
    allowOutsideClick: true,
    showCancelButton: true,
    showConfirmButton: false,
    cancelButtonText: t("Ok"),
    customClass: {
      cancelButton: "btn btn-danger ms-1"
    },
    buttonsStyling: false
  })
}

export const messageBox = ({
  t, message, icon, title, showCancel, showConfirm, textCancel, textConfirm, handle, html
}: {
  t: TFunction<"translation", undefined>, 
  message?: string, 
  html?: HTMLElement | string | JQuery, 
  title?: string, 
  icon?: SweetAlertIcon
  showCancel?: boolean, showConfirm?: boolean, textCancel?: string, textConfirm?: string
  handle?: any
}) => { 
  MySwal.fire({
    title: title ?? '',
    icon: icon ?? 'success',
    text: message ?? '',
    html: html ?? '',
    width: 'fit-content',
    allowOutsideClick: true,
    showCancelButton: showCancel ?? true,
    showConfirmButton: showConfirm ?? true,
    confirmButtonText: textConfirm ?? t('Ok'),
    cancelButtonText: textCancel ?? t("Cancel"),
    customClass: {
      confirmButton: "btn btn-primary",
      cancelButton: "btn btn-danger ms-1"
    },
    buttonsStyling: false
  }).then(async (result) => {
    if (result.value) {
      handle()
    } else if (result.dismiss === MySwal.DismissReason.cancel) {
    }
  })
}
