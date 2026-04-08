// ** React Imports
import { Fragment, useContext, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Modal, ModalBody, Button, Form, Row, Col, TabContent, TabPane, Input } from 'reactstrap'
import * as yup from "yup"
import { yupResolver } from '@hookform/resolvers/yup'
import { isObjEmpty } from '@src/utility/Utils'
import { AdvanceReimbursementContext } from '../useContext'
import { useTranslation } from 'react-i18next'
import { useAdvanceReimbursement } from '../hooks'
import { IFAdvanceReimbursement } from "@src/domain/models/IAdvanceReimbursement"
import { IFAdvanceReimbursementDetail } from '@src/domain/models/IAdvanceReimbursementDetail'
import { TextInput} from '@components/input'
import { notificationSuccess, notificationError } from '@components/notifications'
import ModalHeader from '@components/modal-header'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { connectString } from '@src/utility/context/map-object'
import { TabComponent, TabItemDirective, TabItemsDirective } from '@syncfusion/ej2-react-navigations'
import TableDetail from '../components/tableDetail'
import { useCodeSyntax } from '../../system/codesyntax/hooks'
import { MODULECODE } from '@src/domain/constants'
import DatePickerInput from '@components/datepicker'
import { useEmployeeHrm } from '@src/redux/hrm/hooks/employee'
import NumericInputCustom from '@components/input/numeric-input'
import { Settings } from 'becoxy-icons'
import { SelectBoxGroup } from '@components/select'
import SidebarPayment from './sidebar-payment'
import TabAttachFile from '@src/utility/component/tabAttachFile'
import { IFileResponse } from '@src/domain/models/IFileResponse'
import { userSubject } from '@src/configs/acl/ability'
import { checkHasWorkflow } from '@src/views/workflow/utility/Utils'
import withReactContent from 'sweetalert2-react-content'
import Swal from 'sweetalert2'
import ModalFooterView from '@components/modal-footer-view'
import { generateUUID } from 'react-table-edit'
import { checkNull } from '@src/utility/hooks/checkNull'
const MySwal = withReactContent(Swal)

const ModalComponent = () => {
  // ** Props
  const { t } = useTranslation()
  const { 
    windowSize,
    openModal,
    handleModal,
    dataItem, 
    typeModal,
    setTypeModal,
    setDataItem,
    handleModalSub,
    openModalSub
  } = useContext(AdvanceReimbursementContext)
  const {
    addAdvanceReimbursementApi,
    editAdvanceReimbursementApi,
    checkInit
  } = useAdvanceReimbursement()

  // ** States
  const formSchema = yup.object().shape({
    code: yup
      .string()
      .nullable()
      .required(connectString(t, ['AdvanceReimbursementCode', 'isRequired']))
      .max(50, connectString(t, ["AdvanceReimbursementCode", "must less than 50 characters"])),
    description: yup
      .string()
      .nullable()
      .max(1000, connectString(t, ["Description", "must less than 1000 characters"])),
    note: yup
      .string()
      .nullable()
      .max(1000, connectString(t, ["Note", "must less than 1000 characters"]))
  })
  const validate = {
    advanceRequestCode: yup
      .string()
      .required(connectString(t, ['requestEnter', 'AdvanceRequestCode']))
      .max(50, connectString(t, ["AdvanceRequestCode", "must less than 50 characters"])),
    vendorName: yup
      .string()
      .nullable()
      .max(500, connectString(t, ["Supplier", "must less than 500 characters"])),
    accountName: yup
      .string()
      .nullable()
      .max(150, connectString(t, ["AccountName", "must less than 150 characters"])),
    paymentMethodName: yup
      .string()
      .nullable()
      .max(255, connectString(t, ["Payment method", "must less than 255 characters"])),
    purchaseOrderCode: yup
      .string()
      .nullable()
      .max(50, connectString(t, ["ponumber", "must less than 50 characters"])),
    invoiceNumber: yup
      .string()
      .nullable()
      .max(50, connectString(t, ["InvoiceNumber", "must less than 50 characters"])),
    amount: yup
      .number()
      .required(connectString(t, ['requestEnter', 'amount']))
  }
  //const formSchemaDetail = yup.object().shape(validate)

  const defaultValues: IFAdvanceReimbursement = {
    moduleCode : MODULECODE.HU,
    isAuto:true,
    id: "",
    code: "",
    createdDate:new Date(),
    date:new Date(),
    amountAdvance:0,
    amount:0,
    status:1,
    typeReference: 1
  }
  const defaultValueDetail: IFAdvanceReimbursementDetail = {
    rowId: generateUUID(),
    invoiceNumber:'',
    amountAdvance:0,
    amount:0,
    amountVariance:0
  }

  const optionTypeReference: any[] = [{ value: 1, label: t('Select advance slip') }]

  const {
    control,
    handleSubmit,
    clearErrors,
    reset,
    watch,
    setValue,
    setError,
    formState: { errors }
  } = useForm<IFAdvanceReimbursement>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })
  const { getCodeSyntaxPagingApi } = useCodeSyntax()
  const { getEmployeeByUserIdApi } = useEmployeeHrm()
  
  const hasWorkflow = checkHasWorkflow(userSubject.AdvanceReimbursement)
  const [activeTab, setActiveTab] = useState<number>(0)
  const [listFile, setListFile] = useState<IFileResponse[]>([])
  const getCode = () => {
    getCodeSyntaxPagingApi({
      $syntaxCode: MODULECODE.HU,
      $status: 0
    }).unwrap()
      .then((rs: any) => {
        setValue("code", rs?.code as string)
        clearErrors('code')
      })
      .catch((ex) => {
        console.log(ex)
      })
  }
  const getEmployeeByUserId = async() => {
    const userId = await localStorage.getItem("sub")
    if (userId && userId !== "undefined") {
      getEmployeeByUserIdApi(userId).unwrap()
        .then((rs: any) => {
          setValue("employeeId", rs?.id)
          setValue('employeeCode', rs?.code)
          setValue('employeeName', rs?.name)
        })
        .catch(() => {
          notificationError(t('getDataError'))
        })
    }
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

  // ** Function to run when sidebar opens
  const handleFormOpened = () => {
    if (typeModal === 'Add') {
      getCode()
      getEmployeeByUserId()
    }
    if (!isObjEmpty(dataItem)) {
      Object.entries(dataItem).forEach(
        ([name, value]: any) => {
          if (name.includes("detail")) {
            setValue('advanceReimbursementDetails', value)
          } if (name.includes("files")) {
            setListFile(value)
          } else {
            setValue(name, value)
            if (name.includes("Date") || name.includes("date")) {
              setValue(name, checkNull(value) ? new Date(value) : undefined)
            } 
          }
        }
      )
    } else {
      reset()
    }
  }
  const handleClear = () => {
    clearErrors()
    reset()
    setDataItem({}) 
    setActiveTab(0)
    setListFile([])
    setValue('advanceReimbursementDetails', [])
  }

  // ** Function to run when sidebar closes
  const handleFormClosed = () => {
    if (openModal) {
      if (typeModal !== 'View') {
        MySwal.fire({
          title: t('Confirm'),
          text: t('confirmCancel'),
          // icon: 'warning',
          allowOutsideClick: false,
          showCancelButton: true,
          confirmButtonText: t('Confirm'),
          cancelButtonText: t('Cancel'),
          customClass: {
            confirmButton: 'btn btn-primary',
            cancelButton: 'btn btn-danger ms-1'
          },
          buttonsStyling: false
        }).then(async (result) => {
          if (result.value) {
            handleClear()
            handleModal()
          } 
        })
      } else {
        handleClear()
        handleModal()
      }
    }
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    if (typeModal !== 'View') {
      return (
        <Fragment>
          {hasWorkflow &&
          <Button 
            disabled={!checkInit}
            color="primary" 
            className="mb-75 me-1"
            onClick={() => {
              setValue('isTransferProcess', true)
              setValue('typeSubmit', 1)
              handleSubmit(onSubmit)()
            }}>
            {t('SaveAndApproval')}
          </Button>
          }
          {typeModal !== 'View' && <Button
            color='primary'
            disabled={!checkInit}
            onClick={() => {
              setValue('typeSubmit', 1)
              handleSubmit(onSubmit)()
            }}
            className='mb-75 me-1'>
            {t('Save and Close')}
          </Button>}
          {typeModal !== 'View' && <Button
            color='primary'
            disabled={!checkInit}
            onClick={() => {
              setValue('typeSubmit', 2)
              handleSubmit(onSubmit)()
            }}
            className='mb-75 me-1'>
            {t('Save and Add new')}
          </Button>}
          {typeModal !== 'View' && <Button
            color='primary'
            disabled={!checkInit}
            onClick={() => {
              setValue('typeSubmit', 3)
              handleSubmit(onSubmit)()
            }}
            className='mb-75 me-1'>
            {t('Save')}
          </Button>}
          <Button color="secondary" onClick={handleFormClosed} outline className="mb-75 me-1">
            {t('Close')}
          </Button>
        </Fragment>
      )
    } else {
      return (
        <Fragment>
          <ModalFooterView
            createdDate={dataItem?.createdDate}
            updatedDate={dataItem?.updatedDate}
            createdByName={dataItem?.createdByName}
            updatedByName={dataItem?.updatedByName}
            handleModal={handleFormClosed}
            data={dataItem}
          />
        </Fragment>
      )
    }
  }

  const mapOjectError = (rs: any) => {
    for (let i = 0; i < rs.errors.length; i++) {
      setError(
        rs.errors[i].propertyName.toLowerCase(),
        { type: 'custom', message: `${t(rs.errors[i].errorMessage)}`}
      )
    }
  }

  const onSubmit = async(data: any) => {
    if (watch('advanceReimbursementDetails')?.length === 0) {
      return notificationError(t('RequestEnterDetail'))
    }
    // try {
    //   await yup.array().of(formSchemaDetail).validate(watch('advanceReimbursementDetails'), { abortEarly: false })
    // } catch (validationErrors: any) {
    //   const errors = validationErrors.inner?.map((err: any) => connectString(t, [err.message])
    //   )
    //   notificationError(errors.join('\n'))
    //   return
    // }
    data.Detail = watch('advanceReimbursementDetails')
    data.hasWorkflow = hasWorkflow
    if (typeModal === 'Add') {
      addAdvanceReimbursementApi(data).unwrap()
        .then((rs:any) => {
          if (rs.isValid === true) {
            if (watch('typeSubmit') === 1) {
              handleModal()
            } else  if (watch('typeSubmit') === 2) {
              handleClear()
              if (setTypeModal) {
                setTypeModal('Add')
              }
              getCode()
            }
            notificationSuccess(t('addSuccess'))
          } else {
            mapOjectError(rs)
            notificationError(t('addFailed')) 
          }
        })
        .catch(() => notificationError(t('addFailed')))
    } else {
      editAdvanceReimbursementApi(data).unwrap()
        .then((rs:any) => {
          if (rs.isValid === true) {
            if (watch('typeSubmit') === 1) {
              handleModal()
            } else  if (watch('typeSubmit') === 2) {
              handleClear()
              if (setTypeModal) {
                setTypeModal('Add')
              }
              getCode()
            }
            notificationSuccess(t("editSuccess"))
          } else {
            mapOjectError(rs)
            notificationError(t('editFailed')) 
          }
        })
        .catch(() => notificationError(t('editFailed')))
    }
  }
  const onLoad = (data:any) => {
    setValue('amountAdvance', data.reduce(function (accumulator: any, currentValue: IFAdvanceReimbursementDetail) { return (Number(accumulator ?? 0) + Number(currentValue.amountAdvance ?? 0)) }, 0))
    setValue('amount', data.reduce(function (accumulator: any, currentValue: IFAdvanceReimbursementDetail) { return (Number(accumulator ?? 0) + Number(currentValue.amount ?? 0)) }, 0))
  }

  return (
    <Modal
      isOpen={openModal && (typeModal === 'Add' || typeModal === 'Edit' || typeModal === 'View')}
      toggle={handleModal}
      className='modal-dialog-centered modal-fullscreen'
      contentClassName='p-0'
      onOpened={handleFormOpened}
      onClosed={handleFormClosed}
    >
      <Form id='form-modal-globalzone' className='todo-modal' onSubmit={handleSubmit(onSubmit)}>
        <ModalHeader handleModal={handleFormClosed} closes typeModal={typeModal} title='AdvanceReimbursement' />
        <Scrollbars
          autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            {typeModal === 'Add' && <Row className='mb-2'>
              <Col xs={12} md={4}>
                <div className='d-flex align-items-center input-group'>
                  <SelectBoxGroup
                    control={control}
                    options={optionTypeReference}
                    name='typeReference'
                    label='Select cost'
                    isLabel={false}
                    disabled={true}
                    placeholder=''
                    labelSize='w-100'
                    iconGroup={<Settings fontSize={17} />}
                    handleGroupClick={() => {
                      handleModalSub()
                    }}
                  />
                </div>
              </Col>
            </Row>}
            <div className="box form-box__border d-flex flex-column h-100">
              <h5 className="m-0 form-box__border--title">{t("General information")}</h5> 
              <Row className="gy-1">
                <Col lg={4} md={4} xs={12}>
                  <div className="d-flex">
                    <TextInput
                      control={control}
                      name='code'
                      label={t('AdvanceReimbursementCode')}
                      required={true}
                      labelSize='label-small w-100'
                      errors={errors.code}
                      placeholder={watch("isAuto") ? t("AutomaticGeneration") : t('')}
                      disabled={watch("isAuto") || typeModal !== 'Add'}
                    />
                    <Input
                      className={`ms-50`}
                      defaultChecked={watch('isAuto')}
                      onChange={(e: any) => {
                        setValue('isAuto', e.target.checked)
                      }}
                      type='checkbox'
                      disabled={typeModal !== 'Add'}
                    />
                  </div>
                </Col>
                <Col lg={4} md={4} xs={12}>
                  <DatePickerInput
                    control={control}
                    name='createdDate'
                    label={t('Created Date')}
                    labelSize='label-small'
                    required={true}
                    disabled={typeModal === 'View'}
                    errors={errors.createdDate} />
                </Col>
                <Col lg={4} md={4} xs={12}>
                  <TextInput
                    control={control}
                    name='employeeName'
                    type='text'
                    row={1}
                    disabled={true}
                    label={t('Created By')}
                    labelSize='label-small'
                    errors={errors.employeeName} />
                </Col>
                <Col lg={4} md={4} xs={12}>
                  <TextInput
                    control={control}
                    name='currencyCode'
                    type='text'
                    row={1}
                    disabled={true}
                    label={t('Currency')}
                    labelSize='label-small'
                    errors={errors.currencyCode} />
                </Col>
                <Col lg={4} md={4} xs={12}>
                  <NumericInputCustom
                    decimalScale={0}
                    control={control}
                    name="amountAdvance"
                    label={t('AmountAdvanceRequest')}
                    required={false}
                    disabled={true}
                    min={0}
                    labelSize="label-small"
                    errors={errors.amountAdvance}
                  />
                </Col>
                <Col lg={4} md={12} xs={12}>
                  <DatePickerInput
                    control={control}
                    name='date'
                    label={t('Complete date')}
                    labelSize='label-small'
                    required={true}
                    disabled={typeModal === 'View'}
                    errors={errors.date} />
                </Col>
                <Col lg={4} md={4} xs={12}>
                  <NumericInputCustom
                    decimalScale={0}
                    control={control}
                    name="amount"
                    label={t('AmountAdvanceReimbursement')}
                    required={false}
                    disabled={true}
                    min={0}
                    labelSize="label-small"
                    errors={errors.amount}
                  />
                </Col>
                <Col lg={12} md={12} xs={12}>
                  <TextInput
                    control={control}
                    name='description'
                    type='textarea'
                    row={3}
                    label={t('AdvanceReimbursementReason')}
                    labelSize='label-small'
                    disabled={typeModal === 'View'}
                    errors={errors.description} />
                </Col>
                <Col lg={12} md={12} xs={12}>
                  <TextInput
                    control={control}
                    name='note'
                    type='textarea'
                    row={3}
                    label={t('Note')}
                    labelSize='label-small'
                    disabled={typeModal === 'View'}
                    errors={errors.description} />
                </Col>
              </Row>
            </div>
            <section className='mt-1'>
              <TabComponent
                overflowMode='Popup'
                heightAdjustMode='Auto'
                className="m-0"
                animation={{ next: { effect: 'None' }, previous: { effect: 'None' } }}
                selectedItem={activeTab}
                selected={(e) => {
                  setActiveTab(e.selectedIndex)
                }}>
                <TabItemsDirective>
                  <TabItemDirective headerText={`${`${t("Detail")} (${watch('advanceReimbursementDetails')?.length ?? 0}`})`} />
                  <TabItemDirective headerText={`${t('File attached')} (${listFile?.length ?? 0})`} />
                </TabItemsDirective>
              </TabComponent>

              <div className="box form-box__border d-flex flex-column h-100">
                <TabContent activeTab={activeTab}>
                  <TabPane tabId={0}>
                    <TableDetail
                      watch={watch}
                      setValue={setValue}
                      defaultValue={defaultValueDetail}
                      validate={validate}
                      onLoad={onLoad}
                    />
                  </TabPane>
                  <TabPane tabId={1}>
                    <TabAttachFile
                      id={dataItem?.id}
                      typeModal={typeModal}
                      listFile={listFile}
                      setListFile={setListFile}
                      editApi={editAdvanceReimbursementApi}
                      userSubject={userSubject.AdvanceReimbursement}
                    />
                  </TabPane>
                </TabContent>
              </div>
            </section>
          </ModalBody>
        </Scrollbars>
        <div
          className="d-flex justify-content-end p-1"
          style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}
        >
          {renderFooterButtons()}
        </div>
      </Form>
      {openModalSub && <SidebarPayment onLoad={onLoad} setValues={setValue} />}
    </Modal>
  )
}

export default ModalComponent
