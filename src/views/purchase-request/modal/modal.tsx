// ** React Imports
import { useContext, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import {
  Modal,
  ModalBody,
  Button,
  Form,
  Row,
  Col,
  TabContent,
  TabPane
} from 'reactstrap'
import { TabComponent, TabItemDirective, TabItemsDirective } from "@syncfusion/ej2-react-navigations"
import { calculateExchange, convertToLocalDate, generateUUID, getCurrentOrganizationId, isObjEmpty, numericFormatted } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { CheckboxInput, TextInput } from '@components/input'
import { IContext, PurchaseRequestContext } from '../useContext'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { messageBox, notificationError, notificationSuccess } from '@components/notifications'
import { usePurchaseRequest } from '../hooks'
import { checkNull } from '@src/utility/hooks/checkNull'
import ModalHeader from "@components/modal-header"
import TabOrderDetail from '../components/tabOrderDetail'
import { useCodeSyntax } from '@src/views/system/codesyntax/hooks'
import { MODULECODE } from '@src/domain/constants'
import { IFDataPurchaseRequest } from '@src/domain/models/IPurchaseRequest'
import { isNullOrUndefined, isStringNullOrEmpty } from '@src/utility/hooks/isNullOrUndefined'
import classNames from 'classnames'
import DatePickerInput from '@components/datepicker'
import { mapObjectError, connectString } from '@src/utility/context/map-object'
import { IFileResponse } from '@src/domain/models/IFileResponse'
import { userSubject } from '@src/configs/acl/ability'
import TabAttachFile from '@src/views/shared-modal/component/tabAttachFile'
import { columnsSelectTable_Code_Name } from '@src/utility/selectTable'
import RefDocumentComponent from '@components/reference-document-2'
import { defaultValues } from '../components/func'
import SelectTableTreeBox from '@components/select/select-table-tree'
import ModalFooterView from '@components/modal-footer-view'
import SelectTableBox from '@components/select/select-table'
import { getOption } from '@src/utility/stores/getOption'
import { handleGetListUnitModalEdit } from '@src/views/shared-modal/function/anmi'
import { useProduct } from '@src/redux/pim/hook/product'
import { loadOptionsEmployeeHrm } from '@src/views/shared-modal/function/loadOption'
import { useEmployeeHrm } from '@src/redux/hrm/hooks/employee'
import { checkHasWorkflow } from '@src/views/workflow/utility/Utils'
import { getSaleOrderDetail } from '@src/views/shared-modal/function/getData'
import { removeDuplicateArray } from '@src/utility/hooks/removeDuplicateArray'
import api from '@src/infra/api'
import { IFDataRefDocument } from '@src/domain/models/IRefDocument'
import { defaultColumnsEmployee } from '@src/utility/columns-listbox'
import Avatar from '@components/avatar'
import { mapObjectError2 } from '@src/utility/MapObject'
import { DynamicExtensionColumn } from '@esvndev/es-react-dynamic-column'
import { IFDataPurchaseRequestDetail } from '@src/domain/models/IPurchaseRequestDetail'
import { phoneRegNormal } from '@src/utility/Common'

const ModalComponent = () => {
  const { t } = useTranslation()

  const { getCodeSyntaxPagingApi } = useCodeSyntax()
  const { addPurchaseRequestApi, editPurchaseRequestApi, checkInit } = usePurchaseRequest()
  const { getProductPagingCompareApi } = useProduct()
  const { getEmployeePagingApi } = useEmployeeHrm()

  // ** Props
  const {
    openModal,
    handleModal,
    dataItemPR,
    setTypeModal,
    typeModal,
    windowSize,
    setDataTableDetailPR,
    dataTableDetailPR,
    setDataItemPR,
    optionEmployee,
    setOptionEmployee,
    optionDepartment,
    optionPurchaseRequestType,
    optionPurchaseContent
  } = useContext<IContext>(PurchaseRequestContext)

  const [activeTab, setActiveTab] = useState<number>(0)
  const [typeSubmit, setTypeSubmit] = useState('')
  const [listFile, setListFile] = useState<IFileResponse[]>([])

  const optionStatus = getOption({ name: 'ASG_TRANG_THAI_DUYET_PURCHASEORDER' })

  const hasWorkflow = checkHasWorkflow(userSubject.PurchaseRequest)

  const [formDataDynamic, setFormDataDynamic] = useState<any>({})

  const handleDynamicChange = (data: any) => {
    setFormDataDynamic(data)
  }

  const formSchema = yup.object().shape({
    code: yup.string().nullable().when([], {
      is: () => getValues('isAuto') === false,
      then: yup.string().required(connectString(t, ['requestEnter', 'requestNumber']))
    }),
    requestBy: yup.string().required(connectString(t, ['requestEnter', 'requestEmployee'])).typeError(connectString(t, ['requestEnter', 'requestEmployee'])),
    requestByPhone: yup.string().matches(phoneRegNormal, connectString(t, ['Phone', 'malformed'])),
    requestDate: yup.date().required(connectString(t, ['requestEnter', 'requestDate'])).typeError(connectString(t, ['requestEnter', 'requestDate'])),
    // proposal: yup.string().required(connectString(t, ['requestEnter', 'RequestPurpose']))
    //   .max(255, connectString(t, ['RequestPurpose', 'must less than 255 characters'])),
    currencyCode: yup.string().required(connectString(t, ['requestEnter', 'Currency'])),
    purchaseTypeId: yup.string().required(connectString(t, ['requestEnter', 'requestType'])),
    purchaseContentId: yup.string().required(connectString(t, ['requestEnter', 'PurchaseContent']))
  })

  const {
    control,
    setValue,
    reset,
    handleSubmit,
    watch,
    getValues,
    clearErrors,
    setError,
    formState: { errors }
  } = useForm<IFDataPurchaseRequest>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })

  useEffect(() => {
    if (typeModal === 'Add' && openModal) {
      const userId = localStorage.getItem("sub")
      if (userId && userId !== "undefined" && getValues.length > 0) {
        const employee = optionEmployee.find((x: any) => x.userId === userId)
        if (!isObjEmpty(employee)) {
          setValue("requestBy", employee?.value)
          setValue('requestByName', employee?.name)
          setValue('requestByPhone', employee?.workPhone)
          setValue('departmentId', employee?.departmentId)
          setValue('departmentName', employee?.departmentName)
        }
      }
    }
  }, [optionEmployee, openModal])

  useEffect(() => {
    const purchaseTypeId = watch("purchaseTypeId")
    if (!purchaseTypeId && (optionPurchaseRequestType ?? [])?.length > 0) {
      setValue("purchaseTypeId", optionPurchaseRequestType?.[0]?.value)
      setValue("purchaseType", optionPurchaseRequestType?.[0]?.label)
    }
  }, [watch("purchaseTypeId"), optionPurchaseRequestType])

  useEffect(() => {
    const purchaseContentId = watch("purchaseContentId")
    if (!purchaseContentId && (optionPurchaseContent ?? [])?.length > 0) {
      setValue("purchaseContentId", optionPurchaseContent?.[0]?.id)
      setValue("purchaseContent", optionPurchaseContent?.[0]?.name)
    }
  }, [watch("purchaseContentId"), optionPurchaseContent])
  const getCode = () => {
    getCodeSyntaxPagingApi({
      $syntaxCode: MODULECODE.PP,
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
  useEffect(() => {
    if (openModal && (typeModal === 'Add' || typeModal === 'Duplicate')) {
      getCode()
    }
  }, [watch("isAuto"), openModal])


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

  //#region  open modal
  const handleModalOpened = () => {
    if (!isObjEmpty(dataItemPR) && typeModal !== 'Add') {
      Object.entries(dataItemPR).forEach(
        ([name, value]: any) => {
          if (name === 'code' && typeModal === 'Duplicate') {
            return
          }
          if (name !== 'purchaseRequestDetail') {
            setValue(name, value)
            if (name.includes("Date") || name.includes("date")) {
              setValue(name, checkNull(value) ? new Date(value) : undefined)
            }
          } else if (name === 'purchaseRequestDetail') {
            const renderAsync = async () => {
              const detail: any[] = [...value]?.map((a: any) => {
                a.rowId = a.id
                if (typeModal === 'Duplicate') {
                  a.id = undefined
                  a.quantityApproved = 0
                  a.purchaseRequestDetailId = undefined
                  a.purchaseRequestId = undefined
                  a.socode = undefined
                  a.status = undefined
                  a.rowId = generateUUID()
                }
                return a
              })
              const listOrderId = detail.filter((a: any) => !isStringNullOrEmpty(a.soId))?.map((a: any) => a.soId) ?? []
              if (listOrderId.length > 0) {
                const x = await getSaleOrderDetail({ orderId: listOrderId.join() })
                setValue('optionSaleOrderProduct', [...x])
              }
              handleGetListUnitModalEdit({
                getProductPagingCompareApi,
                list: dataItemPR?.purchaseRequestDetail ?? [],
                setDetail: setDataTableDetailPR,
                detail
              })
            }
            renderAsync()
          } else if (name === 'purchaseRequestMappingOrder' && typeModal === 'Edit') {
            setValue('referenceData', value)
            const listOrderCode = value?.map((x: any) => x.purchaseOrderCode) ?? []
            setValue('arrayOrderCode', listOrderCode.join(', '))
          }
        }
      )
      if (typeModal === 'Duplicate') {
        setValue('id', undefined)
        setValue('requestDate', new Date())
        setValue('status', 0)
        setValue('departmentPurchaseConfirm', false)
        setValue('approveBy', undefined)
        setValue('approveByName', undefined)
        setValue('approveComment', undefined)
        setValue('approveDate', undefined)
        setValue('socode', undefined)
        setValue('soStatus', undefined)
        setValue('files', [])
      }
      setListFile(dataItemPR.files || [])

      const getRef = async () => {
        const purchaseOrder: any = await api.reportApi.getDataStore({
          JData: JSON.stringify({
            organizationId: getCurrentOrganizationId(),
            purchaseRequestId: dataItemPR?.id
          }),
          NameStoreProcedure: '[po].[SP_GET_Reference_PurchaseRequest]'
        }).then((rs: any) => {
          return rs ?? []
        }).catch(() => {
          return []
        })

        const refDocument: IFDataRefDocument[] = []
        if (purchaseOrder.length > 0) {
          purchaseOrder.forEach((po: any) => {
            refDocument.push({
              refId: po.RefId,
              refCode: po.RefCode,
              refResourceCode: po.Type,
              documentId: po.RefId,
              documentCode: po.RefCode,
              documentResourceCode: po.Type,
              link: po?.Link,
              product: po?.Product
            })
          })
        }
        setValue('refDocument', removeDuplicateArray(refDocument))
      }
      getRef()
      
      if (dataItemPR.employeeId && (optionEmployee ?? [])?.length > 0) {
        if (!optionEmployee?.some((x: any) => x.value === dataItemPR.employeeId)) {
          setOptionEmployee([
            ...(optionEmployee ?? []),
            {
              value: dataItemPR.employeeId,
              label: dataItemPR.employeeName,
              key: dataItemPR.employeeCode,
              image: dataItemPR.employeeImage
            }
          ])
        }
      }

    }
  }
  console.log(optionEmployee)
  
  //#endregion
  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    clearErrors()
    reset()
    setDataTableDetailPR([])
    setDataItemPR({})
    setActiveTab(0)
    setListFile([])
    setFormDataDynamic({})
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModal()
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return <div className='pt-50 pb-50'>
      {hasWorkflow &&
        <Button
          disabled={!checkInit}
          color="primary"
          className="update-btn update-todo-item me-1"
          onClick={() => {
            setValue('isTransferProcess', true)
            handleSubmit(onSubmit)()
          }}>
          {t('SaveAndApproval')}
        </Button>
      }
      {typeModal === 'Add' &&
        <Button color='primary' disabled={!checkInit} className='update-btn update-todo-item me-1'>
          <div onClick={() => {
            setTypeSubmit('continue')
            handleSubmit(onSubmit)()
          }}>
            {t('Save and Add new')}
          </div>
        </Button>
      }

      <Button color='primary' disabled={!checkInit} className='update-btn update-todo-item me-1'>
        <div onClick={() => {
          setTypeSubmit('cancel')
          handleSubmit(onSubmit)()
        }}>
          {t('SaveAndClose')}
        </div>
      </Button>
      <Button color='secondary' onClick={handleCancel} outline>
        {t('Close')}
      </Button>
    </div>
  }

  // #region  submit form
  const onSubmit = (data: IFDataPurchaseRequest) => {
    
    const errors: string[] = []
    if (dataTableDetailPR?.length === 0) {
      errors.push(connectString(t, ['RequestEnterDetail']))
    }


    dataTableDetailPR?.forEach((item: IFDataPurchaseRequestDetail, index: number) => {
      const errorLineNumber = (index + 1).toString()

      if (isNullOrUndefined(item.productCode)) {
        errors.push(connectString(t, ['Row', errorLineNumber, 'requestEnter', 'Product']))
      }
      if (isNullOrUndefined(item.manufacturerId)) {
        errors.push(connectString(t, ['Row', errorLineNumber, 'requestEnter', 'Manufacturer']))
      }

      if (isNullOrUndefined(item.unitCode)) {
        errors.push(connectString(t, ['Row', errorLineNumber, 'requestEnter', 'Unit']))
      }

      if ((item.quantityStandard ?? 0) <= 0) {
        errors.push(connectString(t, ['Row', errorLineNumber, 'requestEnter', 'QuantityStandard']))
      }
      if ((item.quantity ?? 0) <= 0) {
        errors.push(connectString(t, ['Row', errorLineNumber, 'requestEnter', 'Quantity']))
      }
      if ((item.unitPrice ?? 0) <= 0 && item.classify !== 'R/M') {
        errors.push(connectString(t, ['Row', errorLineNumber, 'requestEnter', 'UnitPrice target']))
      }
      console.log(item.deliveryDate)
      
      if (isNullOrUndefined(item.deliveryDate)) {
        errors.push(connectString(t, ['Row', errorLineNumber, 'requestEnter', 'DateNeed']))
      }
      if (isNullOrUndefined(item.classify)) {
        errors.push(connectString(t, ['Row', errorLineNumber, 'requestEnter', 'Classify']))
      }
    })

    if (errors.length > 0) {
      mapObjectError2(errors.join('\n'), t) // show 1 lần, full lỗi
      return
    }

    Object.keys(data).forEach((name: string, value: any) => {
      if (value === null) {
        delete data[name as keyof IFDataPurchaseRequest]
      }
    })

    if (typeSubmit === 'AddAndApprove') {
      if (data.status === 0) {
        data.status = 1
      }
      if (data.status === 3) {
        data.status = 1
      }
    }
    const obj = {
      ...data,
      ...(formDataDynamic ?? {}),
      project: dataTableDetailPR.filter((a:any) => !isStringNullOrEmpty(a?.projectName)).map((a:any) => a.projectName).join(', '),
      hasWorkflow,
      requestDate: convertToLocalDate(data.requestDate),
      ListDetail: dataTableDetailPR?.map((a: any, i: number) => ({ ...a, file: a.file ? JSON.stringify(a.file) : null, deliveryDate: convertToLocalDate(a.deliveryDate), displayOrder: i + 1 })),
      files: listFile
    }

    if (typeModal === 'Edit' || typeModal === 'View') {
      editPurchaseRequestApi(obj)
        .unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            handleCancel()
            notificationSuccess(t('editSuccess'))
          } else {
            mapObjectError(rs, setError, t)
            notificationError(t("editFailed"))
          }
        }).catch(() => notificationError(t('editFailed')))
    }
    
    if (typeModal === 'Add' || typeModal === 'Duplicate') {
      addPurchaseRequestApi(obj)
        .unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {

            if (typeSubmit !== 'continue') {
              handleCancel()
            } else {
              if (setTypeModal) {
                clearErrors()
                reset()
                setDataTableDetailPR([])
                setDataItemPR({})
                setActiveTab(0)
                setListFile([])
                setTypeModal('Add')
                getCode()
              }
            }
            notificationSuccess(typeModal === 'Duplicate' ? t('duplicateSuccess') : t('addSuccess'))
          } else {
            mapObjectError(rs, setError, t)
            if (rs?.errors?.some((a: any) => a?.errorMessage === 'Code already exists')) {
              messageBox({
                t,
                handle: () => { getCode() },
                icon: 'error',
                message: t('The ticket number has been duplicated. Confirm to receive new vote number'),
                showConfirm: true,
                textConfirm: t('Confirm')
              })
            }
            notificationError(typeModal === 'Duplicate' ? t('duplicateFailed') : t('addFailed'))
          }
        })
        .catch(() => notificationError(typeModal === 'Duplicate' ? t('duplicateFailed') : t('addFailed')))
    }
  }
  //#endregion

  const getExchange = (value?: any) => {
    return calculateExchange(value, watch('calculation'), watch('exchangeRate'))
  }

  return (
    <Modal
      isOpen={openModal}
      toggle={handleModal}
      className='modal-dialog-centered modal-fullsize'
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop='static'
      keyboard={false}
    >
      <Form
        id='form-modal-purchaseRequest'
        className='todo-modal'
        onSubmit={handleSubmit(onSubmit)}
      >
        <ModalHeader typeModal={typeModal} handleModal={handleModal} title='Purchase request' stageId={`${userSubject.PurchaseRequest}_${"PurchaseRequest"}`} />
        <Scrollbars
          autoHeight
          autoHeightMin={windowSize.innerHeight - 105}
          autoHeightMax={windowSize.innerHeight - 105}>
          <ModalBody>
            <section>
              <Row className="m-0 gy-50">
                <Col lg={8} md={12} xs={12} className="mb-1 p-0">
                  <div className="box form-box__border d-flex flex-column h-100 p-0 pb-1">
                    <h5 className="m-0 form-box__border--title">{t('generalInformation')}</h5>
                    <Row className='gy-1 m-0'>

                      <Col lg={6} md={6} xs={12}>
                        <SelectTableBox
                          control={control}
                          name='requestBy'
                          label={t('requestEmployee')}
                          columns={defaultColumnsEmployee}
                          loadOptions={(a: any, b: any) => loadOptionsEmployeeHrm(a, b, getEmployeePagingApi, t)}
                          required={true}
                          labelSize='label-medium'
                          errors={errors.requestBy}
                          options={optionEmployee}
                          labelComponent={(props: any) => {
                            return (
                              <div className="d-flex align-items-center">
                                <Avatar img={props.image} initials content={props.name ?? ''} contentStyles={{ height: 23, width: 23 }} imgHeight='23' imgWidth='23' />
                                <span className='ms-50'>{props.key} - {props.name}</span>
                              </div>)
                          }}
                          callback={(val: any) => {
                            setValue('departmentId', val?.departmentId)
                            setValue('departmentName', val?.departmentName)
                            setValue('requestByName', val?.name)
                            setValue('requestByEmail', val?.email)
                          }}
                          isClearable={true}
                          placeholder={t('')}
                          disabled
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
                          name='requestByPhone'
                          label={t('Phone')}
                          labelSize='label-medium'
                          errors={errors.requestByPhone}
                          disabled
                        />
                      </Col>
                      <Col lg={6} md={6} xs={12}>
                      </Col>
                      <Col lg={6} md={6} xs={12}>
                        <SelectTableBox
                          control={control}
                          name='purchaseTypeId'
                          label={t('requestType')}
                          required={true}
                          labelSize='label-medium'
                          errors={errors.purchaseTypeId}
                          options={optionPurchaseRequestType ?? []}
                          placeholder={t('selectType')}
                          callback={(val: any) => {
                            setValue('purchaseType', val?.label)
                          }}
                          disabled={typeModal === 'View'}
                        />
                      </Col>
                      <Col lg={6} md={6} xs={12}>
                        <SelectTableBox
                          control={control}
                          name='purchaseContentId'
                          label={t('PurchaseContent')}
                          required={true}
                          labelSize='label-medium'
                          errors={errors.purchaseContentId}
                          options={optionPurchaseContent ?? []}
                          placeholder={t('selectType')}
                          fieldValue='id'
                          fieldLabel='name'
                          callback={(val: any) => {
                            setValue('purchaseContent', val?.name)
                          }}
                          disabled={typeModal === 'View'}
                        />
                      </Col>
                      <Col lg={12} md={12} xs={12}>
                        <TextInput
                          control={control}
                          name='note'
                          type='textarea'
                          row={1}
                          label={t('Note')}
                          required={false}
                          labelSize='label-medium'
                          disabled={typeModal === 'View'}
                        />
                      </Col>
                      <Col lg={12} md={12} xs={12}>
                        <RefDocumentComponent
                          data={watch('refDocument')}
                          currentDocument={watch('id')}
                          t={t}
                          labelSize='label-medium'
                        />
                      </Col>
                    </Row>
                  </div>
                </Col>
                <Col lg={4} md={12} xs={12} className="mb-1 p-0">
                  <div className="box form-box__border border-start-0 d-flex flex-column h-100 p-0 pb-1">
                    <Row className="m-0 gy-1">
                      <Col lg={12} md={12} xs={12}>
                        <TextInput
                          control={control}
                          name='code'
                          label={t('requestNumber')}
                          required={true}
                          labelSize='label-small'
                          errors={errors.code}
                          placeholder={t('')}
                          disabled={typeModal === 'View'}
                        />
                      </Col>
                      <Col lg={12} md={12} xs={12}>
                        <DatePickerInput
                          control={control}
                          name='requestDate'
                          label={t('requestDate')}
                          labelSize='label-small'
                          required={true}
                          errors={errors.requestDate}
                          disabled={typeModal === 'View'}
                        />
                      </Col>
                      <Col lg={12} md={12} xs={12}>
                        <SelectTableBox
                          control={control}
                          name='status'
                          label={t('Status')}
                          labelSize='label-small'
                          options={optionStatus}
                          disabled={true}
                        />
                      </Col>
                      <Col lg={12} md={12} xs={12}>
                        <TextInput
                          control={control}
                          name='proposal'
                          type='textarea'
                          row={1}
                          label={t('Explanation')}
                          labelSize='label-small'
                          errors={errors.proposal}
                          disabled={typeModal === 'View'}
                        />
                      </Col>
                      {typeModal === 'View' && <Col lg={12} md={12} xs={12}>
                        <CheckboxInput
                          control={control}
                          name='departmentPurchaseConfirm'
                          label={''}
                          text={t('DepartmentPurchaseConfirm')}
                          labelSize='label-small'
                        />
                      </Col>}
                    </Row>
                  </div>
                </Col>
                {false && <Col lg={3} md={12} xs={12} className="mb-1 p-0">
                  <div className="box form-box__border d-flex flex-column h-100 ms-1">
                    <Row className="m-0 me-1">
                      <Col lg={12} md={12} xs={12} style={{ height: 30 }} className="p-0 d-flex justify-content-between">
                        <span className='text-primary fw-bold' style={{ fontSize: 13 }}>{t('AmountExpected')}</span>
                        <span>{numericFormatted({ value: (watch('totalAmount') ?? 0), type: 'exchangeMoney', currency: watch('currencyCode') })}</span>
                      </Col>
                      <Col lg={12} md={12} xs={12} style={{ height: 30 }} className={classNames('p-0 d-flex justify-content-between', { 'd-none': watch('currencyCode') === 'VND' })}>
                        <span className='text-primary fw-bold' style={{ fontSize: 13 }}>{t('AmountExpectedExchange')}</span>
                        <span>{numericFormatted({ value: getExchange(watch('totalAmount')), type: 'exchangeMoney', currency: 'VND' })}</span>
                      </Col>
                    </Row>
                  </div>
                </Col>}
              </Row>
            </section>

            <DynamicExtensionColumn
              stateId={userSubject.PurchaseRequest}
              dataItem={dataItemPR}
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
                }}>
                <TabItemsDirective>
                  <TabItemDirective headerText={`${t('Detail')} (${dataTableDetailPR?.length ?? 0})`} />
                  <TabItemDirective headerText={`${t('File attached')} (${listFile?.length ?? 0})`} />
                </TabItemsDirective>
              </TabComponent>
              <div className="box form-box__border d-flex flex-column h-100">
                <TabContent activeTab={activeTab}>
                  <TabPane tabId={0}>
                    <TabOrderDetail
                      openModal={openModal}
                      dataTableDetailPR={dataTableDetailPR}
                      setDataTableDetailPR={setDataTableDetailPR}
                      watch={watch}
                      setValue={setValue}
                      getValues={getValues}
                    />
                  </TabPane>
                  <TabPane tabId={1}>
                    <TabAttachFile
                      typeModal={typeModal ?? ''}
                      listFile={listFile}
                      setListFile={setListFile}
                      userSubject={userSubject.PurchaseRequest}
                      id={dataItemPR?.id}
                      editApi={editPurchaseRequestApi}
                    />
                  </TabPane>
                </TabContent>
              </div>
            </section>
          </ModalBody>
        </Scrollbars>
      </Form>
      <div
        className="d-flex justify-content-end p-50"
        style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}
      >
        {typeModal === 'View' ? <ModalFooterView
          createdDate={dataItemPR?.createdDate}
          updatedDate={dataItemPR?.updatedDate}
          createdByName={dataItemPR?.createdByName}
          updatedByName={dataItemPR?.updatedByName}
          data={dataItemPR}
          handleModal={handleCancel}
          buttons={[
            {
              template: <Button color='primary' disabled={!checkInit} className='update-btn update-todo-item me-1'>
                <div onClick={() => {
                  handleSubmit(onSubmit)()
                }}>
                  {t('Save')}
                </div>
              </Button>,
              visible: typeModal === 'View'
            }
          ]}
        /> : renderFooterButtons()}
      </div>
    </Modal>
  )
}

export default ModalComponent