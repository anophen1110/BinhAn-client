import { Fragment, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { Button, Col, Form, Modal, ModalBody, Row, TabContent, TabPane } from "reactstrap"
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
import TabDetail from "../../payment-request/components/tab-detail"
import TabDeduction from "../../payment-request/components/tab-deduction"
import TabInvoice from "../../payment-request/components/tab-invoice"
import TabAttach from "../../payment-request/components/tab-attach"
import TabGeneral from '../../payment-request/components/tab-general'
import { useCodeSyntax } from "@src/utility/hooks/useCodeSyntax"
import { usePaymentMethod } from "@src/views/catalog/payment-method/hooks"
import { getCurrentOrganizationId, isObjEmpty } from "@src/utility/Utils"
import { useObject } from "@src/views/object/hook"
import { getListExchangeRate, getOptionsVendor, getPurchaseOrderDetailData } from "@src/views/shared-modal/function/getData"
import { usecommon } from "@src/views/catalog/common/hook"
import { checkHasWorkflow } from "@src/views/workflow/utility/Utils"
import { useExchangeRate } from "@src/views/catalog/exchange-rate/hooks"
import TextInputGroup from "@components/input/input-group"
import { Settings } from "becoxy-icons"
import SidebarComponent from "@src/views/payment-request/sub-modal/sidebar"
import { checkNull } from "@src/utility/hooks/checkNull"
import ModalFooterView from "@components/modal-footer-view"
import { useBanks } from "@src/views/catalog/bank/hook"
import { useEmployeeHrm } from "@src/redux/hrm/hooks/employee"
import { getFirstDayOfMonth } from "@src/utility/hooks/getFirstDayOfMonth"
import { getLastDayOfMonth } from "@src/utility/hooks/getLastDayOfMonth"
import { useDashboard } from "@src/views/dashboard/hook"
import { removeDuplicateArray } from "@src/utility/hooks/removeDuplicateArray"
import { DynamicExtensionColumn } from "@esvndev/es-react-dynamic-column"

const ModalDnttComponent = ({ openModalPW, handleModalPW, windowSize, typeModal, dataItem, setDataItem }: {
  openModalPW: any
  handleModalPW: any
  windowSize: any
  typeModal: any
  dataItem: any
  setDataItem: any
}) => {
  const { t } = useTranslation()

  const { getCodeSyntaxPagingApi } = useCodeSyntax()
  const { addAdvanceRequestApi, editAdvanceRequestApi, checkInit } = useAdvanceRequest()
  const { getListPaymentMethodApi } = usePaymentMethod()
  const { getBankByObjectIdApi, getObjectPagingApi, getObjectByIdApi } = useObject()
  const { getListBoxBanksApi } = useBanks()
  const { getListCommonApi } = usecommon()
  const { getListExchangeRateApi } = useExchangeRate()
  const { getListEmployeeApi } = useEmployeeHrm()
  const { updateActionApi } = useDashboard()

  const hasWorkflow = checkHasWorkflow(userSubject.PaymentRequest)

  const [optionVendor, setOptionVendor] = useState<any[]>([])
  const [activeTab, setActiveTab] = useState<number>(0)
  const [listFile, setListFile] = useState<IFileResponse[]>([])
  const [optionPaymentMethod, setOptionPaymentMethod] = useState<any[]>([])
  const [optionBank, setOptionBank] = useState<any[]>([])
  const [optionAccountNumber, setOptionAccountNumber] = useState<any[]>([])
  const [optionDocumentType, setOptionDocumentType] = useState<any[]>([])
  const [optionCurrency, setOptionCurrency] = useState<any[]>([])
  const [optionEmployee, setOptionEmployee] = useState<any[]>([])


  const [formDataDynamic, setFormDataDynamic] = useState<any>({})

  const handleDynamicChange = (data: any) => {
    setFormDataDynamic(data)
  }
  const isImportWarehousePayment = dataItem.isCreate === true
  const isPaymentRequestTax = dataItem.type === 3
  // const isPaymentBefore = dataItem.type === 1
  // const isPayment = dataItem.type === 2
  const isPaymentRequestPurchase = dataItem.type === 4

  const defaultValues: IFAdvanceRequest = {
    status: 0,
    code: '',
    type: 1,
    purchaseForm: 1,
    isAuto: true,
    arrayOrderCode: '',
    currencyCode: 'VND',
    calculation: '*',
    exchangeRate: 1,
    paymentMethodCode: '',
    isWarehouse: 0,
    intField1: 0,
    totalAmountRequest: 0,
    totalAmountRequestQd: 0,
    totalAmountAdvance: 0,
    amountPaid: 0,
    amountPaidQd: 0,
    moduleCode: typeModal === 'AddPaymentbefore' ? MODULECODE.DNTU : typeModal === 'AddPaymentTax' ? MODULECODE.DNTTT : typeModal === 'AddPaymentCP' ? MODULECODE.DNTTCP : MODULECODE.DNTT,
    requestDate: new Date(),
    advanceDate: new Date(),
    refDocument: [],
    advanceRequestDetails: [],
    listReceiptGoods: [],
    dateFilter: [
      getFirstDayOfMonth(),
      getLastDayOfMonth()
    ]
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
    // employeeId: yup.string().required(connectString(t, ['requestEmployee', 'isRequired'])),
    vendorId: yup.string().nullable().required(connectString(t, ['Vendor', 'isRequired'])),
    requestDate: yup.date()
      .required(connectString(t, ['requestDate', 'isRequired']))
      .typeError(connectString(t, ['requestDate', 'isRequired']))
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
    if (openModalPW.modalDntt && (typeModal === 'AddPaymentbefore' || typeModal === 'AddPayment' || typeModal === 'AddPaymentTax' || typeModal === 'AddPaymentCP')) {
      getListEmployeeApi({
        $organizationId: getCurrentOrganizationId(),
        $differentStatus: 7
      }).unwrap()
        .then((rs: any) => {
          if (rs) {
            setTimeout(async () => {
              const userId = await localStorage.getItem("sub")
              if (userId && userId !== "undefined") {
                rs.filter((x: any) => x.userId === userId).map((a: any) => {
                  setValue("employeeId", a?.value ?? undefined)
                  setValue('employeeCode', a?.key ?? '')
                  setValue('employeeName', a?.label ?? '')
                })
                setOptionEmployee(rs)
              }
            }, 100)
          }
        })
    }
  }, [openModalPW, typeModal])

  const loadCustomerNameAndSaleOrderNumberFromAdvanceDetails = async (
    advanceRequestDetails: any[]
  ): Promise<{ [code: string]: { customerName: string; saleOrderNumber: string } }> => {
    const uniqueCodes = Array.from(new Set(advanceRequestDetails.map(x => x.purchaseOrderCode).filter(Boolean)))
    const resultMap: { [code: string]: { customerName: string; saleOrderNumber: string } } = {}
    await Promise.all(
      uniqueCodes.map(code => {
        return new Promise<void>((resolve) => {
          getPurchaseOrderDetailData(t, (data: any[]) => {
            const matchingItems = data.filter(x => x.purchaseOrderCode === code)
            if (matchingItems.length > 0) {
              const customerNames = Array.from(
                new Set(matchingItems.map(x => x.customerName).filter(Boolean))
              ).join(',')
              const saleOrderNumbers = Array.from(
                new Set(matchingItems.map(x => x.saleOrderNumber).filter(Boolean))
              ).join(',')
              resultMap[code] = {
                customerName: customerNames,
                saleOrderNumber: saleOrderNumbers
              }
            }
            resolve()
          }, code)
        })
      })
    )

    return resultMap
  }

  const handleModalOpened = () => {
    // let type = 0
    if (typeModal === 'AddPaymentbefore') {
      setValue('type', 1)
      // type = 1
    } else if (typeModal === 'AddPayment') {
      setValue('type', 2)
      // type = 2
    } else if (typeModal === 'AddPaymentTax') {
      setValue('type', 3)
      // type = 3
    } else if (typeModal === 'AddPaymentCP') {
      setValue('type', 4)
      // type = 3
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
              if (value === 1) {
                setValue('isCreate', true)
              } else if (value === 0) {
                setValue('isNotCreate', true)
              }
            } else if (name.includes("files")) {
              setListFile(value)
            } else if (name === 'advanceRequestDetails') {
              const checkdouble = value.filter((a: any, i: any) => value.findIndex((s: any) => a.purchaseOrderCode === s.purchaseOrderCode) === i)

              setValue('refDocument', checkdouble.map((x: any) => ({ refId: x?.purchaseOrderId, refCode: x?.purchaseOrderCode, refResourceCode: RESOURCECODE.PO })).filter((x: any) => x.refId))
              const listdetail = [...value]?.map((a: any) => ({
                ...a,
                rowId: a.id
              }))
              setValue('advanceRequestDetails', listdetail)
              loadCustomerNameAndSaleOrderNumberFromAdvanceDetails(listdetail).then((poMap) => {
                const newDetails = value.map((item: any) => ({
                  ...item,
                  textField3: poMap[item.purchaseOrderCode]?.customerName || '',
                  textField2: poMap[item.purchaseOrderCode]?.saleOrderNumber || ''
                }))
                setValue('totalAmountRequest', newDetails.reduce(function (accumulator: any, currentValue: any) {
                  return (
                    Number(accumulator ?? 0) +
                    Number(currentValue.requestAmount ?? 0)
                  )
                }, 0))
                setValue('totalAmountAdvance', newDetails.reduce(function (accumulator: any, currentValue: any) {
                  return (
                    Number(accumulator ?? 0) +
                    Number(currentValue.amountOK ?? 0)
                  )
                }, 0))
                setValue('advanceRequestDetails', newDetails)
              })
            } else if (name === 'advanceRequestAttachs') {
              setValue('advanceRequestAttachs', [...value]?.map((a: any) => ({ ...a, rowId: a.id })))
            }
          }
        }
      )
    }
    if (typeModal === 'AddPaymentbefore' || typeModal === 'AddPayment' || typeModal === 'AddPaymentTax' || typeModal === 'AddPaymentCP') {
      getCode()
    }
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
          const defaultPM = rs.find((item: any) => item.key === 'CK')
          if ((typeModal === 'AddPaymentCP' || typeModal === 'AddPaymentTax' || typeModal === 'AddPayment' || typeModal === 'AddPaymentbefore') && defaultPM) {
            setValue('paymentMethodId', defaultPM.value)
            setValue('paymentMethodCode', defaultPM.key)
            setValue('paymentMethodName', defaultPM.label)
          }
        }
      })
      .catch(() => {
        notificationError(t('getDataError'))
      })

    getOptionsVendor({
      setOption: setOptionVendor,
      defaultValue: {
        code: dataItem?.vendorCode,
        id: dataItem?.vendorId,
        name: dataItem?.vendorName
      }
    })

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
  }

  useEffect(() => {
    if (getValues('vendorId') && openModalPW.modalDntt) {
      getObjectByIdApi(watch('vendorId')!).unwrap()
        .then((rs: any) => {
          if (rs?.listBank) {
            const itemBank = rs?.listBank?.map((a: any) => ({ ...a, value: a.accountNumber, label: a.accountNumber, key: a.accountNumber }))
            setOptionAccountNumber(itemBank)
            if (typeModal === 'AddPaymentbefore' || typeModal === 'AddPayment' || typeModal === 'AddPaymentTax' || typeModal === 'AddPaymentCP' || typeModal === 'Edit') {
              itemBank?.forEach((x: any) => {
                if (x.default === true) {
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

  const handleSidebarOpen = () => {
    handleModalPW('sidebar')
  }

  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    clearErrors()
    reset()
    setDataItem({})
    setActiveTab(0)
    setListFile([])
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModalPW('modalDntt')
  }

  const onSubmit = (data: any) => {
    if (watch('advanceRequestDetails')?.length === 0) {
      return notificationError(t('RequestEnterDetail'))
    } else {
      const firstCurrency = data.advanceRequestDetails?.[0]?.currencyCode
      const allSameCurrency = data.advanceRequestDetails?.every(
        (item: any) => item.currencyCode === firstCurrency
      )
      if (!allSameCurrency) {
        return notificationError(t('RequestCurrency'))

      }
    }
    // Kiểm tra tất cả các dòng có requestAmount > 0
    const hasInvalidAmount = data.advanceRequestDetails?.some(
      (item: any) => (!item.requestAmount || item.requestAmount <= 0) && (typeModal === 'AddPayment' || typeModal === 'AddPaymentbefore')
    )
    if (hasInvalidAmount) {
      return notificationError(t('RequestAmountMustBeGreaterThanZero'))
    }
    data.moduleCode = typeModal === 'AddPaymentbefore' ? MODULECODE.DNTU : typeModal === 'AddPaymentTax' ? MODULECODE.DNTTT : typeModal === 'AddPaymentCP' ? MODULECODE.DNTTCP : MODULECODE.DNTT
    const obj = {
      ...data,
      ...(formDataDynamic ?? {}),
      hasWorkflow,
      files: listFile,
      ListDetail: watch('advanceRequestDetails')?.map((a: any, i: number) => ({ ...a, file: a.file ? JSON.stringify(a.file) : null, sortOrder: i + 1 })),
      ListAttach: watch('advanceRequestAttachs')?.map((a: any, i: number) => ({ ...a, sortOrder: i + 1 }))
    }

    const purchaseOrderIds = removeDuplicateArray(obj.ListDetail?.map((a: any) => a.purchaseOrderId)).join()

    if ((typeModal === 'AddPaymentbefore' || typeModal === 'AddPayment' || typeModal === 'AddPaymentTax' || typeModal === 'AddPaymentCP')) {
      addAdvanceRequestApi(obj)
        .unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            if (watch('typeSubmit') === 1) {
              handleCancel()
            }
            updateActionApi({
              Action: 'AfterAddPaymentRequest',
              Screen: 'PaymentRequest',
              JData: JSON.stringify({
                ...({ id: purchaseOrderIds }),
                details: []
              })
            })
            notificationSuccess(t('addSuccess'))
          } else {
            mapObjectError(rs, setError, t)
            notificationError(t('addFailed'))
          }
        })
        .catch(() => notificationError(t('addFailed')))
    } else {
      editAdvanceRequestApi(obj)
        .unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            if (watch('typeSubmit') === 1) {
              handleCancel()
            }
            notificationSuccess(t("editSuccess"))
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
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  return (
    <Modal
      isOpen={openModalPW.modalDntt}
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
        <ModalHeader typeModal={typeModal} handleModal={handleCancel} title={watch('type') === 1 ? 'Recommended in advance' : watch('type') === 2 ? 'Payment request' : watch('type') === 3 ? 'Request for payment of import tax' : watch('type') === 4 ? 'Payment request CPMH' : 'Payment request'} stageId={`${userSubject.PaymentWaiting}_${"PaymentRequest"}`} />
        <Scrollbars
          autoHeight
          autoHeightMin={windowSize.innerHeight - 118}
          autoHeightMax={windowSize.innerHeight - 118}>
          <ModalBody>
            {((isPaymentRequestTax || isPaymentRequestPurchase) && (typeModal === 'AddPaymentTax' || typeModal === 'AddPaymentCP')) && (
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
                        placeholder={isPaymentRequestTax ? t('SelectImportTax') : t('SelectPurchaseCost')}
                        handleGroupClick={handleSidebarOpen}
                        disabled
                      />
                    </div>
                  </Col>
                </Row>
              </section>
            )}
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
                  optionEmployee={optionEmployee}
                />
              </Row>
              <Row className='m-0 mt-2'>

                <Col md={12} className='ps-0'>

                  <DynamicExtensionColumn
                    stateId={userSubject.AdvanceReimbursement}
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
                  <TabItemDirective headerText={`${t('paymentDetail')} (${watch('advanceRequestDetails')?.length ?? 0})`} />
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
                      optionVendor={optionVendor}
                      optionDocumentType={optionDocumentType}
                      optionBank={optionBank}
                      windowSize={windowSize}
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
                  {isImportWarehousePayment && (
                    <TabPane tabId={3}>
                      <TabDeduction
                        watch={watch}
                        setValue={setValue}
                        typeModal={typeModal}
                        optionDocumentType={optionDocumentType}
                      />
                    </TabPane>
                  )}
                  {isImportWarehousePayment && (
                    <TabPane tabId={3}>
                      <TabInvoice
                        watch={watch}
                        setValue={setValue}
                        typeModal={typeModal}
                        optionCurrency={optionCurrency}
                      />
                    </TabPane>
                  )}
                  {!isPaymentRequestTax && !isPaymentRequestPurchase && (
                    <TabPane tabId={isImportWarehousePayment ? 3 : 3}>
                      <TabAttach
                        watch={watch}
                        setValue={setValue}
                        getValues={getValues}
                        typeModal={typeModal}
                      />
                    </TabPane>
                  )}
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
        {typeModal === 'View' ? <ModalFooterView
          createdDate={dataItem?.createdDate}
          updatedDate={dataItem?.updatedDate}
          createdByName={dataItem?.createdByName}
          updatedByName={dataItem?.updatedByName}
          data={dataItem}
          handleModal={handleCancel}
        /> : renderFooterButtons()}
      </div>
      {openModalPW.sidebar &&
        <SidebarComponent
          control={control}
          watch={watch}
          getValues={getValues}
          setValue={setValue}
          optionVendor={optionVendor}
          openModal={openModalPW}
          typeModal={typeModal}
          handleModal={handleModalPW}
          windowSize={windowSize}
          getObjectPagingApi={getObjectPagingApi}
          setOptionBank={setOptionBank}
          setOptionAccountNumber={setOptionAccountNumber}
        />
      }
    </Modal>
  )
}

export default ModalDnttComponent