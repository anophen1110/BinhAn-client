// ** React Imports
import { Fragment, useContext, useEffect, useState } from 'react'

// ** Third Party Components
import {
  Modal,
  ModalBody,
  Button,
  Form,
  TabContent,
  TabPane,
  Row,
  Col,
  Input
} from 'reactstrap'
import * as Icon from "becoxy-icons"
// ** Styles Imports
import { calculateExchange, convertToLocalDate, getCurrentOrganizationId, isObjEmpty, numericFormatted, renderAddress, typeDecimal } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { IContext, PurchaseContractContext } from './useContext'
import ModalHeader from '@components/modal-header'
import { usePurchaseContract } from './hooks'
import { notificationSuccess, notificationError, messageBoxError } from '@components/notifications'
import { checkNull } from '@src/utility/hooks/checkNull'
import TabContractDetail from './components/tabDetail'
import { TabComponent, TabItemDirective, TabItemsDirective } from '@syncfusion/ej2-react-navigations'
import TabTerms from './components/tabTerms'
import { isNullOrUndefined, isStringNullOrEmpty } from '@src/utility/hooks/isNullOrUndefined'
import TextInputGroup from '@components/input/input-group'
import { CheckboxInput, TextInput } from '@components/input'
import { IFileResponse } from '@src/domain/models/IFileResponse'
import SidebarPO from './sub-modal/sidebarPO'
import { useExchangeRate } from '../catalog/exchange-rate/hooks'
import { useObject } from '../object/hook'
import { useCodeSyntax } from '../system/codesyntax/hooks'
import { removeDuplicateArray } from '@src/utility/hooks/removeDuplicateArray'
import { MODULECODE, RESOURCECODE } from '@src/domain/constants'
import ModalAddress from '../shared-modal/modalAddress'
import ModalContact from '../shared-modal/modalContact'
import { loadOptionsVendor } from '../shared-modal/function/loadOption'

import DatePickerInput from '@components/datepicker'
import DateTimePickerInput from '@components/datetimepicker'
import { connectString } from '@src/utility/context/map-object'
import { IFDataPurchaseContractDetail } from '@src/domain/models/IPurchaseContractDetail'
import RateInputGroup from '@components/input/rate-input-group'
import NumericInputCustom from '@components/input/numeric-input'
import { userSubject } from '@src/configs/acl/ability'
import TabAttachFile from '@src/views/shared-modal/component/tabAttachFile'
import SelectTableBox from '@components/select/select-table'
import { columnsSelectTable_AccountNumber, columnsSelectTable_Code_Name, columnsSelectTable_Contract, columnsSelectTable_Key_Label } from '@src/utility/selectTable'
import { usePaymentTerm } from '../catalog/terms-payment/hook'
import { getOptionsCountry, getOptionsTaxDeclarerationObjectHrm, getProductSOnumberCbx, getPurchaseContactPaging } from '../shared-modal/function/getData'
import { useTaxdeclarationobject } from '@src/redux/hrm/hooks/taxdeclarationobject'
import { getOption } from '@src/utility/stores/getOption'
import RefDocumentComponent from '@components/reference-document-2'
import ModalFooterView from '@components/modal-footer-view'
import withReactContent from 'sweetalert2-react-content'
import Swal from 'sweetalert2'
import * as yup from "yup"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { IFDataPurchaseContract } from '@src/domain/models/IPurchaseContract'
import { getFirstDayOfMonth } from '@src/utility/hooks/getFirstDayOfMonth'
import { getLastDayOfMonth } from '@src/utility/hooks/getLastDayOfMonth'
import { generateUUID } from 'react-table-edit'
import { handleGetListUnitModalEdit } from '../shared-modal/function/anmi'
import { useProduct } from '@src/redux/pim/hook/product'
import { useEmployeeHrm } from '@src/redux/hrm/hooks/employee'
import Avatar from '@components/avatar'
import { defaultColumnsEmployee } from '@src/utility/columns-listbox'
import { DynamicExtensionColumn } from '@esvndev/es-react-dynamic-column'

const MySwal = withReactContent(Swal)
const ModalComponent = () => {
  const { t } = useTranslation()
  const defaultValues: IFDataPurchaseContract = {
    module: 'PO',
    organizationId: getCurrentOrganizationId(),
    type: 1,
    distributionType: 0,
    amountDiscount: 0,
    discountValue: 0,
    amountNoTax: 0,
    amountTax: 0,
    amountTotal: 0,
    amountPaid: 0,
    discountPurchaseAmount: 0,
    amountReturn: 0,
    amountRefund: 0,
    amountRemaing: 0,
    currencyCode: 'VND',
    currencyName: 'VNĐ',
    exchangeRate: 1,
    calculation: '*',
    discountType: 0,
    signDate: new Date(),
    status: 0,
    form: 0,
    isAuto: 1,
    moduleCode: MODULECODE.HD,
    dateFilter: [
      getFirstDayOfMonth(),
      getLastDayOfMonth()
    ],
    effectDate: [],
    refDocument: []
  }

  const formSchema = yup.object().shape({
    code: yup.string().nullable().when([], {
      is: () => getValues('isAuto') === 0, then: yup.string().required(connectString(t, ['requestEnter', 'contractNumber']))
    }),
    parentCode: yup.string().nullable().when([], {
      is: () => getValues('contractTypeCode') === 'PLHD',
      then: yup.string()
        .required(connectString(t, ['requestChoose', 'Original contract number']))
    }),
    vendorId: yup.string().nullable()
      .required(connectString(t, ['requestChoose', 'Vendor']))
      .typeError(connectString(t, ['requestChoose', 'Vendor'])),
    purchaseEmployeeId: yup.string().nullable()
      .required(connectString(t, ['requestChoose', 'buyer']))
      .typeError(connectString(t, ['requestEnter', 'buyer'])),
    signDate: yup.date().nullable()
      .required(connectString(t, ['requestEnter', 'signDate']))
      .typeError(connectString(t, ['requestEnter', 'signDate'])),
    startDate: yup.date().nullable()
      .required(connectString(t, ['requestEnter', 'Start Date']))
      .typeError(connectString(t, ['requestEnter', 'Start Date'])),
    contractTypeId: yup.string().nullable()
      .required(connectString(t, ['requestChoose', 'contractType']))
      .typeError(connectString(t, ['requestChoose', 'contractType'])),
    currencyCode: yup.string().nullable()
      .required(connectString(t, ['requestChoose', 'Currency']))
      .typeError(connectString(t, ['requestChoose', 'Currency']))
      .max(50, connectString(t, ['Currency', "must less than 50 characters"])),
    vendorAddress: yup.string().nullable()
      .max(500, connectString(t, ['Address', "must less than 500 characters"])),
    taxCode: yup.string().nullable()
      .max(50, connectString(t, ['taxCode', "must less than 50 characters"])),
    vendorContactName: yup.string().nullable()
      .max(255, connectString(t, ['Contactname', "must less than 255 characters"])),
    abstractText: yup.string().nullable()
      .max(400, connectString(t, ['AbstractText', "must less than 400 characters"])),
    accountNumber: yup.string().nullable()
      .max(250, connectString(t, ['AccountNumber', "must less than 250 characters"])),
    bankCode: yup.string().nullable()
      .max(250, connectString(t, ['Bank', "must less than 250 characters"])),
    bankBranch: yup.string().nullable()
      .max(250, connectString(t, ['Branch', "must less than 250 characters"])),
    note: yup.string().nullable()
      .max(1000, connectString(t, ['Note', "must less than 1000 characters"]))
  })
  const formSchemaDetail = yup.object().shape({
    unitPrice: yup.number().nullable().min(0.0000001, connectString(t, ['requestEnter', 'UnitPrice'])),
    quantity: yup.number().nullable().min(0.0000001, connectString(t, ['requestEnter', 'Quantity']))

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
  } = useForm<IFDataPurchaseContract>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })
  const { addPurchaseContractApi, editPurchaseContractApi } = usePurchaseContract()
  const { getCodeSyntaxPagingApi } = useCodeSyntax()
  const { getObjectByIdApi } = useObject()
  const { getTaxdeclarationobjectPagingApi } = useTaxdeclarationobject()
  const { getListEmployeeApi } = useEmployeeHrm()

  const { getProductPagingCompareApi } = useProduct()

  const [optionProductNameInternal, setOptionProductNameInternal] = useState<any[]>([])
  const [optionCountry, setOptionCountry] = useState<any[]>([])
  const [optionTaxDeclare, setOptionDeclare] = useState<any>([])
  const [optionContact, setOptionContact] = useState<any>([])
  const { getListExchangeRateApi } = useExchangeRate()
  const { getListPaymentTermApi } = usePaymentTerm()
  const [listAddressVendor, setListAddressVendor] = useState<any>([])
  const [optionPaymentTerm, setOptionPaymentTerm] = useState<any[]>([])
  const [optionBank, setOptionBank] = useState<any[]>([])
  const [listContactVendor, setListContactVendor] = useState<any>([])
  const [dataReference, setDataRefe] = useState<any>([])
  const [openModalAddress, setOpenModalAddress] = useState<boolean>(false)
  const [openModalContact, setOpenModalContact] = useState<boolean>(false)
  const [listFile, setListFile] = useState<IFileResponse[]>([])
  const [dataDetail, setDataDetail] = useState<IFDataPurchaseContractDetail[]>([
    {
      rowId: generateUUID(),
      productId: '',
      productCode: '',
      productName: '',
      productCodeNcc: '',
      productNameNcc: '',
      note: "",
      unitRate: 0,
      productUnitRate: 0,
      orderMinimumQuantity: 0,
      orderMaximumQuantity: 0,
      orderMinimumQuantityExchange: 0,
      orderMaximumQuantityExchange: 0,
      contractQuantity: 0,
      mass: 0,
      subQuantity: 0,
      quantity: 0,
      unitPrice: 0,
      unitPriceQd: 0,
      stockQuantity: 0,
      amount: 0,
      amountQd: 0,
      contractDiscountAmountDistribution: 0,
      discountAmountDistribution: 0,
      discountAmountDistributionQd: 0,
      discountPercent: 0,
      discountAmount: 0,
      discountAmountQd: 0,
      totalDiscountAmount: 0,
      totalDiscountAmountQd: 0,
      amountNoTax: 0,
      amountNoTaxQd: 0,
      amountTax: 0,
      amountTaxQd: 0,
      totalAmount: 0,
      totalAmountQd: 0,
      taxRate: 0,
      displayOrder: 0,
      allocationRate: 0,
      quantityRemaining: 0,
      status: 0,
      isDiscount: false,
      boolField1: false
    }
  ])
  const [optionCurrency, setOptionCurrency] = useState<any[]>([])

  const [formDataDynamic, setFormDataDynamic] = useState<any>({})

  const handleDynamicChange = (data: any) => {
    setFormDataDynamic(data)
  }
  // ** Props
  const { windowSize, dataSetHD, setDataSetHD, openModalHD, handleModalHD,
    setDataModal, typeModalHD, tabIndex, setTabIndex, optionEmployee,
    optionContractType, optionVendor, setTypeModalHD
  } = useContext<IContext>(PurchaseContractContext)
  const optionHinhThucMua = getOption({ name: 'HINH_THUC_MUA' })
  const optionContractStatus = getOption({ name: 'TRANG_THAI_HOP_DONG' })
  const optionLoaiPhanbo = getOption({ name: 'LOAI_PHAN_BO_CHI_PHI' })
  const disabled = typeModalHD.modal.value === 'View'
  useEffect(() => {
    if (openModalHD.modal === true) {
      setDataRefe(removeDuplicateArray([
        ...dataSetHD.modal?.purchaseOrders?.map((a: any) => ({ id: a.id, code: a.code })) ?? [],
        ...(dataSetHD.modal?.fromOrder ? JSON.parse(dataSetHD.modal?.fromOrder) : [])
      ]))
    }
  }, [openModalHD.modal])

  const listTotal = {
    list: [
      { value: 'amount', label: 'GoodsMoney' },
      { value: 'amount', label: 'GoodsMoneyQd', isQd: true },
      { value: 'amountDiscount', label: 'TotalDiscount', minus: true },
      { value: 'amountDiscount', label: 'TotalDiscountQd', isQd: true, minus: true },
      { value: 'amountTax', label: 'Total tax' },
      { value: 'amountTax', label: 'Total tax exchange', isQd: true },
      { value: 'amountTotal', label: 'Into money' },
      { value: 'amountTotal', label: 'Into money Qd', isQd: true }
    ],
    indexBorderQd: [6, 10, 12],
    indexBorder: [3, 5, 6]
  }

  useEffect(() => {
    if (optionCurrency && optionCurrency?.length > 0 && !watch("currencyId") && openModalHD.modal) {
      setValue("currencyId", optionCurrency[0].currencyId)
    }
    //default value cho currency
  }, [optionCurrency, openModalHD.modal])

  useEffect(() => {
    if (optionContractType && optionContractType?.length > 0 && !watch("contractTypeId") && (typeModalHD.modal.value === 'Add') && openModalHD.modal) {
      const df = optionContractType?.find((a: any) => a.key === 'MB')
      setValue("contractTypeId", df?.value)
      setValue("contractTypeCode", df?.key)
      setValue("contractTypeName", df?.label)
      setValue('contractType', df?.type)
    }
    if (optionHinhThucMua?.length > 0 && (typeModalHD.modal.value === 'Add' || typeModalHD.modal.value === 'AddPur') && openModalHD.modal) {
      const df1 = optionHinhThucMua?.find((a: any) => a.value === 0)
      setValue("purchaseForm", df1?.value)
    }
    //default value cho contracttype
  }, [optionContractType, openModalHD.modal, optionHinhThucMua])

  useEffect(() => {
    if (optionContractType && optionContractType?.length > 0 && !!watch("contractTypeCode") && openModalHD.modal) {
      const df = optionContractType?.find((a: any) => a.key === watch('contractTypeCode'))
      if (df) {
        setValue('contractType', df?.type)
        setValue('contractTypeCode', df?.key)
        setValue('contractTypeId', df?.value)
        setValue('contractTypeName', df?.label)
      }
      if (typeModalHD.modal.value === 'Appendix') {
        setValue('contractTypeCode', 'PLHD')
        const df = optionContractType?.find((a: any) => a.key === 'PLHD')
        if (df) {
          setValue('contractType', df?.type)
          setValue('contractTypeCode', df?.key)
          setValue('contractTypeId', df?.value)
          setValue('contractTypeName', df?.label)
        }
      }
    }
  }, [optionContractType, watch('contractTypeId'), watch('contractTypeCode'), openModalHD.modal])

  useEffect(() => {
    if (optionCurrency && optionCurrency?.length > 0 && isStringNullOrEmpty(getValues('currencyCode')) && openModalHD.modal) {
      setValue('currencyCode', 'VND')
    }
  }, [optionCurrency, watch('currencyCode'), openModalHD.modal])

  useEffect(() => {
    if ((typeModalHD.modal.value === 'AddPur' || typeModalHD.modal.value === 'Add' || typeModalHD.modal.value === 'Appendix') && openModalHD.modal === true) {
      getCodeSyntaxPagingApi({
        $syntaxCode: MODULECODE.HD,
        $status: 0
      }).unwrap()
        .then((rs: any) => {
          setValue("code", rs?.code)
          clearErrors('code')
        })
        .catch((ex: any) => {
          console.log(ex)
        })
    }
  }, [watch("isAuto"), openModalHD.modal])

  useEffect(() => {
    if (getValues('vendorId') && openModalHD.modal && typeModalHD.modal.value !== 'Appendix') {
      getObjectByIdApi(watch('vendorId')!).unwrap()
        .then((rs: any) => {
          setValue('taxCode', rs?.taxCode)
          setValue('parentCode', '')
          if (rs?.listAddress) {
            setListAddressVendor(rs?.listAddress.filter((x: any) => x.status === 1) ?? [])
            setListContactVendor(rs?.listContact.filter((x: any) => x.status === 1).map((a: any) => ({ ...a, value: a.id, label: a.name })) ?? [])
            const itemBank = rs?.listBank?.map((a: any) => ({ ...a, value: a.accountNumber, label: a.accountNumber, key: a.accountNumber }))
            if (typeModalHD.modal.value === 'Add' || typeModalHD.modal.value === 'AddPur') {
              itemBank?.forEach((x: any) => {
                if (x.default === true) {
                  setValue('accountNumber', x?.accountNumber)
                  setValue('bankId', x?.id)
                  setValue('bankCode', x?.bankCode)
                  setValue('bankName', x?.name)
                  setValue('bankBranch', x?.bankBranch)
                }
              })
            }
            setOptionBank(itemBank)
            const itemAddress = rs?.listAddress.find((a: any) => a.shippingDefault)
            handleChooseAddress(itemAddress)
            const itemContact = rs?.listContact.find((a: any) => a.default)
            handleChooseContact(itemContact)
          }
        })

      getPurchaseContactPaging(t, setOptionContact, watch('vendorId'))
    }
  }, [watch('vendorId')])

  const getListExchangeRate = (currency: string) => {
    getListExchangeRateApi({
      $status: 1,
      $currencyTo: currency
    }).unwrap()
      .then((rs: any) => {
        const newrs = rs?.map((a: any) => ({ ...a, value: a.fromCurrency, key: a.fromCurrency, label: a.fromCurrency, code: a.fromCurrency, name: a.fromCurrencyName }))
        setOptionCurrency(newrs ?? [])
      })
  }

  const handleChooseAddress = (item: any) => {
    if (item) {
      setValue("vendorAddressId", item.id)
      setValue('vendorAddress', renderAddress([item.address, item.ward, item.district, item.province, item.country]))
    } else {
      setValue("vendorAddressId", undefined)
      setValue('vendorAddress', undefined)
    }
  }

  const handleChooseContact = (item: any) => {
    if (item) {
      setValue("vendorContactId", item.id)
      setValue('vendorContactName', item.name)
    } else {
      setValue("vendorContactId", undefined)
      setValue('vendorContactName', undefined)
    }
  }

  const getExchangeRate = (code: string) => {
    getListExchangeRateApi({ $currency: code, $currencyTo: "VND" })
      .unwrap()
      .then((rs: any) => {
        if (rs?.length > 0) {
          setValue('exchangeRate', rs[0]?.rate ?? 1)
          setValue('calculation', rs[0]?.calculation)
        }
      })
      .catch(() => {
        notificationError(t('getDataError'))
      })
  }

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

  useEffect(() => {
    if ((typeModalHD.modal?.value === 'AddPur' || typeModalHD.modal.value === 'Add' || typeModalHD.modal?.value === 'Appendix') && openModalHD.modal === true) {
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
                  setValue("purchaseEmployeeId", a?.value ?? undefined)
                  setValue('purchaseEmployeeCode', a?.key ?? '')
                  setValue('purchaseEmployeeName', a?.label ?? '')
                })
              }
            }, 100)
          }
        })
    }
  }, [openModalHD, typeModalHD])


  const handleModalOpened = () => {
    if (!isObjEmpty(dataSetHD.modal) && (typeModalHD.modal.value === 'Appendix' || typeModalHD.modal.value === 'Edit' || typeModalHD.modal.value === 'View' || typeModalHD.modal.value === 'AddPur')) {
      setTimeout(() => {
        Object.entries(dataSetHD.modal).forEach(
          ([name, value]: any) => {
            if (name !== 'purchaseContractDetail' && name !== 'fromOrder' && name !== null) {
              if (typeModalHD.modal.value === 'Appendix') {
                if (name !== 'id' && name !== 'code' && name !== 'type' && name !== 'parentId' && name !== 'parentCode' && name !== 'signDate' && name !== 'startDate' && name !== 'endDate') {
                  setValue(name, value)
                }
                if (name === 'id') {
                  setValue('parentId', value)
                  setValue('type', 2)
                }
                if (name === 'code') {
                  setValue('parentCode', value)
                }
                if (name === 'status') {
                  setValue('status', 0)
                }
              } else {
                setValue(name, value)
                if (name.includes("Date") || name.includes("date")) {
                  setValue(name, checkNull(value) ? new Date(value) : undefined)
                }
              }
            } else if (name === 'purchaseContractDetail') {
              const checkdouble = value.filter((x: any) => !!x.id).filter((a: any, i: any) => value.findIndex((s: any) => a.purchaseOrderCode === s.purchaseOrderCode) === i)
              const refDocument: any[] = checkdouble.map((x: any) => ({ refId: x?.purchaseOrderId, refCode: x?.purchaseOrderCode, refResourceCode: RESOURCECODE.PO })).filter((x: any) => x.refId)
              if (typeModalHD.modal.value === 'Appendix') {
                refDocument.push({ refId: dataSetHD.modal?.id, refCode: dataSetHD.modal?.code, refResourceCode: RESOURCECODE.PC })
              } else if (!!dataSetHD.modal?.parentId) {
                refDocument.push({ refId: dataSetHD.modal?.parentId, refCode: dataSetHD.modal?.parentCode, refResourceCode: RESOURCECODE.PC })
              }
              value?.forEach((x: any) => {
                if (!isStringNullOrEmpty(x?.purchaseRequestId)) {
                  refDocument.push({ refId: x?.purchaseRequestId, refCode: x?.purchaseRequestCode, refResourceCode: RESOURCECODE.PurchaseRequest })
                }
              })
              const soIds = value.map((a: any) => a.soId)
              getProductSOnumberCbx({
                setOption: setOptionProductNameInternal,
                soId: soIds
              })

              setValue('refDocument', removeDuplicateArray(refDocument))
              const newValue = value?.map((a: any) => {
                return ({
                  ...a,
                  rowId: a.id,
                  boolField1: a.boolField1 === null || a.boolField1 === undefined ? false : a.boolField1,
                  fieldId: a.id
                })
              })
              handleGetListUnitModalEdit({
                getProductPagingCompareApi,
                list: newValue ?? [],
                setDetail: (s: any) => {
                  setValue('ListDetail', [...s])
                  setDataDetail([...s])
                },
                detail: newValue
              })
            }
            if (name === 'fromOrder') {
              if (!isNullOrUndefined(value)) {
                setValue('fromOrder', JSON.parse(value))
              }
            }
          }
        )
      }, 200)
      setListFile(dataSetHD.modal.files || [])
    } else {
      setValue('addressCombination', undefined)
    }
    //Xuất xứ
    getOptionsCountry(setOptionCountry, t)
    //Điều khoản thanh toán
    getListPaymentTermApi({ $status: 1, $organizationId: getCurrentOrganizationId() })
      .unwrap()
      .then((rs: any) => {
        setOptionPaymentTerm(rs ?? [])
      })
      .catch(() => notificationError(t('getDataError')))
    //Đối tượng kê khai thuế
    getOptionsTaxDeclarerationObjectHrm({
      api: getTaxdeclarationobjectPagingApi,
      setOption: setOptionDeclare,
      t,
      filter: `organizationId==${getCurrentOrganizationId()};and$status==1;or`,
      order: 'createdDate;desc'
    })
    getPurchaseContactPaging(t, setOptionContact, dataSetHD.modal?.vendorId)

    //tiền tệ
    getListExchangeRate('VND')
  }
  useEffect(() => {
    if (openModalHD.modal && optionVendor && optionVendor.length > 0) {
      if (!isNullOrUndefined(dataSetHD.modal?.vendorCode) && !(optionVendor.some((a: any) => a.code === dataSetHD.modal?.vendorCode))) {
        optionVendor.unshift({
          value: dataSetHD.modal?.vendorId,
          label: `${dataSetHD.modal?.vendorCode} ${dataSetHD.modal?.vendorName}`,
          key: dataSetHD.modal?.vendorCode,
          id: dataSetHD.modal?.vendorId,
          code: dataSetHD.modal?.vendorCode,
          name: dataSetHD.modal?.vendorName
        })
      }
    }
  }, [optionVendor, openModalHD.modal])

  const handleClear = () => {
    clearErrors()
    reset()
    setDataModal((old: any) => ({ ...old, tableDetail: [], delTableDetail: [], tableRelated: [], delTableRelated: [], tableInvoice: [], delTableInvoice: [], tablePayment: [], delTablePayment: [], tableAtt: [], delTableAtt: [] }))
    setDataSetHD((old: any) => ({ ...old, modal: {} }))
    setDataRefe([])
    setTabIndex(0)
    setListFile([])
    setDataDetail([])
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModalHD('modal')
  }

  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    handleClear()
    // handleCancel()
  }
  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    if (typeModalHD.modal.value !== 'View') {
      if (typeModalHD.modal.value === 'Edit' || typeModalHD.modal.value === 'AddPur' || typeModalHD.modal.value === 'Add' || typeModalHD.modal.value === 'Appendix') {
        return (
          <Fragment>
            {typeModalHD.modal.value !== 'View' && <>
              {/* <Button color='primary' className='add-todo-item me-1 '  
                onClick={ handleSubmitData(0) } >{t('Save and Add new')} </Button> */}
              <Button color='primary' className='add-todo-item me-1'
                onClick={handleSubmitData(1)}> {t('Save and Close')} </Button>
            </>}
            <Button color='secondary' onClick={handleCancel} outline>
              {t('Close')}
            </Button>
          </Fragment>
        )
      } else {
        return (
          <Fragment>
            <Button color='secondary' onClick={handleModalClosed} outline>
              {t('Close')}
            </Button>
          </Fragment>
        )
      }
    } else {
      return (
        <Fragment>
          <ModalFooterView
            createdDate={dataSetHD.modal?.createdDate}
            updatedDate={dataSetHD.modal?.updatedDate}
            createdByName={dataSetHD.modal?.createdByName}
            updatedByName={dataSetHD.modal?.updatedByName}
            handleModal={handleCancel}
            data={dataSetHD.modal}
          />
        </Fragment>
      )
    }
  }

  const valueCalculation = async (
    item: IFDataPurchaseContractDetail,
    column?: string[]
  ) => {
    const quantity = item.quantity ?? 0
    const unitPrice = item.unitPrice ?? 0
    const mass = item.mass ?? 0
    const unitRate = item.unitRate ?? 0
    const taxRate = item.taxRate ?? 0
    const discountDist = item.discountAmountDistribution ?? 0

    // 1. Tính thành tiền chưa chiết khấu
    const baseQuantity = mass > 0 ? mass : quantity
    item.amount = baseQuantity * unitPrice
    item.amountQd = getExchange(item.amount)

    // 2. Tính số lượng quy đổi
    item.subQuantity = (quantity * unitRate)

    // 3. Tính chiết khấu
    if (column?.includes('discountAmount')) {
      if ((item.discountAmount ?? 0) > item.amount) {
        item.discountAmount = item.amount
        item.discountPercent = 100
      } else {
        item.discountPercent = (item.discountAmount ?? 0) / item.amount * 100
      }
    } else {
      if ((item.discountPercent ?? 0) > 0) {
        item.discountAmount = item.amount * (item.discountPercent ?? 0) / 100
        item.discountAmountQd = item.amountQd * (item.discountPercent ?? 0) / 100
      } else {
        item.discountAmount = 0
        item.discountAmountQd = 0
      }
    }

    // 4. Tổng chiết khấu
    item.totalDiscountAmount = (item.discountAmount ?? 0) + discountDist
    item.totalDiscountAmountQd = getExchange(item.totalDiscountAmount)

    // 5. Thành tiền chưa thuế
    item.amountNoTax = item.amount - item.totalDiscountAmount
    item.amountNoTaxQd = getExchange(item.amountNoTax)

    // 6. Tiền thuế
    item.amountTax = item.amountNoTax * (taxRate / 100)
    item.amountTaxQd = getExchange(item.amountTax)

    // 7. Tổng tiền có thuế
    item.totalAmount = item.amountNoTax + item.amountTax
    item.totalAmountQd = getExchange(item.totalAmount)
  }
  const handleSubmitData = (typeSubmit: number) => {
    return handleSubmit((data) => onSubmit(data, typeSubmit))
  }
  const onSubmit = (data: any, typeSubmit: number) => {
    const isAppendixContract = watch('contractTypeName') === 'Phụ lục hợp đồng'

    if (!isAppendixContract && dataDetail.filter((x: any) => !!x?.productCode).length === 0 && watch('contractType') !== 1) {
      messageBoxError(t, connectString(t, ['ContractDetail', 'blank']))
      return
    }
    for (let i: number = 0; i < dataDetail.length; i++) {
      const rowIndex = i + 1
      const row: IFDataPurchaseContractDetail = dataDetail[i]
      if (row.productId === '' || isNullOrUndefined(row.productId)) {
        messageBoxError(t, connectString(t, ['Row', rowIndex.toString(), ': ', 'requestEnter', 'Product']))
        return
      } else if (row.unitCode === '' || isNullOrUndefined(row.unitCode)) {
        messageBoxError(t, connectString(t, ['Row', rowIndex.toString(), ': ', 'requestEnter', 'unit']))
        return
      } else if (row.quantity === 0 || isNullOrUndefined(row.quantity)) {
        messageBoxError(t, connectString(t, ['Row', rowIndex.toString(), ': ', 'requestEnter', 'Quantity']))
        return
      } else if (row.unitPrice === 0 || isNullOrUndefined(row.unitPrice)) {
        messageBoxError(t, connectString(t, ['Row', rowIndex.toString(), ': ', 'requestEnter', 'UnitPrice']))
        return
      }
    }

    const _data = { ...data }
    const obj = {
      ..._data,
      ...(formDataDynamic ?? {}),
      fromOrder: JSON.stringify(data.fromOrder),
      startDate: convertToLocalDate(_data.startDate),
      endDate: convertToLocalDate(_data.endDate),
      files: listFile,
      ListDetail: dataDetail?.map((d: any) => ({
        ...d,
        file: d.file ? JSON.stringify(d.file) : null
      }))
    }

    if (typeModalHD.modal.value === 'Edit') {
      editPurchaseContractApi(obj)
        .unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            if (typeSubmit === 0) {
              handleModalClosed()
              setTypeModalHD((old: any) => ({ ...old, modal: { value: 'Add' } }))
            } else {
              handleModalClosed()
              handleModalHD('modal')
            }
            notificationSuccess(t('editSuccess'))
          } else {
            for (let i = 0; i < rs.errors.length; i++) {
              setError(
                rs.errors[i].propertyName.toLowerCase(),
                { type: 'custom', message: rs.errors[i].errorMessage?.split(' ').reduce((accumulator: string, currentValue: any) => `${accumulator} ${t(currentValue)}`, '') }
              )
            }
          }
        })
    }
    if (typeModalHD.modal.value === 'AddPur' || typeModalHD.modal.value === 'Add' || typeModalHD.modal.value === 'Appendix') {
      addPurchaseContractApi(obj)
        .unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            if (typeSubmit === 0) {
              handleModalClosed()
            } else {
              handleModalClosed()
              handleModalHD('modal')
            }
            notificationSuccess(t('addSuccess'))
          } else {
            for (let i = 0; i < rs.errors.length; i++) {
              setError(
                rs.errors[i].propertyName.toLowerCase(),
                { type: 'custom', message: rs.errors[i].errorMessage?.split(' ').reduce((accumulator: string, currentValue: any) => `${accumulator} ${t(currentValue)}`, '') }
              )
            }
          }
        })
    }
  }
  useEffect(() => {
    const defaultContract = listContactVendor.find((x: any) => x.default === true)

    if (defaultContract) {
      setValue('representedSaleId', defaultContract.id)
      setValue('representedSale', defaultContract.name)
    }
  }, [listContactVendor])
  const headerText = [
    { text: `${`${t("commoditiesServices")} (${dataDetail?.length ?? 0}`})` },
    { text: t("contractTerm") },
    { text: `${`${t("File attached")} (${listFile?.length ?? 0}`})` }
  ]
  const exchangeRate = (watch('exchangeRate') ?? 1)
  const calculation = watch('calculation')
  const getExchange = (value?: any) => {
    return calculateExchange(value, calculation, exchangeRate)
  }

  return (
    <div>
      {openModalHD.sidebarPO && <SidebarPO
        control={control}
        setValue={setValue}
        watch={watch}
        getValues={getValues}
        dataRefe={dataReference}
        setDataRefe={setDataRefe}
        setDataDetail={setDataDetail}
        optionVendor={optionVendor ?? []}
        optionCurrency={optionCurrency ?? []}
        optionTaxDeclare={optionTaxDeclare ?? []}
        optionHinhThucMua={optionHinhThucMua ?? []}
        valueCalculation={valueCalculation}
      />}
      <ModalAddress
        list={listAddressVendor}
        watch={watch}
        getValues={getValues}
        handleCheck={handleChooseAddress}
        openModal={openModalAddress}
        handleClose={() => { setOpenModalAddress(!openModalAddress) }}
        windowSize={windowSize}
      />
      <ModalContact
        list={listContactVendor}
        watch={watch}
        getValues={getValues}
        handleCheck={handleChooseContact}
        openModal={openModalContact}
        handleClose={() => { setOpenModalContact(!openModalContact) }}
        windowSize={windowSize}
      />
      <Modal
        isOpen={openModalHD.modal}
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
        >
          <ModalHeader typeModal={typeModalHD.modal.value} handleModal={handleCancel} title='purchaseContract' stageId={`${userSubject.PurchaseContract}_${"PurchaseContract"}`} />
          <Scrollbars
            autoHide
            autoHeight
            autoHeightMax={windowSize.innerHeight - 180}>
            <ModalBody>
              <Row className='mb-2'>
                {typeModalHD.modal.value === 'Add' && <Col lg={3} md={3} xs={12}>
                  <div className='d-flex align-items-center input-group'>
                    <TextInputGroup
                      control={control}
                      name=''
                      label={t('')}
                      isLabel={false}
                      placeholder={t('Create by purchase order')}
                      labelSize='label-medium w-100'
                      iconGroup={<Icon.Settings fontSize={17} />}
                      handleGroupClick={() => handleModalHD('sidebarPO')}
                    />
                  </div>
                </Col>}
                {/* {(typeModalHD.modal.value === 'Appendix' || watch('type') === 2) && <Col lg={3} md={3} xs={12}>
                  <TextInput
                    control={control}
                    name='parentCode'
                    label={t('Original contract number')}
                    required={false}
                    labelSize='label-medium'
                    disabled={true}
                    errors={errors.parentCode}
                  />
                </Col>} */}
              </Row>
              <section>
                <Row className="m-0 gy-50">
                  <Col lg={6} md={12} xs={12} id='col-left' className="mb-1 p-0">
                    <div className="box form-box__border d-flex flex-column p-2 h-100">
                      <h5 className="m-0 form-box__border--title">{t('generalInformation')}</h5>
                      <Row className='gy-1'>
                        <Col lg={12} md={12} xs={12}>
                          <SelectTableBox
                            control={control}
                            name={"vendorId"}
                            label={t("Vendor")}
                            loadOptions={(a: any, b: any) => loadOptionsVendor(a, b)}
                            required={true}
                            labelSize='label-medium'
                            columns={columnsSelectTable_Code_Name}
                            options={optionVendor ?? []}
                            defaultValue={watch('vendorId') ? { value: watch('vendorId'), label: `${watch('vendorCode')} - ${watch('vendorName')}` } : undefined}
                            placeholder={t('')}
                            callback={(val: any) => {
                              setValue('taxCode', val?.taxCode)
                              setValue('vendorName', val?.name)
                              setValue('vendorCode', val?.code)
                            }}
                            isClearable={true}
                            disabled={disabled || typeModalHD.modal.value === 'Appendix'}
                            errors={errors.vendorId}
                          />
                        </Col>
                        <Col md={12} xs={12}>
                          <TextInputGroup
                            control={control}
                            name='vendorAddress'
                            label={t('Address')}
                            required={false}
                            readOnly={true}
                            labelSize='label-medium'
                            iconGroup={<Icon.RefreshCw fontSize={14} />}
                            handleGroupClick={() => {
                              if (!isNullOrUndefined(getValues('vendorCode')) && !disabled) {
                                setOpenModalAddress(true)
                              }
                            }}
                            disabled={disabled}
                            errors={errors.vendorAddress}
                          />
                        </Col>
                        <Col lg={6} md={6} xs={12}>
                          <TextInput
                            control={control}
                            name='taxCode'
                            label={t('taxCode')}
                            required={false}
                            labelSize='label-medium'
                            disabled={disabled}
                            errors={errors.taxCode}
                          />
                        </Col>
                        <Col lg={6} md={6} xs={12}>
                          <TextInputGroup
                            control={control}
                            name='vendorContactName'
                            label={t('Contactname')}
                            required={false}
                            readOnly={true}
                            labelSize='label-medium'
                            iconGroup={<Icon.RefreshCw fontSize={14} />}
                            handleGroupClick={() => {
                              if (!isNullOrUndefined(getValues('vendorCode')) && !disabled) {
                                setOpenModalContact(true)
                              }
                            }}
                            disabled={disabled}
                            errors={errors.vendorContactName}
                          />
                        </Col>
                        <Col xl={6} md={6} xs={12}>
                          <SelectTableBox
                            control={control}
                            name='currencyCode'
                            label={t('Currency')}
                            columns={columnsSelectTable_Code_Name}
                            labelSize='label-medium'
                            options={optionCurrency}
                            defaultValue={watch('currencyCode') ? { value: watch('currencyCode'), label: `${watch('currencyCode')}` } : undefined}
                            placeholder={t('SelectCurrency')}
                            required
                            callback={(e: any) => {
                              setValue('currencyName', e?.label)
                              if (e?.key === 'VND') {
                                setValue('exchangeRate', 1)
                                setValue('calculation', '*')
                              } else {
                                getExchangeRate(e?.value)
                              }
                            }}
                            disabled={disabled}
                            errors={errors.currencyCode}
                          />
                        </Col>
                        <Col xl={6} md={6} xs={12} className='ps-0'>
                          <RateInputGroup
                            control={control}
                            isLabel={false}
                            name="exchangeRate"
                            label={t("exchangeRate")}
                            placeholder={t('exchangeRate')}
                            required={false}
                            labelSize="label-small "
                            operator={watch('calculation')}
                            originCurrency={'VND'}
                            exchangeCurrency={watch('currencyCode')}
                            disabled={disabled || watch('currencyCode') === 'VND'}
                          />
                        </Col>
                        <Col md={12} xs={12}>
                          <TextInput
                            control={control}
                            name='abstractText'
                            label={t('AbstractText')}
                            labelSize='label-medium'
                            disabled={disabled}
                            errors={errors.abstractText}
                          />
                        </Col>
                        <Col lg={6} md={6} xs={12}>
                          <SelectTableBox
                            control={control}
                            name='paymentTermId'
                            label={t('paymentTerm')}
                            required={false}
                            labelSize='label-medium'
                            options={optionPaymentTerm}
                            defaultValue={watch('paymentTermId') ? { value: watch('paymentTermId'), label: `${watch('paymentTermName')}` } : undefined}
                            isClearable={true}
                            placeholder={t('')}
                            callback={(val: any) => {
                              setValue('paymentTermName', val?.label)
                            }}
                            disabled={disabled}
                            errors={errors.paymentTermId}
                          />
                        </Col>
                        <Col lg={6} md={6} xs={12}>
                          <DatePickerInput
                            control={control}
                            name='deliveryDate'
                            label={t('DeliveryTerm')}
                            labelSize='label-medium'
                            required={false}
                            disabled={disabled}
                            errors={errors.deliveryDate}
                          />
                        </Col>
                        <Col lg={12} md={6} xs={12}>
                          <div className='form-row-inline d-flex label-medium align-items-center'>
                            <div className='text-primary form-input-content text-nowrap' style={{ textOverflow: 'ellipsis', overflow: 'hidden' }}>
                              <RefDocumentComponent data={watch('refDocument') ?? []} currentDocument={watch('id')} labelSize='label-medium' t={t} />
                            </div>
                          </div>
                        </Col>
                        <Col lg={12} md={6} xs={12}>
                          <SelectTableBox
                            control={control}
                            name='accountNumber'
                            label={t('AccountNumber')}
                            required={false}
                            labelSize='label-medium'
                            columns={columnsSelectTable_AccountNumber}
                            options={optionBank}
                            defaultValue={watch('accountNumber') ? { value: watch('accountNumber'), label: `${watch('accountNumber')}` } : undefined}
                            fieldValue='accountNumber'
                            isClearable={true}
                            placeholder={t('')}
                            callback={(val: any) => {
                              setValue('accountNumber', val?.accountNumber)
                              setValue('bankId', val?.id)
                              setValue('bankCode', val?.bankCode)
                              setValue('bankName', val?.name)
                              setValue('bankBranch', val?.bankBranch)
                            }}
                            disabled={disabled}
                            errors={errors.accountNumber}
                          />
                        </Col>
                        <Col lg={12} md={12} xs={12}>
                          <TextInput
                            control={control}
                            name='bankName'
                            label={t('Bank')}
                            required={false}
                            labelSize='label-medium'
                            disabled={true}
                            errors={errors.bankName}
                          />
                        </Col>
                        <Col lg={12} md={12} xs={12}>
                          <TextInput
                            control={control}
                            name='bankBranch'
                            label={t('Branch')}
                            required={false}
                            labelSize='label-medium'
                            disabled={true}
                            errors={errors.bankBranch}
                          />
                        </Col>
                      </Row>
                    </div>
                  </Col>
                  <Col lg={3} md={12} xs={12} className="mb-1 p-0">
                    <div className="box form-box__border d-flex flex-column p-2 bs-0 h-100">
                      <Row className="gy-1">
                        <Col xs={12}>
                          <div className="d-flex">
                            <TextInput
                              control={control}
                              name='code'
                              label={t('contractNumber')}
                              required={true}
                              labelSize='label-medium w-100'
                              readOnly={watch("isAuto") === 1}
                              // placeholder={watch("isAuto") === 1 ? t("AutomaticGeneration") : t('requestNumber')}
                              disabled={disabled || watch("isAuto") === 1 || typeModalHD.modal.value === 'Edit'}
                              errors={errors.code}
                            />
                            <Input
                              className={`ms-50 ${typeModalHD.modal?.value !== 'Add' ? 'd-none' : ''}`}
                              defaultChecked={(watch('isAuto') === 1)}
                              onChange={(e: any) => {
                                setValue('isAuto', e.target.checked ? 1 : 0)
                              }}
                              type='checkbox'
                            />
                          </div>
                        </Col>
                        <Col lg={12} md={12} xs={12}>
                          <SelectTableBox
                            control={control}
                            name='contractTypeId'
                            label={t('contractType')}
                            required={true}
                            labelSize='label-medium'
                            columns={columnsSelectTable_Key_Label}
                            options={optionContractType ?? []}
                            defaultValue={watch('contractTypeId') ? { value: watch('accountNumber'), label: `${watch('contractTypeName')}` } : undefined}
                            placeholder={""}
                            callback={(val: any) => {
                              setValue('contractTypeCode', val?.key)
                              setValue('contractTypeName', val?.label)
                              setValue('contractType', val?.type)
                            }}
                            disabled={disabled}
                            errors={errors.contractTypeId}
                          />
                        </Col>
                        {/* <Col xs={12}>
                          <SelectTableBox
                            control={control}
                            name='objectDeclareTax'
                            label={t('ObjectDeclareTax')}
                            labelSize='label-medium'
                            required
                            options={optionTaxDeclare}
                            defaultValue={watch('objectDeclareTax') ? { value: watch('objectDeclareTax'), label: `${watch('contractTypeName')}` } : undefined}
                            disabled={disabled}
                            errors={errors.objectDeclareTax}
                          />
                        </Col> */}
                        <Col lg={12} md={12} xs={12}>
                          <SelectTableBox
                            control={control}
                            required
                            name='purchaseForm'
                            label={t('Form of purchase')}
                            options={optionHinhThucMua}
                            labelSize='label-medium'
                            disabled={disabled}
                          />
                        </Col>
                        <Col lg={12} md={12} xs={12}>
                          <DatePickerInput
                            control={control}
                            name='signDate'
                            label={t('signDate')}
                            labelSize='label-medium'
                            required={true}
                            disabled={disabled}
                            errors={errors.signDate}
                          />
                        </Col>
                        <Col lg={12} md={12} xs={12}>
                          <DatePickerInput
                            control={control}
                            name='startDate'
                            label={t('Start Date')}
                            labelSize='label-medium'
                            required={true}
                            disabled={disabled}
                            errors={errors.startDate}
                          />
                        </Col>
                        <Col lg={12} md={12} xs={12}>
                          <DatePickerInput
                            control={control}
                            name='endDate'
                            label={t('End Date')}
                            labelSize='label-medium'
                            disabled={disabled}
                            errors={errors.endDate}
                          />
                        </Col>
                        <Col lg={12} md={12} xs={12}>
                          <SelectTableBox
                            control={control}
                            name='status'
                            label={t('Status')}
                            required={true}
                            labelSize='label-medium'
                            options={optionContractStatus}
                            placeholder={t('')}
                            disabled={true}
                            errors={errors.endDate}
                          />
                        </Col>
                        {(watch('contractType') === 3) && <Col lg={12} md={12} xs={12}>
                          <SelectTableBox
                            control={control}
                            name='paymentUnitId'
                            label={t('PaymentUnit')}
                            labelSize='label-medium'
                            options={optionTaxDeclare}
                            defaultValue={watch('paymentUnitId') ? { value: watch('paymentUnitId'), label: `${watch('paymentUnitName')}` } : undefined}
                            placeholder={t('')}
                            callback={(val: any) => {
                              setValue('paymentUnitName', val?.name ?? '')
                            }}
                            disabled={disabled}
                            errors={errors.paymentUnitId}
                          />
                        </Col>}
                        <Col lg={12} md={12} xs={12}>
                          <SelectTableBox
                            control={control}
                            name="purchaseEmployeeId"
                            label={t("buyer")}
                            labelSize="label-medium"
                            columns={defaultColumnsEmployee}
                            options={optionEmployee ?? []}
                            defaultValue={watch('purchaseEmployeeId') ? { value: watch('purchaseEmployeeId'), label: `${watch('purchaseEmployeeName')}` } : undefined}
                            placeholder={t("")}
                            callback={(data: any) => {
                              setValue('purchaseEmployeeName', data?.name)
                              setValue('purchaseEmployeeCode', data?.code)
                            }}
                            labelComponent={(props: any) => {
                              return (
                                <div className="d-flex align-items-center">
                                  <Avatar img={props.image} initials content={props.name ?? ''} contentStyles={{ height: 23, width: 23 }} imgHeight='23' imgWidth='23' />
                                  <span className='ms-50'>{props.key} - {props.name}</span>
                                </div>)
                            }}
                            disabled={disabled}
                            errors={errors.purchaseEmployeeId}
                          />
                        </Col>
                        {(watch('contractTypeCode') === 'PLHD') && <Col lg={12} md={12} xs={12}>
                          <SelectTableBox
                            control={control}
                            name="parentCode"
                            label={t("Original contract number")}
                            errors={errors.parentCode}
                            labelSize="label-medium"
                            required
                            columns={columnsSelectTable_Contract}
                            isClearable={false}
                            options={optionContact ?? []}
                            disabled={typeModalHD.modal?.value !== 'Add'}
                            placeholder={t("")}
                          />
                        </Col>}
                      </Row>
                    </div>
                  </Col>
                  <Col xs={12} md={3} className='ps-0' style={{
                    overflowY: 'hidden',
                    maxHeight: document.getElementById('col-left')?.offsetHeight ?? 0
                  }}>
                    <div className="box form-box__border d-flex flex-column p-0 pb-1 ms-1" style={{ marginBottom: '2px', height: '100%', overflowY: 'scroll' }}>
                      <Row className="m-0">
                        {
                          (watch('exchangeRate') === 1 ? listTotal.list.filter((a: any) => !a.isQd) : listTotal.list)?.map((a: any, i: number) => {
                            const is = watch('exchangeRate') === 1 ? listTotal.indexBorder.includes(i + 1) : listTotal.indexBorderQd.includes(i + 1)
                            return <Col key={i} lg={12} md={12} xs={12} className={`p-0`}>
                              <div style={{
                                borderBottomWidth: is ? '2px' : '1px',
                                borderBottomStyle: is ? 'solid' : 'dotted'
                              }} className={`bb-1 pt-75 pb-75 d-flex justify-content-between align-items-center ${is ? 'ps-1 pe-1' : 'ms-1 me-1'}`}>
                                <span className='text-primary fw-bold' style={{ fontSize: 13 }}>{t(a.label)}</span>
                                <span>{a.minus ? `-` : ''} {numericFormatted({ value: a.isQd ? getExchange(watch(a.value)) : watch(a.value), type: a.isQd ? 'exchangeMoney' : 'overseaMoney', currency: a.isQd ? 'VND' : watch('currencyCode') })}</span>
                              </div>
                            </Col>
                          })
                        }
                      </Row>
                    </div>
                  </Col>
                </Row>
              </section>
              <section>
                <div className='box form-box__border mb-2 mt-1'>
                  <h5 className="m-0 form-box__border--title">{t("ExpandedInformation")}</h5>
                  <Row className='gy-1'>
                    <Col md={4} xs={12}>
                      <SelectTableBox
                        control={control}
                        name="representedPurchaseId"
                        label={t("RepresentativePurchase")}
                        labelSize="label-medium"
                        columns={columnsSelectTable_Key_Label}
                        options={optionEmployee ?? []}
                        defaultValue={watch('representedPurchaseId') ? { value: watch('representedPurchaseId'), label: `${watch('representedPurchase')}` } : undefined}
                        placeholder={t("")}
                        callback={(data: any) => {
                          setValue('representedPurchase', data?.name)
                        }}
                        disabled={disabled}
                        errors={errors.representedPurchaseId}
                      />
                    </Col>
                    <Col md={4} xs={12}>
                      <SelectTableBox
                        control={control}
                        name="representedSaleId"
                        label={t("RepresentativeSale")}
                        labelSize="label-medium"
                        options={listContactVendor}
                        defaultValue={watch('representedSaleId') ? { value: watch('representedSaleId'), label: `${watch('representedSale')}` } : undefined}
                        placeholder={t("")}
                        callback={(data: any) => {
                          setValue('representedSale', data?.name)
                        }}
                        disabled={disabled}
                        errors={errors.representedSaleId}
                      />
                    </Col>
                    <Col lg={4} md={4} xs={12}>
                      <NumericInputCustom
                        control={control}
                        name='decimalField10'
                        label={t('TotalPurchaseCost')}
                        labelSize='label-medium'
                        disabled={disabled}
                        decimalScale={typeDecimal('exchangeMoney')}
                      />
                    </Col>
                    <Col lg={4} md={4} xs={12}>
                      <SelectTableBox
                        control={control}
                        name="textField1"
                        label={t("TypeAllocation")}
                        labelSize="label-medium"
                        options={optionLoaiPhanbo}
                        isClearable={true}
                        placeholder={t("")}
                        disabled={disabled}
                        nameView='employeeContactName'
                      />
                    </Col>
                    <Col xs={12}>
                      <TextInput
                        control={control}
                        name='note'
                        type='textarea'
                        row={1}
                        label={t('Note')}
                        required={false}
                        labelSize='label-medium'
                        disabled={disabled}
                        errors={errors.note}
                      />
                    </Col>
                    <Col lg={4} md={4} xs={12}>
                      <NumericInputCustom
                        control={control}
                        name='valueImplemented'
                        label={t('ValueImplemented')}
                        placeholder=''
                        labelSize={`label-medium ${(watch('isBeforeUsingSoftware') !== true) && 'd-none'}`}
                        decimalScale={typeDecimal('overseaMoney')}
                        disabled={disabled || !watch('isBeforeUsingSoftware')}
                        errors={errors.valueImplemented}
                      />
                    </Col>
                    <Col lg={4} md={4} xs={12}>
                      <NumericInputCustom
                        control={control}
                        name='valuePaid'
                        label={t('ValuePaid')}
                        placeholder=''
                        labelSize={`label-medium ${(watch('isBeforeUsingSoftware') !== true) && 'd-none'}`}
                        decimalScale={typeDecimal('overseaMoney')}
                        disabled={disabled || !watch('isBeforeUsingSoftware')}
                        errors={errors.valuePaid}
                      />
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <CheckboxInput
                        name='isBeforeUsingSoftware'
                        control={control}
                        labelSize='label-medium'
                        label=''
                        text='Is the contract before using the software'
                        callback={(val: boolean) => {
                          if (!val) {
                            setValue('valueImplemented', undefined)
                            setValue('valuePaid', undefined)
                          }
                        }}
                        disabled={disabled}
                      />
                    </Col>
                    {(watch('valueLiquidation') ?? 0) > 0 && <Col lg={12} md={12} xs={12}>
                      <NumericInputCustom
                        control={control}
                        name='valueLiquidation'
                        label={t('valueLiquidationDes')}
                        placeholder=''
                        required={true}
                        labelSize='label-medium'
                        disabled={disabled}
                        errors={errors.valueLiquidation}
                        decimalScale={typeDecimal('overseaMoney')}
                      />
                    </Col>}
                    {(watch('valueLiquidation') ?? 0) > 0 && <Col lg={12} md={12} xs={12}>
                      <DateTimePickerInput
                        control={control}
                        name='liquidationDate'
                        label={t('liquidationDate')}
                        labelSize='label-medium'
                        required={true}
                        disabled={disabled}
                        errors={errors.liquidationDate}
                      />
                    </Col>}
                    {(watch('valueLiquidation') ?? 0) > 0 && <Col lg={12} md={12} xs={12}>
                      <TextInput
                        control={control}
                        name='liquidationReason'
                        type='textarea'
                        label={t('liquidationReason')}
                        required={true}
                        disabled={disabled}
                        errors={errors.liquidationReason}
                        labelSize='label-medium'
                      />
                    </Col>}
                    {watch('status') === 3 && <Col lg={12} md={12} xs={12}>
                      <TextInput
                        control={control}
                        name='approveComment'
                        type='textarea'
                        label={t('Reason for cancellation')}
                        required={true}
                        disabled={disabled}
                        errors={errors.approveComment}
                        labelSize='label-medium'
                      />
                    </Col>}
                  </Row>
                </div>
              </section>

              <DynamicExtensionColumn
                stateId={userSubject.PurchaseContract}
                dataItem={dataSetHD.modal}
                onDataChange={handleDynamicChange}
                windowSize={windowSize}
              />

              <section>
                <div className='box form-box__border mb-2'>
                  <h5 className="m-0 form-box__border--title">{t("Detail")}</h5>
                  <TabComponent overflowMode='Popup'
                    heightAdjustMode='Auto'
                    animation={{ next: { effect: 'None' }, previous: { effect: 'None' } }}
                    selectedItem={tabIndex}
                    selected={(e) => {
                      setTabIndex(e.selectedIndex)
                    }}>
                    <TabItemsDirective>
                      <TabItemDirective header={headerText[0]} />
                      <TabItemDirective header={headerText[1]} />
                      <TabItemDirective header={headerText[2]} />
                    </TabItemsDirective>
                  </TabComponent>

                  <TabContent activeTab={tabIndex} className='modal-tab-content'>
                    <TabPane key={0} tabId={0}>
                      <TabContractDetail
                        watch={watch}
                        setValue={setValue}
                        getValues={getValues}
                        typeModal={typeModalHD.modal.value}
                        control={control}
                        optionCountry={optionCountry}
                        optionProductNameInternal={optionProductNameInternal}
                        setOptionProductNameInternal={setOptionProductNameInternal}
                        errors={errors}
                        data={dataDetail}
                        setData={setDataDetail}
                        dataRefe={dataReference}
                        valueCalculation={valueCalculation}
                        validate={formSchemaDetail}
                      />
                    </TabPane>
                    <TabPane key={1} tabId={1}>
                      <TabTerms
                        control={control}
                        setValue={setValue}
                        errors={errors}
                      />
                    </TabPane>
                    <TabPane key={2} tabId={2}>
                      <TabAttachFile
                        typeModal={typeModalHD.modal.value}
                        listFile={listFile}
                        setListFile={setListFile}
                        editApi={editPurchaseContractApi}
                        userSubject={userSubject.PaymentRequest}
                        id={dataSetHD.modal?.id}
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
    </div>
  )
}
export default ModalComponent