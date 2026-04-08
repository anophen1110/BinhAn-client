// ** React Imports
import { Fragment, useEffect, useState } from 'react'

import {
  Label,
  Modal,
  ModalBody,
  Button,
  Form,
  Row,
  Col,
  Input,
  TabContent,
  TabPane
} from 'reactstrap'

// ** Styles Imports
import { calculateExchange, convertToLocalDate, generateUUID, isObjEmpty, numericFormatted, renderAddress } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { TextInput } from '@components/input'
import { useForm } from "react-hook-form"
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { checkNull } from '@src/utility/hooks/checkNull'
import ModalHeader from '@components/modal-header'
import { AsyncSelectBox, SelectBox } from '@components/select'
import { IFDataReturnOrder } from '@src/domain/models/IReturnOrder'
import { MODULECODE } from '@src/domain/constants'
import { useCodeSyntax } from '@src/views/system/codesyntax/hooks'
import TabDetail from '../components/tabDetail'
import { useReturnOrder } from '../hooks'
import { notificationError, notificationSuccess } from '@components/notifications'
import { useExchangeRate } from '@src/views/catalog/exchange-rate/hooks'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { TabComponent, TabItemDirective, TabItemsDirective } from "@syncfusion/ej2-react-navigations"
import { mapObjectError, connectString } from '@src/utility/context/map-object'
import TextInputGroup from '@components/input/input-group'
import { RefreshCw, Settings } from 'becoxy-icons'
import ModalAddress from './modalAddress'
import SidebarOrder from '../sub-modal/sidebarOrder'
import classNames from 'classnames'
import { IFDataReturnOrderProduct } from '@src/domain/models/IReturnOrderProduct'
import { IFileResponse } from '@src/domain/models/IFileResponse'
import DatePickerInput from '@components/datepicker'
import RateInputGroup from '@components/input/rate-input-group'
import { loadOptionsEmployee, loadOptionsVendor } from '@src/views/shared-modal/function/loadOption'
import { useObject } from '@src/views/object/hook'

import TabAttachFile from '@src/views/shared-modal/component/tabAttachFile'
import { userSubject } from '@src/configs/acl/ability'
import { defaultColumnsEmployee } from '@src/utility/columns-listbox'
import SelectTableBox from '@components/select/select-table'
import { getOption } from '@src/utility/stores/getOption'

const ModalComponent = ({ openModal,
  handleModal,
  dataSet,
  typeModal,
  windowSize,
  setTableDetail,
  setDataSet,
  tableDetail,
  optionCurrency,
  optionWarehouse,
  createROFromPO,
  setCreateROFromPO,
  optionReasonReturn,
  optionTaxCategory,
  optionEmployee,
  setOptionEmployee,
  optionUnit,
  optionVendor,
  setOptionVendor }: {
    openModal:any
    handleModal:any
    dataSet:any
    typeModal:any
    windowSize:any
    setTableDetail:any
    setDataSet:any
    tableDetail:any
    optionCurrency:any
    optionWarehouse:any
    createROFromPO:any
    setCreateROFromPO:any
    optionReasonReturn:any
    optionTaxCategory:any
    optionEmployee:any
    setOptionEmployee:any
    optionUnit:any
    optionVendor:any
    setOptionVendor:any
  }) => {
  const { t } = useTranslation()

  const { getObjectPagingApi, getObjectByAccountIdApi, getAddressByObjectIdApi } = useObject()
  const { getCodeSyntaxPagingApi } = useCodeSyntax()
  const { addReturnOrderApi, editReturnOrderApi, checkInit } = useReturnOrder()
  const { getListExchangeRateToApi } = useExchangeRate()

  const [activeTab, setActiveTab] = useState<number>(0)
  const [listFile, setListFile] = useState<IFileResponse[]>([])
  const [listVendorAddress, setListVendorAddress] = useState<any[]>([])
  const optionApprovedStatus = getOption({name: 'TRANG_THAI_DUYET'})
  const today = new Date()
  const startDay = new Date(today.getFullYear(), today.getMonth(), 1, 0, 0, 0, 0)
  const endDay = new Date(today.getFullYear(), today.getMonth() + 1, 0, 23, 59, 59, 999)

  const defaultValues: IFDataReturnOrder = {
    status: 0,
    isAuto: true,
    returnDate: new Date(),
    currencyId: undefined,
    currencyCode: 'VND',
    calculation: '*',
    exchangeRate: 1,
    currencyName: '',
    totalAmountNoTax: 0,
    totalAmountTax: 0,
    orderCode: '',
    warehouseCode: undefined,
    warehouseId: undefined,
    listPurchaseProductId: '',
    dateRange: [startDay, endDay]
  }

  const formSchema = yup.object().shape({
    code: yup.string().nullable().when([], {
      is: () => getValues('isAuto') === false,
      then: yup.string()
        .required(connectString(t, ['returnOrderCode', 'isRequired']))
        .matches(/^(?!.*[\u00C0-\u1FFF\u2C00-\uD7FF])\S+$/, t("notContainSpecialCharacters"))
        .max(50, connectString(t, ["returnOrderCode", "must less than 50 characters"]))
        .min(2, connectString(t, ["returnOrderCode", "must greater than 2 characters"]))
    }),
    vendorId: yup.string().nullable().required(connectString(t, ['Vendor', 'isRequired'])),
    employeeId: yup.string().nullable().required(connectString(t, ['Return employee', 'isRequired'])),
    warehouseCode: yup.string().nullable().required(connectString(t, ['warehouse', 'isRequired'])),
    currencyId: yup.string().nullable().required(connectString(t, ['Currency', 'isRequired'])),
    returnDate: yup.date().required(connectString(t, ['ReturnDate', 'isRequired']))
  })

  const {
    control,
    setValue,
    watch,
    getValues,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    formState: { errors }
  } = useForm<IFDataReturnOrder>({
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

  const handleModalOpened = () => {
    if (!isObjEmpty(dataSet.modal) && (typeModal.modal.value === 'Edit' || typeModal.modal.value === 'Duplicate')) {
      Object.entries(dataSet.modal).forEach(
        ([name, value]: any) => {
          if (name === 'code' && typeModal.modal.value === 'Duplicate') {
            return
          }
          if (name !== 'details' && name !== null) {
            setValue(name, value)
            if (name.includes("Date") || name.includes("date")) {
              setValue(name, checkNull(value) ? new Date(value) : undefined)
            }
            if (name === 'vendorId') {
              getAddressByObjectIdApi(value).unwrap()
                .then((rs: any) => {
                  if (rs.length > 0) {
                    setListVendorAddress(rs)
                  }
                }).catch(() => notificationError(t('getDataError')))
            }
          }
          if (name === 'details') {
            const data = value?.map((a: any) => {
              const amountNoTax = (a.quantityReturn ?? 0) * (a.unitPrice ?? 0)
              const amountTax = amountNoTax * (a.taxRate ?? 0) / 100
              return ({
                ...a,
                rowId: a.id,
                amountNoTax,
                amountTax,
                totalAmount: amountNoTax + amountTax,
                initialQuantityReturn: a.quantityReturn,
                initialUnitId: a.unitId,
                initialUnitCode: a.unitCode
              })
            })
            setTableDetail(data)
            if (typeModal.modal.value === 'Duplicate') {
              const newData = data.map((a: any) => ({
                ...a,
                id: undefined,
                returnOrderId: undefined,
                purchaseOrderId: undefined,
                purchaseOrderCode: '',
                purchaseProductId: undefined,
                rowId: generateUUID()
              }))
              setTableDetail(newData)
            }
            const referenceData = value?.reduce((acc: any[], curr: IFDataReturnOrderProduct) => {
              if (!acc.find((item: any) => item.purchaseOrderId === curr.purchaseOrderId)) {
                acc.push(curr)
              }
              return acc
            }, [])

            setValue('referenceData', referenceData)
          }
        }
      )
      if (typeModal.modal.value === 'Duplicate') {
        setValue('id', undefined)
        setValue('returnDate', new Date())
        setValue('orderCode', '')
        setValue('referenceData', undefined)
        setValue('status', 0)
        setValue('approveBy', undefined)
        setValue('approveByName', undefined)
        setValue('approveComment', undefined)
        setValue('approveDate', undefined)
        setValue('files', undefined)

      }
      if (dataSet.modal.vendorId) {
        if (!optionVendor.some((x: any) => x.value === dataSet.modal.vendorId)) {
          setOptionVendor([
            ...optionVendor,
            {
              value: dataSet.modal.vendorId,
              label: dataSet.modal.vendorName,
              key: dataSet.modal.vendorCode,
              image: dataSet.modal.vendorImage
            }
          ])
        }
      }
      setListFile(dataSet.modal.files || [])
    }
  }

  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    setDataSet((o: any) => ({ ...o, modal: {}, sidebarDetail: {} }))
    setTableDetail([])
    clearErrors()
    reset()
    setCreateROFromPO(undefined)
    setActiveTab(0)
    setListFile([])
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModal('modal')
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button
          color='primary'
          disabled={!checkInit}
          className='update-btn update-todo-item me-1'>
          {t('Save')}
        </Button>
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const getExchange = (value?: any) => {
    return calculateExchange(value, watch('calculation'), watch('exchangeRate'))
  }

  const onSubmit = (data: IFDataReturnOrder) => {
    if (tableDetail?.length === 0) {
      return notificationError(t('RequestEnterDetail'))
    }
    let errorLineNumber = 0
    const emptyRowIndex = tableDetail?.findIndex((item: any, index: number) => {
      errorLineNumber = index + 1
      if (isNullOrUndefined(item.productId)) {
        notificationError(connectString(t, ['Product', 'line', `${errorLineNumber}`, 'isRequired']))
        return true
      } else if (item.currencyCode !== getValues('currencyCode') && !isNullOrUndefined(item.currencyCode) && getValues('orderCode') !== '') {
        notificationError(t('The currency is out of sync'))
        return true
      } else if (isNullOrUndefined(item.quantityReturn) || item.quantityReturn <= 0) {
        notificationError(connectString(t, ['quantityReturn', 'line', `${errorLineNumber}`, 'mustGreaterThan', '0']))
        return true
      } else if (isNullOrUndefined(item.unitPrice) || item.unitPrice <= 0) {
        notificationError(connectString(t, ['returnUnitPrice', 'line', `${errorLineNumber}`, 'mustGreaterThan', '0']))
        return true
      }
      return false
    })
    if (emptyRowIndex !== -1) {
      return
    }

    const obj = {
      ...data,
      files: listFile,
      returnDate: convertToLocalDate(data.returnDate),
      moduleCode: MODULECODE.PRO,
      ListDetail: tableDetail.map((a: any, i: number) => ({ ...a, displayOrder: i + 1 }))
    }
    if (typeModal.modal?.value === 'Edit') {
      editReturnOrderApi(obj)
        .unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            handleCancel()
            handleModalClosed()
            notificationSuccess(t('editSuccess'))
          } else {
            mapObjectError(rs, setError, t)
            notificationError(t('editFailed'))
          }
        }).catch(() => notificationError(t('editFailed')))
    }
    if (typeModal.modal?.value === 'Add' || typeModal.modal?.value === 'Duplicate') {
      addReturnOrderApi(obj)
        .unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            handleCancel()
            handleModalClosed()
            notificationSuccess(typeModal.modal?.value === 'Duplicate' ? t('duplicateSuccess') : t('addSuccess'))
          } else {
            mapObjectError(rs, setError, t)
            notificationError(typeModal.modal?.value === 'Duplicate' ? t('duplicateFailed') : t('addFailed'))
          }
        }).catch(() => notificationError(typeModal.modal?.value === 'Duplicate' ? t('duplicateFailed') : t('addFailed')))
    }
  }

  const resetVendorAddress = () => {
    setValue("vendorAddressId", undefined)
    setValue("vendorAddress", undefined)
    setListVendorAddress([])
  }

  const resetRelatedWithVendor = () => {
    if (getValues('orderCode') !== '') {
      setValue('referenceData', null)
      setValue('orderCode', '')
      setValue('warehouseId', undefined)
      setValue('warehouseCode', '')
      setValue('warehouseName', '')
      setValue("currencyId", optionCurrency[0].value)
      setValue('currencyCode', optionCurrency[0].key)
      setValue('currencyName', optionCurrency[0].label)
      setValue('exchangeRate', 1)
      setValue('calculation', '*')
      setValue('listPurchaseProductId', '')
      setTableDetail([])
    }
  }

  const handleCallbackVendor = (vendor: any) => {
    resetRelatedWithVendor()
    if (vendor) {
      setValue("vendorName", vendor?.name)
      setValue("vendorCode", vendor?.code)
      getVendorAddress(vendor.id)
    } else {
      resetRelatedWithVendor()
      setValue("vendorName", undefined)
      setValue("vendorCode", undefined)
      setValue('orderCode', '')
      resetVendorAddress()
    }
  }

  useEffect(() => {
    if (openModal.modal === true && (typeModal.modal?.value === 'Add' || typeModal.modal?.value === 'Duplicate')) {
      getCodeSyntaxPagingApi({
        $syntaxCode: MODULECODE.PRO,
        $status: 0
      }).unwrap()
        .then((rs: any) => {
          setValue("code", rs?.code)
          clearErrors('code')
        })
        .catch(() => {
          notificationError(t('getDataError'))
        })
    }
  }, [watch("isAuto"), openModal.modal])

  useEffect(() => {
    if (openModal.modal === true) {
      if (typeModal.modal.value === 'Add') {
        const userId = localStorage.getItem("sub")
        if (userId && userId !== "undefined" && optionEmployee.length > 0) {
          const employee = optionEmployee.find((x: any) => x.accountId === userId)
          if (!isObjEmpty(employee)) {
            setValue("employeeId", employee?.id)
            setValue("employeeCode", employee?.code)
            setValue("employeeName", employee?.name)
          } else {
            getObjectByAccountIdApi(userId).unwrap()
              .then((rs: any) => {
                if (!isObjEmpty(rs)) {
                  setOptionEmployee([
                    ...optionEmployee,
                    {
                      value: rs.id,
                      label: rs.name,
                      key: rs.code,
                      image: rs.image
                    }
                  ])
                  setValue("employeeId", rs?.id)
                  setValue("employeeCode", employee?.code)
                  setValue("employeeName", employee?.name)
                }
              })
          }
        }
      }
      if (!isObjEmpty(dataSet.modal) && typeModal.modal.value === 'Edit') {
        if (dataSet.modal.employeeId && optionEmployee.length > 0) {
          if (!optionEmployee.some((x: any) => x.value === dataSet.modal.employeeId)) {
            setOptionEmployee([
              ...optionEmployee,
              {
                value: dataSet.modal.employeeId,
                label: dataSet.modal.employeeName,
                key: dataSet.modal.employeeCode,
                image: dataSet.modal.employeeImage
              }
            ])
          }
        }
      }
    }
  }, [optionEmployee, openModal.modal])

  useEffect(() => {
    if (openModal.modal === true && typeModal.modal.value === 'Add') {
      if (optionCurrency.length > 0 && isObjEmpty(createROFromPO)) {
        setValue("currencyId", optionCurrency[0].value)
        setValue('currencyCode', optionCurrency[0].key)
        setValue('currencyName', optionCurrency[0].label)
      }
    }
  }, [optionCurrency, openModal.modal])

  const getExchangeRate = (code: string) => {
    getListExchangeRateToApi({ $currency: code, $currencyTo: "VND" })
      .unwrap()
      .then((rs: any) => {
        setValue('exchangeRate', rs?.rate ?? 1)
        setValue('calculation', rs?.calculation)
      })
      .catch(() => {
        notificationError(t('getDataError'))
      })
  }

  const getVendorAddress = (vendorId: string) => {
    getAddressByObjectIdApi(vendorId).unwrap()
      .then((rs: any) => {
        if (rs.length > 0) {
          setValue("vendorAddressId", rs[0].id)
          setValue("vendorAddress", renderAddress([rs[0].address, rs[0].ward, rs[0].district, rs[0].province, rs[0].country]))
          setListVendorAddress(rs)
        } else {
          resetVendorAddress()
        }
      }).catch(() => notificationError(t('getDataError')))
  }

  useEffect(() => {
    if (!isObjEmpty(createROFromPO) && typeModal.modal?.value === 'Add') {
      setTimeout(() => {
        renderROFromPO(createROFromPO)
      }, 200)
    }
  }, [createROFromPO])

  const renderROFromPO = (val: any) => {
    setValue('orderCode', val?.code)
    setValue('vendorId', val?.vendorId)
    setValue('vendorCode', val?.vendorCode)
    setValue('vendorName', val?.vendorName)
    getVendorAddress(val.vendorId)
    setValue("currencyId", val?.currencyId)
    setValue('currencyCode', val?.currencyCode)
    setValue('currencyName', val?.currencyName)
    setValue('exchangeRate', val?.exchangeRate)
    setValue('calculation', val?.calculation)
    setValue('referenceData', [{ purchaseOrderId: val?.id, purchaseOrderCode: val?.code }])
    setValue('status', 1)
    const detail = val?.details.map((a: any) => {
      const unitPriceReturn = a.unitPrice - ((a.discountAmount ?? 0) / (a.quantity ?? 1))
      const amountNoTax = ((a.quantity ?? 0) - (a.quantityReturned ?? 0)) * unitPriceReturn
      const amountTax = amountNoTax * a.taxRate / 100
      const totalAmount = amountNoTax + amountTax
      return ({
        ...a,
        purchaseProductId: a.id,
        currencyCode: val?.currencyCode,
        unitPrice: unitPriceReturn,
        unitPricePo: unitPriceReturn,
        quantityReturn: a.quantity - a.quantityReturned,
        unitIdPo: a.unitId,
        unitCodePo: a.unitCode,
        amountTax,
        amountNoTax,
        totalAmount,
        purchaseOrderId: val.id,
        purchaseOrderCode: val.code,
        id: null
      })
    })

    const filterDetail = detail.filter((x: any) => x.quantityReturn !== 0)
    setTableDetail([...filterDetail])
  }

  const handleSidebarOrder = () => {
    handleModal('sidebarOrder')
    if (typeModal.modal?.value === 'Edit' && !tableDetail.some((x: any) => isNullOrUndefined(x.purchaseProductId))) {
      let listPurchaseProductId: any
      if (tableDetail.length > 0) {
        listPurchaseProductId = `${tableDetail?.map((x: any) => `id!=${x.purchaseProductId}`).join(';')}`
      } else {
        listPurchaseProductId = `${tableDetail?.map((x: any) => `id!=${x.purchaseProductId}`).join(';')}`
      }
      setValue('listPurchaseProductId', listPurchaseProductId)
    }
  }

  return (
    <Modal
      isOpen={openModal.modal}
      toggle={handleCancel}
      className='modal-dialog-centered modal-xl'
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop='static'
      keyboard={false}
    >
      <Form
        id='form-modal-returnOrder'
        className='todo-modal'
        onSubmit={handleSubmit(onSubmit)}
      >
        <ModalHeader typeModal={typeModal.modal?.value} handleModal={handleCancel} title='Return Order' />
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
                      iconGroup={<Settings fontSize={17} />}
                      placeholder={t('Created from purchase order')}
                      handleGroupClick={() => {
                        if (isObjEmpty(createROFromPO)) {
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
                      <Col lg={12} md={12} xs={12}>
                        <AsyncSelectBox
                          control={control}
                          name={"vendorId"}
                          label={t("Vendor")}
                          loadOptions={(a: any, b: any) => loadOptionsVendor(a, b)}
                          required={true}
                          disabled={!isObjEmpty(createROFromPO)}
                          labelSize='label-small'
                          defaultOptions={optionVendor}
                          placeholder={t('selectVendor')}
                          errors={errors.vendorId}
                          callback={(vendor: any) => {
                            handleCallbackVendor(vendor)
                          }}


                          isClearable={true}
                        />
                      </Col>
                      <Col lg={12} md={12} xs={12}>
                        <TextInputGroup
                          control={control}
                          name='vendorAddress'
                          label={t('Address')}
                          labelSize='label-small'
                          iconGroup={<RefreshCw fontSize={14} />}
                          handleGroupClick={() => {
                            if (!isNullOrUndefined(getValues('vendorId'))) {
                              handleModal('modalAddress')
                            }
                          }}
                          disabled={true}
                        />
                      </Col>
                      <Col lg={4} md={8} xs={8}>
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
                              setValue('calculation', '*')
                            } else {
                              getExchangeRate(e.key)
                            }
                          }}
                          errors={errors.currencyId}
                        />
                      </Col>
                      <Col lg={2} md={4} xs={4}>
                        <RateInputGroup
                          control={control}
                          isLabel={false}
                          name="exchangeRate"
                          label={t("exchangeRate")}
                          placeholder={t('exchangeRate')}
                          required={false}
                          disabled={watch('currencyCode') === 'VND'}
                          labelSize="label-small "
                          operator={watch('calculation')}
                          originCurrency={'VND'}
                          exchangeCurrency={watch('currencyCode')}
                        />
                      </Col>
                      <Col lg={6} md={6} xs={12}>
                        <SelectTableBox
                          control={control}
                          name={"employeeId"}
                          label={t("Return employee")}
                          loadOptions={(a: any, b: any) => loadOptionsEmployee(a, b, getObjectPagingApi, t)}
                          required={true}
                          disabled={false}
                          labelSize='label-small'
                          options={optionEmployee}
                          columns={defaultColumnsEmployee}
                          placeholder={t('Select employee')}
                          errors={errors.employeeId}
                          callback={(val: any) => {
                            setValue("employeeCode", val?.code)
                            setValue("employeeName", val?.name)
                          }}

                          isClearable={true}
                        />
                      </Col>
                      <Col lg={6} md={6} xs={12}>
                        <SelectBox
                          control={control}
                          name='warehouseCode'
                          label={t('warehouse')}
                          required={true}
                          labelSize='label-small'
                          errors={errors.warehouseCode}
                          disabled={false}
                          options={optionWarehouse}
                          placeholder={t('selectWarehouse')}
                          callback={(val: any) => {
                            setValue('warehouseId', val?.id)
                            // setValue('warehouseCode', val?.code)
                            setValue('warehouseName', val?.name)
                          }}
                          isClearable={true}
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
                        <TextInput
                          control={control}
                          name='note'
                          type='textarea'
                          label={t('Note')}
                          required={false}
                          labelSize='label-small'
                        />
                      </Col>
                    </Row>
                  </div>
                </Col>
                <Col lg={3} md={12} xs={12} className="mb-1 p-0">
                  <div className="box form-box__border border-start-0 d-flex flex-column h-100">
                    <Row className="m-0 gy-1">
                      {(typeModal.modal?.value === 'Add' || typeModal.modal?.value === 'Duplicate') ? <Col lg={12} md={12} xs={12}>
                        <div className="d-flex">
                          <TextInput
                            control={control}
                            name='code'
                            label={t('returnOrderCode')}
                            required={!watch("isAuto")}
                            labelSize='flex-grow-1 form-row-inline label-medium me-25'
                            errors={errors.code}
                            readOnly={watch("isAuto")}
                            // placeholder={watch("isAuto") ? t("AutomaticGeneration") : t('')}
                            disabled={watch("isAuto") || typeModal.modal?.value === 'Edit'}
                          />
                          <Input
                            className={`ms-50 ${typeModal.modal?.value === 'Edit' ? 'd-none' : ''}`}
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
                          label={t('returnOrderCode')}
                          required={true}
                          labelSize='label-medium'
                          errors={errors.code}
                          placeholder={watch("isAuto") ? t("AutomaticGeneration") : t('')}
                          disabled={watch("isAuto") || typeModal.modal?.value === 'Edit'}
                        />
                      </Col>}
                      <Col lg={12} md={12} xs={12}>
                        <DatePickerInput
                          control={control}
                          name='returnDate'
                          label={t('ReturnDate')}
                          labelSize='label-medium'
                          required={true}
                          errors={errors.returnDate}
                        />
                      </Col>
                      <Col lg={12} md={6} xs={6}>
                        <SelectBox
                          control={control}
                          name='status'
                          label={t('Status')}
                          labelSize='label-medium'
                          options={optionApprovedStatus}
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
                        <span className='text-primary fw-bold' style={{ fontSize: 13 }}>{t('amountNoTaxDes')}</span>
                        <span>{numericFormatted({ value: (watch('totalAmountNoTax') ?? 0), type: 'overseaMoney', currency: watch('currencyCode') })}</span>
                      </Col>
                      <Col lg={12} md={12} xs={12} style={{ height: 30 }} className={classNames('p-0 d-flex justify-content-between', { 'd-none': watch('currencyCode') === 'VND' })}>
                        <span className='text-primary fw-bold' style={{ fontSize: 13 }}>{t('totalAmountNoTaxExchange')}</span>
                        <span>{numericFormatted({ value: getExchange((watch('totalAmountNoTax') ?? 0)), type: 'exchangeMoney', currency: 'VND' })}</span>
                      </Col>
                      <Col lg={12} md={12} xs={12} style={{ height: 30 }} className="p-0 d-flex justify-content-between">
                        <span className='text-primary fw-bold' style={{ fontSize: 13 }}>{t('Total tax')}</span>
                        <span>{numericFormatted({ value: (watch('totalAmountTax') ?? 0), type: 'overseaMoney', currency: watch('currencyCode') })}</span>
                      </Col>
                      <Col lg={12} md={12} xs={12} style={{ height: 30 }} className={classNames('p-0 d-flex justify-content-between', { 'd-none': watch('currencyCode') === 'VND' })}>
                        <span className='text-primary fw-bold' style={{ fontSize: 13 }}>{t('Total tax exchange')}</span>
                        <span>{numericFormatted({ value: getExchange((watch('totalAmountTax') ?? 0)), type: 'exchangeMoney', currency: 'VND' })}</span>
                      </Col>
                      <hr style={{ borderTop: '1px dotted #CCC' }}></hr>
                      <Col lg={12} md={12} xs={12} style={{ height: 30 }} className="p-0 d-flex justify-content-between">
                        <span className='text-primary fw-bold' style={{ fontSize: 13 }}>{t('totalAmountTaxDes')}</span>
                        <span>{numericFormatted({ value: (watch('totalAmountNoTax') ?? 0) + (watch('totalAmountTax') ?? 0), type: 'overseaMoney', currency: watch('currencyCode') })}</span>
                      </Col>
                      <Col lg={12} md={12} xs={12} style={{ height: 30 }} className={classNames('p-0 d-flex justify-content-between', { 'd-none': watch('currencyCode') === 'VND' })}>
                        <span className='text-primary fw-bold' style={{ fontSize: 13 }}>{t('totalAmountTaxExchange')}</span>
                        <span>{numericFormatted({ value: getExchange(((watch('totalAmountNoTax') ?? 0) + (watch('totalAmountTax') ?? 0))), type: 'exchangeMoney', currency: 'VND' })}</span>
                      </Col>
                    </Row>
                  </div>
                </Col>
              </Row>
            </section>
            <section>
              <TabComponent
                overflowMode='Popup'
                heightAdjustMode='Auto'
                className="m-0"
                animation={{ next: { effect: 'None' }, previous: { effect: 'None' } }}
                selected={(e) => {
                  setActiveTab(e.selectedIndex)
                }}>
                <TabItemsDirective>
                  <TabItemDirective headerText={`${t('Detail')} (${tableDetail?.length})`} />
                  <TabItemDirective headerText={`${t('File attached')} (${listFile?.length})`} />
                </TabItemsDirective>
              </TabComponent>
              <div className="box form-box__border d-flex flex-column h-100">
                <TabContent activeTab={activeTab}>
                  <TabPane tabId={0}>
                    <TabDetail
                      openModal={openModal}
                      tableDetail={tableDetail}
                      setTableDetail={setTableDetail}
                      optionReasonReturn={optionReasonReturn}
                      optionTaxCategory={optionTaxCategory}
                      optionUnit={optionUnit}
                      watch={watch}
                      getValues={getValues}
                      setValue={setValue}
                      windowSize={windowSize}
                    />
                  </TabPane>
                  <TabPane tabId={1}>
                    <TabAttachFile
                      typeModal={typeModal.modal?.value}
                      listFile={listFile}
                      setListFile={setListFile}
                      editApi={editReturnOrderApi}
                      id=''
                      userSubject={userSubject.VendorReturn}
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
      <ModalAddress
        listVendorAddress={listVendorAddress}
        watch={watch}
        getValues={getValues}
        setValue={setValue}
        openModal={openModal}
        handleModal={handleModal}
        windowSize={windowSize}
      />

      {openModal.sidebarOrder && <SidebarOrder
        control={control}
        watch={watch}
        getValues={getValues}
        setValue={setValue}
        optionVendor={optionVendor}
        optionWarehouse={optionWarehouse}
        handleCallbackVendor={handleCallbackVendor}
        loadOptionsVendor={loadOptionsVendor}
        setListVendorAddress={setListVendorAddress}
        tableDetail={tableDetail}
        setTableDetail={setTableDetail}
        openModal={openModal}
        typeModal={typeModal}
        handleModal={handleModal}
        windowSize={windowSize}
        createROFromPO={createROFromPO}
        optionUnit={optionUnit}
        optionTaxCategory={optionTaxCategory}
        getExchangeRate={getExchangeRate}
      />}
    </Modal>
  )
}

export default ModalComponent