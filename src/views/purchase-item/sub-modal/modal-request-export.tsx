/* eslint-disable indent */

import Avatar from '@components/avatar'
import DatePickerInput from '@components/datepicker'
import { TextInput } from '@components/input'
import ModalFooterView from '@components/modal-footer-view'
import ModalHeader from '@components/modal-header'
import { yupResolver } from '@hookform/resolvers/yup'
import { userSubject } from '@src/configs/acl/ability'
import { MODULECODE } from '@src/domain/constants'
import { IFileResponse } from '@src/domain/models/IFileResponse'
import api from '@src/infra/api'
import {
  defaultColumnsName,
  defaultColumnsObject,
  defaultColumnsWarehouse
} from '@src/utility/columns-listbox'
import TabAttachFile from '@src/utility/component/tabAttachFile'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import {
  flattenArray,
  getCurrentOrganizationId,
  isObjEmpty,
  renderAddress
} from '@src/utility/Utils'
import { checkHasWorkflow } from '@src/views/workflow/utility/Utils'
import {
  TabComponent,
  TabItemDirective,
  TabItemsDirective
} from '@syncfusion/ej2-react-navigations'
import * as Icon from 'becoxy-icons'
import moment from 'moment'
import { Fragment, useEffect, useState } from 'react'
import Scrollbars from 'react-custom-scrollbars-2'
import { Controller, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import {
  Button,
  Col,
  Form,
  Input,
  Modal,
  ModalBody,
  Row,
  TabContent,
  TabPane
} from 'reactstrap'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import * as yup from 'yup'
import SelectTableBox from '@components/select/select-table'
import SelectTableTreeBox from '@components/select/select-table-tree'
import { columnsSelectTable_Code_Name } from '@src/utility/selectTable'
import { getOptionsDepartmentHrm } from '@src/views/shared-modal/function/getData'
import { useDepartmentHrm } from '@src/redux/hrm/hooks/department'
import { IFDataFulfillmentRequest } from '@src/domain/models/IFulfillmentRequest'
import { notificationError, notificationSuccess } from '@components/notifications'
import RefDocumentComponent from '@components/reference-document-2'
import { useObject } from '@src/views/object/hook'
import { useWarehouse } from '@src/redux/pim/hook/warehouse'
import { connectString } from '@src/utility/context/map-object'
import { useCodeSyntax } from '@src/utility/hooks/useCodeSyntax'
import { useFulfillmentRequest } from '@src/redux/wms/hook/fulfillmentRequest'
import { getOption } from '@src/utility/stores/getOption'
import TabDetail from './tabDetail'
const MySwal = withReactContent(Swal)
interface IProps {
  openModalIR_F?: any
  handleModalIR_F?: any
  dataSetIR_F?: any
  setDataSetIR_F?: any
  typeModalIR_F?: any
  setTypeModalIR_F?: any
  dataItem_F?: any
  details:any[]
}

const ModalComponent = (props: IProps) => {
  const { t } = useTranslation()
  const hasWorkflow = checkHasWorkflow(userSubject.fulfillmentRequest)
  const {
    openModalIR_F,
    handleModalIR_F,
    dataSetIR_F,
    setDataSetIR_F,
    typeModalIR_F,
    setTypeModalIR_F,
    dataItem_F,
    details
  } = props
  const openModalIR = openModalIR_F
  const handleModalIR = handleModalIR_F
  const dataSetIR = dataSetIR_F
  const setDataSetIR = setDataSetIR_F
  const typeModalIR = typeModalIR_F
  const setTypeModalIR = setTypeModalIR_F
  const dataItem = dataItem_F
  const typeTicket = 10
  const optionType_request = getOption({ name: 'LOAI_PHIEU_DE_NGHI_XUAT_KHO' })
  const optionStatus_YCX = getOption({ name: 'TRANG_THAI_DE_NGHI_XUAT_KHO' })
  const store = useSelector((state: any) => state.layout)

  const { getDepartmentHrmPagingApi } = useDepartmentHrm()
  const { getListObject_fromAccApi, getObjectByIdApi } = useObject()
  const { getListComboboxApi } = useWarehouse()
  const { addFulfillmentRequestApi, editFulfillmentRequestApi } = useFulfillmentRequest()
  const [activeTab, setActiveTab] = useState<number>(0)
  const [typeOpen, setTypeOpen] = useState<number>(0)
  const [listFile, setListFile] = useState<IFileResponse[]>([])
  const [optionWarehouse, setOptionWarehouse] = useState<any[]>([])
  const [optionDepartment, setOptionDepartment] = useState<any[]>([])
  const [optionCustomer, setOptionCustomer] = useState<any[]>([])

  const [dataTable, setDataTable] = useState<any[]>([])
  const [dataTableDelete, setDataTableDelete] = useState<any[]>([])
  const [dataDeliveryAddress, setDataDeliveryAddress] = useState<any>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }
  const { getCodeSyntaxPagingApi } = useCodeSyntax()
  const defaultDetail: any = {
    productId: '',
    productCode: '',
    productName: '',
    subQuantity: 0
  }
  const defaultValues: IFDataFulfillmentRequest = {
    id: '',
    type: 10, //defaultTypeExport[store?.warehouse?.key],
    warehouseId: store?.warehouse?.id,
    warehouseCode: store?.warehouse?.key,
    warehouseName: store?.warehouse?.text,
    toWarehouseId: '',
    toWarehouseCode: '',
    toWarehouseName: '',
    code: '',
    sonumber: '',
    poNumber: '',
    prodNumber: '',
    asnIdOrigin: '',
    asnCodeOrigin: '',
    customerId: undefined,
    customerCode: undefined,
    customerName: undefined,
    vendorId: undefined,
    vendorCode: undefined,
    vendorName: undefined,
    customerId_Other: undefined,
    department: '',
    deliveryName: '',
    deliveryAddress: '',
    deliveryCountry: '',
    deliveryProvince: '',
    deliveryDistrict: '',
    deliveryWard: '',
    deliveryNote: '',
    estimatedDeliveryDate: undefined,
    description: '',
    reason: '',
    shippingMethodId: '',
    shippingMethodName: '',
    deliveryMethodId: '',
    deliveryMethodName: '',
    status: 1,
    note: '',
    details: [],
    deletes: [],
    isAuto: 1,
    moduleCode: MODULECODE.YCX,
    invoiceDate: new Date(),
    isTransferProcess: false,
    priorityLevel: '2',
    requestDate: new Date(),
    warehouseInType: 0
  }

  const formSchema = yup.object().shape({
    code: yup
      .string()
      .nullable()
      .when([], {
        is: () => getValues('isAuto') === 0,
        then: yup
          .string()
          .required(connectString(t, ['requestEnter', 'TicketNumber']))
      }),
    vendorId: yup
      .string()
      .required(connectString(t, ['requestEnter', 'Identity'])),
    warehouseId: yup
      .string()
      .required(connectString(t, ['requestEnter', 'warehouseId'])),
    requestBy: yup
      .string()
      .nullable()
      .when([], {
        is: () => getValues('type') !== 3,
        then: yup
          .string()
          .required(connectString(t, ['requestChoose', 'RequestEmployee']))
          .typeError(connectString(t, ['requestChoose', 'RequestEmployee']))
      }),
    toWarehouseId: yup
      .string()
      .nullable()
      .when([], {
        is: () => getValues('type') === 10 || getValues('type') === 11 || getValues('type') === 12,
        then: yup
          .string()
          .required(connectString(t, ['requestChoose', 'WarehouseImport']))
          .typeError(connectString(t, ['requestChoose', 'WarehouseImport']))
      })
  })

  const {
    watch,
    control,
    setValue,
    handleSubmit,
    clearErrors,
    reset,
    getValues,
    setError,
    formState: { errors }
  } = useForm<IFDataFulfillmentRequest>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })

  // focus input file when errors
  useEffect(() => {
    // @ts-ignore
    const firstErrorKey = Object.keys(errors).find((key: any) => errors[key])
    if (firstErrorKey) {
      ; (
        document.querySelector(
          `input[name="${firstErrorKey}"]`
        ) as HTMLInputElement | null
      )?.focus()
        ; (
          document.querySelector(
            `input[form="${firstErrorKey}"]`
          ) as HTMLInputElement | null
        )?.focus()
    }
  }, [errors])

  useEffect(() => {
    setDataTable(details)
  }, [details])

  const [windowSize, setWindowSize] = useState(getWindowSize())

  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize(getWindowSize())
    }
    window.addEventListener('resize', handleWindowResize)
    return () => {
      window.removeEventListener('resize', handleWindowResize)
    }
  }, [])

  useEffect(() => {
    if (
      openModalIR.modal &&
      (typeModalIR.modal === 'Add' || typeModalIR.modal === 'Duplicate')
    ) {
      if (watch('isAuto') === 1) {
        getCodeSyntaxPagingApi({
          $syntaxCode: MODULECODE.YCX,
          $status: 0
        }).unwrap()
          .then((rs: any) => {
            setValue("code", rs?.code)
            clearErrors('code')
          })
          .catch(() => {
            notificationError(t('getDataError'))
          })
      } else {
      }
    }
  }, [watch('isAuto'), openModalIR.modal])

  useEffect(() => {
    if (typeModalIR.modal === 'Add' && openModalIR.modal) {
      const userId = localStorage.getItem("sub")
      if (userId && userId !== "undefined" && getValues.length > 0) {
        const employee = optionCustomer.find((x: any) => x.userId === userId)
        if (!isObjEmpty(employee)) {
          setValue("vendorId", employee?.id)
          setValue("vendorCode", employee?.code)
          setValue("vendorName", employee?.name)
          setValue('departmentId', employee?.departmentId)
          setValue('departmentCode', employee?.departmentCode)
          setValue('departmentName', employee?.departmentName)
        }
      }
    }
  }, [optionCustomer, openModalIR.modal])

  const handleModalOpened = () => {
    getOptionsDepartmentHrm({
      api: getDepartmentHrmPagingApi,
      setOption: setOptionDepartment,
      t,
      filter: `organizationId==${getCurrentOrganizationId()}`
    })
    if (!isObjEmpty(dataSetIR.modal)) {
      Object.entries(dataSetIR.modal).forEach(([name, value]: any) => {
        if (
          typeModalIR.modal === 'Duplicate' &&
          (name === 'code' || name === 'status')
        ) {
          console.log(value)
        } else {
          setValue(name, value)
        }

        if (name === 'type') {
          setTypeOpen(value)
        }
      })
      setListFile(dataSetIR.modal?.files || [])

      let optCustomer: any[] = []
      if (
        dataSetIR?.modal.vendorId &&
        !optionCustomer.some((a: any) => a.value === dataSetIR?.modal.vendorId)
      ) {
        optCustomer = [
          {
            value: dataSetIR?.modal.vendorId,
            label: `${dataSetIR?.modal.vendorCode} - ${dataSetIR?.modal.vendorName}`,
            key: dataSetIR?.modal.vendorCode,
            id: dataSetIR?.modal.vendorId,
            code: dataSetIR?.modal.vendorCode,
            name: dataSetIR?.modal.vendorName
          }
        ]
        setTimeout(() => {
          setOptionCustomer([...optionCustomer, ...optCustomer])
        }, 500)
      }
      if (typeModalIR.modal === 'Duplicate') {
        //setValue('code', undefined)
        setValue('id', undefined)
        setValue('requestDate', new Date())
        const arr: any[] = dataSetIR.modal?.details
          ?.filter((x: any) => isNullOrUndefined(x.productItemListId))
          .map((x: any) => {
            x.rowId = x.id
            x.quantityAdjustment = undefined
            return x
          })

        setDataTable(arr)

      } else {
        const arr: any[] = dataSetIR.modal?.details
          ?.filter((x: any) => isNullOrUndefined(x.productItemListId))
          .map((x: any) => ({ ...x, rowId: x.id }))
          .map((x: any) => {
            x.rowId = x.id
            return x
          })

        setDataTable(arr)
      }
    }
    dataToRender()
  }
  // if (typeModalIR.modal === 'Add' || typeModalIR.modal === "Duplicate") {
  //   setValue('requestDate', new Date())
  // }
  let timeOut: any
  const loadOptionsCustomer = (a: any, callback: any) => {
    clearTimeout(timeOut)
    const type = typeTicket > 0 ? typeTicket : getValues('type')
    timeOut = setTimeout(() => {
      if (
        type === 1 ||
        type === 3 ||
        type === 4 ||
        type === 5 ||
        type === 10 ||
        type === 11 ||
        type === 12
      ) {
        // Lấy nhân viên
        getListObject_fromAccApi({
          $keyword: a,
          $status: 1,
          $isEmployee: true,
          $organizationId: getCurrentOrganizationId()
        })
          .unwrap()
          .then((rs: any) => {
            const newrs = rs?.map((x: any) => ({
              ...x,
              id: x.value,
              label: `${x.key} - ${x.name}`,
              code: x.key
            }))
            if (
              !isNullOrUndefined(dataItem?.vendorId) &&
              !newrs.some((a: any) => a.value === dataItem.vendorId)
            ) {
              callback([
                ...newrs,
                {
                  value: dataItem.vendorId,
                  label: `${dataItem.vendorCode} - ${dataItem.vendorName}`,
                  key: dataItem.vendorCode
                }
              ])
            } else {
              callback(newrs)
            }
          })
          .catch(() => { })
      } else if (type === 0) {
        // khách hàng
        getListObject_fromAccApi({
          $keyword: a,
          $status: 1,
          $isCustomer: true,
          $includeAddress: true,
          $includeContact: true,
          $organizationId: getCurrentOrganizationId()
        })
          .unwrap()
          .then((rs: any) => {
            const newrs = rs?.map((x: any) => ({
              ...x,
              id: x.value,
              label: `${x.key} - ${x.name}`,
              code: x.key
            }))
            if (
              !isNullOrUndefined(dataItem?.vendorId) &&
              !newrs.some((a: any) => a.value === dataItem.vendorId)
            ) {
              callback([
                ...newrs,
                {
                  value: dataItem.vendorId,
                  label: `${dataItem.vendorCode} - ${dataItem.vendorName}`,
                  key: dataItem.vendorCode
                }
              ])
            } else {
              callback(newrs)
            }
          })
          .catch(() => { })
      } else if (type === 2) {
        // nhà cung cấp
        getListObject_fromAccApi({
          $keyword: a,
          $status: 1,
          $isVendor: true,
          $includeAddress: true,
          $includeContact: true,
          $organizationId: getCurrentOrganizationId()
        })
          .unwrap()
          .then((rs: any) => {
            const newrs = rs?.map((x: any) => ({
              ...x,
              id: x.value,
              label: `${x.key} - ${x.name}`,
              code: x.key
            }))
            if (
              !isNullOrUndefined(dataItem?.vendorId) &&
              !newrs.some((a: any) => a.value === dataItem.vendorId)
            ) {
              callback([
                ...newrs,
                {
                  value: dataItem.vendorId,
                  label: `${dataItem.vendorCode} - ${dataItem.vendorName}`,
                  key: dataItem.vendorCode
                }
              ])
            } else {
              callback(newrs)
            }
          })
          .catch(() => { })
      } else {
        getListObject_fromAccApi({
          $keyword: a,
          $status: 1,
          $includeAddress: true,
          $includeContact: true,
          $organizationId: getCurrentOrganizationId()
        })
          .unwrap()
          .then((rs: any) => {
            const newrs = rs?.map((x: any) => ({
              ...x,
              id: x.value,
              label: `${x.key} - ${x.name}`,
              code: x.key
            }))
            if (
              !isNullOrUndefined(dataItem?.vendorId) &&
              !newrs.some((a: any) => a.value === dataItem.vendorId)
            ) {
              callback([
                ...newrs,
                {
                  value: dataItem.vendorId,
                  label: `${dataItem.vendorCode} - ${dataItem.vendorName}`,
                  key: dataItem.vendorCode
                }
              ])
            } else {
              callback(newrs)
            }
          })
          .catch(() => { })
      }
    }, 200)
  }

  const loadOptionsWarehouse = (a: any, callback: any) => {
    clearTimeout(timeOut)
    timeOut = setTimeout(() => {
      api.warehouseApi.getWarehouseComboboxApi({
        $status: 1,
        $organizationId: getCurrentOrganizationId()
      })
        .then((rs: any) => {
          setTimeout(() => {
            const data = rs
              ?.filter((x: any) => {
                if (a === null || a === '') {
                  return true
                }
                return (
                  x.key?.toUpperCase().includes(a?.toUpperCase()) ||
                  x.label?.toUpperCase().includes(a?.toUpperCase())
                )
              })
              .map((x: any) => ({
                ...x,
                code: x.key,
                name: x.label,
                label: `${x.key} - ${x.label}`
              }))
            callback(data)
          }, 100)
        })
        .catch((ex: any) => {
          console.log(ex)
        })
    }, 200)
  }

  const changeTypeTicket = () => {
    clearTimeout(timeOut)
    timeOut = setTimeout(() => {
      const type = typeTicket > 0 ? typeTicket : getValues('type')
      //const reasonCode = getValues('reasonCode')
      //let filter = ''
      if (
        type === 1 ||
        type === 3 ||
        type === 4 ||
        type === 5 ||
        type === 10 ||
        type === 11 ||
        type === 12
      ) {
        // Lấy nhân viên
        getListObject_fromAccApi({
          $keyword: '',
          $status: 1,
          $isEmployee: true,
          $organizationId: getCurrentOrganizationId()
        })
          .unwrap()
          .then((rs: any) => {
            const newrs = rs?.map((x: any) => ({
              ...x,
              id: x.value,
              label: `${x.key} - ${x.name}`,
              code: x.key
            }))
            if (
              !isNullOrUndefined(dataItem?.vendorId) &&
              !newrs.some((a: any) => a.value === dataItem.vendorId)
            ) {
              setOptionCustomer([
                ...newrs,
                {
                  value: dataItem.vendorId,
                  label: `${dataItem.vendorCode} - ${dataItem.vendorName}`,
                  key: dataItem.vendorCode
                }
              ])
            } else {
              setOptionCustomer(newrs)
            }
          })
          .catch(() => { })
      } else if (type === 0) {
        // khách hàng
        getListObject_fromAccApi({
          $keyword: '',
          $status: 1,
          $isCustomer: true,
          $includeAddress: true,
          $includeContact: true,
          $organizationId: getCurrentOrganizationId()
        })
          .unwrap()
          .then((rs: any) => {
            const newrs = rs?.map((x: any) => ({
              ...x,
              id: x.value,
              label: `${x.key} - ${x.name}`,
              code: x.key
            }))
            if (
              !isNullOrUndefined(dataItem?.vendorId) &&
              !newrs.some((a: any) => a.value === dataItem.vendorId)
            ) {
              setOptionCustomer([
                ...newrs,
                {
                  value: dataItem.vendorId,
                  label: `${dataItem.vendorCode} - ${dataItem.vendorName}`,
                  key: dataItem.vendorCode
                }
              ])
            } else {
              setOptionCustomer(newrs)
            }
          })
          .catch(() => { })
      } else if (type === 2) {
        // nhà cung cấp
        getListObject_fromAccApi({
          $keyword: '',
          $status: 1,
          $isVendor: true,
          $includeAddress: true,
          $includeContact: true,
          $organizationId: getCurrentOrganizationId()
        })
          .unwrap()
          .then((rs: any) => {
            const newrs = rs?.map((x: any) => ({
              ...x,
              id: x.value,
              label: `${x.key} - ${x.name}`,
              code: x.key
            }))
            if (
              !isNullOrUndefined(dataItem?.vendorId) &&
              !newrs.some((a: any) => a.value === dataItem.vendorId)
            ) {
              setOptionCustomer([
                ...newrs,
                {
                  value: dataItem.vendorId,
                  label: `${dataItem.vendorCode} - ${dataItem.vendorName}`,
                  key: dataItem.vendorCode
                }
              ])
            } else {
              setOptionCustomer(newrs)
            }
          })
          .catch(() => { })
      } else {
        getListObject_fromAccApi({
          $keyword: '',
          $status: 1,
          $includeAddress: true,
          $includeContact: true,
          $organizationId: getCurrentOrganizationId()
        })
          .unwrap()
          .then((rs: any) => {
            const newrs = rs?.map((x: any) => ({
              ...x,
              id: x.value,
              label: `${x.key} - ${x.name}`,
              code: x.key
            }))
            if (
              !isNullOrUndefined(dataItem?.vendorId) &&
              !newrs.some((a: any) => a.value === dataItem.vendorId)
            ) {
              setOptionCustomer([
                ...newrs,
                {
                  value: dataItem.vendorId,
                  label: `${dataItem.vendorCode} - ${dataItem.vendorName}`,
                  key: dataItem.vendorCode
                }
              ])
            } else {
              setOptionCustomer(newrs)
            }
          })
          .catch(() => { })
      }
    }, 200)
  }

  const dataToRender = () => {

    const type = typeTicket > 0 ? typeTicket : getValues('type')
    if (
      type === 1 ||
      type === 3 ||
      type === 4 ||
      type === 5 ||
      type === 10 ||
      type === 11 ||
      type === 12
    ) {
      // Lấy nhân viên
      getListObject_fromAccApi({
        $keyword: '',
        $status: 1,
        $isEmployee: true,
        $organizationId: getCurrentOrganizationId()
      })
        .unwrap()
        .then((rs: any) => {
          const newrs = rs?.map((x: any) => ({
            ...x,
            id: x.value,
            label: `${x.key} - ${x.name}`,
            code: x.key
          }))
          if (
            !isNullOrUndefined(dataItem?.vendorId) &&
            !newrs.some((a: any) => a.value === dataItem.vendorId)
          ) {
            setOptionCustomer([
              ...newrs,
              {
                value: dataItem.vendorId,
                label: `${dataItem.vendorCode} - ${dataItem.vendorName}`,
                key: dataItem.vendorCode
              }
            ])
          } else {
            setOptionCustomer(newrs)
          }
        })
        .catch(() => { })
    } else if (type === 0) {
      // khách hàng
      getListObject_fromAccApi({
        $keyword: '',
        $status: 1,
        $isCustomer: true,
        $includeAddress: true,
        $includeContact: true,
        $organizationId: getCurrentOrganizationId()
      })
        .unwrap()
        .then((rs: any) => {
          const newrs = rs?.map((x: any) => ({
            ...x,
            id: x.value,
            label: `${x.key} - ${x.name}`,
            code: x.key
          }))
          if (
            !isNullOrUndefined(dataItem?.vendorId) &&
            !newrs.some((a: any) => a.value === dataItem.vendorId)
          ) {
            setOptionCustomer([
              ...newrs,
              {
                value: dataItem.vendorId,
                label: `${dataItem.vendorCode} - ${dataItem.vendorName}`,
                key: dataItem.vendorCode
              }
            ])
          } else {
            setOptionCustomer(newrs)
          }
        })
        .catch(() => { })
    } else if (type === 2) {
      // nhà cung cấp
      getListObject_fromAccApi({
        $keyword: '',
        $status: 1,
        $isVendor: true,
        $includeAddress: true,
        $includeContact: true,
        $organizationId: getCurrentOrganizationId()
      })
        .unwrap()
        .then((rs: any) => {
          const newrs = rs?.map((x: any) => ({
            ...x,
            id: x.value,
            label: `${x.key} - ${x.name}`,
            code: x.key
          }))
          if (
            !isNullOrUndefined(dataItem?.vendorId) &&
            !newrs.some((a: any) => a.value === dataItem.vendorId)
          ) {
            setOptionCustomer([
              ...newrs,
              {
                value: dataItem.vendorId,
                label: `${dataItem.vendorCode} - ${dataItem.vendorName}`,
                key: dataItem.vendorCode
              }
            ])
          } else {
            setOptionCustomer(newrs)
          }
        })
        .catch(() => { })
    } else {
      getListObject_fromAccApi({
        $keyword: '',
        $status: 1,
        $includeAddress: true,
        $includeContact: true,
        $organizationId: getCurrentOrganizationId()
      })
        .unwrap()
        .then((rs: any) => {
          const newrs = rs?.map((x: any) => ({
            ...x,
            id: x.value,
            label: `${x.key} - ${x.name}`,
            code: x.key
          }))
          if (
            !isNullOrUndefined(dataItem?.vendorId) &&
            !newrs.some((a: any) => a.value === dataItem.vendorId)
          ) {
            setOptionCustomer([
              ...newrs,
              {
                value: dataItem.vendorId,
                label: `${dataItem.vendorCode} - ${dataItem.vendorName}`,
                key: dataItem.vendorCode
              }
            ])
          } else {
            setOptionCustomer(newrs)
          }
        })
        .catch(() => { })
    }
    getListComboboxApi()
      .unwrap()
      .then((rs: any) => {
        const data = rs?.map((x: any) => ({
          ...x,
          code: x.key,
          name: x.label,
          label: `${x.key} - ${x.label}`
        }))
        setOptionWarehouse(data)
      })
      .catch((ex: any) => {
        console.log(ex)
      })

    api.departmentApi.getHRDepartmentPagingApi({
      Keyword: '',
      Filter: '',
      Order: '',
      PageNumber: 1,
      PageSize: 1000,
      ParentId: undefined,
      Status: 1
    })
      .then(async (rs: any) => {
        const flattenItems = (items: any[]) => {
          const result: any[] = []

          const traverse = (list: any[], depth: number = 0) => {
            list.forEach((item) => {
              // Create a prefix string with '-' for each depth level
              const prefix = '-'.repeat(depth)
              const prefixedLabel = prefix ? `${prefix} ${item.name}` : item.name

              // Push the transformed item with the modified label
              result.push({
                ...item,
                value: item.id,
                label: prefixedLabel
              })

              // If the item has children, traverse them with an incremented depth
              if (item.children && Array.isArray(item.children)) {
                traverse(item.children, depth + 1)
              }
            })
          }

          traverse(items)
          return result
        }

        const newrs = flattenItems(rs.items)
        setOptionDepartment(newrs)
      })
      .catch(() => {
        console.log('')
      })
  }

  const handleModalClosed = () => {
    clearErrors()
    reset()
    setDataTable([])
    // setDataPrd([])
    setDataSetIR({ modal: {}, product: {} })
    setTypeModalIR({ modal: '', product: '' })
    setListFile([])
    setActiveTab(0)
    setDataDeliveryAddress({})
    setTypeOpen(0)
  }

  const handleCancel = () => {
    handleModalClosed()
    handleModalIR('modal')
  }

  const onSelectCustomer = (id: string) => {
    if (id !== '') {
      getObjectByIdApi(id)
        .unwrap()
        .then((rs: any) => {
          if (rs?.listAddress?.length > 0) {
            const df = rs.listAddress.find(
              (a: any) => a.shippingDefault === true
            )
            if (df) {
              setAddress(df)
            }
          }
        })
        .catch((ex: any) => {
          console.log(ex)
        })
    }
  }

  const setAddress = (item: any) => {
    setValue(
      'deliveryAddress',
      renderAddress([
        item?.address,
        item?.ward,
        item?.district,
        item?.province,
        item?.country
      ]) ?? ''
    )
    setValue('deliveryName', item?.address ?? '')
    setValue('deliveryCountry', item?.country ?? '')
    setValue('deliveryProvince', item?.province ?? '')
    setValue('deliveryDistrict', item?.district ?? '')
    setValue('deliveryWard', item?.ward ?? '')
  }
  useEffect(() => {
    setAddress(dataDeliveryAddress)
  }, [dataDeliveryAddress])

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        {typeModalIR?.modal === 'View' && !hasWorkflow && (
          <div className="d-flex align-items-center w-100">
            <div className="align-items-center">
              <p className="m-0">
                <strong style={{ color: '#5e5873' }}>
                  {t('Created Date')}:
                </strong>{' '}
                <span>
                  {dataItem?.createdDate ? moment(dataItem?.createdDate).format('DD/MM/YYYY HH:mm') : ''}
                </span>
              </p>
            </div>
            <div className="align-items-center">
              <p className="m-0">
                <strong className="ms-2" style={{ color: '#5e5873' }}>
                  {t('Created by name')}:
                </strong>{' '}
                <span>{dataItem?.createdByName}</span>
              </p>
            </div>
            <div className="align-items-center">
              <p className="m-0">
                <strong className="ms-2" style={{ color: '#5e5873' }}>
                  {t('UpdatedDate')}:
                </strong>{' '}
                <span>
                  {dataItem?.updatedDate ? moment(dataItem?.updatedDate).format('DD/MM/YYYY HH:mm') : ''}
                </span>
              </p>
            </div>
            <div className="align-items-center">
              <p className="m-0">
                <strong className="ms-2" style={{ color: '#5e5873' }}>
                  {t('UpdatedBy')}:
                </strong>{' '}
                <span>{dataItem?.updatedByName}</span>
              </p>
            </div>
          </div>
        )}
        {hasWorkflow && typeModalIR?.modal !== 'View' && (
          <Button
            color="primary"
            className="update-btn update-todo-item me-1"
            onClick={() => {
              setValue('isTransferProcess', true)
              handleSubmit(onSubmit)()
            }}
          >
            <Icon.Check fontSize={14} className="me-50" />
            {t('TransferProcessing')}
          </Button>
        )}
        {typeModalIR?.modal === 'View' && hasWorkflow && (
          <ModalFooterView
            createdDate={dataItem?.createdDate}
            updatedDate={dataItem?.updatedDate}
            createdByName={dataItem?.createdByName}
            updatedByName={dataItem?.updatedByName}
            handleModal={handleCancel}
            data={dataItem}
          />
        )}
        {typeModalIR?.modal !== 'View' && (
          <Button color="primary" className="update-btn update-todo-item me-1">
            <Icon.Save fontSize={14} className="me-50" />
            {t('Save')}
          </Button>
        )}
        {(typeModalIR?.modal !== 'View' ||
          (typeModalIR?.modal === 'View' && hasWorkflow === false)) && (<Button color="secondary" onClick={handleCancel} outline>            {t('Close')}          </Button>)
        }
      </Fragment>
    )
  }

  const listObjectDate = ['estimatedDeliveryDate']
  const mapObject = (data: IFDataFulfillmentRequest) => {
    const newObj: any = {}
    for (const [k, v] of Object.entries(data)) {
      newObj[k] = v === '' ? null : v
      if (listObjectDate.find((x) => x === k) && v) {
        newObj[k] = v !== undefined ? moment(v).format() : undefined
      }
    }
    return newObj
  }
  const mapOjectError = (rs: any) => {
    for (let i = 0; i < rs.errors.length; i++) {
      setError(rs.errors[i].propertyName, {
        type: 'custom',
        message: t(rs.errors[i].errorMessage)
      })
    }
  }
  const onSubmit = (data: IFDataFulfillmentRequest) => {
    if (isSubmitting) {
      return
    }

    const _dataTable = [...(dataTable ?? [])]
    const table = flattenArray(_dataTable)

    if (!table || table.length === 0) {
      notificationError(`${t('Require detail')}`)
      return
    }
    for (let i = 0; i < table.length; i++) {
      const val: any = table[i]
      table[i].id = table[i].id === '' ? undefined : table[i].id
      if (typeModalIR.modal === 'Duplicate') {
        table[i].id = undefined
      }
      if (val?.unitCode === val?.subUnitCode) {
        val.unitRate = 1
      }
      if (!val?.productId) {
        notificationError(
          connectString(t, [
            'Row',
            (i + 1).toString(),
            ':',
            'requestChoose',
            'Product'
          ])
        )
        return
      }
      if (
        isNullOrUndefined(val?.quantity) ||
        val?.quantity <= 0 ||
        val?.quantity === ''
      ) {
        notificationError(
          connectString(t, [
            'Row',
            (i + 1).toString(),
            ':',
            'requestEnter',
            'Quantity'
          ])
        )
        return
      }
    }
    const object = {
      ...mapObject(data),
      organizationId: getCurrentOrganizationId(),
      warehouseId: watch('warehouseId'),
      warehouseCode: watch('warehouseCode'),
      warehouseName: watch('warehouseName'),
      hasWorkflow,
      details: [
        ...table.map((a: any) => {
          return a
        })
      ],
      deletes: [
        ...dataTableDelete.map((a: any) => {
          return a
        })
      ],
      files: listFile
    }
    if (object.type === 4) {
      object.isTransferProcess = true
    }

    setIsSubmitting(true)
    if (typeModalIR.modal === 'Add' || typeModalIR.modal === 'Duplicate') {
      object.status = 1
      addFulfillmentRequestApi(object)
        .unwrap()
        .then((rs: any) => {
          setIsSubmitting(false)
          if (rs.isValid === true) {
            handleModalClosed()
            handleModalIR('modal')
            notificationSuccess(t('addSuccess'))
            setDataTable([])
          } else {
            if (rs.errors[0].errorMessage === 'Code alrealy exists') {
              getCodeSyntaxPagingApi({
                $syntaxCode: MODULECODE.YCX,
                $status: 0
              })
                .unwrap()
                .then((rs: any) => {
                  setValue('code', rs?.code)
                  object.code = rs?.code
                  MySwal.fire({
                    title: t('Confirm'),
                    text: `${t('The ballot number already exists, the system will automatically generate a new ballot number. Do you want to continue')}${rs?.code}`,
                    allowOutsideClick: false,
                    showCancelButton: true,
                    confirmButtonText: t('Confirm'),
                    cancelButtonText: t('Cancel'),
                    customClass: {
                      confirmButton: 'btn btn-primary',
                      cancelButton: 'btn btn-outline-secondary ms-1'
                    },
                    buttonsStyling: false
                  }).then(async (result) => {
                    if (result.value) {
                      object.isAuto = 1
                      addFulfillmentRequestApi(object)
                        .unwrap()
                        .then((rs: any) => {
                          if (rs.isValid === true) {
                            handleModalClosed()
                            handleModalIR('modal')
                            notificationSuccess(t('addSuccess'))
                            setDataTable([])
                          } else {
                            mapOjectError(rs)
                            notificationError(t(rs.errors[0].errorMessage))
                          }
                        })
                        .catch((ex: any) => console.log(ex))
                    } else if (result.dismiss === MySwal.DismissReason.cancel) {
                    }
                  })
                })
                .catch((ex: any) => {
                  console.log(ex)
                })
            }
          }
        })
        .catch((ex: any) => {
          setIsSubmitting(false)
          console.log(ex)
        })
    }

    if (typeModalIR.modal === 'Edit') {
      editFulfillmentRequestApi(object)
        .unwrap()
        .then((rs: any) => {
          setIsSubmitting(false)
          if (rs.isValid === true) {
            handleModalClosed()
            handleModalIR('modal')
            notificationSuccess(t('editSuccess'))
            setDataTable([])
          } else {
            mapOjectError(rs)
            notificationError(t(rs.errors[0].errorMessage))
          }
        })
        .catch((ex: any) => {
          setIsSubmitting(false)
          console.log(ex)
        })
    }
  }

  return (
    <Fragment>
      <Modal
        isOpen={openModalIR.modal}
        backdrop={'static'}
        keyboard={false}
        toggle={handleCancel}
        className="modal-dialog modal-dialog-centered modal-fullscreen"
        contentClassName="p-0"
        onOpened={handleModalOpened}
        onClosed={handleModalClosed}
      >
        <Form
          id="form-modal-globalzone"
          className="todo-modal"
          onSubmit={handleSubmit(onSubmit)}
        >
          <ModalHeader
            stageId={`${'fulfillmentRequest'}_${typeModalIR.modal}`}
            handleModal={handleCancel}
            typeModal={typeModalIR.modal}
            title={'RequestExportWarehouse'}
          />
          <Scrollbars autoHeight autoHeightMax={windowSize.innerHeight - 120} autoHeightMin={windowSize.innerHeight - 120}          >
            <ModalBody>
              <div>
                <Row className="gy-1 mb-1">
                  <Col lg={9} md={12} xs={12} className="box form-box__border mb-0 p-0" style={{ border: 'none' }}                  >
                    <div className="p-1 pt-0">
                      <div className="box form-box mb-1">
                        <Row className="m-0 gy-1 me-1">
                          <Col lg={6} md={6} xs={12}>
                            <SelectTableBox
                              control={control}
                              name="type"
                              label={t('TypeTicket')}
                              required={typeModalIR.modal !== 'View'}
                              isClearable={false}
                              labelSize="label-medium"
                              options={optionType_request}
                              columns={defaultColumnsName}
                              callback={() => {
                                changeTypeTicket()
                              }}
                              disabled={
                                typeModalIR.modal === 'View' ||
                                (typeModalIR.modal === 'Edit' && typeOpen === 4)
                              }
                              placeholder={t('')}
                            />
                          </Col>
                        </Row>
                      </div>
                    </div>
                  </Col>
                </Row>
              </div>
              <div>
                <Row className="m-0 mb-1">
                  <Col lg={9} md={12} xs={12} className="box form-box__border mb-0 p-0"                  >
                    <div className="p-1 pt-0">
                      <div className="box form-box mb-1">
                        <h5 className="m-0 form-box__border--title">
                          {t('General information')}
                        </h5>
                        <Row className="m-0 gy-1 me-1">
                          <Col lg={12} md={12} xs={12}>
                            <SelectTableBox
                              control={control}
                              name="vendorId"
                              label={'Identity'}
                              labelSize="label-medium"
                              options={optionCustomer}
                              loadOptions={loadOptionsCustomer}
                              columns={defaultColumnsObject}
                              isClearable={true}
                              required
                              errors={errors.vendorId}
                              placeholder={''}
                              labelComponent={(props: any) => {
                                return (
                                  <div className="d-flex align-items-center">
                                    <Avatar
                                      img={props.image || props.photo || ''}
                                      initials
                                      content={props.label ?? ''}
                                      imgHeight="23"
                                      imgWidth="23"
                                    />
                                    <span className="ms-50">{props.name}</span>
                                  </div>
                                )
                              }}
                              callback={(data: any) => {
                                setValue('vendorId', data?.id)
                                setValue('vendorName', data?.name)
                                setValue('vendorCode', data?.code)
                                setValue('customerName', data?.name)
                                setValue('customerCode', data?.code)
                                setValue('customerId', data?.id)
                                if (data?.id) {
                                  if (getValues('type') !== 1) {
                                    onSelectCustomer(data?.id ?? '')
                                  }
                                }
                                const listAddress = data.listAddress ?? []
                                const defaultShippingAddress = listAddress.find(
                                  (addr: any) => addr?.shippingDefault === true
                                )
                                setDataDeliveryAddress(
                                  defaultShippingAddress || {}
                                )
                              }}
                              disabled={typeModalIR.modal === 'View'}
                              userSubject={userSubject.Customer}
                            />
                          </Col>
                          <Col lg={6} md={6} xs={12}>
                            <SelectTableTreeBox
                              control={control}
                              name="departmentId"
                              label={t('Department')}
                              options={optionDepartment ?? []}
                              columns={columnsSelectTable_Code_Name}
                              labelSize="label-medium"
                              fieldLabel='name'
                              fieldValue='id'
                              callback={(e: any) => {
                                setValue('departmentName', e?.name)
                                setValue('departmentCode', e?.code)
                              }}
                              disabled
                            />
                          </Col>

                          <Col lg={6} md={6} xs={12}>
                            <TextInput
                              control={control}
                              name="deliveryMan"
                              label={t('Shipper')}
                              disabled={typeModalIR.modal === 'View'}
                              type="text"
                              labelSize="label-medium"
                            />
                          </Col>
                          <Col lg={6} md={6} xs={12}>
                            <SelectTableBox
                              control={control}
                              name="warehouseId"
                              label={'WarehouseExport'}
                              labelSize="label-medium"
                              options={optionWarehouse}
                              loadOptions={loadOptionsWarehouse}
                              columns={defaultColumnsWarehouse}
                              required
                              errors={errors.warehouseId}
                              placeholder={''}
                              labelComponent={(props: any) => {
                                return (
                                  <div className="d-flex align-items-center">
                                    <span className="ms-50">{props.name}</span>
                                  </div>
                                )
                              }}
                              callback={(data: any) => {
                                setValue('warehouseName', data?.name)
                                setValue('warehouseCode', data?.code)
                                setDataTable((prev) => {
                                  const data = prev.map((item: any) => ({
                                    ...item,
                                    warehouseAreaId: null,
                                    warehouseAreaCode: null,
                                    warehouseAreaName: null
                                  }))
                                  return data
                                })
                              }}
                              disabled={typeModalIR?.modal === 'View'}
                            />
                          </Col>
                          {(watch('type') === 10 || watch('type') === 11 || watch('type') === 12) && (
                            <Col lg={6} md={6} xs={12}>
                              <SelectTableBox
                                control={control}
                                name="toWarehouseId"
                                columns={defaultColumnsWarehouse}
                                label={t('WarehouseImport')}
                                required={true}
                                labelSize="label-medium"
                                errors={errors.toWarehouseId}
                                isClearable={true}
                                placeholder={t('')}
                                callback={(data: any) => {
                                  setValue('toWarehouseCode', data?.key)
                                  setValue('toWarehouseName', data?.label)
                                  setDataTable((prev) => {
                                    const data = prev.map((item: any) => ({
                                      ...item,
                                      toWarehouseAreaId: null,
                                      toWarehouseAreaCode: null,
                                      toWarehouseAreaName: null
                                    }))
                                    return data
                                  })
                                }}
                                loadOptions={loadOptionsWarehouse}
                                options={optionWarehouse}
                                disabled={typeModalIR?.modal === 'View'}
                                showFooter
                              />
                            </Col>
                          )}
                          <Col lg={12} md={12} xs={12}>
                            <TextInput
                              control={control}
                              name="note"
                              label={t('Note')}
                              disabled={typeModalIR.modal === 'View'}
                              type="text"
                              labelSize="label-medium"
                            />
                          </Col>
                          <Col lg={12} md={12} xs={12}>
                            <div
                              className='form-row-inline d-flex label-medium align-items-center'>
                              <RefDocumentComponent
                                data={watch('refDocument')}
                                currentDocument={watch('id')}
                                t={t}
                                labelSize='label-medium'
                              />
                            </div>
                          </Col>
                        </Row>
                      </div>
                    </div>
                  </Col>
                  <Col
                    lg={3}
                    md={12}
                    xs={12}
                    className="box form-box__border mb-0 p-0"
                  >
                    <div className="p-1 pt-0">
                      <div className="box form-box mb-1">
                        <Row className="m-0 gy-1 me-1">
                          <Col lg={12} md={12} xs={12}>
                            <div className="d-flex align-items-start">
                              <TextInput
                                control={control}
                                name="code"
                                label={t('TicketNumber')}
                                required={typeModalIR.modal !== 'View'}
                                labelSize="label-small"
                                classes="w-100"
                                errors={null}
                                placeholder={watch('isAuto') === 1 ? t('AutomaticGeneration') : t('')
                                }
                                disabled={
                                  watch('isAuto') === 1 ||
                                  typeModalIR.modal === 'Open' ||
                                  typeModalIR.modaldal === 'Edit'
                                }
                              />
                              {(typeModalIR.modal === 'Add' || typeModalIR.modal === 'Duplicate') && (
                                <div style={{ width: '30px' }}>
                                  <Controller
                                    name="isAuto"
                                    control={control}
                                    render={({
                                      field: { value, onChange }
                                    }) => (
                                      <>
                                        <Input
                                          style={{ marginLeft: '10px' }}
                                          className="me-1"
                                          type="checkbox"
                                          checked={value === 1}
                                          onChange={(val: any) => {
                                            onChange(val.target.checked ? 1 : 0)
                                          }}
                                        />
                                      </>
                                    )}
                                  />
                                </div>
                              )}
                            </div>
                          </Col>
                          <Col lg={12} md={12} xs={12}>
                            <DatePickerInput
                              control={control}
                              disabled={typeModalIR.modal === 'View'}
                              name="requestDate"
                              required={typeModalIR.modal !== 'View'}
                              label={t('Request Date')}
                              labelSize="label-small"
                            />
                          </Col>
                          <Col lg={12} md={12} xs={12}>
                            <SelectTableBox
                              control={control}
                              name="status"
                              label={t('Status')}
                              labelSize="label-small"
                              options={optionStatus_YCX}
                              isClearable={true}
                              placeholder={t('')}
                              disabled
                              required={typeModalIR.modal !== 'View'}
                            />
                          </Col>
                        </Row>
                      </div>
                    </div>
                  </Col>
                </Row>
              </div>
              <TabComponent
                overflowMode="Scrollable"
                heightAdjustMode="Auto"
                className="m-0"
                animation={{
                  next: { effect: 'None' },
                  previous: { effect: 'None' }
                }}
                selectedItem={activeTab}
                selected={(e) => {
                  setActiveTab(e.selectedIndex)
                }}
              >
                <TabItemsDirective>
                  <TabItemDirective
                    headerText={`${t('Detail')} (${dataTable?.length})`}
                  />
                  <TabItemDirective
                    headerText={`${t('Attached')} (${listFile?.length})`}
                  />
                </TabItemsDirective>
              </TabComponent>
              <div className="box form-box__border d-flex flex-column h-100 mb-2">
                <TabContent activeTab={activeTab}>
                  <TabPane tabId={0}>
                    <TabDetail
                      data={dataTable}
                      setData={setDataTable}
                      setDataTableDelete={setDataTableDelete}
                      dataTableDelete={dataTableDelete}
                      defaultValuesDetail={defaultDetail}
                      typeModalIR={typeModalIR}
                      dataSetIR={dataSetIR}
                      openModalIR={openModalIR}
                      watch={watch}
                      windowSize={windowSize}
                    />
                  </TabPane>
                  <TabPane tabId={1}>
                    <TabAttachFile
                      typeModal={typeModalIR.modal ?? ''}
                      listFile={listFile}
                      setListFile={setListFile}
                      editApi={addFulfillmentRequestApi}
                      id={
                        typeModalIR.modal === 'View' ? dataSetIR.modal?.id : ''
                      }
                      userSubject={userSubject.fulfillmentRequest}
                    />
                  </TabPane>
                </TabContent>
              </div>
            </ModalBody>
          </Scrollbars>
          <div
            className="d-flex justify-content-end p-1"
            style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
          >
            {typeModalIR.modal === 'View' ? (
              <ModalFooterView
                createdDate={dataSetIR.modal?.createdDate}
                updatedDate={dataSetIR.modal?.updatedDate}
                createdByName={dataSetIR.modal?.createdByName}
                updatedByName={dataSetIR.modal?.updatedByName}
                data={dataSetIR.modal}
                handleModal={handleCancel}
              />
            ) : (
              renderFooterButtons()
            )}
          </div>
        </Form>
      </Modal>
    </Fragment>
  )
}
export default ModalComponent
