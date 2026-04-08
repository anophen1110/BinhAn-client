import { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { Button, Form, Modal, ModalBody, Row, TabContent, TabPane } from "reactstrap"
import { IContext, PaymentRequestContext } from "./useContext"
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
import TabDetail from "../payment-request/components/tab-detail"
import TabGeneral from '../payment-request/components/tab-general'
import { useCodeSyntax } from "@src/utility/hooks/useCodeSyntax"
import { usePaymentMethod } from "@src/views/catalog/payment-method/hooks"
import { isObjEmpty } from "@src/utility/Utils"
import { useObject } from "@src/views/object/hook"
import { useEmployeeHrm } from "@src/redux/hrm/hooks/employee"
import { getListExchangeRate, getOptionsEmployeeHr, getOptionsVendor } from "@src/views/shared-modal/function/getData"
import { usecommon } from "@src/views/catalog/common/hook"
import { checkHasWorkflow } from "@src/views/workflow/utility/Utils"
import Swal from 'sweetalert2'
import withReactContent from "sweetalert2-react-content"
import ModalFooterView from "@components/modal-footer-view"
import { checkNull } from "@src/utility/hooks/checkNull"
import { useExchangeRate } from "../catalog/exchange-rate/hooks"
import { useBanks } from "../catalog/bank/hook"
const MySwal = withReactContent(Swal)

const ModalComponent = () => {
  const { t } = useTranslation()
  const { openModal, handleModal, windowSize, typeModal, dataItem, setDataItem, setTypeModal } = useContext<IContext>(PaymentRequestContext)

  const { getCodeSyntaxPagingApi } = useCodeSyntax()
  const { addAdvanceRequestApi, editAdvanceRequestApi, checkInit } = useAdvanceRequest()
  const { getListPaymentMethodApi } = usePaymentMethod()
  const { getBankByObjectIdApi, getObjectByIdApi } = useObject()
  const { getListEmployeeApi } = useEmployeeHrm()
  const { getListBoxBanksApi } = useBanks()
  const { getListCommonApi } = usecommon()
  const { getListExchangeRateApi } = useExchangeRate()
  const hasWorkflow = checkHasWorkflow(userSubject.PaymentRequest)
  const [optionsEmployee, setOptionsEmployee] = useState<any[]>([])
  const [activeTab, setActiveTab] = useState<number>(0)
  const [listFile, setListFile] = useState<IFileResponse[]>([])
  const [optionPaymentMethod, setOptionPaymentMethod] = useState<any[]>([])
  const [optionBank, setOptionBank] = useState<any[]>([])
  const [optionAccountNumber, setOptionAccountNumber] = useState<any[]>([])
  const [optionDocumentType, setOptionDocumentType] = useState<any[]>([])
  const [optionCurrency, setOptionCurrency] = useState<any[]>([])
  const [optionVendor, setOptionVendor] = useState<any[]>([])
  const defaultValues: IFAdvanceRequest = {
    status: 0,
    code: '',
    type: 1,
    purchaseForm: 0,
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
    moduleCode: MODULECODE.DNTT,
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
    employeeId: yup.string().required(connectString(t, ['requestEmployee', 'isRequired'])),
    vendorId: yup.string().nullable().required(connectString(t, ['Vendor', 'isRequired'])),
    requestDate: yup.date()
      .required(connectString(t, ['requestDate', 'isRequired']))
      .typeError(connectString(t, ['requestDate', 'isRequired'])),
    advanceDate: yup.date()
      .required(connectString(t, ['ExpectedPaymentDateDes', 'isRequired']))
      .typeError(connectString(t, ['ExpectedPaymentDateDes', 'isRequired']))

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
    if (openModal) {
      const loginId = localStorage.getItem('sub')
      const employee = optionsEmployee?.find((x: any) => x.userId === loginId)
      if (employee) {
        onChangeEmployee(employee)
      }
    }
  }, [openModal, optionsEmployee])

  const onChangeEmployee = (rs: any) => {
    setValue('employeeId', rs.value)
    setValue('employeeCode', rs.key)
    setValue('employeeName', rs.label)
  }
  
  useEffect(() => {
    if (getValues('vendorId') && openModal) {
      console.log(getValues())
      getObjectByIdApi(watch('vendorId')!).unwrap()
        .then((rs: any) => {
          if (rs?.listBank) {
            const itemBank = rs?.listBank?.map((a: any) => ({ ...a, value: a.accountNumber, label: a.accountNumber, key: a.accountNumber }))
            setOptionAccountNumber(itemBank)
            if (typeModal === 'AddPaymentbefore' || typeModal === 'AddPayment' || typeModal === 'AddPaymentTax' || typeModal === 'AddPaymentCP' || typeModal === 'Edit') {
              itemBank?.forEach((x: any) => {
                if (x.default === true) {
                  console.log(x)
                  setValue('vendorBankNumber', x?.accountNumber)
                  setValue('vendorBankId', x?.id)
                  setValue('vendorBankName', x?.name)
                  setValue('vendorBankOwner', x?.accountName)
                }
              })
            }
          }
        })

    }
  }, [watch('vendorId')])
  const handleModalOpened = () => {
    let type = 0
    if (typeModal === 'AddRequestCashDelivery') {
      setValue('type', 0)
      type = 0
    } else if (typeModal === 'AddPaymentRequest') {
      setValue('type', 1)
      type = 1
    } else if (typeModal === 'AddPaymentRequestTax') {
      setValue('type', 2)
      type = 2
    }
    if (!isObjEmpty(dataItem)) {
      Object.entries(dataItem).forEach(
        ([name, value]: any) => {
          if (name !== null) {
            setValue(name, value)
            if (name.includes("Date") || name.includes("date")) {
              setValue(name, checkNull(value) ? new Date(value) : undefined)
            }
            if (name === 'vendorId') {
              getBankByObjectIdApi(value)
                .unwrap()
                .then((rs: any) => {
                  setOptionAccountNumber(rs?.filter((x: any) => x.status === 1).map((e: any) => ({ ...e, value: e.accountNumber, label: `${e.accountNumber}`, key: e.accountNumber })))
                }).catch(() => notificationError(t('getDataError')))
            } else if (name === 'isWarehouse') {
              setValue(name, value)
              if (value === 1) {
                setValue('isCreate', true)
              } else if (value === 0) {
                setValue('isNotCreate', true)
              }
            } else
              if (name === 'files') {
                setListFile(value ?? [])
              } else
                if (name === 'advanceRequestDetails') {
                  const checkdouble = value.filter((x: any) => !!x.id).filter((a: any, i: any) => value.findIndex((s: any) => a.purchaseOrderCode === s.purchaseOrderCode) === i)
                  setValue('refDocument', checkdouble.map((x: any) => ({ refId: x?.purchaseOrderId, refCode: x?.purchaseOrderCode, refResourceCode: RESOURCECODE.PO })).filter((x: any) => x.refId))
                  setValue('advanceRequestDetails', [...value]?.map((a: any) => ({
                    ...a,
                    rowId: a.id,
                    amountPayment: type === 1 ? ((a.amount ?? 0) - (a.amountPayment ?? 0)) : a.amount
                  })))
                } else
                  if (name === 'advanceRequestAttachs') {
                    setValue('advanceRequestAttachs', [...value]?.map((a: any) => ({ ...a, rowId: a.id })))
                  }
          }

        }
      )
    }

    if (typeModal === 'Add') {
      getCode()
    }
    getListPaymentMethodApi({ $status: 1 }).unwrap()
      .then((rs: any) => {
        if (rs) {
          setOptionPaymentMethod(rs)
        }
      })
      .catch(() => {
        notificationError(t('getDataError'))
      })

    getOptionsEmployeeHr(getListEmployeeApi, setOptionsEmployee, t)

    getOptionsVendor({ setOption: setOptionVendor })
    getListCommonApi({ $status: 1, $type: 2 }).unwrap()
      .then((rs: any) => {
        if (rs) {
          setOptionDocumentType(rs)
        }
      })
      .catch(() => {
        notificationError(t('getDataError'))
      })
    getListExchangeRate('VND', getListExchangeRateApi, setOptionCurrency)
    getListBoxBanksApi({ $status: 1 }).unwrap()
      .then((rs: any) => {
        if (rs) {
          setOptionBank(rs)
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

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModal()
  }

  const onSubmit = (data: any) => {
    if (watch('advanceRequestDetails')?.length === 0) {
      return notificationError(t('RequestEnterDetail'))
    }
    const obj = {
      ...data,
      hasWorkflow,
      files: listFile,
      ListDetail: watch('advanceRequestDetails')?.map((a: any, i: number) => ({ ...a, file: a.file ? JSON.stringify(a.file) : null, sortOrder: i + 1 })),
      ListAttach: watch('advanceRequestAttachs')?.map((a: any, i: number) => ({ ...a, sortOrder: i + 1 }))
    }

    if (typeModal === 'Add') {
      addAdvanceRequestApi(obj)
        .unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            if (watch('typeSubmit') === 1) {
              handleCancel()
            } else if (watch('typeSubmit') === 2) {
              handleModalClosed()
              if (setTypeModal) {
                setTypeModal('Add')
              }
              getCode()
            }
            notificationSuccess(t('addSuccess'))
          } else {
            mapObjectError(rs, setError, t)
            notificationError(t('addFailed'))
          }
        })
        .catch(() => notificationError(t('addFailed')))
    } else if (typeModal === 'Edit') {
      editAdvanceRequestApi(obj)
        .unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            if (watch('typeSubmit') === 1) {
              handleCancel()
            } else if (watch('typeSubmit') === 2) {
              handleModalClosed()
              if (setTypeModal) {
                setTypeModal('Add')
              }
              getCode()
            }
            notificationSuccess(t('editSuccess'))
          } else {
            mapObjectError(rs, setError, t)
            notificationError(t('editFailed'))
          }
        })
        .catch(() => notificationError(t('editFailed')))
    }
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    if (typeModal !== 'View') {
      return (
        <Fragment>
          {hasWorkflow && <Button
            disabled={!checkInit}
            color="primary"
            className="update-btn update-todo-item me-1"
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
            className='update-btn update-todo-item me-1'>
            {t('Save and Close')}
          </Button>}
          <Button color='secondary' onClick={handleModalClosed} outline>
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
            handleModal={handleModalClosed}
            data={dataItem}
          />
        </Fragment>
      )
    }
  }

  return (
    <Modal
      isOpen={openModal}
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
        <ModalHeader typeModal={typeModal} handleModal={handleModalClosed} title='Payment request' stageId={`${userSubject.PaymentRequest}_${"PaymentRequest"}`} />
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
                  optionPaymentMethod={optionPaymentMethod}
                  optionBank={optionBank}
                  optionAccountNumber={optionAccountNumber}
                  setOptionAccountNumber={setOptionAccountNumber}
                  optionVendor={optionVendor}
                  optionCurrency={optionCurrency}
                  optionEmployee={optionsEmployee}
                />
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
                  <TabItemDirective headerText={`${t('paymentDetail')} (${watch('advanceRequestDetails')?.length})`} />
                  {/* <TabItemDirective headerText={`${t('GoodsAttach')} (${watch('advanceRequestAttachs')?.length})`} /> */}
                  <TabItemDirective headerText={`${t('File attached')} (${listFile?.length})`} />
                </TabItemsDirective>
              </TabComponent>
              <div className="box form-box__border d-flex flex-column h-100">
                <TabContent activeTab={activeTab}>
                  <TabPane tabId={0}>
                    <TabDetail
                      watch={watch}
                      setValue={setValue}
                      typeModal={typeModal}
                      optionVendor={optionVendor}
                      optionDocumentType={optionDocumentType}
                      optionBank={optionBank}
                      windowSize={windowSize}
                    />
                  </TabPane>
                  {/* <TabPane tabId={1}>
                    <TabAttach
                      watch={watch}
                      setValue={setValue}
                      getValues={getValues}
                      typeModal={typeModal}
                    />
                  </TabPane> */}
                  <TabPane tabId={1}>
                    <TabAttachFile
                      id={dataItem?.id}
                      typeModal={typeModal}
                      listFile={listFile}
                      setListFile={setListFile}
                      userSubject={userSubject.PaymentRequest}
                      editApi={editAdvanceRequestApi}
                    />
                  </TabPane>
                </TabContent>
              </div>
            </section>
          </ModalBody>
        </Scrollbars>
      </Form>
      <div
        className='d-flex justify-content-end p-1'
        style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
      >
        {renderFooterButtons()}
      </div>
    </Modal>
  )
}

export default ModalComponent