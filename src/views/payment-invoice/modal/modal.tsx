// ** React Imports
import React, { Fragment, useContext, useEffect, useState } from 'react'

// ** Third Party Components
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

import {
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
import {
  convertToLocalDate,
  editorBeforeView,
  generateUUID,
  getUserData,
  isObjEmpty
} from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { TextInput } from '@components/input'
import { IContext, PaymentInvoiceContext } from '../useContext'
import ModalHeader from '@components/modal-header'
import { AsyncSelectBox, CreatableSelectBox, SelectBox } from '@components/select'
import DateTimePickerInput from '@components/datetimepicker'
import { MODULECODE } from '@src/domain/constants'
import { useCodeSyntax } from '@src/views/system/codesyntax/hooks'
import { IFileResponse } from '@src/domain/models/IFileResponse'
import { useSelector } from 'react-redux'
import Avatar from '@components/avatar'
import RateInputGroup from '@components/input/rate-input-group'
import { IFDataPaymentInfomation } from '@src/domain/models/IPaymentInfomation'
import { usePurchaseOrder } from '@src/views/purchase-order/hooks'
import { useObject } from '@src/views/object/hook'
import { usePaymentMethod } from '@src/views/catalog/payment-method/hooks'
import { connectString } from '@src/utility/context/map-object'
import { getOptionsEmployee, getOptionsVendor } from '@src/views/shared-modal/function/getData'
import { loadOptionsVendor } from '@src/views/shared-modal/function/loadOption'
import { renderFilter } from '@src/utility/Common'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { messageBoxError, notificationError, notificationSuccess } from '@components/notifications'
import NumericInputCustom from '@components/input/numeric-input'
import { typePayment } from '../columns'
import { useAdvanceRequest } from '@src/views/advance-request/hooks'
import { usePurchaseDiscount } from '@src/views/purchase-discount/hooks'
import { useReturnOrder } from '@src/views/return-order/hooks'
import ModalPaymentAllocation from './modalPaymentAllocation'
import TabAttachFile from '@src/views/shared-modal/component/tabAttachFile'
import { userSubject } from '@src/configs/acl/ability'
import { sumValue } from '@src/utility/hooks/sumValue'
import { TabComponent, TabItemDirective, TabItemsDirective } from '@syncfusion/ej2-react-navigations'
import { useBanks } from '@src/views/catalog/bank/hook'
import { getOption } from '@src/utility/stores/getOption'

const ModalComponent = () => {
  const { t } = useTranslation()

  // ** Props
  const {
    openModal,
    handleModal,
    dataItem,
    setDataItem,
    typeModal,
    windowSize
  } = useContext<IContext>(PaymentInvoiceContext)

  const { getObjectPagingApi, getObjectByIdApi } = useObject()
  const { getListPaymentMethodApi } = usePaymentMethod()
  const { addPaymentInfomationApi, editPaymentInfomationApi, checkInit, getListPurchaseOrderApi } = usePurchaseOrder()
  const { getAdvanceRequestPagingApi, getAdvanceRequestByIdApi } = useAdvanceRequest()
  const { getPurchaseDiscountPagingApi, getPurchaseDiscountByIdApi } = usePurchaseDiscount()
  const { getReturnOrderPagingApi, getReturnOrderByIdApi } = useReturnOrder()
  const { getPagingBanksApi } = useBanks()

  const [dataAllocation, setdataAllocation] = useState<any[]>([])
  const [listDetailRecord, setlistDetailRecord] = useState<any[]>([])
  const [listCustomer, setListCustomer] = useState<any>([])
  const [labelrecord, setlabelrecord] = useState<string>('')
  const [listAccount, setListAccount] = useState<any[]>([])
  const [listBank, setListBank] = useState<any[]>([])

  const [listEmployee, setListEmployee] = useState<any[]>([])
  const [activeTab, setActiveTab] = useState<number>(0)
  const { getCodeSyntaxPagingApi } = useCodeSyntax()

  const [listPaymentMethod, setListPaymentMethod] = useState<any[]>([])

  const user = getUserData() ? JSON.parse(getUserData() ?? '') : undefined

  const [listOrder, setListOrder] = useState<any[]>([])

  const [listFile, setListFile] = useState<IFileResponse[]>([])
  const confirmStatus = getOption({ name: 'TRANG_THAI_DUYET' })
  const config = useSelector((state: any) => state.menu?.configNumber)
  const configNumber = JSON.parse(config.value)

  const defaultValues: IFDataPaymentInfomation = {
    type: 1,
    amount: 0,
    date: new Date(),
    status: 2,
    locked: 0,
    isAuto: true,
    moduleCode: MODULECODE.PTC,
    fieldId: generateUUID()
  }

  const formSchema = yup.object().shape({
    code: yup.string()
      .when('isAuto', {
        is: false,
        then: yup.string()
          .required(connectString(t, ['requestEnter', 'voucherNumber']))
      }).nullable(),
    paymentMethodId: yup.string()
      .required(connectString(t, ['requestChoose', 'PaymentType']))
      .typeError(connectString(t, ['requestChoose', 'PaymentType'])),
    vendorId: yup.string()
      .required(connectString(t, ['requestChoose', 'Vendor']))
      .typeError(connectString(t, ['requestChoose', 'Vendor'])),
    recordId: yup.string()
      .required(connectString(t, ['requestChoose', labelrecord]))
  })

  const {
    control,
    setValue,
    watch,
    reset,
    getValues,
    handleSubmit,
    clearErrors,
    formState: { errors }
  } = useForm<any>({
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

  const getCode = () => {
    if (typeModal === 'Add') {
      getCodeSyntaxPagingApi({
        $syntaxCode: MODULECODE.PTC,
        $status: 0
      }).unwrap()
        .then((rs: any) => {
          setValue("code", rs?.code as string)
        })
        .catch((ex) => {
          console.log(ex)
        })
    }
  }

  const getListBox = () => {
    getOptionsVendor({ setOption: setListCustomer })
    getOptionsEmployee(getObjectPagingApi, setListEmployee, t)

    getListPaymentMethodApi({ $status: 1 }).unwrap().then((rs: any) => {
      setListPaymentMethod(rs)
    }).catch((ex) => {
      console.log(ex)
    })
    getPagingBanksApi({
      PageNumber: 1,
      PageSize: 500,
      Filter: 'status==1',
      Order: 'name;asc'
    }).unwrap()
      .then((rs: any) => {
        if (rs?.items) {
          setListBank(rs?.items.map((a: any) => ({ ...a, value: a.id, label: a.shortName })))
        }
      })
  }


  const getAllListOrder = (key: string, setOption: any) => {
    const type = getValues('type')
    const renderType1 = (getApi: any) => {
      getApi({
        RequestPaymentStatus: 0,
        Status: 2,
        Currency: getValues('currencyCode'),
        VendorId: getValues('vendorId'),
        PageSize: 100
      }).unwrap()
        .then((rs: any) => {
          setTimeout(() => {
            const newrs = rs?.map((a: any) => ({ ...a, value: a.id, label: `${a.code}` }))
            if (!isObjEmpty(dataItem)) {
              const obj = newrs.find((x: any) => x.value === dataItem.recordId)
              if (!obj) {
                newrs.push({ value: dataItem.recordId, label: `${dataItem.recordCode}` })
              }
            }
            setOption(newrs)
          }, 100)
        })
    }
    const render = (getApi: any, typeRq?: number) => {
      const vendor = watch('vendorId')
      const arr: any[] = (type === 2 || type === 3) ? [
        { key: 'status', value: 2, ope: '==', predicate: ';' },
        { key: 'paymentStatus', value: 2, ope: '!=', predicate: ';' }
      ] : [{ key: 'status', value: 2, ope: '==', predicate: ';' }]
      if (!isNullOrUndefined(vendor)) {
        arr.unshift({ key: 'vendorId', value: vendor, ope: '==', predicate: ';' })
      }
      if (!isNullOrUndefined(typeRq)) {
        arr.unshift({ key: 'type', value: typeRq, ope: '==', predicate: ';' })
      }
      const filter = renderFilter([], arr, [], [])
      getApi({
        Filter: filter,
        Order: 'createdDate;desc',
        PageSize: 150,
        PageNumber: 1,
        IsCombobox: true,
        Keyword: key
      })
        .unwrap()
        .then((rs: any) => {
          if (rs?.items) {
            const newrs = rs?.items.map((a: any) => ({ ...a, value: a.id, label: `${a.code}` }))
            if (!isObjEmpty(dataItem)) {
              const obj = newrs.find((x: any) => x.value === dataItem.recordId)
              if (!obj) {
                newrs.push({ value: dataItem.recordId, label: `${dataItem.recordCode}` })
              }
            }
            setOption(newrs)
          }
        })
        .catch((ex: any) => {
          console.log(ex)
        })
    }
    if (type === 1) {
      renderType1(getListPurchaseOrderApi)
    } else if (type === 2) {
      //Tạm ứng
      render(getAdvanceRequestPagingApi, 0)
    } else if (type === 3) {
      //Thanh toán
      render(getAdvanceRequestPagingApi, 1)
    } else if (type === 4) {
      render(getPurchaseDiscountPagingApi)
    } else if (type === 5) {
      render(getReturnOrderPagingApi)
    }
  }

  const handleModalOpened = () => {
    if (!isObjEmpty(dataItem)) {
      Object.entries(dataItem).forEach(
        ([name, value]: any) => {
          setValue(name, value)
          if (name === 'description') {
            setValue(name, editorBeforeView(value))
          } else if (name === 'files') {
            setListFile(value ?? [])
          }
        }
      )
      setValue('fieldId', dataItem.id)
      getDataRecord(dataItem.recordId)
      setTimeout(() => {
        getAllListOrder('', setListOrder)
      }, 50)
    } else {
      getAllListOrder('', setListOrder)
    }
    getListBox()
    getCode()
  }

  useEffect(() => {
    if (openModal.modal && typeModal === 'Add' && listEmployee.length > 0) {
      const emp: any = listEmployee.find((x: any) => x.value === user?.profile.sub)
      if (emp) {
        setValue('employeeId', emp.value)
        setValue('employeeCode', emp.name)
        setValue('employeeName', emp.name)
      }
    }
  }, [openModal.modal, listEmployee])

  useEffect(() => {
    if (openModal.modal) {
      const type = getValues('type')
      if (type === 1) {
        setValue('typeRecord', '/purchase-order')
        setlabelrecord('Purchase order')
      } else if (type === 2) {
        setValue('typeRecord', '/advance-request')
        setlabelrecord('AdvanceRequest')
      } else if (type === 3) {
        setValue('typeRecord', '/payment-request')
        setlabelrecord('Payment request')
      } else if (type === 4) {
        setValue('typeRecord', '/purchase-discount')
        setlabelrecord('purchaseDiscount')
      } else if (type === 5) {
        setValue('typeRecord', '/return-order')
        setlabelrecord('Return Order')
      }
    }
  }, [watch('type'), openModal.modal])

  useEffect(() => {
    if (!isNullOrUndefined(getValues('paymentMethodId')) && listPaymentMethod.length > 0) {
      const me = listPaymentMethod?.find((a: any) => a.value === getValues('paymentMethodId'))
      setValue('paymentMethodCode', me.key)
    }
  }, [watch('paymentMethodId'), listPaymentMethod])


  useEffect(() => {
    if (typeModal === 'Add' && openModal.modal === true) {
      const userId = localStorage.getItem("sub")
      if (userId && userId !== "undefined" && listEmployee.length > 0) {
        const employee = listEmployee.find((x: any) => x.accountId === userId)
        if (!isObjEmpty(employee)) {
          setValue("employeeId", employee?.id)
          setValue("employeeCode", employee?.code)
          setValue("employeeName", employee?.name)
        }
      }
    }
  }, [listEmployee, openModal.modal])

  const changeCustomer = (e: any) => {
    setValue('vendorName', e?.name)
    setValue('vendorCode', e?.code)
    if (e?.value) { getBank(e?.value) }
    setValue('recordId', undefined)
    setValue('recordCode', undefined)
    getAllListOrder('', setListOrder)
  }

  const getBank = (id: string) => {
    const render = async () => {
      const x = await getObjectByIdApi(id)
        .unwrap()
        .then((rs: any) => {
          return rs?.listBank ?? []
        })
        .catch(() => {
          notificationError(t('GetFail'))
          return []
        })
      if (x.length > 0) {
        const data = x.map((a: any) => ({ ...a, label: `${a.accountNumber} - ${a.accountName}, NH: ${a.bankShortName ?? ''}, CN: ${a.bankBranch}`, value: a.id }))
        const obj = data?.find((a: any) => a.isDefault)
        setValue("accBankReceiveId", obj?.id)
        setValue("accBankReceiveName", obj?.accountName)
        setValue("accBankReceiveNumber", obj?.accountNumber)
        setValue("bankCode", obj?.bankCode)
        setValue("bankId", obj?.bankId)
        setValue("bankName", obj?.bankName)
        setValue("bankBranch", obj?.bankBranch)
        setValue("bankShortName", obj?.bankShortName)
        setListAccount(data)
      } else {

      }

    }
    render()
  }
  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    clearErrors()
    reset()
    setDataItem({})
    setListFile([])
    setdataAllocation([])
    setActiveTab(0)
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModalClosed()
    handleModal('modal')
  }

  const setData = (order: any) => {
    if (order?.vendorId) {
      clearErrors('vendorId')
    }
    setValue("recordId", order?.id ?? '')
    setValue("recordCode", order?.code ?? '')
    setValue("vendorId", order?.vendorId)
    setValue("vendorName", order?.vendorName)
    setValue("vendorCode", order?.vendorCode)
    setValue("currencyId", order?.currencyId)
    setValue("currencyCode", order?.currencyCode ?? order?.currencyCode)
    setValue("currencyName", order?.currencyName)
    setValue("exchangeRate", order?.exchangeRate)
    setValue("calculation", order?.calculation)
    setValue("paymentMethodId", order?.paymentMethodId)
    setValue("paymentMethodCode", order?.paymentMethodCode)
    setValue("paymentMethodName", order?.paymentMethodName)
    setValue("amount", 0)
  }

  const getDataRecord = (id: string = '') => {
    const type = getValues('type')
    if (type === 2) {
      getAdvanceRequestByIdApi(id)
        .unwrap()
        .then((rs: any) => {
          setlistDetailRecord(rs.advanceRequestDetails?.filter((a: any) => !isNullOrUndefined(a.purchaseOrderId))?.map((a: any) => ({ ...a, value: a.purchaseOrderId, label: a.purchaseOrderCode })) ?? [])
        })
    } else if (type === 3) {
      getAdvanceRequestByIdApi(id)
        .unwrap()
        .then((rs: any) => {
          setlistDetailRecord(rs.advanceRequestDetails?.filter((a: any) => !isNullOrUndefined(a.purchaseOrderId))?.map((a: any) => ({ ...a, value: a.purchaseOrderId, label: a.purchaseOrderCode })) ?? [])
        })
    } else if (type === 4) {
      getPurchaseDiscountByIdApi(id)
        .unwrap()
        .then((rs: any) => {
          setlistDetailRecord(rs.details?.filter((a: any) => !isNullOrUndefined(a.purchaseOrderId))?.map((a: any) => ({ ...a, value: a.purchaseOrderId, label: a.purchaseOrderCode })) ?? [])
        })
    } else if (type === 5) {
      getReturnOrderByIdApi(id)
        .unwrap()
        .then((rs: any) => {
          setlistDetailRecord(rs.details?.filter((a: any) => !isNullOrUndefined(a.purchaseOrderId))?.map((a: any) => ({ ...a, value: a.purchaseOrderId, label: a.purchaseOrderCode })) ?? [])
        })
    }

  }
  const handleCallbackOrder = (order: any) => {
    setData(order)
    if (order) {
      getDataRecord(order.value)
    }
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color='primary' disabled={checkInit === 1} className='add-todo-item me-1'>
          {t('Save')}
        </Button>
        <Button color='secondary' onClick={() => handleModal('modal')} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const onSubmit = (data: IFDataPaymentInfomation) => {
    const obj = data
    obj.files = listFile
    obj.date = convertToLocalDate(data.date)
    if (obj.paymentMethodCode === 'TM') {
      obj.accBankReceiveId = undefined
      obj.accBankReceiveName = undefined
      obj.accBankReceiveNumber = undefined
      obj.bankBranch = undefined
      obj.bankCode = undefined
      obj.bankName = undefined
      obj.bankShortName = undefined
      obj.bankId = undefined
    }
    obj.child = dataAllocation
    if (data.type !== 1) {
      if (sumValue(dataAllocation, 'amount', 0) !== data.amount) {
        messageBoxError(t, connectString(t, ['Allocation', 'money', 'incorrect']))
        return
      }
      for (let i: number = 0; i < dataAllocation.length; i++) {
        const rowIndex = i + 1
        const row: IFDataPaymentInfomation = dataAllocation[i]
        if (isNullOrUndefined(row.amount)) {
          messageBoxError(t, connectString(t, ['Row', rowIndex.toString(), ': ', 'requestEnter', 'AmountOfMoney']))
          return
        } else if (row.amount > (row.requestAmount ?? 0)) {
          messageBoxError(t, connectString(t, ['Row', rowIndex.toString(), ': ', 'PaymentAmount', 'must<=', 'requestAmount']))
          return
        }
      }
    }
    const listPO: any[] = listDetailRecord.filter((a: any) => !isNullOrUndefined(a.purchaseOrderId))
    if (listPO.length > 0) { //đề nghị có nhiều hơn 1 đơn mua hàng
      const sumAmountChild = sumValue(dataAllocation, 'amount', 0)
      if (sumAmountChild === 0) {
        messageBoxError(t, connectString(t, ['Record not yet allocated money to the purchase order']))
        return
      } else if (sumAmountChild !== data.amount) {
        messageBoxError(t, connectString(t, ['Record allocate money to the purchase order incorrect']))
        return
      }
    }

    if (typeModal === 'Edit') {
      editPaymentInfomationApi(obj).unwrap()
        .then((rs) => {
          if (rs.errors.length === 0) {
            handleCancel()
            notificationSuccess(t('editSuccess'))
          } else {
            notificationError(t('editFailed'))
          }
        })
        .catch((ex) => console.log(ex))
    }
    if (typeModal === 'Add') {
      addPaymentInfomationApi(obj).unwrap()
        .then((rs) => {
          if (rs.errors.length === 0) {
            handleCancel()
            notificationSuccess(t('addSuccess'))
          } else {
            notificationError(t('addFailed'))
          }
        }).catch(() => {
          console.log("Thất bại")
        })
    }
  }
  useEffect(() => {
    if (getValues('type') === 1) {
      setActiveTab(1)
    } else {
      setActiveTab(0)
    }
  }, [watch('type')])

  return (
    <Fragment>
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
          onSubmit={handleSubmit(onSubmit)}
          onKeyDown={(e) => { if (e.code === 'Enter') { e.preventDefault() } }}
        >
          <ModalHeader
            handleModal={() => handleModal('modal')}
            typeModal={typeModal}
            title={typePayment.find((a: any) => a.value === watch('type'))?.label}
          />
          <Scrollbars
            autoHide
            universal
            autoHeight
            autoHeightMin={180}
            autoHeightMax={windowSize.innerHeight - 180}
          >
            <ModalBody>
              <Row className="m-0 gy-1 mb-2">
                <Col lg={8} md={12} xs={12} className="mb-2 p-0">
                  <div className="box form-box__border d-flex flex-column h-100">
                    <h5 className="m-0 form-box__border--title">
                      {t("General information")}
                    </h5>
                    <Row className="m-0 gy-1">

                      <Col lg={6} md={12} xs={12}>
                        <SelectBox
                          control={control}
                          name='type'
                          placeholder=''
                          label={t('TypeTicket')}
                          labelSize='label-medium'
                          options={typePayment}
                          disabled={typeModal === 'Edit'}
                          callback={() => {
                            setData(null)
                            getAllListOrder('', setListOrder)
                          }}
                          required
                        />
                      </Col>

                      <Col lg={12} md={12} xs={12}>
                        <AsyncSelectBox
                          control={control}
                          name='vendorId'
                          label={t('Vendor')}
                          required={true}
                          errors={errors.vendorId}
                          defaultOptions={listCustomer}
                          loadOptions={(a: any, b: any) => loadOptionsVendor(a, b)}
                          placeholder={''}
                          labelSize='label-medium'
                          isClearable={true}
                          callback={(data: any) => {
                            changeCustomer(data)
                          }}
                          labelComponent={(props: any) => {
                            return (
                              <div className="d-flex align-items-center">
                                <Avatar img={props.image} initials content={props.name ?? ''} imgHeight='23' imgWidth='23' />
                                <span className='ms-50'>{props.label}</span>
                              </div>)
                          }}
                        />
                      </Col>

                      <Col lg={12} md={12} xs={12}>
                        <div className="d-flex">
                          <div className='w-100'>
                            <AsyncSelectBox
                              defaultOptions={listOrder}
                              control={control}
                              name="recordId"
                              labelSize='label-medium'
                              placeholder={''}
                              loadOptions={(a: any, b: any) => getAllListOrder(a, b)}
                              label={t(labelrecord)}
                              required={true}
                              isClearable={true}
                              errors={errors.recordId}
                              callback={(e: any) => handleCallbackOrder(e)}
                            />
                          </div>
                        </div>
                      </Col>

                      <Col lg={6} md={6} xs={6}>
                        <SelectBox
                          control={control}
                          name="paymentMethodId"
                          labelSize='label-medium'
                          label={t("PaymentType")}
                          disabled={false}
                          isClearable={true}
                          options={listPaymentMethod}
                          placeholder={''}
                          callback={(e: any) => {
                            setValue('paymentMethodCode', e?.key ?? '')
                            setValue('paymentMethodName', e?.label ?? '')
                          }}
                          required={true}
                          errors={errors.paymentMethodId}
                        />
                      </Col>

                      <Col lg={6} md={12} xs={12}>
                        <SelectBox
                          control={control}
                          name='employeeId'
                          label={t('personInCharge')}
                          labelSize='label-medium'
                          options={listEmployee}
                          placeholder={''}
                          isClearable={true}
                          required={false}

                        />
                      </Col>

                      <Col lg={6} md={12} xs={12}>
                        <div className='form-row-inline d-flex'>
                          <div className='w-75'>
                            <TextInput
                              control={control}
                              name='currencyCode'
                              label={t('Currency')}
                              labelSize='label-medium'
                              readOnly
                            />
                          </div>
                          <div className='w-25 ms-1'>
                            <RateInputGroup
                              readOnly
                              control={control}
                              isLabel={false}
                              name="exchangeRate"
                              label={t("ExchangeRate")}
                              placeholder={''}
                              required={false}
                              disabled={watch('currencyCode') === 'VND'}
                              labelSize="label-small "
                              operator={watch('calculation') as string}
                              originCurrency={'VND'}
                              exchangeCurrency={watch('currencyCode')}
                              thousandSeparator={configNumber.thousandSeparatorDisplay}
                              decimalSeparator={configNumber.decimalSeparatorDisplay}
                            />
                          </div>
                        </div>
                      </Col>

                      <Col lg={6} md={12} xs={12}>
                        <NumericInputCustom
                          control={control}
                          labelSize='label-medium'
                          name='amount'
                          label={t('AmountOfMoney')}
                          required={false}
                          placeholder=''
                        />
                      </Col>

                      {watch('paymentMethodCode') !== 'TM' && <Fragment>
                        <Col lg={6} md={12} xs={12}>
                          {
                            listAccount.length > 0 ? <CreatableSelectBox
                              control={control}
                              name='accBankReceiveId'
                              label={t('Account')}
                              labelSize='label-medium'
                              options={listAccount}
                              placeholder={t('')}
                              isClearable
                              callback={(e: any) => {
                                setValue('bankId', e?.bankId)
                                setValue('bankName', e?.bankName)
                                setValue("bankCode", e?.bankCode)
                                setValue("bankBranch", e?.bankBranch)
                                setValue("bankShortName", e?.bankShortName)
                                setValue("accBankReceiveName", e?.accountName)
                                setValue("accBankReceiveNumber", e?.accountNumber)
                              }}
                            /> : <TextInput
                              control={control}
                              name='accBankReceiveNumber'
                              label={t('Account')}
                              required={false}
                              labelSize='label-medium'
                            />
                          }
                        </Col>

                        <Col lg={6} md={12} xs={12}>
                          <TextInput
                            control={control}
                            name='accBankReceiveName'
                            label={t('owner')}
                            required={false}
                            labelSize='label-medium'
                          />
                        </Col>

                        <Col lg={6} md={12} xs={12}>
                          <SelectBox
                            control={control}
                            name='bankId'
                            options={listBank}
                            isClearable
                            label={t('Bank')}
                            labelSize='label-medium'
                            placeholder=''
                            disabled={listAccount.length > 0}
                            callback={(e: any) => {
                              setValue('bankName', e?.name)
                              setValue("bankCode", e?.code)
                              setValue("bankShortName", e?.shortName)
                            }}
                          />
                        </Col>
                      </Fragment>}

                      <Col lg={6} md={12} xs={12}>
                        <SelectBox
                          control={control}
                          name='status'
                          label={t('Status')}
                          labelSize='label-medium'
                          options={confirmStatus}
                          placeholder={''}
                        />
                      </Col>

                      <Col lg={12} md={12} xs={12}>
                        <TextInput
                          control={control}
                          name="reason"
                          label={t("ReasonInOutMoney")}
                          required={false}
                          labelSize="label-medium"
                        />
                      </Col>
                    </Row>
                  </div>
                </Col>
                <Col lg={4} md={12} xs={12} className="mb-2 p-0">
                  <div className="box form-box__border border-start-0 d-flex flex-column h-100">
                    <Row className="m-0 gy-1">
                      <Col lg={12} md={12} xs={12}>
                        <div className="d-flex">
                          <TextInput
                            control={control}
                            name="code"
                            label={t("voucherNumber")}
                            labelSize='flex-grow-1 form-row-inline label-small me-25'
                            errors={errors.code}
                            required={!watch('isAuto')}
                            disabled={watch('isAuto')}
                            placeholder={watch('isAuto') ? t('AutomaticGeneration') : ''}
                          />
                          <Input
                            className={`ms-50 ${typeModal === 'Edit' ? 'd-none' : ''}`}
                            defaultChecked={watch('isAuto')}
                            onChange={(e: any) => {
                              setValue('isAuto', e.target.checked)
                            }}
                            type='checkbox'
                          />
                        </div>
                      </Col>
                      <Col lg={12} md={12} xs={12}>
                        <DateTimePickerInput
                          control={control}
                          name="date"
                          required={true}
                          label={t("voucherDate")}
                          errors={errors.date}
                          labelSize="label-small"
                        />
                      </Col>
                    </Row>
                  </div>
                </Col>
              </Row>
              <section className='mt-2'>
                <TabComponent
                  overflowMode='Scrollable'
                  heightAdjustMode='Auto'
                  animation={{ next: { effect: 'None' }, previous: { effect: 'None' } }}
                  selectedItem={activeTab}
                  selected={(e) => {
                    setActiveTab(e.selectedIndex)
                  }}>
                  <TabItemsDirective>
                    <TabItemDirective headerText={`${t('AllocationToOrder')} (${dataAllocation?.length})`} visible={watch('type') !== 1} />
                    <TabItemDirective headerText={`${t('Attached')} (${listFile?.length})`} />
                  </TabItemsDirective>
                </TabComponent>

                <TabContent activeTab={activeTab} className='modal-tab-content'>
                  <TabPane tabId={0} hidden={!(watch('type') !== 1)}>
                    <ModalPaymentAllocation
                      dataTable={dataAllocation}
                      setDataTable={setdataAllocation}
                      listItemDetail={listDetailRecord}
                      parent={getValues()}
                    />
                  </TabPane>
                  <TabPane tabId={1}>
                    <TabAttachFile
                      typeModal={typeModal}
                      listFile={listFile}
                      setListFile={setListFile}
                      id={dataItem?.id}
                      editApi={editPaymentInfomationApi}
                      userSubject={userSubject.PaymentInvoice}
                    />
                  </TabPane>
                </TabContent>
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
      </Modal >
    </Fragment>
  )
}

export default ModalComponent