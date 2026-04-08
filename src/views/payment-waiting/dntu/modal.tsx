import { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { Button, Col, Form, Modal, ModalBody, Row, TabContent, TabPane } from "reactstrap"
import { IContext, PaymentWaitingContext } from "../useContext"
import { useForm } from "react-hook-form"
import { IFAdvanceRequest } from "@src/domain/models/IAdvanceRequest"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import ModalHeader from "@components/modal-header"
import Scrollbars from "react-custom-scrollbars-2"
import { TabComponent, TabItemDirective, TabItemsDirective } from "@syncfusion/ej2-react-navigations"
import TabAttachFile from '@src/views/shared-modal/component/tabAttachFile'
import { useAdvanceRequest } from "@src/views/advance-request/hooks"
import { IFileResponse } from "@src/domain/models/IFileResponse"
import { notificationError, notificationSuccess } from "@components/notifications"
import { mapObjectError, connectString } from "@src/utility/context/map-object"
import { userSubject } from "@src/configs/acl/ability"
import { MODULECODE, RESOURCECODE } from "@src/domain/constants"
import TabDetail from "../../advance-request/components/tab-detail"
import TabGeneral from '../../advance-request/components/tab-general'
import { useCodeSyntax } from "@src/utility/hooks/useCodeSyntax"
import { useEmployeeHrm } from "@src/redux/hrm/hooks/employee"
import { isObjEmpty } from "@src/utility/Utils"
import { usePaymentMethod } from "@src/views/catalog/payment-method/hooks"
import { checkHasWorkflow } from "@src/views/workflow/utility/Utils"
import withReactContent from 'sweetalert2-react-content'
import Swal from 'sweetalert2'
import { checkNull } from "@src/utility/hooks/checkNull"
import { getOptionsEmployeeHrm, getOptionsObject } from "@src/views/shared-modal/function/getData"
import { useBanks } from "@src/views/catalog/bank/hook"
import { DynamicExtensionColumn } from "@esvndev/es-react-dynamic-column"
const MySwal = withReactContent(Swal)

const ModalDntuComponent = () => {
  const { t } = useTranslation()
  const { openModalPW, handleModalPW, windowSize, typeModal, dataItem, setDataItem } = useContext<IContext>(PaymentWaitingContext)

  const { getCodeSyntaxPagingApi } = useCodeSyntax()
  const { getEmployeePagingApi } = useEmployeeHrm()
  const { getListPaymentMethodApi } = usePaymentMethod()
  const { addAdvanceRequestApi, editAdvanceRequestApi, checkInit } = useAdvanceRequest()
  const { getListBoxBanksApi } = useBanks()

  const hasWorkflow = checkHasWorkflow(userSubject.AdvanceRequest)
  const [optionsEmployee, setOptionsEmployee] = useState<any[]>([])
  const [activeTab, setActiveTab] = useState<number>(0)
  const [listFile, setListFile] = useState<IFileResponse[]>([])
  const [optionPaymentMethod, setOptionPaymentMethod] = useState<any[]>([])
  const [optionBank, setOptionBank] = useState<any[]>([])
  const [optionObject, setOptionObject] = useState<any[]>([])

  const [formDataDynamic, setFormDataDynamic] = useState<any>({})

  const handleDynamicChange = (data: any) => {
    setFormDataDynamic(data)
  }
  const defaultValues: IFAdvanceRequest = {
    status: 0,
    code: '',
    type: 0,
    isAuto: true,
    arrayOrderCode: '',
    currencyCode: 'VND',
    calculation: '*',
    exchangeRate: 1,
    paymentMethodCode: '',
    totalAmountRequest: 0,
    totalAmountRequestQd: 0,
    totalAmountAdvance: 0,
    amountPaid: 0,
    amountPaidQd: 0,
    moduleCode: MODULECODE.DNTU,
    requestDate: new Date(),
    refDocument: [],
    advanceRequestDetails: [],
    listReceiptGoods: []
  }

  const formSchema = yup.object().shape({
    code: yup.string().nullable().when([], {
      is: () => getValues('isAuto') === false,
      then: yup.string()
        .required(connectString(t, ['requestNumber', 'isRequired']))
        .matches(/^(?!.*[\u00C0-\u1FFF\u2C00-\uD7FF])\S+$/, t("notContainSpecialCharacters"))
        .max(50, connectString(t, ["requestNumber", "must less than 50 characters"]))
        .min(2, connectString(t, ["requestNumber", "must greater than 2 characters"]))
    }),
    // employeeId: yup.string().nullable().required(connectString(t, ['requestEmployee', 'isRequired'])),
    vendorId: yup.string().nullable().required(connectString(t, ['Vendor', 'isRequired'])),
    requestDate: yup.date().nullable()
      .required(connectString(t, ['requestDate', 'isRequired']))
      .typeError(connectString(t, ['requestDate', 'isRequired'])),
    advanceDate: yup.date().nullable()
      .required(connectString(t, ['ExpectedPaymentDateDes', 'isRequired']))
      .typeError(connectString(t, ['ExpectedPaymentDateDes', 'isRequired'])),
    reason: yup
      .string()
      .nullable()
      .max(1000, connectString(t, ["AdvanceReason", "must less than 1000 characters"])),
    note: yup
      .string()
      .nullable()
      .max(1000, connectString(t, ["Note", "must less than 1000 characters"]))
  })

  const validate = {
    vendorBankId: yup
      .string()
      .required(connectString(t, ['requestEnter', 'Bank'])),
    vendorBankOwner: yup
      .string()
      .nullable()
      .required(connectString(t, ['requestEnter', 'AccountName']))
      .max(250, connectString(t, ["AccountName", "must less than 250 characters"])),
    vendorBankNumber: yup
      .string()
      .nullable()
      .required(connectString(t, ['requestEnter', 'AccountNumber']))
      .max(250, connectString(t, ["AccountNumber", "must less than 250 characters"]))
  }
  //const formSchemaDetail = yup.object().shape(validate)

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
  } = useForm<IFAdvanceRequest>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })

  const getCode = () => {
    getCodeSyntaxPagingApi({
      $syntaxCode: defaultValues.moduleCode,
      $status: 0
    }).unwrap()
      .then((rs: any) => {
        setValue("code", rs?.code as string)
      })
      .catch((ex) => {
        console.log(ex)
      })
  }

  useEffect(() => {
    if (openModalPW.modalDntu && typeModal === 'Add') {
      const userId = localStorage.getItem("sub")
      if (userId && userId !== "undefined" && getValues.length > 0) {
        const employee = optionsEmployee.find((x: any) => x.accountId === userId)
        if (!isObjEmpty(employee)) {
          setValue("employeeId", employee?.id)
          setValue("employeeCode", employee?.code)
          setValue("employeeName", employee?.name)
        }
      }
    }
  }, [openModalPW, optionsEmployee])

  const handleModalOpened = () => {
    if (!isObjEmpty(dataItem)) {
      Object.entries(dataItem).forEach(
        ([name, value]: any) => {
          if (name !== null) {
            setValue(name, value)
            if (name.includes("Date") || name.includes("date")) {
              setValue(name, checkNull(value) ? new Date(value) : undefined)
            }
            if (name === 'files') {
              setListFile(value ?? [])
            } else if (name === 'advanceRequestDetails') {
              const checkdouble = value.filter((a: any, i: any) => value.findIndex((s: any) => a.purchaseOrderCode === s.purchaseOrderCode) === i)
              setValue('refDocument', checkdouble.map((x: any) => ({ refId: x?.purchaseOrderId, refCode: x?.purchaseOrderCode, refResourceCode: RESOURCECODE.PO })).filter((x: any) => x.refId))
              setValue('advanceRequestDetails', [...value]?.map((a: any) => ({ ...a, rowId: a.id })))
            }
          }
        }
      )
    }
    if (typeModal === 'Add') {
      getCode()
      getOptionsObject({ setOption: setOptionObject, typeObject: 0 })
    }
    getOptionsEmployeeHrm({ getEmployeePagingApi, setOption: setOptionsEmployee, t })

    getListBoxBanksApi({ $status: 1 }).unwrap()
      .then((rs: any) => {
        if (rs) {
          setOptionBank(rs)
        }
      })
      .catch(() => {
        notificationError(t('getDataError'))
      })

    getListPaymentMethodApi({ $status: 1 }).unwrap()
      .then((rs: any) => {
        if (rs) {
          setOptionPaymentMethod(rs)
        }
      })
      .catch(() => {
        notificationError(t('getDataError'))
      })
  }
  const handleClear = () => {
    clearErrors()
    reset()
    setDataItem({})
    setActiveTab(0)
    setListFile([])
    setValue('advanceRequestAttachs', [])
    setValue('advanceRequestDetails', [])
  }

  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    if (openModalPW.modalDntu) {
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
            handleCancel()
          }
        })
      } else {
        handleClear()
        handleCancel()
      }
    }
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModalPW('modalDntu')
  }

  const onSubmit = async (data: any) => {

    if (watch('advanceRequestDetails')?.length === 0) {
      return notificationError(t('RequestEnterDetail'))
    }
    // try {
    //   await yup.array().of(formSchemaDetail).validate(watch('advanceRequestDetails'), { abortEarly: false })
    // } catch (validationErrors: any) {
    //   const errors = validationErrors.inner?.map((err: any) => connectString(t, [err.message]))
    //   setActiveTab(0)
    //   notificationError(errors.join('\n'))
    //   return
    // }
    const obj = {
      ...data,
      ...(formDataDynamic ?? {}),
      hasWorkflow,
      files: listFile,
      ListDetail: watch('advanceRequestDetails')?.map((a: any, i: number) => ({ ...a, sortOrder: i + 1 }))
    }

    if (typeModal === 'Add') {
      addAdvanceRequestApi(obj)
        .unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            if (watch('typeSubmit') === 1) {
              handleModalPW('modalDntu')
            }

            notificationSuccess(t('addSuccess'))
          } else {
            mapObjectError(rs, setError, t)
            notificationError(t('addFailed'))
          }
        })
        .catch(() => notificationError(t('addFailed')))
    }
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        {hasWorkflow && <Button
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
        <Button color='secondary' onClick={handleModalClosed} outline className="mb-75 me-1">
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  return (
    <Modal
      isOpen={openModalPW.modalDntu}
      toggle={handleCancel}
      className='modal-dialog-centered modal-fullsize'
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
        <ModalHeader typeModal={typeModal} handleModal={handleModalClosed} title='AdvanceRequest' stageId={`${userSubject.PaymentWaiting}_${"AdvanceRequest"}`} />
        <Scrollbars
          autoHeight
          autoHeightMin={windowSize.innerHeight - 118}
          autoHeightMax={windowSize.innerHeight - 118}>
          <ModalBody>
            <section>
              <Row className="m-0 gy-50">
                <TabGeneral
                  control={control}
                  errors={errors}
                  watch={watch}
                  getValues={getValues}
                  setValue={setValue}
                  clearErrors={clearErrors}
                  typeModal={typeModal}
                />
              </Row>
              <Row className='m-0 mt-2'>

                <Col md={12} className='ps-0'>

                  <DynamicExtensionColumn
                    stateId={userSubject.AdvanceRequest}
                    dataItem={dataItem}
                    onDataChange={handleDynamicChange}
                    windowSize={windowSize}
                  />

                </Col>
              </Row>
            </section>

            <section>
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
                  <TabItemDirective headerText={`${t('AdvanceDetail')} (${watch('advanceRequestDetails')?.length ?? 0})`} />
                  <TabItemDirective headerText={`${t('File attached')} (${listFile?.length ?? 0})`} />
                </TabItemsDirective>
              </TabComponent>
              <div className="box form-box__border d-flex flex-column h-100">
                <TabContent activeTab={activeTab}>
                  <TabPane tabId={0}>
                    <TabDetail
                      watch={watch}
                      setValue={setValue}
                      typeModal={typeModal}
                      windowSize={windowSize}
                      optionPaymentMethod={optionPaymentMethod}
                      optionBank={optionBank}
                      optionObject={optionObject}
                      setOptionObject={setOptionObject}
                      validate={validate}
                    />
                  </TabPane>
                  <TabPane tabId={1}>
                    <TabAttachFile
                      id={dataItem?.id}
                      typeModal={typeModal}
                      listFile={listFile}
                      setListFile={setListFile}
                      userSubject={userSubject.PaymentWaiting}
                      editApi={editAdvanceRequestApi}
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
    </Modal>
  )
}

export default ModalDntuComponent