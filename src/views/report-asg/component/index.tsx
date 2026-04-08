import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { TooltipComponent } from "@syncfusion/ej2-react-popups"
import styled from "styled-components"
import { notificationError, notificationSuccess } from "@components/notifications"
import toast from "react-hot-toast"
import { Dispatch, Fragment, SetStateAction } from "react"
import * as Icon from 'becoxy-icons'
import { TFunction } from "react-i18next"
import { arrayToString, convertToLocalDate, isObjEmpty } from "@src/utility/Utils"
import { checkNull } from "@src/utility/hooks/checkNull"
import { connectString } from '@src/utility/context/map-object'
import { IExportHeaderColumn } from "@src/domain/models/IReport"
import { IGridColumns } from "@src/domain/interfaces/IGridColumns"
import { Button, Spinner } from "reactstrap"

export const String_multi_value = styled.span`
  background-color: rgb(235, 70, 25);
  margin: 0.05rem;
  padding: 1px 0.6rem;
  border-radius: 2px;
  color: rgb(255, 255, 255);
  display: inline-block;
  max-width: 100%;
`
const DivElipsis = styled.div`
  white-space: nowrap; 
  overflow: hidden;
  text-overflow: ellipsis; 
`

export const templateName = (props: any) => {
  const data: any[] = props[props.column.field]?.split(';').filter((x: any) => x !== '')
  return <TooltipComponent content={props[props.column.field]?.replaceAll(';', '; ')}>
    <DivElipsis style={{ width: '100%' }}>
      {data?.map((s: any, i: number) => <String_multi_value key={i}><DivElipsis style={{ maxWidth: '100%' }}>{isNullOrUndefined(s) ? '' : (s)}</DivElipsis></String_multi_value>)}
    </DivElipsis>
  </TooltipComponent>
}

export const buttonLoadData = ({isLoading, submit, t}: {isLoading: any, submit:any, t: any}) => {
  return <div className="d-flex">
    <Button disabled={isLoading} color='primary' onClick={submit} className='d-flex'>
      {isLoading ? <div className='loader me-50'><Spinner style={{
        width: '14px', height: '14px', borderWidth: '2px'
      }} color={'light'} /></div> : <Icon.RefreshCw fontSize={14} className='me-50' />}
      {t('LoadData')}
    </Button>
  </div>
}

let intevalLoadStatus: any
export const handleUpdate = (updateApi: any, getById: any, dataToRender: any, reportid: string, typeReport: string, setData: any, t: TFunction) => {
  updateApi({
    Id: reportid,
    TypeReport: typeReport
  }).unwrap()
    .then((rs: any) => {
      if (rs.isValid) {
        const loading = (toast.loading(
          <Fragment>
            <div className="toastify-header">
              <div className="title-wrapper d-flex">
                <h6 className="toast-title">{(t('UpdateReportLoading'))}</h6>
                <div
                  className="ms-1 icon-hover-color cursor-pointer"
                  onClick={() => toast.dismiss(loading)}>
                  <Icon.XCircle fontSize={17} />
                </div>
              </div>
            </div>
          </Fragment>))
        intevalLoadStatus = setInterval(() => {
          getById(reportid ?? "").unwrap()
            .then((rs: any) => {
              if (rs.id) {
                setData(rs)
                if (rs.status === 0) {
                  clearInterval(intevalLoadStatus)
                  dataToRender()
                  if (loading) {
                    toast.success(
                      <Fragment>
                        <div className="toastify-header">
                          <div className="title-wrapper">
                            <h6 className="toast-title">{(t('UpdateReportSuccessful'))}</h6>
                          </div>
                        </div>
                      </Fragment>, { id: loading })
                  }
                } else if (rs.status === 2) {
                  clearInterval(intevalLoadStatus)
                  // dataToRender()
                  if (loading) {
                    toast.error(
                      <Fragment>
                        <div className="toastify-header">
                          <div className="title-wrapper">
                            <h6 className="toast-title">{(t('UpdateReportFail'))}</h6>
                          </div>
                        </div>
                      </Fragment>, { id: loading })
                  }
                }
              }
            })
            .catch(() => {
              clearInterval(intevalLoadStatus)
            })
        }, 3000)
      } else {
        notificationError(t('UpdateFail'))
      }
    }).catch(() => notificationError(t('UpdateFail')))
}

export const onLoadData_2 = (props: {
  t: TFunction
  getByIdApi: any
  reportid: string
  setData: Dispatch<SetStateAction<any[]>>
  setReload?: Dispatch<SetStateAction<number>>,
  setIsLoading?: Dispatch<SetStateAction<boolean>>,
  dataToRender?: any
}) => {
  const { t, getByIdApi, reportid, setData, setReload, setIsLoading, dataToRender } = props

  intevalLoadStatus = setInterval(() => {
    getByIdApi(reportid ?? "").unwrap()
      .then((rs: any) => {
        if (rs.id) {
          if (setIsLoading) {
            setIsLoading(false)
          }
          setData({ ...rs })
          if (rs.status === 0) {
            clearInterval(intevalLoadStatus)
            if (setReload) {
              setReload((reload) => reload + 1)
            } else {
              dataToRender(rs)
            }
            toast.success(
              <Fragment>
                <div className="toastify-header">
                  <div className="title-wrapper">
                    <h6 className="toast-title">{(t('UpdateReportSuccessful'))}</h6>
                  </div>
                </div>
              </Fragment>)
          } else if (rs.status === 2) {
            clearInterval(intevalLoadStatus)
            // dataToRender(data)
            toast.error(
              <Fragment>
                <div className="toastify-header">
                  <div className="title-wrapper">
                    <h6 className="toast-title">{rs?.error ?? (t('UpdateReportFail'))}</h6>
                  </div>
                </div>
              </Fragment>)
          }
        }
      })
      .catch(() => {
        if (setIsLoading) {
          setIsLoading(false)
        }
        clearInterval(intevalLoadStatus)
      })
  }, 3000)
}

export const listArr = [
  'vendorId', 'vendorCode', 'vendorName', 'employeePurchaseId', 'employeePurchaseCode', 'employeePurchaseName',
  'categoryRootId', 'categoryRootName', 'productId', 'productCode', 'productName', 'purchaseTypeName', 'purchaseTypeId', 'currencyCode'
]

export const handleModalOpened = (dataItem: any, setValue: any) => {
  if (!isObjEmpty(dataItem)) {
    Object.entries(dataItem).forEach(
      ([name, value]: any) => {
        if (!listArr.includes(name)) {
          setValue(name, value)
          if (name.includes("Date") || name.includes("date")) {
            setValue(name, checkNull(value) ? new Date(value) : undefined)
          }
        } else {
          if (name.includes('Name') || name.includes('name')) {
            setValue(name, value?.split(';'))
          } {
            setValue(name, value?.split(','))
          }
        }
      })
  }
}

export const onSubmit = (data: any, typeModal: string, addApi: any, editApi: any, handleCancel: any, t: TFunction, setError?: any) => {
  if (data.fromDate > data.toDate) {
    setError('fromDate', { type: 'custom', message: connectString(t, ['Start date', 'must<=', 'End date']) })
    setError('toDate', { type: 'custom', message: connectString(t, ['Start date', 'must<=', 'End date']) })
    return
  }
  const obj = {
    ...data,
    fromDate: convertToLocalDate(data.fromDate),
    toDate: convertToLocalDate(data.toDate)
  }
  listArr.forEach((a: any) => {
    if (a.includes('Name') || a.includes('name')) {
      obj[a] = arrayToString(data[a], ';')
    } else {
      obj[a] = data[a]?.toString()
    }
  })

  if (typeModal === 'Add') {
    addApi(obj).unwrap()
      .then((rs: any) => {
        if (rs.errors.length === 0) {
          handleCancel()
          notificationSuccess(t('addSuccess'))
        } else {
          for (let i = 0; i < rs.errors.length; i++) {
            // rs.errors[i].errorMessage?.split(' ').reduce((accumulator: string, currentValue: any) => `${accumulator} ${t(currentValue)}`, '')
          }
          notificationError(t("addFailed"))
        }
      })
  } else {
    editApi(obj).unwrap()
      .then((rs: any) => {
        if (rs.errors.length === 0) {
          handleCancel()
          notificationSuccess(t('updateSuccess'))
        } else {
          for (let i = 0; i < rs.errors.length; i++) {
            // rs.errors[i].errorMessage?.split(' ').reduce((accumulator: string, currentValue: any) => `${accumulator} ${t(currentValue)}`, '')
          }
          notificationError(t("editFailed"))
        }
      })
  }
}

export const getListHeader = (headerColumns: any[], t: TFunction) => {
  const columns = headerColumns.map((a: IGridColumns) => ({
    field: a.field,
    text: t(a.headerText ?? ''),
    type: a?.typeExport ?? '',
    options: a?.typeExport === 'option' ? a?.source.map((a: any) => ({ ...a, label: t(a.label) })) ?? null : null
  }))
  const x = document.querySelectorAll('span.e-frame.e-icons.e-check')
  const headerShow: any[] = []
  x.forEach(a => {
    headerShow.push({ text: a.nextSibling?.textContent?.toString() })
  })
  const list: IExportHeaderColumn[] = headerShow.map((a: any) => ({
    ...a,
    ...columns.find((b: any) => b.text === a.text && b.field)
  })).filter((a: any) => a.field).map((a: any) => ({ ...a, text: `${a.text[0].toUpperCase()}${a.text.substring(1)}` }))
  return list
}