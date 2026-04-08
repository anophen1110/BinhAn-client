import { Fragment, useContext, useEffect, useState } from 'react'
import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import {
  Button,
  Col,
  Form,
  Label,
  Modal,
  ModalBody,
  Row,
  TabContent,
  TabPane
} from 'reactstrap'
import Avatar from '@components/avatar'
import DatePickerInput from '@components/datepicker'
import { CheckboxInput, TextInput } from '@components/input'
import ModalHeader from '@components/modal-header'
import { userSubject } from '@src/configs/acl/ability'
import { MODULECODE } from '@src/domain/constants'
import { IFileResponse } from '@src/domain/models/IFileResponse'
import { IFDataRequestQuote } from '@src/domain/models/IRequestAQuote'
import { IFDataRequestQuoteDetail } from '@src/domain/models/IRequestAQuoteDetail'
import api from '@src/infra/api'
import { defaultColumnsCustomer, defaultColumnsObjects } from '@src/utility/columns-listbox'
import { useWorkflow } from '@src/views/workflow/hooks'
import { TabComponent, TabItemDirective, TabItemsDirective } from '@syncfusion/ej2-react-navigations'
import classNames from 'classnames'
import { useTranslation } from 'react-i18next'
import { useCodeSyntax } from './../system/codesyntax/hooks'
import { headerColumnsYCBG,  removeArrayProperties } from './columns'
import { IContext, RequestAQuoteContext } from './useContext'
import { useRequestQuote } from './hooks'
import { checkHasWorkflow } from '../workflow/utility/Utils'
import { connectString, mapObjectError } from '@src/utility/context/map-object'
import { getLineNumber, getPermissionByUserSubject, isObjEmpty, mapObject } from '@src/utility/Utils'
import { notificationError, notificationSuccess } from '@components/notifications'
import Scrollbars from 'react-custom-scrollbars-2'
import SelectTableBox from '@components/select/select-table'
import RefDocumentComponent from '@components/reference-document'
import TabAttachFile from '../shared-modal/component/tabAttachFile'
import { getDataManufacturer, getEmployeeHrmData, getOptionCustomer, getOptionEmployee, getPimProductOriginData } from '../shared-modal/function/getData'
import { loadOptionCustomer, loadOptionEmployee } from '../shared-modal/function/loadOption'
import TableDetail from './components/tabDetail'
import moment from 'moment'
import themeConfig from '@src/configs/themeConfig'
import { ModalButtonSubmit } from '@src/utility/render-button'
import NumericInputCustom from '@components/input/numeric-input'
import { getOption } from '@src/utility/stores/getOption'

const ModalComponent = () => {
  // ** Props
  const { t } = useTranslation()
  const { getCodeSyntaxPagingApi } = useCodeSyntax()
  const { addRequestQuoteApi, editRequestQuoteApi, checkInit } = useRequestQuote()
  const { initProcessApi } = useWorkflow()
  const hasWorkflow = checkHasWorkflow(userSubject.RequestAQuote)

  const { openModal, handleModal, dataItem, setDataItem, typeModal, windowSize, setTypeModal } = useContext<IContext>(RequestAQuoteContext)
  const [listEmployee, setListEmployee] = useState<any[]>([])
  const [listCustomer, setListCustomer] = useState<any[]>([])
  const [optionOrigin, setOptionOrigin] = useState<any[]>([])
  const [optionManufacturer, setOptionManufacturer] = useState<any[]>([])
  const [optionEmployeeHrm, setOptionEmployeeHrm] = useState<any[]>([])
  const listObjectDate = headerColumnsYCBG.filter((a: any) => a.typeFilter === 'DateRange').map((x: any) => x.field)
  const [activeTab, setActiveTab] = useState<number>(0)
  const [listFile, setListFile] = useState<IFileResponse[]>([])
  const [refreshKey, setRefreshKey] = useState<number>(0)
  const [disable, setDisable] = useState<boolean>(false)
  const optionStatus = getOption({ name: 'Options_StatusYCBG' })
  const optionIndustryGroup = getOption({ name: 'optionIndustryGroup' })
  const optionPriority = getOption({ name: 'MUC_DO_UU_TIEN' })
  const optionTypeQuote = getOption({ name: 'optionTypeQuote' })

  const defaultValues: IFDataRequestQuote = {
    status: 0,
    requestDate: new Date(),
    dueDate: new Date(),
    isAuto: true,
    priority: 0,
    typeQuote: 0,
    reference: [],
    numberDates: 0,
    moduleCode: MODULECODE.YCBG,
    isVersion: undefined,
    listSupplierPrice: [],
    isTransferProcess: false
  }

  const defaultValueDetail: IFDataRequestQuoteDetail = {
    status: 0,
    isMoq: false,
    currency: 'VND',
    currencyName: 'VND',
    exchangeRate: 1,
    currencyBuy: 'VND',
    currencyNameBuy: 'VND',
    exchangeRateBuy: 1
  }
  const [dataDetail, setDataDetail] = useState<IFDataRequestQuoteDetail[]>([{ ...defaultValueDetail }])
  
  const formSchema = yup.object().shape({
    code: yup.string()
      .nullable()
      .required(`${t("RequestCode")} ${t("is required")}`)
      .typeError(`${t("RequestCode")} ${t("is required")}`)
      .max(50, `${t("RequestCode")} ${t("less than")} 50 ${t("characters")}`),
    requestDate: yup.string().required(connectString(t, ['requestDate', 'isRequired'])),
    address: yup.string()
      .nullable()
      .max(255, connectString(t, ["Address", "must less than 255 characters"])),
    email: yup.string()
      .nullable()
      .email(`${t('Email')} ${t('malformed')}`)
      .max(255, connectString(t, ["Email", "must less than 255 characters"])),
    note: yup.string()
      .nullable()
      .max(255, connectString(t, ["Descriptions", "must less than 255 characters"])),
    customerId: yup.string()
      .required(`${t("customer")} ${t("is required")}`)
      .typeError(`${t("customer")} ${t("is required")}`),
    employeeId: yup.string()
      .required(`${t("Employee")} ${t("is required")}`)
      .typeError(`${t("Employee")} ${t("is required")}`)
  })
  const formSchemaDetail = yup.object().shape({
    note: yup
      .string()
      .nullable()
      .max(500, connectString(t, ["Note", "must less than 500 characters"]))
  })

  const {
    control,
    setValue,
    getValues,
    reset,
    watch,
    handleSubmit,
    clearErrors,
    setError,
    formState: { errors }
  } = useForm<IFDataRequestQuote>({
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

  //#region useEffect
  const isAuto = watch("isAuto")
  useEffect(() => {
    if ((typeModal === 'Add' || typeModal === 'Copy')) {
      // setValue('requestDate', new Date())
      getCodeSyntaxPagingApi({
        $syntaxCode: MODULECODE.YCBG,
        $status: 0
      }).unwrap()
        .then((rs: any) => {
          setTimeout(async () => {
            setValue("code", rs?.code)
            clearErrors()
          }, 500)
        })
        .catch((ex: any) => {
          console.log(ex)
        })
    }
  }, [openModal, isAuto, refreshKey, setValue])

  useEffect(() => {
    if ((typeModal === 'View' || typeModal === 'ConfirmationQuotation')) {
      const permission = getPermissionByUserSubject(userSubject.RequestAQuote)
      const loginId = localStorage.getItem("sub")

      if (permission.fullControl === false) {
        getEmployeeHrmData({ setOption: setOptionEmployeeHrm, loginId })
      }
    }
  }, [openModal])

  //#region open
  const handleModalOpened = () => {
    if (typeModal === 'View') {
      setDisable(true)
      setRefreshKey(prev => prev + 1)
    }
    if (!isObjEmpty(dataItem)) {
      Object.entries(dataItem).forEach(
        ([name, value]: any) => {
          if (typeModal !== 'Copy' || name !== 'code') {
            setValue(name, value)
          }
          if (name === 'file') {
            setListFile(value ?? [])
          } else if (name === 'requestQuoteDetail') {
            if (optionEmployeeHrm?.length > 0) {
              setDataDetail((value ?? []).filter((x: any) => x.employeeIdPo === optionEmployeeHrm[0].value || x.employeeCodePo === 'e2b9cdda-4613-4d82-8761-80312d9a1f81').map((a: any) => ({ ...a, status: typeModal === 'Copy' ? 6 : a.status })))
            } else {
              setDataDetail((value ?? []).map((a: any) => ({ ...a, status: typeModal === 'Copy' ? 6 : a.status })))
            }
          }
        }
      )
    }
    // Lấy danh sách nhân viên
    getOptionEmployee(setListEmployee)
    getOptionCustomer(setListCustomer)
    getPimProductOriginData({ setOption: setOptionOrigin })
    getDataManufacturer({ setOption: setOptionManufacturer })
  }

  useEffect(() => {
    if (openModal && typeModal === 'Add' && listEmployee?.length > 0) {
      const userId = localStorage.getItem('sub') ?? ''
      const rs = listEmployee.find((item: any) => item.userId === userId)
      if (rs) {
        setValue('employeeId', rs.id)
        setValue('employeeName', rs.name)
        setValue('email', rs?.personalEmail)
        setValue('phone', rs?.personalPhone)
        setValue('departmentId', rs.departmentId)
        setValue('departmentName', rs.departmentName)
      }
    }
  }, [openModal, listEmployee, typeModal])

  // ** Function to closes
  const handleModalClosed = () => {
    clearErrors()
    reset()
    setDataItem({})
    setListFile([])
    setDataDetail([{ ...defaultValueDetail }])
    setValue('isAuto', true) // Đảm bảo isAuto là true
    setRefreshKey(prev => prev + 1) // Kích hoạt useEffect để tạo code và requestDate
    setDisable(false)
  }

  //#region Function to reset fileds
  const handleCancel = () => {
    clearErrors()
    reset()
    setDataItem({})
    setListFile([])
    setDataDetail([{ ...defaultValueDetail }])
    setValue('isAuto', true) // Đảm bảo isAuto là true
    setRefreshKey(prev => prev + 1) // Kích hoạt useEffect để tạo code và requestDate
    handleModal('modal')
  }

  const isValidUUID = (value: string) => {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
    return uuidRegex.test(value)
  }

  //#region funtions
  const handleChangeIndustry = () => {
    const newDate = getValues('requestDate') ?? new Date()
    const day = newDate.getDate()
    const num = day + (getValues('numberDates') ?? 0)
    const month = newDate.getMonth()
    const year = newDate.getFullYear()

    setValue('dueDate', new Date(year, month, num))
  }

  //#region lưu dữ liệu
  const onSubmit = async(data: IFDataRequestQuote, isClose: boolean = false) => {
    const obj: IFDataRequestQuote = mapObject(data, listObjectDate)
    const accountId: any = []
    for (let i = 0; i < dataDetail.length; i++) {
      const a = dataDetail[i]
      if (a.userIdPo && !accountId.includes(a.userIdPo)) {
        accountId.push(a.userIdPo)
      }
    }
    if (obj.requestDate && obj.dueDate && obj.dueDate < obj.requestDate) {
      setError(
        'dueDate', { type: 'custom', message: 'Hạn yêu cầu không được nhỏ hơn ngày yêu cầu' }
      )
      return
    }
    try {
      await yup.array().of(formSchemaDetail).validate(dataDetail, { abortEarly: false })
    } catch (validationErrors: any) {
      const errors = validationErrors.inner?.map((err: any) => {
        const line = getLineNumber(err.path)
        return connectString(t, [`${t('Line')} ${line}: ${err.message}`])
      })
      notificationError(errors.join('\n'))
      return
    }

    obj.hasWorkflow = hasWorkflow

    obj.file = listFile
    obj.moduleCode = MODULECODE.YCBG
    obj.requestQuoteDetail = dataDetail.map((a: IFDataRequestQuoteDetail, i: number) => ({
      ...a,
      id: a.id ?? a.rowId,
      originId: isValidUUID(a.originId ?? '') ? a.originId : undefined,
      manufacturerId: isValidUUID(a.manufacturerId ?? '') ? a.manufacturerId : undefined,
      displayOrder: i
    }))
    obj.listSupplierPrice = obj.listSupplierPrice?.map((e: any, index: number) => ({
      ...e,
      id: e.id ?? e.rowId,
      isDefault: e.isDefault === 1 || e.isDefault,
      displayOrder: index
    })) ?? []
    obj.accountId = accountId?.join(',')
    if (typeModal === 'Edit' || typeModal === 'ConfirmationQuotation') {
      editRequestQuoteApi(obj).unwrap()
        .then((rs) => {
          if (rs.errors.length === 0) {
            if (isClose) {
              handleModalClosed()
              setTypeModal("Add")
              handleModal('modal')
            } else {
              handleCancel()
            }
            notificationSuccess(t('editSuccess'))
          } else {
            mapObjectError(rs, setError, t)
            notificationError(t('editFailed'))
          }
        })
        .catch(() => notificationError(t('editFailed')))
    }
    if (typeModal === 'Add' || typeModal === 'Copy') {
      addRequestQuoteApi(obj).unwrap()
        .then((rs) => {
          if (rs.errors.length === 0) {
            if (isClose) {
              handleModalClosed()
              handleModal('modal')
            } else {
              handleCancel()
            }
            notificationSuccess(typeModal === 'Copy' ? t('duplicateSuccess') : t('addSuccess'))
          } else {
            mapObjectError(rs, setError, t)
            notificationError(typeModal === 'Copy' ? t('duplicateFailed') : t('addFailed'))
          }
        })
        .catch(() => notificationError(typeModal === 'Add' ? t('duplicateFailed') : t('addFailed')))
    }
  }

  const handleApplyVersion = () => {
    api.requestQuoteApi.applyVersionApi({
      id: dataItem.rootId,
      versionId: dataItem.ids
    }).then((rs: any) => {
      if (rs.isValid) {
        notificationSuccess(t('Apply version success'))
        initProcessApi({
          ticketId: dataItem.id ?? '',
          ticketInfo: JSON.stringify(removeArrayProperties(dataItem)),
          organizationId: dataItem.organizationId ?? '',
          workflowDefinitionCode: userSubject.RequestAQuote,
          isResetProcess: true,
          createdBy: dataItem?.createdBy,
          createdByName: dataItem?.createdByName
        }).unwrap().then((result) => {
          if (result.isValid) {
            notificationSuccess(t('Apply version success'))
            handleModalClosed()
            handleModal()
          }
        })
      } else {
        notificationError(t('Apply version failed'))
      }
    }).catch((ex) => {
      console.log(ex)
    })
  }

  //#region footer buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        {typeModal === 'View' && <div className='align-items-center w-100'>
          <div className='d-flex align-items-center'>
            <p className='m-0'>
              <strong style={{ color: '#5e5873' }}>{t('Created Date')}:</strong> <span>{dataItem.createdDate ? moment(dataItem.createdDate).format(themeConfig.system.dateTimeFormatMoment) : ""}</span>
            </p>
            <p className='m-0'>
              <strong className='ms-2' style={{ color: '#5e5873' }}>{t('Created By')}:</strong> <span>{dataItem.createdByName}</span>
            </p>
          </div>
          {(!!dataItem.updatedDate && !!dataItem.updatedByName) &&
            <div className='d-flex align-items-center'>
              <p className='m-0'>
                <strong style={{ color: '#5e5873' }}>{t('Updated Date')}:</strong> <span>{dataItem.updatedDate ? moment(dataItem.updatedDate).format(themeConfig.system.dateTimeFormatMoment) : ""}</span>
              </p>
              <p className='m-0'>
                <strong className='ms-2' style={{ color: '#5e5873' }}>{t('Updated By')}:</strong> <span>{dataItem.updatedByName}</span>
              </p>
            </div>}
        </div>}
        {dataItem.statusVersion === 1 && <Button color='primary' onClick={() => handleApplyVersion()} disabled={!checkInit} className='update-btn update-todo-item me-1'>
          {t('Apply version')}
        </Button>}
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }
  
  return (
    <Modal
      isOpen={openModal.modal}
      toggle={() => handleModal('modal')}
      className='modal-dialog-centered modal-xl'
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop='static'
    >
      <Form
        id='form-modal-tenants'
        className='todo-modal'
      >
        <ModalHeader
          handleModal={() => handleModal('modal')}
          typeModal={typeModal}
          title={typeModal === 'ConfirmationQuotation' ? 'ConfirmationQuoteRequest' : 'RequestAQuote'}
          stateId={`${userSubject.RequestAQuote}_${typeModal}`}
        />
        <Scrollbars
          autoHide
          universal
          autoHeight
          autoHeightMin={180}
          autoHeightMax={windowSize.innerHeight - 180}
        >
          <ModalBody>
            <Row className="m-0 gy-1 mb-1">
              <Col lg={8} md={12} xs={12} className="mb-2 p-0">
                <div className='box form-box__border flex-column h-100'>
                  <h6 className="m-0 form-box__border--title">{t('generalInformation')}</h6>
                  <Row className='gy-1 mb-1'>
                    <Col lg={6} md={12} xs={12}>
                      <SelectTableBox
                        control={control}
                        name="customerId"
                        label={t("Customer")}
                        labelSize="label-small"
                        options={listCustomer}
                        isClearable={true}
                        columns={defaultColumnsCustomer}
                        loadOptions={loadOptionCustomer}
                        placeholder={t("Select customer")}
                        labelComponent={(props: any) => {
                          return (
                            <div className="d-flex align-items-center">
                              <Avatar img={props.image} initials content={props.label ?? ''} imgHeight='23' imgWidth='23' />
                              <span className='ms-50'>{props.label}</span>
                            </div>)
                        }}
                        fieldLabel='label'
                        defaultValue={watch('customerId') ? { key: watch('customerCode'), name: watch('customerName'), label: watch('customerName') } : undefined}
                        callback={(e: any) => {
                          setValue('customerName', e?.name)
                          setValue('customerCode', e?.key)
                        }}
                        errors={errors.customerId}
                        required
                        disabled={typeModal === 'ConfirmationQuotation' || disable}
                      />
                    </Col>
                    <Col lg={6} md={6} xs={6}>
                      <TextInput
                        control={control}
                        name='name'
                        label={t('QuoteRequest name')}
                        labelSize='label-small'
                        errors={errors.name}
                        disabled={disable || typeModal === 'ConfirmationQuotation'}
                        //disabled={true}// {typeModal === 'ConfirmationQuotation' || disable}
                      />
                    </Col>
                    <Col lg={6} md={12} xs={12}>
                      <SelectTableBox
                        control={control}
                        name="employeeId"
                        label={t("Employee")}
                        labelSize="label-small"
                        options={listEmployee}
                        isClearable={true}
                        columns={defaultColumnsObjects}
                        fieldLabel='label'
                        defaultValue={watch('employeeId') ? { name: watch('employeeName'), label: watch('employeeName') } : undefined}
                        loadOptions={loadOptionEmployee}
                        placeholder={t("Select employee")}
                        labelComponent={(props: any) => {
                          return (
                            <div className="d-flex align-items-center">
                              <Avatar img={props.image} initials content={props.label ?? ''} imgHeight='23' imgWidth='23' />
                              <span className='ms-50'>{props.label}</span>
                            </div>)
                        }}
                        callback={(e: any) => {
                          setValue('userId', e.userId)
                          setValue('employeeName', e?.name)
                          setValue('email', e?.personalEmail)
                          setValue('phone', e?.personalPhone)
                          setValue('departmentId', e?.departmentId)
                          setValue('departmentName', e?.departmentName)
                        }}
                        required
                        errors={errors.employeeId}
                        disabled={typeModal === 'ConfirmationQuotation' || disable}
                      />
                    </Col>
                    <Col lg={6} md={12} xs={12}>
                      <SelectTableBox
                        control={control}
                        name='typeQuote'
                        label={t('QuoteRequest type')}
                        labelSize='label-small'
                        options={optionTypeQuote}
                        placeholder={t('SelectTypeQuote')}
                        disabled={typeModal === 'ConfirmationQuotation' || disable}
                      />
                    </Col>
                    <Col lg={6} md={12} xs={12}>
                      <TextInput
                        control={control}
                        name='phone'
                        label={t('Phone')}
                        required={false}
                        labelSize='label-small'
                        errors={errors.phone}
                        disabled //{typeModal === 'ConfirmationQuotation' || disable}
                      />
                    </Col>

                    <Col lg={6} md={12} xs={12} className={classNames('', { 'd-none': typeModal === 'Add' || typeModal === 'Edit' || typeModal === 'Copy' })} >
                      <DatePickerInput
                        control={control}
                        name="confirmDate"
                        label={t("Confirmation Date")}
                        labelSize='label-small'
                        errors={errors.confirmDate}
                        disabled={disable}
                      />
                    </Col>

                    <Col lg={6} md={6} xs={6}>
                      <TextInput
                        control={control}
                        name='email'
                        label={t('Email')}
                        required={false}
                        labelSize='label-small'
                        errors={errors.email}
                        disabled //{typeModal === 'ConfirmationQuotation' || disable}
                      />
                    </Col>

                    <Col lg={6} md={12} xs={12} className={classNames('', { 'd-none': typeModal === 'Add' || typeModal === 'Edit' || typeModal === 'Copy' })} >
                      <DatePickerInput
                        control={control}
                        name="completeDate"
                        label={t("completeDate")}
                        labelSize='label-small'
                        errors={errors.completeDate}
                        disabled={disable}
                      />
                    </Col>

                    <Col lg={6} md={6} xs={6}>
                      <TextInput
                        control={control}
                        name='departmentName'
                        label={t('part')}
                        labelSize='label-small'
                        errors={errors.departmentName}
                        disabled={true}// {typeModal === 'ConfirmationQuotation' || disable}
                      />
                    </Col>
                    <Col lg={6} md={12} xs={12}>
                      <SelectTableBox
                        control={control}
                        name='priority'
                        label={t('priorityLevel')}
                        labelSize='label-small'
                        options={optionPriority}
                        disabled={typeModal === 'ConfirmationQuotation' || disable}
                      />
                    </Col>
                    {/* <Col lg={6} md={12} xs={12} sm={12}>
                      <CheckboxInput
                        control={control}
                        labelSize='label-small'
                        name="isTech"
                        isLabel={true}
                        label={''}
                        text={t("isTech")}
                      />
                    </Col> */}
                    <Col lg={12} md={12} xs={12}>
                      <div
                        className='form-row-inline d-flex label-small align-items-center'>
                        <Label className="form-label" style={{ marginTop: 0 }} >{t('Reference')}</Label>
                        <RefDocumentComponent
                          data={watch('reference')}
                          currentDocument={watch('id')}
                        />
                      </div>
                    </Col>
                    
                    {/* <Col lg={12} md={12} xs={12}>
                      <TextInput
                        control={control}
                        name='note'
                        type='textarea'
                        label={t('Note')}
                        required={false}
                        labelSize='label-small'
                        errors={errors.note}
                        disabled={typeModal === 'ConfirmationQuotation' || disable}
                      />
                    </Col> */}

                  </Row>
                </div>
              </Col>
              <Col lg={4} md={12} xs={12} className="mb-2 p-0">
                <div className='box form-box__border border-start-0 d-flex flex-column h-100'>
                  <Row className='gy-1 mb-1'>
                    <Col lg={(typeModal === 'Add' || typeModal === 'Copy') ? 10 : 12} md={12} xs={12}>
                      <TextInput
                        control={control}
                        name='code'
                        label={t('TicketNumber')}
                        required={true}
                        labelSize='label-small'
                        placeholder={watch("isAuto") ? t("AutomaticGeneration") : t('CustomerCode')}
                        disabled={isAuto || typeModal === 'Edit' || typeModal === 'ConfirmationQuotation' || disable}
                        errors={errors.code}
                      />
                    </Col>

                    {(typeModal === 'Add' || typeModal === 'Copy') && <Col lg={2} md={2} xs={2}>
                      <CheckboxInput
                        control={control}
                        name='isAuto'
                        label={t('')}
                        labelSize=''
                        reverse={true}
                      />
                    </Col>}

                    <Col lg={12} md={12} xs={12}>
                      <DatePickerInput
                        control={control}
                        name="requestDate"
                        label={t("RequestDate")}
                        required={true}
                        labelSize='label-small'
                        errors={errors.requestDate}
                        callback={(() => {
                          handleChangeIndustry()
                        })}
                        disabled={typeModal === 'ConfirmationQuotation' || disable}

                      />
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <SelectTableBox
                        control={control}
                        name='industryGroup'
                        label={t('Industry group')}
                        labelSize='label-small'
                        errors={errors.industryGroup}
                        options={optionIndustryGroup}
                        callback={(val: any) => {
                          if (val.value === 0) {
                            setValue('numberDates', 3)
                          } else if (val.value === 1) {
                            setValue('numberDates', 5)
                          } else {
                            setValue('numberDates', 0)
                          }
                          handleChangeIndustry()
                        }}
                        disabled={typeModal === 'ConfirmationQuotation' || disable}
                      />
                    </Col>
                    <Col lg={12} md={12} xs={12} >
                      <NumericInputCustom
                        control={control}
                        name='numberDates'
                        label={t('numberDates')}
                        labelSize='label-small'
                        errors={errors.numberDates}
                        disabled={disable || typeModal === 'ConfirmationQuotation'}
                        callback={() => {
                          handleChangeIndustry()
                        }}
                      />
                    </Col>
                    
                    <Col lg={12} md={12} xs={12}>
                      <DatePickerInput
                        control={control}
                        name="dueDate"
                        label={t("Desired deadline")}
                        labelSize='label-small'
                        min={new Date()}
                        required={false}
                        errors={errors.dueDate}
                        disabled={typeModal === 'ConfirmationQuotation' || disable}
                      />
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <SelectTableBox
                        control={control}
                        name='status'
                        label={t('Status')}
                        labelSize='label-small'
                        options={optionStatus}
                        placeholder={t('SelectStatus')}
                        disabled={typeModal !== 'ConfirmationQuotation'}
                        callback={(val: any) => {
                          if (val.value === 2) {
                            setValue('completeDate', new Date())
                          }
                        }}
                      />
                    </Col>
                    {/* <Col lg={12} md={12} xs={12}>
                      <CheckboxInput
                        control={control}
                        name='isVersion'
                        label={t('Version')}
                        labelSize='label-small'
                        disabled={typeModal === 'ConfirmationQuotation' || disable}
                      />
                    </Col> */}
                  </Row>
                </div>
              </Col>
            </Row>
            <TabComponent
              overflowMode='Scrollable'
              heightAdjustMode='Auto'
              className="m-0"
              animation={{ next: { effect: 'None' }, previous: { effect: 'None' } }}
              selectedItem={activeTab}
              selected={(e) => {
                setActiveTab(e.selectedIndex)
              }}>
              <TabItemsDirective>
                <TabItemDirective headerText={`${t("Detail")} (${dataDetail?.length})`} />
                <TabItemDirective headerText={`${t("Attached")} (${listFile?.length})`} />
              </TabItemsDirective>
            </TabComponent>
            <TabContent activeTab={activeTab}>
              <TabPane tabId={0}>
                <TableDetail
                  openModal={openModal}
                  watch={watch}
                  setValue={setValue}
                  getValues={getValues}
                  handleModal={handleModal}
                  data={dataDetail}
                  setData={setDataDetail}
                  typeModal={typeModal}
                  defaultValue={defaultValueDetail}
                  optionOrigin={optionOrigin}
                  optionManufacturer={optionManufacturer}
                  validate={formSchemaDetail}
                />
              </TabPane>
              <TabPane tabId={1}>
                <TabAttachFile
                  userSubject={userSubject.RequestAQuote}
                  typeModal={typeModal}
                  listFile={listFile}
                  setListFile={setListFile}
                  editApi={editRequestQuoteApi}
                  id={dataItem}
                />
              </TabPane>
            </TabContent>
          </ModalBody>
        </Scrollbars>
        {typeModal === 'View' && <div
          className='d-flex justify-content-end p-1'
          style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
        >
          {renderFooterButtons()}
        </div>
        }
        {!(typeModal === 'View') &&
          <ModalButtonSubmit
            handleSubmit={handleSubmit}
            onSubmit={onSubmit}
            checkInit={checkInit}
            handClose={() => handleModal('modal')}
            isView={typeModal === 'View' || typeModal === 'ConfirmationQuotation' || typeModal === 'Copy' || typeModal === 'Edit'}
            setValue={setValue}
          />
        }
      </Form>
    </Modal>
  )
}

export default ModalComponent