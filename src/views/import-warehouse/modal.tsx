// ** React Imports
import { Fragment, useContext, useEffect, useState } from 'react'

// ** Third Party Components
import {
  Modal,
  ModalBody,
  Button,
  Form,
  Row,
  Col,
  Label,
  Input,
  TabContent,
  TabPane
} from 'reactstrap'
import { TabComponent, TabItemDirective, TabItemsDirective } from "@syncfusion/ej2-react-navigations"
import * as yup from "yup"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { convertToLocalDate, getCurrentOrganizationId, isObjEmpty, numericFormatted } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { IContext, ImportWarehouseContext } from './useContext'
import ModalHeader from '@components/modal-header'
import { useImportWarehouse } from './hooks'
import { notificationSuccess, notificationError } from '@components/notifications'
import { IFDataImportWarehouse, IImportWarehouseDetail } from '@src/domain/models/IImportWarehouse'
import { checkNull } from '@src/utility/hooks/checkNull'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { TextInput } from '@components/input'
import DateTimePickerInput from '@components/datetimepicker'
import { SelectBox } from '@components/select'
import { MODULECODE } from '@src/domain/constants'
import { useCodeSyntax } from '../system/codesyntax/hooks'
import { useObject } from '../object/hook'
import { useShippingMethod } from '../catalog/shipping-method/hooks'
import { useReasonImport } from '../catalog/reason-import/hooks'
import TabDetail from './components/tabDetail'
import TextInputGroup from '@components/input/input-group'
import { Settings } from 'becoxy-icons'
import { mapObjectError, connectString } from '@src/utility/context/map-object'
import SidebarOrder from './sub-modal/sidebarOrder'
import TabImportReceipt from './components/tabImportReceipt'
import { useImportWarehouseReceipt } from '../import-warehouse-receipt/hooks'
import { IFileResponse } from '@src/domain/models/IFileResponse'
import { funcGetInventoryDetailByListId } from '../purchase-order/function/modal'
import { sumValue } from '@src/utility/hooks/sumValue'
import { loadOptionsEmployeeHrm, loadOptionsVendor } from '../shared-modal/function/loadOption'
import { getOptionsEmployeeHr } from '../shared-modal/function/getData'

import TabAttachFile from '../shared-modal/component/tabAttachFile'
import { userSubject } from '@src/configs/acl/ability'
import { defaultColumnsEmployee } from '@src/utility/columns-listbox'
import Avatar from '@components/avatar'
import { columnsSelectTable_Code_Name } from '@src/utility/selectTable'
import { useEmployeeHrm } from '@src/redux/hrm/hooks/employee'
import SelectTableBox from '@components/select/select-table'
import { DynamicExtensionColumn } from '@esvndev/es-react-dynamic-column'
import { getOption } from '@src/utility/stores/getOption'

const ModalComponent = () => {
  const { t } = useTranslation()
  const { addImportWarehouseApi, editImportWarehouseApi, getImportWarehouseByIdApi, checkInit: checkInitIW } = useImportWarehouse()
  const { checkInit } = useImportWarehouseReceipt()
  const confirmStatus = getOption({name: 'TRANG_THAI_DUYET'})

  const { getCodeSyntaxPagingApi } = useCodeSyntax()
  const { getObjectPagingApi } = useObject()
  const { getListShippingMethodApi } = useShippingMethod()
  const { getListReasonImportApi } = useReasonImport()
  const { getListEmployeeApi, getEmployeePagingApi } = useEmployeeHrm()

  // ** Props
  const {
    dataSetIW,
    setDataSetIW,
    openModalIW,
    handleModalIW,
    windowSize,
    // dataModalIW, 
    setDataModalIW,
    typeModalIW,
    // setTypeModalIW,
    setIsExistOrder,
    orderFromPOrder,
    setOrderFromPOrder,
    optionUnit,
    optionWarehouse,
    setTableDetail,
    tableDetail
  } = useContext<IContext>(ImportWarehouseContext)

  const check_orderIdByOrder = !isNullOrUndefined(orderFromPOrder) && !isObjEmpty(orderFromPOrder)
  const [optionVendor, setOptionVendor] = useState<any[]>([])
  const [optionReason, setOptionReason] = useState<any[]>([])
  const [optionShippingMethod, setOptionShippingMethod] = useState<any[]>([])
  const [optionEmployee, setOptionEmployee] = useState<any[]>([])
  const [activeTab, setActiveTab] = useState<number>(0)
  const [listFile, setListFile] = useState<IFileResponse[]>([])

  const [formDataDynamic, setFormDataDynamic] = useState<any>({})

  const handleDynamicChange = (data: any) => {
    setFormDataDynamic(data)
  }
  const today = new Date()
  const startDay = new Date(today.getFullYear(), today.getMonth(), 1, 0, 0, 0, 0)
  const endDay = new Date(today.getFullYear(), today.getMonth() + 1, 0, 23, 59, 59, 999)

  const defaultValues: IFDataImportWarehouse = {
    warehouseCode: '',
    status: 0,
    receiptStatus: 0,
    isAuto: true,
    orderCode: '',
    organizationId: getCurrentOrganizationId(),
    // currencyCode: 'VND',
    // calculation: '*',
    exchangeRate: 1,
    totalOrderQuantity: 0,
    totalRequestQuantity: 0,
    totalImportedQuantity: 0,
    moduleCode: MODULECODE.PIR,
    requestDate: new Date(),
    listPurchaseProductId: '',
    dateRange: [startDay, endDay]
  }

  const formSchema = yup.object().shape({
    code: yup.string().nullable().when([], {
      is: () => getValues('isAuto') === false,
      then: yup.string().
        required(connectString(t, ['requestNumber', 'isRequired']))
        .matches(/^(?!.*[\u00C0-\u1FFF\u2C00-\uD7FF])\S+$/, t("notContainSpecialCharacters"))
        .max(50, connectString(t, ["requestNumber", "must less than 50 characters"]))
        .min(2, connectString(t, ["requestNumber", "must greater than 2 characters"]))
    }),
    vendorId: yup.string().nullable()
      .required(connectString(t, ['Vendor', 'isRequired'])),
    employeeId: yup.string()
      .required(connectString(t, ['requestEmployee', 'isRequired'])),
    // currencyId: yup.string().required(connectString(t, ['requestChoose', 'Currency'])),
    warehouseCode: yup.string().nullable()
      .typeError(connectString(t, ['warehouse', 'isRequired']))
      .required(connectString(t, ['warehouse', 'isRequired'])),
    requestDate: yup.date()
      .required(connectString(t, ['requestDate', 'requestDate']))
      .typeError(connectString(t, ['requestEnter', 'correct data type']))
  })

  const {
    control,
    setValue,
    watch,
    reset,
    handleSubmit,
    getValues,
    clearErrors,
    setError,
    formState: { errors }
  } = useForm<IFDataImportWarehouse>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })

  // focus input file when errors
  useEffect(() => {
    // @ts-ignore
    const firstErrorKey = Object.keys(errors).find((key: any) => errors[key])
    if (firstErrorKey) {
      (document.querySelector(
        `input[name="${firstErrorKey}"]`
      ) as HTMLInputElement | null)?.focus();

      (document.querySelector(
        `input[form="${firstErrorKey}"]`
      ) as HTMLInputElement | null)?.focus()
    }
  }, [errors])

  //Gọi lại api để cập nhập lại số lượng thực nhập, tổng số lượng nhập kho khi thêm sửa xoá phiếu nhập kho
  useEffect(() => {
    if (checkInit === true && !isObjEmpty(dataSetIW.modal) && typeModalIW.modal.value === 'Edit') {
      const render = async () => {
        const x = await getImportWarehouseByIdApi(dataSetIW.modal.id)
          .unwrap()
          .then((rs: any) => {
            return rs
          })
          .catch(() => notificationError(t('getDataError')))
        if (x) {
          const listId = x?.listDetail?.map((x: any) => x.productId)

          const inventory = await funcGetInventoryDetailByListId(listId)

          const detail = setInventory(inventory, x)
          setDataSetIW((old: any) => ({ ...old, modal: { ...x, listDetail: detail } }))
          setTableDetail(detail)
        }
      }
      render()
    }
  }, [checkInit])

  useEffect(() => {
    if (openModalIW.modal === true) {
      if (optionEmployee.length === 0) {
        getOptionsEmployeeHr(getListEmployeeApi, setOptionEmployee, t)
      }
      if (optionVendor?.length === 0 && !check_orderIdByOrder) {
        getObjectPagingApi({
          Filter: `isVendor==true;status==1;$organizationId==${getCurrentOrganizationId()};and`,
          Order: 'createdDate;desc',
          PageNumber: 1,
          PageSize: 100
        })
          .unwrap()
          .then((rs: any) => {
            setTimeout(() => {
              const data = rs.items?.map((x: any) => ({ ...x, value: x.id, label: x.name, key: x.code }))
              if (!isObjEmpty(dataSetIW.modal) && (typeModalIW.modal.value === 'Edit') && dataSetIW.modal.vendorId) {
                if (!data.some((x: any) => x.value === dataSetIW.modal.vendorId)) {
                  setOptionVendor([
                    ...data,
                    {
                      value: dataSetIW.modal.vendorId,
                      label: dataSetIW.modal.vendorName,
                      key: dataSetIW.modal.vendorCode,
                      image: dataSetIW.modal.vendorImage
                    }
                  ])
                }
              } else {
                setOptionVendor(data)
              }
            }, 100)
          })
          .catch(() => {
            notificationError(t('getDataError'))
          })
      }

      if (optionShippingMethod.length === 0) {
        getListShippingMethodApi({ $status: 1 })
          .unwrap()
          .then((rs: any) => {
            if (rs) {
              setTimeout(() => {
                setOptionShippingMethod(rs)
              }, 100)
            }
          })
          .catch(() => notificationError(t('getDataError')))
      }

      if (optionReason.length === 0) {
        getListReasonImportApi({ $status: 1 })
          .unwrap()
          .then((rs: any) => {
            if (rs) {
              setTimeout(() => {
                setOptionReason(rs)
              }, 100)
            }
          })
          .catch(() => notificationError(t('getDataError')))
      }
    }
  }, [openModalIW.modal])

  useEffect(() => {
    if (openModalIW.modal === true) {
      if (typeModalIW.modal.value === 'Add') {
        const userId = localStorage.getItem("sub")
        if (userId && userId !== "undefined" && getValues.length > 0) {
          const employee = optionEmployee.find((x: any) => x.userId === userId)
          if (!isObjEmpty(employee)) {
            setValue("employeeId", employee?.value)
            setValue("employeeCode", employee?.code)
            setValue("employeeName", employee?.name)
          }
        }
      }
      if (!isObjEmpty(dataSetIW.modal) && typeModalIW.modal.value === 'Edit') {
        if (dataSetIW.modal.employeeId && optionEmployee.length > 0) {
          if (!optionEmployee.some((x: any) => x.value === dataSetIW.modal.employeeId)) {
            setOptionEmployee([
              ...optionEmployee,
              {
                value: dataSetIW.modal.employeeId,
                label: dataSetIW.modal.employeeName,
                key: dataSetIW.modal.employeeCode,
                image: dataSetIW.modal.employeeImage
              }
            ])
          }
        }
      }
    }
  }, [optionEmployee, openModalIW.modal])

  useEffect(() => {
    if (typeModalIW.modal?.value === 'Add' && openModalIW.modal === true) {
      getCodeSyntaxPagingApi({
        $syntaxCode: MODULECODE.PIR,
        $status: 0
      }).unwrap()
        .then((rs: any) => {
          setValue("code", rs?.code)
          clearErrors('code')
        })
        .catch(() => notificationError(t('getDataError')))
    }
  }, [watch("isAuto"), openModalIW.modal])

  const resetRelatedWithVendor = () => {
    if (getValues('orderCode') !== '') {
      setValue('referenceData', null)
      setValue('orderCode', '')
      setValue('warehouseId', undefined)
      setValue('warehouseCode', '')
      setValue('warehouseName', '')
      setValue('listPurchaseProductId', '')
      setTableDetail([])
    }
  }

  const handleCallbackVendor = (vendor: any) => {
    resetRelatedWithVendor()
    setValue("vendorName", vendor?.label)
    setValue("vendorCode", vendor?.key)
    if (!vendor) {
      resetRelatedWithVendor()
    }
  }

  const setInventory = (rsProduct: any, rs: any) => {
    const listDetail: any[] = []
    rs?.listDetail?.map((x: any) => {
      const filterArr = rsProduct.filter((item: any) => item.productId === x.productId)
      const totalStockQuantity = sumValue(filterArr, 'stockQuantity', 0)
      x.stockQuantity = totalStockQuantity
      listDetail.push(x)
    })
    return listDetail
  }

  useEffect(() => {
    if (check_orderIdByOrder) {
      const render = async () => {
        const rs: any = orderFromPOrder

        setValue("orderCode", rs?.code)
        setValue("vendorId", rs?.vendorId)
        setValue("vendorCode", rs?.vendorCode)
        setValue("vendorName", rs?.vendorName)
        setValue("warehouseId", rs?.warehouseId)
        setValue("warehouseCode", rs?.warehouseCode)
        setValue("warehouseName", rs?.warehouseName)
        setValue("shippingMethodName", rs?.shippingMethodName)
        setValue("shippingMethodId", rs?.shippingMethodId)
        setValue('referenceData', [{ purchaseOrderId: rs?.id, purchaseOrderCode: rs?.code }])

        const listId = rs.listDetail?.map((x: any) => x.productId)
        const inventory = await funcGetInventoryDetailByListId(listId)

        const listDetail_1 = await setInventory(inventory, rs)
        // setListOrderDetail(list)
        const w = getValues('warehouseCode')
        const listDetail_2 = listDetail_1.filter((a: any) => (isNullOrUndefined(w) || w === '') || a.warehouseCode === w)
        setDataModalIW((old: any) => ({
          ...old,
          tableDetail: listDetail_2
        }))
        setTableDetail(listDetail_2)
      }
      render()
    }
  }, [orderFromPOrder])

  const handleModalOpened = () => {
    const data = dataSetIW.modal
    if (!isObjEmpty(data) && (typeModalIW.modal.value === 'Edit' || typeModalIW.modal.value === 'View')) {
      if (!isNullOrUndefined(data.orderId) && data.orderId !== '') {
        setIsExistOrder(true)
      } else {
        setIsExistOrder(false)
      }

      Object.entries(data).forEach(
        ([name, value]: any) => {
          if (name !== 'listDetail' && name !== 'listAtt' && name !== null) {
            setValue(name, value)
            if (name.includes("Date") || name.includes("date")) {
              setValue(name, checkNull(value) ? new Date(value) : undefined)
            }
          } else if (name === 'listDetail') {
            // setDataModalIW((old: any) => ({ ...old, tableDetail: value.map((a: any) => ({ ...a, fieldId: a.id })) }))
            setTableDetail(value?.map((a: any) => ({ ...a, rowId: a.id })))
            //Tham chiếu (không lặp lại)
            const referenceData = value?.reduce((acc: any[], curr: IImportWarehouseDetail) => {
              if (!acc.find((item: any) => item.purchaseOrderId === curr.purchaseOrderId)) {
                acc.push(curr)
              }
              return acc
            }, [])

            setValue('referenceData', referenceData)
          }
        }
      )
      setActiveTab(dataSetIW.modal.status === 2 ? 1 : 0)
      setListFile(dataSetIW.modal.files || [])
    }
  }

  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    clearErrors()
    reset()
    if (setOrderFromPOrder) {
      setOrderFromPOrder('')
    }
    setDataModalIW((old: any) => ({ ...old, tableDetail: [], delTableDetail: [], tableRelated: [], delTableRelated: [], tableInvoice: [], delTableInvoice: [], tablePayment: [], delTablePayment: [], tableAtt: [], delTableAtt: [] }))
    setDataSetIW((old: any) => ({ ...old, modal: {} }))
    setActiveTab(0)
    setTableDetail([])
    setListFile([])
    setFormDataDynamic({})
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModalIW('modal')
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        {watch('status') !== 2 &&
          <Button
            color='primary'
            disabled={!checkInitIW}
            className='update-btn update-todo-item me-1'>
            {t('Save')}
          </Button>
        }
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const handleSidebarOrder = () => {
    handleModalIW('sidebarOrder')
    if (typeModalIW.modal?.value === 'Edit' || typeModalIW.modal?.value === 'Add') {
      if (tableDetail.length > 0 && !tableDetail.some((x: any) => isNullOrUndefined(x.purchaseProductId))) {
        const listPurchaseProductId = `${tableDetail?.map((x: any) => `id!=${x.purchaseProductId}`).join(';')}`
        setValue('listPurchaseProductId', listPurchaseProductId)
      }
    }
  }

  const onSubmit = (data: any) => {
    let errorLineNumber = 0
    if (tableDetail?.length === 0) {
      return notificationError(t('RequestEnterDetail'))
    }
    // const arrWarehouse = tableDetail?.filter((a: any) => !isNullOrUndefined(a.warehouseCode) && a.warehouseCode !== '').map((a: any) => {
    //   return a.warehouseCode
    // })
    // const compareWarehouse = tableDetail?.filter((a: any) => !isNullOrUndefined(a.warehouseCode) && a.warehouseCode !== '' && a.warehouseCode !== data.warehouseCode).map((a: any) => {
    //   return a.warehouseCode
    // })
    // const check = removeDuplicateArray(arrWarehouse)?.length > 1
    // const check2 = compareWarehouse?.length > 0
    // if (check || check2) {
    //   notificationError(t('The warehouse is not consistent'))
    //   return
    // }
    const emptyRowIndex = tableDetail?.findIndex((item: any, index: number) => {
      errorLineNumber = index + 1
      if (isNullOrUndefined(item.productId)) {
        notificationError(connectString(t, ['Product', 'line', `${errorLineNumber}`, 'isRequired']))
        return true
      } else if (item.quantityRequest <= 0) {
        notificationError(connectString(t, ['quantityRequestDes', 'line', `${errorLineNumber}`, 'mustGreaterThan', '0']))
        return true
      } else if (isNullOrUndefined(item.unitCode)) {
        notificationError(connectString(t, ['unitCode', 'line', `${errorLineNumber}`, 'isRequired']))
        return true
      }
      return false
    })
    if (emptyRowIndex !== -1) {
      return
    }

    // else if (!isSameProperty(tableDetail, 'purchaseOrderId')) {
    //   return notificationError(t('The products must be in the same order'))
    // }

    Object.keys(data).forEach((name: string, value: any) => {
      if (value === null) {
        delete data[name as keyof IFDataImportWarehouse]
      }
    })
    const _data = { ...data }

    const obj = {
      ..._data,

      ...(formDataDynamic ?? {}),
      // expectedDate: convertToLocalDate(data.expectedDate),
      requestDate: convertToLocalDate(data.requestDate),
      ListDetail: tableDetail.map((a: any, i: number) => ({ ...a, expectedDate: convertToLocalDate(a.expectedDate), displayOrder: i + 1 })),
      files: listFile
    }

    if (typeModalIW.modal.value === 'Edit') {
      editImportWarehouseApi(obj)
        .unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            handleCancel()
            notificationSuccess(t('editSuccess'))
          } else {
            mapObjectError(rs, setError, t)
            notificationError(t('editFailed'))
          }
        }).catch(() => notificationError(t('editFailed')))
    }
    if (typeModalIW.modal.value === 'Add') {
      addImportWarehouseApi(obj)
        .unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            handleCancel()
            notificationSuccess(t('addSuccess'))
          } else {
            mapObjectError(rs, setError, t)
            notificationError(t('addFailed'))
          }
        }).catch(() => notificationError(t('addFailed')))
    }
  }
  console.log(dataSetIW)

  return (
    <Modal
      isOpen={openModalIW.modal}
      toggle={handleCancel}
      className='modal-dialog modal-xl'
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop='static'
      keyboard={false}
    >
      <Form
        id='form-modal-tenants'
        className='todo-modal'
        onSubmit={handleSubmit(onSubmit)}
      >
        <ModalHeader typeModal={typeModalIW.modal.value} handleModal={handleCancel} title='ImportWarehouseRequest' />
        <Scrollbars
          autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            <section>
              <Row className="m-0 mb-1">
                <Col lg={3} md={12} xs={12} className="p-0">
                  <div className="modal-body p-0 m-0 ms-0">
                    <TextInputGroup
                      name="orderCode"
                      control={control}
                      isLabel={false}
                      label=""
                      iconGroup={<Settings fontSize={15} />}
                      placeholder={t('Created from purchase order')}
                      handleGroupClick={() => {
                        if (isObjEmpty(orderFromPOrder) && watch('status') !== 2) {
                          handleSidebarOrder()
                        }
                      }}
                      disabled
                    />
                  </div>
                </Col>
              </Row>
              <Row className="m-0 gy-50">
                <Col lg={6} md={12} xs={12} className="mb-1 p-0">
                  <div className="box form-box__border d-flex flex-column h-100">
                    <h5 className="m-0 form-box__border--title">{t('generalInformation')}</h5>
                    <Row className='gy-1 m-0'>
                      {!check_orderIdByOrder ? <>
                        <Col lg={12} md={12} xs={12}>
                          <SelectTableBox
                            control={control}
                            name={"vendorId"}
                            label={t("Vendor")}
                            columns={columnsSelectTable_Code_Name}
                            showFooter
                            placeholder={t('')}
                            loadOptions={(a: any, b: any) => loadOptionsVendor(a, b)}
                            required={true}
                            disabled={!isObjEmpty(orderFromPOrder) || watch('status') === 2}
                            labelSize='label-small'
                            options={optionVendor}
                            nameView='vendorName'
                            errors={errors.vendorId}
                            callback={(vendor: any) => {
                              handleCallbackVendor(vendor)
                            }}

                            isClearable={true}
                          />
                        </Col>
                      </> : <>
                        <Col lg={12} md={12} xs={12}>
                          <TextInput
                            control={control}
                            name='vendorName'
                            label={t('Vendor')}
                            required={true}
                            labelSize='label-small'
                            disabled={true}
                          />
                        </Col>
                      </>
                      }
                      <Col lg={6} md={12} xs={12}>
                        <SelectTableBox
                          control={control}
                          name={"employeeId"}
                          label={t("requestEmployee")}
                          loadOptions={(a: any, b: any) => loadOptionsEmployeeHrm(a, b, getEmployeePagingApi, t)}
                          required={true}
                          disabled={watch('status') === 2}
                          labelSize='label-small'
                          options={optionEmployee}
                          placeholder={t('selectRequestEmployee')}
                          columns={defaultColumnsEmployee}
                          labelComponent={(props: any) => {
                            return (
                              <div className="d-flex align-items-center">
                                <Avatar img={props.image} initials content={props.name ?? ''} contentStyles={{ height: 23, width: 23 }} imgHeight='23' imgWidth='23' />
                                <span className='ms-50'>{props.key} - {props.name}</span>
                              </div>)
                          }}
                          errors={errors.employeeId}
                          callback={(val: any) => {
                            setValue('employeeCode', val?.code)
                            setValue('employeeName', val?.name)
                          }}

                          isClearable={false}
                        />
                      </Col>
                      {/* <Col lg={4} md={8} xs={8}>
                        <SelectBox
                          options={optionCurrency}
                          control={control}
                          name="currencyId"
                          required={true}
                          label={t("Currency")}
                          placeholder={t("Select")}
                          labelSize="label-small"
                          callback={(e: any) => {
                            setValue('currencyName', e?.label)
                            setValue('currencyCode', e?.key)                          
                            if (e.key === 'VND') {
                              setValue('exchangeRate', 1)
                            } else {
                              getExchangeRate(e.key)
                            }
                          }}
                          errors={errors.currencyId}
                          disabled={watch('status') === 2}
                        />
                      </Col> */}
                      {/* <Col lg={2} md={4} xs={4}>
                        <div className='d-flex form-row-inline label-small'>
                          <div className='form-input-content'>
                            <Button color='primary' className='ms-1' style={{ width: '6rem' }} onClick={viewExchangeRate} >
                              {t('exchangeRate')}
                            </Button>
                          </div>
                        </div>
                      </Col>     */}
                      {/* <Col lg={2} md={4} xs={4}>
                        <CurrencyInput
                          control={control}
                          name="exchangeRate"
                          label={t("exchangeRate")}
                          placeholder={t('exchangeRate')}
                          isLabel={false}
                          required={false}
                          disabled={watch('currencyCode') === 'VND' || watch('status') === 2}
                          // errors={errors.exchangeRate}
                          labelSize="label-small"
                        />
                      </Col>     */}

                      <Col lg={6} md={6} xs={12}>
                        <SelectBox
                          control={control}
                          name='warehouseCode'
                          label={t('warehouse')}
                          required={true}
                          labelSize='label-small'
                          errors={errors.warehouseCode}
                          disabled={watch('status') === 2}
                          options={optionWarehouse}
                          placeholder={t('selectWarehouse')}
                          callback={(val: any) => {
                            setValue('warehouseId', val?.key)
                            setValue('warehouseName', val?.label)
                          }}
                          isClearable={true}
                        />
                      </Col>
                      <Col lg={6} md={6} xs={12}>
                        <SelectBox
                          control={control}
                          name='shippingMethodId'
                          label={t('shippingMethod')}
                          required={false}
                          labelSize='label-small'
                          errors={null}
                          options={optionShippingMethod}
                          placeholder={t('')}
                          callback={(val: any) => {
                            setValue('shippingMethodName', val.label)
                          }}
                          disabled={watch('status') === 2}
                        />
                      </Col>
                      <Col lg={12} md={12} xs={12}>
                        <div
                          className='form-row-inline d-flex label-small align-items-center'>
                          <Label className="form-label" style={{ marginTop: 0 }} >{t('Reference')}</Label>
                          <div className='text-primary form-input-content'>
                            {
                              watch('referenceData')?.map((a: any, i: number) => {
                                return (
                                  <span key={i} className='cursor-pointer'>
                                    <u onClick={() => window.open('/purchase-order', a.purchaseOrderId)}>
                                      {a.purchaseOrderCode}
                                    </u>
                                    {i < watch('referenceData')?.length - 1 && ', '}
                                  </span>
                                )
                              })
                            }
                          </div>
                        </div>
                      </Col>
                      <Col lg={12} md={12} xs={12}>
                        <SelectBox
                          control={control}
                          name='reasonId'
                          label={t('Reason import')}
                          required={false}
                          labelSize='label-small'
                          errors={false}
                          options={optionReason}
                          placeholder={''}
                          callback={(val: any) => {
                            setValue('reason', val?.label)
                          }}
                          disabled={watch('status') === 2}
                        />
                      </Col>
                      <Col lg={12} md={12} xs={12}>
                        <TextInput
                          control={control}
                          name='note'
                          type='textarea'
                          label={t('Note')}
                          required={false}
                          labelSize='label-small'
                          disabled={watch('status') === 2}
                        />
                      </Col>
                    </Row>
                  </div>
                </Col>
                <Col lg={3} md={12} xs={12} className="mb-1 p-0">
                  <div className="box form-box__border border-start-0 d-flex flex-column h-100">
                    <Row className="m-0 gy-1">
                      {typeModalIW.modal?.value === 'Add' ? <Col lg={12} md={12} xs={12}>
                        <div className="d-flex">
                          <TextInput
                            control={control}
                            name='code'
                            label={t('requestNumber')}
                            required={!watch("isAuto")}
                            labelSize='flex-grow-1 form-row-inline label-small me-25'
                            errors={errors.code}
                            readOnly={watch("isAuto")}
                            // placeholder={watch("isAuto") ? t("AutomaticGeneration") : t('')}
                            disabled={watch("isAuto") || typeModalIW.modal?.value === 'Edit'}
                          />
                          <Input
                            className={`ms-50 ${typeModalIW.modal?.value === 'Edit' ? 'd-none' : ''}`}
                            defaultChecked={watch('isAuto')}
                            onChange={(e: any) => {
                              setValue('isAuto', e.target.checked)
                            }}
                            type='checkbox'
                          />
                        </div>
                      </Col> : <Col lg={12} md={12} xs={12}>
                        <TextInput
                          control={control}
                          name='code'
                          label={t('requestNumber')}
                          required={true}
                          labelSize='label-small'
                          errors={errors.code}
                          placeholder={watch("isAuto") ? t("AutomaticGeneration") : t('')}
                          disabled={watch("isAuto") || typeModalIW.modal?.value === 'Edit'}
                        />
                      </Col>}
                      <Col lg={12} md={12} xs={12}>
                        <DateTimePickerInput
                          control={control}
                          name='requestDate'
                          label={t('requestDate')}
                          labelSize='label-small'
                          required={true}
                          errors={errors.requestDate}
                          disabled={watch('status') === 2}
                        />
                      </Col>
                      {/* <Col lg={12} md={12} xs={12}>
                        <DatePickerInput
                          control={control}
                          name='expectedDate'
                          label={t('expectedDate')}
                          labelSize='label-small'
                          required={false}
                          disabled={watch('status') === 2}
                        />
                      </Col> */}
                      <Col lg={12} md={12} xs={12}>
                        <SelectBox
                          control={control}
                          name='status'
                          label={t('Status')}
                          labelSize='label-small'
                          options={confirmStatus}
                          placeholder={t('selectStatus')}
                          disabled={true}
                        />
                      </Col>
                    </Row>
                  </div>
                </Col>

                <Col lg={3} md={12} xs={12} className="mb-1 p-0">
                  <div className="box form-box__border d-flex flex-column h-100 ms-1">
                    <Row className="m-0 me-1">
                      <Col lg={12} md={12} xs={12} style={{ height: 30 }} className="p-0 d-flex justify-content-between">
                        <span className='text-primary fw-bold' style={{ fontSize: 13 }}>{t('totalOrderQuantity')}</span>
                        <p>{numericFormatted({ value: watch('totalOrderQuantity') ?? 0, type: 'overseaMoney' })}</p>
                      </Col>
                      <Col lg={12} md={12} xs={12} style={{ height: 30 }} className="p-0 d-flex justify-content-between">
                        <span className='text-primary fw-bold' style={{ fontSize: 13 }}>{t('totalRequestQuantity')}</span>
                        <p>{numericFormatted({ value: watch('totalRequestQuantity') ?? 0, type: 'overseaMoney' })}</p>
                      </Col>
                      <Col lg={12} md={12} xs={12} style={{ height: 30 }} className="p-0 d-flex justify-content-between">
                        <span className='text-primary fw-bold' style={{ fontSize: 13 }}>{t('totalImportedQuantity')}</span>
                        <p>{numericFormatted({ value: watch('totalImportedQuantity') ?? 0, type: 'overseaMoney' })}</p>
                      </Col>
                    </Row>
                  </div>
                </Col>
              </Row>
            </section>

            <DynamicExtensionColumn
              stateId={userSubject.ImportWarehouse}
              dataItem={dataSetIW.modal}
              onDataChange={handleDynamicChange}
              windowSize={windowSize}
            />

            <section>
              <TabComponent
                overflowMode='Popup'
                heightAdjustMode='Auto'
                className="m-0"
                animation={{ next: { effect: 'None' }, previous: { effect: 'None' } }}
                selected={(e) => {
                  setActiveTab(e.selectedIndex)
                }}
                selectedItem={activeTab}
              >
                <TabItemsDirective>
                  <TabItemDirective headerText={`${t('Detail')} (${tableDetail?.length})`} />
                  <TabItemDirective headerText={t('WarehouseReceipt')} />
                  <TabItemDirective headerText={`${t('File attached')} (${listFile?.length})`} />
                </TabItemsDirective>
              </TabComponent>
              <div className="box form-box__border d-flex flex-column h-100">
                <TabContent activeTab={activeTab}>
                  <TabPane tabId={0}>
                    <TabDetail
                      openModalIW={openModalIW}
                      tableDetail={tableDetail}
                      setTableDetail={setTableDetail}
                      optionUnit={optionUnit}
                      watch={watch}
                      getValues={getValues}
                      setValue={setValue}
                      windowSize={windowSize}
                    />
                  </TabPane>
                  <TabPane tabId={1}>
                    <TabImportReceipt />
                  </TabPane>
                  <TabPane tabId={2}>
                    <TabAttachFile
                      typeModal={typeModalIW.modal.value}
                      listFile={listFile}
                      setListFile={setListFile}
                      editApi={editImportWarehouseApi}
                      userSubject={userSubject.ImportWarehouse}
                      id={dataSetIW.modal.id}
                    />
                  </TabPane>
                </TabContent>
              </div>
            </section>
          </ModalBody>
        </Scrollbars>
        <div
          className='d-flex justify-content-end p-1'
          style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
        >
          {renderFooterButtons()}
        </div>
      </Form>
      {openModalIW.sidebarOrder &&
        <SidebarOrder
          control={control}
          watch={watch}
          getValues={getValues}
          setValue={setValue}
          optionVendor={optionVendor}
          handleCallbackVendor={handleCallbackVendor}
          // loadOptionsVendor={loadOptionsVendor}
          optionWarehouse={optionWarehouse}
          tableDetail={tableDetail}
          setTableDetail={setTableDetail}
          openModal={openModalIW}
          typeModal={typeModalIW}
          handleModal={handleModalIW}
          windowSize={windowSize}
          orderFromPOrder={orderFromPOrder}
        />}
    </Modal>
  )
}

export default ModalComponent