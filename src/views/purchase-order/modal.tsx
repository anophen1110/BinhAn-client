import Avatar from '@components/avatar'
import DatePickerInput from '@components/datepicker'
import { TextInput } from '@components/input'
import TextInputGroup from '@components/input/input-group'
import NumericInputCustom from '@components/input/numeric-input'
import RateInputGroup from "@components/input/rate-input-group"
import ModalFooterView from '@components/modal-footer-view'
import ModalHeader from '@components/modal-header'
import { messageBox, notificationError, notificationSuccess } from '@components/notifications'
import RefDocumentComponent from '@components/reference-document-2'
import SelectTableBox from '@components/select/select-table'
import SelectTableCustom from '@components/select/select-table-createable'
import { yupResolver } from "@hookform/resolvers/yup"
import { userSubject } from '@src/configs/acl/ability'
import { MODULECODE } from '@src/domain/constants'
import { IFileResponse } from '@src/domain/models/IFileResponse'
import { IFDataPOInvoice } from '@src/domain/models/IPOInvoice'
import { IFDataPurchaseOrder, IPurchaseCost, IReceiptGoods } from '@src/domain/models/IPurchaseOrder'
import { IFDataPurchaseOrderDetail } from '@src/domain/models/IPurchaseOrderDetail'
import { useEmployeeHrm } from '@src/redux/hrm/hooks/employee'
import { useProduct } from '@src/redux/pim/hook/product'
import { useTaxCategory } from '@src/redux/pim/hook/taxCategory.tsx'
import { convertDateTimeRangeToString, renderFilter } from '@src/utility/Common'
import { connectString } from '@src/utility/context/map-object'
import { checkNull } from '@src/utility/hooks/checkNull'
import { isNullOrUndefined, isNumberEmptyOrZero, isStringNullOrEmpty } from '@src/utility/hooks/isNullOrUndefined'
import { removeDuplicateArray } from '@src/utility/hooks/removeDuplicateArray'
import { rplNumber } from '@src/utility/hooks/replaceNumberNullOrUndefined'
import { sumValue } from '@src/utility/hooks/sumValue'
import { columnsSelectTable_Code_Name, columnsSelectTable_Contract } from '@src/utility/selectTable'
import { getOption } from '@src/utility/stores/getOption'
import { convertToLocalDate, findItem, generateUUID, getCurrentOrganizationId, isObjEmpty, loginId, numberConvertRate, renderAddress, renderLink, roundExchangeMoney, toLowerCase, typeDecimal } from '@src/utility/Utils'
import TabOrderDetail from "@src/views/purchase-order/components/tabOrderDetail"
import { TabComponent, TabItemDirective, TabItemsDirective } from '@syncfusion/ej2-react-navigations'
import * as Icon from "becoxy-icons"
import { Fragment, useContext, useEffect, useState } from 'react'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useForm } from "react-hook-form"
import { useTranslation } from 'react-i18next'
import { Button, Col, Form, Label, Modal, ModalBody, Row, TabContent, TabPane } from 'reactstrap'
import * as yup from "yup"
import { useExchangeRate } from '../catalog/exchange-rate/hooks'
import { useBusinessindustry } from '../catalog/port/hook'
import { usePurchaseType } from '../catalog/purchase-type/hooks'
import { useShippingMethod } from '../catalog/shipping-method/hooks'
import { useObject } from '../object/hook'
import { usePurchaseContract } from '../purchase-contract/hooks'
import { TabAmount } from '../shared-modal/component/tabAmount'
import TabAttachFilePermission from '../shared-modal/component/tabAttachFilePermission'
import { handleGetListUnitModalEdit } from '../shared-modal/function/anmi'
import { getBusinessindustryPagingData, getDataView, getFopPagingData, getHrFacilityData, getListExchangeRate, getOptionsEmployeeHrm, getOptionsVendor, getSaleOrderDetail, getWarehousePagingData } from '../shared-modal/function/getData'
import { loadOptionsVendor } from '../shared-modal/function/loadOption'
import ModalAddress from '../shared-modal/modalAddress'
import { checkHasWorkflow } from '../workflow/utility/Utils'
import TabPaymentPlan from './components/tabPaymentPlan'
import TabPurchaseCost from './components/tabPurchaseCost'
import TabReceiptGoods from './components/tabReceiptGoods'
import TabTerms from './components/tabTerms'
import { defaultValue, defaultValuePurchaseOrder, funcChangeDataPurchaseRequest, funcGetUnitPriceLastDetailByListId, listTotal } from './function/modal'
import { usePurchaseOrder } from './hooks'
import { IContext, PurchaseOrderContext } from './useContext'
import { DynamicExtensionColumn } from '@esvndev/es-react-dynamic-column'
import TabPaymentTerms from './components/tabPaymentTerms'
import { listView } from '../shared-modal/function/state'
import { useCodeSyntax } from '../system/codesyntax/hooks'
import { mapObjectError2 } from '@src/utility/MapObject'
// import { IFDataRefDocument } from '@src/domain/models/IRefDocument'

const ModalComponent = () => {
  const { t } = useTranslation()
  const { getObjectByIdApi } = useObject()
  const { addPurchaseOrderApi, editPurchaseOrderApi, checkInit } = usePurchaseOrder()
  const { getShippingMethodPagingApi } = useShippingMethod()
  const { getBusinessindustryPagingApi } = useBusinessindustry()
  const { getListPurchaseTypeApi } = usePurchaseType()
  const { getPurchaseContractPagingApi } = usePurchaseContract()
  const { getOptionApi: getTaxApi } = useTaxCategory()
  const { getEmployeePagingApi } = useEmployeeHrm()
  const { getListExchangeRateApi } = useExchangeRate()
  const { getProductPagingCompareApi } = useProduct()
  const { getCodeSyntaxPagingApi } = useCodeSyntax()
  const { openModalPO, dataSetPO, typeModalPO, windowSize, setDataSetPO, handleModalPO, setTypeModalPO,
    dataPurchaseRequest, setDataPurchaseRequest,
    dataExpectedDelivery, setdataExpectedDelivery
  } = useContext<IContext>(PurchaseOrderContext)

  const [defaultValueDetail, setDefaultValueDetail] = useState(defaultValue)
  const [isSelectPurchaseContract, setIsSelectPurchaseContract] = useState(false)
  const [listAddressVendor, setListAddressVendor] = useState<any>([])
  const [dataInvoice, setDataInvoice] = useState<IFDataPOInvoice[]>([])
  const [listFile, setListFile] = useState<IFileResponse[]>([])
  const [optionEmployee, setOptionEmployee] = useState<any[]>([])
  const [optionEmployeeHrm, setOptionEmployeeHrm] = useState<any[]>([])
  const [optionVendor, setOptionVendor] = useState<any[]>([])
  const [optionPurchaseContent, setOptionPurchaseContent] = useState<any[]>([])
  const [optionPurchaseType, setOptionPurchaseType] = useState<any[]>([])
  const [optionWarehouse, setOptionWarehouse] = useState<any[]>([])
  const [optionUnit, setOptionUnit] = useState<any[]>([])
  const [optionCurrency, setOptionCurrency] = useState<any[]>([])
  const [optionContract, setOptionContract] = useState<any[]>([])
  const [optionShippingAddress, setoptionShippingAddress] = useState<any[]>([])
  const [activeTab, setActiveTab] = useState<number>(0)
  const [optionTaxCategory, setOptionTaxCategory] = useState<any[]>([])
  const [optionDeliveryCondition, setOptionDeliveryCondition] = useState<any>([])
  const [optionShippingMethod, setOptionShippingMethod] = useState<any>([])
  const [optionPort, setOptionPort] = useState<any>([])
  const isUpdateDeliveryInformation = typeModalPO.modal.value === 'UpdateDeliveryInformation' || typeModalPO.modal.value === 'UpdatePurchaseCost'
  const isUpdateImportTax = typeModalPO.modal.value === 'UpdateImportTax'
  const isUpdateUnitPrice = typeModalPO.modal.value === 'UpdateUnitPrice'
  const isUpdateMass = typeModalPO.modal.value === 'UpdateMass'
  const isView = !(typeModalPO.modal.value === 'Add' || typeModalPO.modal?.value === 'Duplicate' || typeModalPO.modal.value === 'Edit')
  const diffOrder = window.location.href !== renderLink(userSubject.PurchaseOrder)
  const hasWorkflow = checkHasWorkflow(userSubject.PurchaseOrder)
  const formSchema = yup.object().shape({
    code: yup.string().nullable().when([], {
      is: () => getValues('isAuto') === 0, then: yup.string().required(connectString(t, ['requestEnter', 'requestNumber']))
    }),
    vendorId: yup.string()
      .typeError(connectString(t, ['requestChoose', 'Vendor']))
      .required(connectString(t, ['requestChoose', 'Vendor'])),
    currencyCode: yup.string()
      .typeError(connectString(t, ['requestChoose', 'Currency']))
      .required(connectString(t, ['requestChoose', 'Currency'])),
    purchaseTypeId: yup.string()
      .typeError(connectString(t, ['requestChoose', 'PurchaseType']))
      .required(connectString(t, ['requestChoose', 'PurchaseType'])),
    purchaseEmployeeId: yup.string()
      .typeError(connectString(t, ['requestChoose', 'EmpPurchase']))
      .required(connectString(t, ['requestChoose', 'EmpPurchase'])),
    purchaseDate: yup.date()
      .required(connectString(t, ['requestEnter', 'orderDate']))
      .typeError(connectString(t, ['requestEnter', 'orderDate'])),
    importWarehouseForm: yup.number().required(connectString(t, ['requestChoose', 'ImportWarehouseForm'])).typeError(connectString(t, ['requestChoose', 'ImportWarehouseForm']))
  })
  const {
    control, setValue, watch, handleSubmit, getValues, clearErrors, setError, reset, formState: { errors }
  } = useForm<IFDataPurchaseOrder>({ mode: 'onChange', defaultValues: defaultValuePurchaseOrder, resolver: yupResolver(formSchema) })

  const [formDataDynamic, setFormDataDynamic] = useState<any>({})

  const handleDynamicChange = (data: any) => {
    setFormDataDynamic(data)
  }
  const optionHinhThucMua = getOption({ name: 'HINH_THUC_MUA' })
  const optionStatus = getOption({ name: 'ASG_TRANG_THAI_DUYET_PURCHASEORDER' })
  const optionImportWarehouse = getOption({ name: 'HINH_THUC_NHAP_KHO' })

  const handleChooseAddress = (item: any) => {
    if (item) {
      setValue("vendorAddressId", item.id)
      setValue('vendorAddress', renderAddress([item.address, item.ward, item.province, item.country]))
    } else {
      setValue("vendorAddressId", undefined)
      setValue('vendorAddress', undefined)
    }
  }

  const getExchange = (value: any, calculation: string, exchangeRate: number) => {
    return numberConvertRate(value, calculation, exchangeRate)
  }

  const getPurchaseContract = (a: string, b: any, more: { vendorCode?: string, currencyCode?: string }) => {
    if (isStringNullOrEmpty(more.vendorCode)) {
      return
    }
    const querySelect: any[] = []
    querySelect.unshift({ key: 'vendorCode', value: more.vendorCode, ope: '==', predicate: ';' })
    querySelect.unshift({ key: 'contractTypeCode', value: 'HDNT', ope: '==', predicate: ';' })
    querySelect.unshift({ key: 'organizationId', value: getCurrentOrganizationId(), ope: '==', predicate: ';' })
    // querySelect.unshift({ key: 'currencyCode', value: getValues('currencyCode'), ope: '==', predicate: ';' })
    // querySelect.unshift({ key: 'IsCreatedByPurchaseOrder', value: true, ope: '!=', predicate: ';' })
    querySelect.unshift({ key: 'status', value: 2, ope: '<', predicate: ';' })
    // querySelect.unshift({ key: 'validityStatus', value: 1, ope: '==', predicate: ';' })
    querySelect.unshift({ key: 'startDate', value: convertDateTimeRangeToString(getValues('purchaseDate'), '<='), ope: '<=', predicate: ';' })
    querySelect.unshift({ key: 'startDate', value: null, ope: '==', predicate: ';' })
    querySelect.unshift({ key: 'endDate', value: convertDateTimeRangeToString(getValues('purchaseDate'), '>='), ope: '>=', predicate: ';' })
    querySelect.unshift({ key: 'endDate', value: null, ope: '==', predicate: ';' })
    // querySelect.unshift({ key: 'ContractTypeId', value: '6c57cb76-5637-4f3d-bfac-1feed8498532', ope: '!=', predicate: ';' })
    // if (isNullOrUndefined(getValues('dateFilter'))) {
    //   querySelect.filter((a: any) => a.key !== 'signDate')
    // } else {
    //   querySelect.unshift({ key: 'signDate', value: convertDateTimeRangeToString(getValues('dateFilter')?.[0], '>='), ope: '>=', predicate: ';' })
    //   querySelect.unshift({ key: 'signDate', value: convertDateTimeRangeToString(getValues('dateFilter')?.[1], '<='), ope: '<=', predicate: ';' })
    // }

    const str = renderFilter([], querySelect, ['startDate', 'endDate'], [])
    getPurchaseContractPagingApi({
      Filter: str,
      Order: 'createdDate;desc',
      PageNumber: 1,
      PageSize: 100,
      Keyword: a,
      GetToUse: true
    })
      .unwrap()
      .then((rs: any) => {
        setTimeout(() => {
          b(rs.items?.map((x: any, i: number) => ({ ...x, index: i })))
        }, 100)
      })
      .catch(() => {
      })
  }

  let timeOut: any
  const loadOptionContract = (a: any, callback: any) => {
    clearTimeout(timeOut)
    timeOut = setTimeout(() => {
      getPurchaseContract(a, callback, { currencyCode: getValues('currencyCode'), vendorCode: getValues('vendorCode') })
    }, 500)
  }
  // const on_setPurchaseCost = () => {
  //   if (timeOut) {
  //     clearTimeout(timeOut)
  //   }
  //   timeOut = setTimeout(() => {
  //     setPurchaseCost({
  //       data: getValues('details'),
  //       getValues,
  //       setData: (d: any[]) => setValue('details', d)
  //     })
  //   }, 500)
  // }

  const setExchange = (item: any, calculation: any, exchangeRate: any) => {
    item.unitPriceQd = roundExchangeMoney(getExchange(item.unitPrice, calculation, exchangeRate))
    item.amountQd = roundExchangeMoney(getExchange(item.amount, calculation, exchangeRate))
    item.amountNoTaxQd = roundExchangeMoney(getExchange(item.amountNoTax, calculation, exchangeRate))
    item.amountTaxQd = roundExchangeMoney(getExchange(item.amountTax, calculation, exchangeRate))
    item.discountAmountQd = roundExchangeMoney(getExchange(item.discountAmount, calculation, exchangeRate))
    item.discountAmountDistributionQd = roundExchangeMoney(getExchange(item.discountAmountDistribution, calculation, exchangeRate))
    item.totalDiscountAmountQd = roundExchangeMoney(getExchange(item.totalDiscountAmount, calculation, exchangeRate))
    item.totalAmountQd = roundExchangeMoney(getExchange(item.totalAmount, calculation, exchangeRate))
  }
  //#region Handle Modal Opened
  const handleModalOpened = () => {
    if (!isObjEmpty(dataSetPO.modal)) {
      Object.entries(dataSetPO.modal).forEach(
        ([name, value]: any) => {
          if (name !== 'details' && name !== 'paymentInfomation' && name !== 'invoices' && name !== 'listPurchaseCost' && name !== 'paymentPlan' && name !== null) {
            setValue(name, value)

            if (name.includes("Date") || name.includes("date")) {
              setValue(name, checkNull(value) ? new Date(value) : undefined)
            }
          } else if (name === 'details') {
            if (value?.length > 0) {
              const renderAsync = async () => {
                funcGetUnitPriceLastDetailByListId({
                  purchaseDate: dataSetPO.modal.purchaseDate ?? defaultValuePurchaseOrder.purchaseDate,
                  listProductId: removeDuplicateArray(value?.map((a: any) => a.productId)).join(','),
                  setOption: (s: any) => {
                    const updatedDetails = value?.map((item: IFDataPurchaseOrderDetail) => {
                      const matched = s?.find(
                        (b: any) => toLowerCase(item.productId) === toLowerCase(b.productId)
                      )
                      const unitPrice = matched?.unitPrice ?? 0

                      item.decimalField9 = unitPrice
                      return item
                    })

                    setValue('details', [...updatedDetails])
                  }
                })

                const newValue = value?.map((item: IFDataPurchaseOrderDetail) => {
                  setExchange(item, dataSetPO.modal.calculation, dataSetPO.modal.exchangeRate)
                  item.fieldId = item.id
                  item.rowId = item.id
                  item.unitNameRequest = JSON.parse(item.textField1 ?? '{}')?.unitName
                  item.quantityRequest = JSON.parse(item.textField1 ?? '{}')?.quantity
                  return (item)
                })
                const listOrderId = newValue.filter((a: any) => !isStringNullOrEmpty(a.soId))?.map((a: any) => a.soId) ?? []
                if (listOrderId.length > 0) {
                  const x = await getSaleOrderDetail({ orderId: listOrderId.join() })
                  setValue('optionSaleOrderProduct', [...x])
                }
                handleGetListUnitModalEdit({
                  getProductPagingCompareApi,
                  list: newValue ?? [],
                  setDetail: (s: any) => {
                    setValue('details', [...s])
                  },
                  detail: newValue
                })
              }
              renderAsync()
              const expectedDelivery = value.reduce((a: any, b: any) => {
                return [...a, ...(b.expectedDelivery?.map((c: any) => ({ ...c, fieldId: c.id })) ?? [])]
              }, [])
              setdataExpectedDelivery(expectedDelivery)

              // const getRef = async () => {
              //   const reff: any = await api.reportApi.getDataStore({
              //     JData: JSON.stringify({
              //       organizationId: getCurrentOrganizationId(),
              //       id: dataSetPO.modal?.id
              //     }),
              //     NameStoreProcedure: '[po].[SP_GET_Reference_PurchaseOrder]'
              //   }).then((rs: any) => {
              //     return rs ?? []
              //   }).catch(() => {
              //     return []
              //   })
              //   const refDocument: IFDataRefDocument[] = []
              //   if (reff.length > 0) {
              //     reff.forEach((po: any) => {
              //       refDocument.push({
              //         refId: po.RefId,
              //         refCode: po.RefCode,
              //         refResourceCode: po.Type,
              //         documentId: po.RefId,
              //         documentCode: po.RefCode,
              //         documentResourceCode: po.Type,
              //         link: po?.Link,
              //         product: po?.Product
              //       })
              //     })
              //   }

              //   setValue('refDocument', refDocument)
              // }
              // getRef()
            }
          } else if (name === 'listPurchaseCost') {
            setValue('listPurchaseCost', value?.map((a: any) => {
              a.amountCostQd = numberConvertRate(a.amountCost, a.calculation, a.exchangeRate, false, typeDecimal('exchangeMoney'))
              a.shippingUnitCode1 = a.shippingUnitCode
              a.serviceProviderCode1 = a.serviceProviderCode
              a.boolField1 = a.boolField1 ?? false
              a.boolField2 = a.boolField2 ?? false
              return a
            }))
          } else if (name === 'paymentInfomation') {
            setValue('refundAmount', sumValue(value.filter((a: any) => a.status === 2 && a.type === 1), 'amount', 0))
            setValue('paidAmount', sumValue(value.filter((a: any) => a.status === 2 && a.type === 2), 'amount', 0))
          } else if (name === 'purchaseDiscount') {
            setValue('purchaseDiscount', sumValue(value?.filter((a: any) => a.status === 2), 'amount', 0))
          } else if (name === 'invoices') {
            setDataInvoice(value?.map((a: any) => ({ ...a, fieldId: a.id })))
          } else if (name === 'paymentPlan') {
            setValue('listPaymentPlan', value?.map((a: any) => ({ ...a, fieldId: a.id, rowId: a.id, amountQd: roundExchangeMoney(numberConvertRate(a.amount, dataSetPO.modal.calculation, dataSetPO.modal.exchangeRate, false)) })))
          }
          if (name === 'fromContractStartDate') {
            if (!isNullOrUndefined(value)) {
              setValue('dateFilter', [new Date(dataSetPO.modal.fromContractStartDate), new Date(dataSetPO.modal.fromContractEndDate)])
            }
          }
        }
      )

      setTimeout(() => {
        setValue('remainingAmount', getValues('amountTotal') - rplNumber(getValues('paidAmount')) - rplNumber(getValues('purchaseDiscount')) - rplNumber(getValues('returnAmount')) + rplNumber(getValues('refundAmount')))
      }, 100)
      setListFile(dataSetPO.modal.files || [])
    }
    if (typeModalPO.modal.value === 'Add' || typeModalPO.modal.value === 'Duplicate') {
      setValue('id', generateUUID())
      setValue('status', 0)
      setValue('receiptStatus', 0)
    }
    if ((typeModalPO.modal.value === 'Add' || typeModalPO.modal.value === 'Duplicate')) {
      getCode()
    }
    getDataObject(dataSetPO?.modal?.vendorId, true)
    getHrFacilityData((dt: any[]) => {
      if (!isStringNullOrEmpty(dataSetPO.modal?.addressShipping) && !dt.some((a: any) => a.value === dataSetPO.modal?.addressShipping)) {
        dt.unshift({ value: dataSetPO.modal?.addressShipping, label: dataSetPO.modal?.addressShipping })
      }
      setoptionShippingAddress(dt)
    })

    //nhân viên


    const emp = (employee: any[]) => {
      setOptionEmployeeHrm(employee)
      if (!isObjEmpty(employee?.[0]) && (typeModalPO.modal.value === 'Add' || typeModalPO.modal.value === 'Duplicate')) {
        setValue("purchaseEmployeeId", employee?.[0]?.id)
        setValue("purchaseEmployeeCode", employee?.[0]?.code)
        setValue("purchaseEmployeeName", employee?.[0]?.name)
      }
    }
    getOptionsVendor({
      setOption: setOptionVendor,
      filterExtends: [{ key: 'isSubcontractor', keyCode: 'isSubcontractor', ope: '!=', predicate: ';', value: true }] // không lấy các ncc là đơn vị gia công
    })

    getOptionsEmployeeHrm({ getEmployeePagingApi, setOption: emp, t, stringFilter: `userId==${loginId};` })
    //loại đơn mua
    getListPurchaseTypeApi({ $status: 1 })
      .unwrap()
      .then((rs: any) => {
        if (rs) {
          setTimeout(() => {
            const newrs = rs?.filter((a: any) => a?.type === 1) ?? []
            setOptionPurchaseType(newrs)
          }, 100)
        }
      })
      .catch(() => notificationError(t('getDataError')))
    //Kho
    getWarehousePagingData(t, setOptionWarehouse)
    //Điều khoản thanh toán
    getDataView({
      setOption: (d: any) => setOptionUnit(d?.map((a: any) => ({ ...a, value: a?.id, label: a?.name, key: a?.code }))),
      viewId: listView.CatalogsUnit,
      filter: [{ key: 'status', keyCode: 'status', ope: '==', predicate: '', value: 1 }],
      pageSize: 500,
      order: 'groupUnitId'
    })
    //tiền tệ
    getListExchangeRate('VND', getListExchangeRateApi, setOptionCurrency)
    //thuế
    if (optionTaxCategory.length === 0) {
      getTaxApi({ $status: 1 }).unwrap()
        .then((rs: any) => {
          const newrs = rs?.map((a: any) => ({ ...a, id: a.value, name: a.label }))
          setOptionTaxCategory(newrs ?? [])
        })
        .catch(() => {
          notificationError(connectString(t, ['getDataError', ':', 'List', 'Tax']))
        })
    }
    //Điều kiện giao hàng
    getBusinessindustryPagingData(
      getBusinessindustryPagingApi,
      t,
      (item: any[]) => {
        setOptionDeliveryCondition(item.filter((a: any) => a.type === 1))
        setOptionPort(item.filter((a: any) => a.type === 3))
        setOptionPurchaseContent(item.filter((a: any) => a.type === 4))
      },
      undefined,
      1
    )

    //hợp đồng
    getFopPagingData(getShippingMethodPagingApi, t, setOptionShippingMethod, 100, 'status==1', 'createdDate;desc')
  }


  useEffect(() => {
    if (openModalPO.modal && !isStringNullOrEmpty(getValues('vendorCode'))) {
      getPurchaseContract('', setOptionContract, { vendorCode: dataSetPO.modal?.vendorCode, currencyCode: dataSetPO.modal?.currencyCode })

    }
  }, [openModalPO.modal, watch('vendorCode')])

  const getCode = () => {
    getCodeSyntaxPagingApi({
      $syntaxCode: MODULECODE.PO,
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

  //#endregion
  useEffect(() => {
    setTimeout(() => {
      if (typeModalPO.modal.value === 'UpdateDeliveryInformation' && watch('purchaseForm') !== 0) {
        setActiveTab(3)
      } else if (typeModalPO.modal.value === 'UpdatePurchaseCost') {
        setActiveTab(4)
      } else if (typeModalPO.modal.value === 'UpdateMass') {
        setActiveTab(0)
      }
    }, 200)
  }, [watch('purchaseForm'), typeModalPO.modal.value])

  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    clearErrors()
    setDataSetPO((old: any) => ({ ...old, modal: {} }))
    setDataInvoice([])
    setActiveTab(0)
    reset()
    setListFile([])
    setdataExpectedDelivery([])
    setIsSelectPurchaseContract(false)
    if (setDataPurchaseRequest) {
      setDataPurchaseRequest({})
    }
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModalPO('modal')
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        {hasWorkflow && !(isView) &&
          <Button
            disabled={checkInit === 1}
            color="primary"
            className="update-btn update-todo-item me-1"
            onClick={() => {
              setValue('isTransferProcess', true)
              setValue('typeSubmit', undefined)
              handleSubmit(onSubmit)()
            }}>
            {t('SaveAndApproval')}
          </Button>
        }
        {typeModalPO.modal?.value !== 'View' && <Fragment>
          <Button
            color='primary'
            name={[userSubject.PurchaseOrder, typeModalPO.modal, 'save'].join('#')}
            disabled={checkInit === 1}
            className='update-btn update-todo-item me-1'
            onClick={() => {
              setValue('typeSubmit', undefined)
              handleSubmit(onSubmit)()
            }}
          >
            {t('SaveAndClose')}
          </Button>
          {!(isUpdateUnitPrice || isUpdateImportTax || isUpdateDeliveryInformation || typeModalPO.modal.value === 'UpdateMass' || diffOrder) && <Button
            color='primary'
            name={[userSubject.PurchaseOrder, typeModalPO.modal, 'save'].join('#')}
            disabled={checkInit === 1}
            className='update-btn update-todo-item me-1'
            onClick={() => {
              setValue('typeSubmit', 'continue')
              handleSubmit(onSubmit)()
            }}
          >
            {t('SaveAndContinue')}
          </Button>}
        </Fragment>}
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  //#region Submit
  const onSubmit = async (data: IFDataPurchaseOrder) => {
    Object.keys(data).forEach((name: string, value: any) => {
      if (value === null) {
        delete data[name as keyof IFDataPurchaseOrder]
      }
    })
    const errors: string[] = []
    if (data.details?.length === 0) {
      errors.push(connectString(t, ['OrderDetail', 'blank']))
    }
    if (sumValue(data.listPaymentPlan, 'amount', 0) > data.amountTotal) {
      errors.push(connectString(t, ['totalAmount', 'payment plan', 'must<=', 'TotalAmountTax']))
    }

    for (let i: number = 0; i < (data.details ?? []).length; i++) {
      const rowIndex = (i + 1).toString()
      const row: IFDataPurchaseOrderDetail = (data.details ?? [])[i]
      if (row.productId === '' || isNullOrUndefined(row.productId)) {
        errors.push(connectString(t, ['Tab', 'OrderDetail', 'Row', rowIndex, ': ', 'requestEnter', 'Product']))
      } else if (row.unitCode === '' || isNullOrUndefined(row.unitCode)) {
        errors.push(connectString(t, ['Tab', 'OrderDetail', 'Row', rowIndex, ': ', 'requestEnter', 'unit']))
      } else if (row.quantity === 0 || isNullOrUndefined(row.quantity)) {
        errors.push(connectString(t, ['Tab', 'OrderDetail', 'Row', rowIndex, ': ', 'requestEnter', 'Quantity']))
      } else if (isNumberEmptyOrZero(row.unitPrice)) {
        errors.push(connectString(t, ['Tab', 'OrderDetail', 'Row', rowIndex, ': ', 'requestEnter', 'UnitPrice']))
      } else if (isStringNullOrEmpty(row.expectedDate)) {
        errors.push(connectString(t, ['Tab', 'OrderDetail', 'Row', rowIndex, ': ', 'requestEnter', 'ReceiveDateExpected']))
      }
    }

    const origin = removeDuplicateArray(data.details.map(a => a.originId).filter(a => !isStringNullOrEmpty(a)))
    if (origin.length > 1) {
      errors.push(connectString(t, ['Tab', 'OrderDetail', 'requestEnterSameOrifin']))
    }
    for (let i: number = 0; i < (data.listPurchaseCost ?? []).length; i++) {
      const rowIndex = (i + 1).toString()
      const row: IPurchaseCost = (data.listPurchaseCost ?? [])[i]
      if (isStringNullOrEmpty(row.costCode)) {
        errors.push(connectString(t, ['Tab', 'Purchase cost', 'Row', rowIndex, ': ', 'requestEnter', 'Cost']))
      } else if (isNumberEmptyOrZero(row.amountCost)) {
        errors.push(connectString(t, ['Tab', 'Purchase cost', 'Row', rowIndex, ': ', 'requestEnter', 'Cost amount']))
      }
    }
    for (let i: number = 0; i < (data.listReceiptGoods ?? []).length; i++) {
      const rowIndex = (i + 1).toString()
      const row: IReceiptGoods = (data.listReceiptGoods ?? [])[i]
      if (isStringNullOrEmpty(row.code)) {
        errors.push(connectString(t, ['Tab', 'deliveryInformation', 'Row', rowIndex, ': ', 'requestEnter', 'DeclarationNumber']))
      }
    }

    if (errors.length > 0) {
      mapObjectError2(errors.join('\n'), t) // show 1 lần, full lỗi
      return
    }

    const expected = data.details.map((a: any) => {
      if (!isNullOrUndefined(a.expectedDate) && !dataExpectedDelivery?.some((b: any) => b.purchaseProductId === a.rowId)) {
        return {
          purchaseProductId: a.rowId,
          quantityExpected: a.quantity,
          expectedDate: a.expectedDate
        }
      }
      return false
    }).filter(a => a !== false)
    const details = data.details?.map((a: any) => {
      if (data.purchaseForm === 0) {
        a.taxImport = undefined
      }
      a.expectedDate = convertToLocalDate(a.expectedDate)
      a.requestDate = convertToLocalDate(a.requestDate)
      a.file = a.file ? JSON.stringify(a.file) : null
      a.fieldId = a.rowId
      a.decimalField5 = a.quantity
      return a
    })
    const purchaseCost = data.listPurchaseCost?.map(a => {
      a.invoiceDate = convertToLocalDate(a.invoiceDate)
      return a
    })

    const obj: IFDataPurchaseOrder = {
      ...data,
      ...(formDataDynamic ?? {}),
      organizationId: getCurrentOrganizationId(),
      intField1: data.intField1 ?? 0, // Trạgn thái kiểm tra
      intField2: data.intField2 ?? 0, // trạng thái yêu cầu sản xuất
      hasWorkflow,
      currencyId: optionCurrency.find((c: any) => c.value === data.currencyCode).id,
      currencyName: optionCurrency.find((c: any) => c.value === data.currencyCode).name,
      moduleCode: MODULECODE.PO,
      purchaseDate: convertToLocalDate(data.purchaseDate) ?? data.purchaseDate,
      expectedDate: convertToLocalDate(data.expectedDate),
      deliveryDate: convertToLocalDate(data.deliveryDate),
      updatedDate: convertToLocalDate(new Date()),
      createdDate: convertToLocalDate(new Date()),
      totalAmount: sumValue(details ?? [], 'totalAmount', 0),
      ListOrderInvoice: dataInvoice?.map((a: any) => ({
        ...a,
        date: convertToLocalDate(a.date)
      })),
      details,
      listPurchaseCost: purchaseCost,
      listReceiptGoods: data.listReceiptGoods,
      files: listFile,
      listExpectedDelivery: [...(dataExpectedDelivery ?? []), ...(expected ?? [])]?.map((a: any) => ({
        ...a,
        expectedDate: convertToLocalDate(a.expectedDate)
      })),
      listPaymentPlan: data.listPaymentPlan?.map((a: any) => ({
        ...a,
        date: convertToLocalDate(a.date)
      }))
    }

    if (data.importWarehouseForm !== 2) {
      obj.invoiceNumber = undefined
      obj.invoiceDate = undefined
    }
    if (typeModalPO.modal?.value !== 'Add' && typeModalPO.modal?.value !== 'Duplicate') {
      editPurchaseOrderApi(obj)
        .unwrap()
        .then((rs: any) => {

          if (isNullOrUndefined(rs.errors) || rs.errors.length === 0) {
            if (data.typeSubmit !== 'continue') {
              handleCancel()
            }
            notificationSuccess(t('editSuccess'))
          } else {
            let errStr: string = ''
            for (let i = 0; i < rs.errors.length; i++) {
              const err = rs.errors[i]
              if (isStringNullOrEmpty(err?.propertyName)) {
                errStr = errStr + err?.errorMessage
              }
              setError(
                err.propertyName.toLowerCase(),
                { type: 'custom', message: t(err.errorMessage) }
              )
            }
            if (errStr !== '') {
              messageBox({
                t,
                message: errStr,
                showConfirm: false,
                textCancel: t('Close'),
                icon: 'error'
              })
            }
          }
        })
    }
    if (typeModalPO.modal?.value === 'Add' || typeModalPO.modal?.value === 'Duplicate') {
      addPurchaseOrderApi(obj)
        .unwrap()
        .then((rs: any) => {
          if (rs?.errorMessage) {
            notificationError(connectString(t, rs.errorMessage.split('/')))
          } else {
            if (rs.errors.length === 0) {
              if (data.typeSubmit !== 'continue') {
                handleCancel()
              } else {
                if (setTypeModalPO) {
                  setTypeModalPO((old: any) => ({ ...old, modal: { value: 'Edit' } }))
                }
              }
              notificationSuccess(t('addSuccess'))
            } else {
              if (rs?.errors?.some((a: any) => a?.propertyName === 'Code')) {
                setError(
                  'code',
                  { type: 'custom', message: t('Code already exists') }
                )
                messageBox({
                  t,
                  handle: () => { getCode() },
                  icon: 'error',
                  message: t('The ticket number has been duplicated. Confirm to receive new vote number'),
                  showConfirm: true,
                  textConfirm: t('Confirm')
                })
                return
              }
              let errStr: string = ''
              for (let i = 0; i < rs.errors.length; i++) {
                const err = rs.errors[i]
                if (isStringNullOrEmpty(err?.propertyName)) {
                  errStr = errStr + err?.errorMessage
                }
                setError(
                  err.propertyName.toLowerCase(),
                  { type: 'custom', message: t(err.errorMessage) }
                )
              }
              if (errStr !== '') {
                messageBox({
                  t,
                  message: errStr,
                  showConfirm: false,
                  textCancel: t('Close'),
                  icon: 'error'
                })
              }
            }
          }
        })
    }
  }
  //#endregion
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
    if (!isObjEmpty(dataPurchaseRequest)) {
      funcChangeDataPurchaseRequest(dataPurchaseRequest, setValue, getObjectByIdApi, getProductPagingCompareApi)
    }
  }, [dataPurchaseRequest])

  useEffect(() => {
    if (getValues('contractId') && getValues('contractId') !== '') {
      setIsSelectPurchaseContract(true)
    } else {
      setIsSelectPurchaseContract(false)
    }
  }, [watch('contractId')])

  const getDataObject = (_: any, isNotChange?: boolean) => {
    if (!isStringNullOrEmpty(_)) {
      getObjectByIdApi(_ ?? '').unwrap()
        .then((rs: any) => {
          if (rs?.listAddress) {
            setListAddressVendor(rs?.listAddress ?? [])
            if (isNotChange === true) {
              const item = rs?.listAddress.find((a: any) => a.shippingDefault)
              handleChooseAddress(item)
            }
            if (typeModalPO.modal?.value === 'Add' || typeModalPO.modal?.value === 'Duplicate') {
              setValue('paymentTermId', rs?.paymentTermId)
              setValue('paymentTermName', rs?.paymentTermName)
              setValue('deliveryCondition', rs?.deliveryConditionId)
            }
          }
          if (rs?.listContact) {
            setOptionEmployee(rs?.listContact)
          }
        }
        )
    }
  }
  useEffect(() => {
    const vendor = getValues('vendorCode')
    if (isNullOrUndefined(vendor) || vendor === '') {
      handleChooseAddress(null)
    }
  }, [watch('vendorCode')])

  useEffect(() => {
    const deliveryCondition = getValues('deliveryCondition')
    if (!isStringNullOrEmpty(deliveryCondition) && optionDeliveryCondition?.length > 0) {
      const select = optionDeliveryCondition.find((a: any) => a?.code === deliveryCondition || a?.id === deliveryCondition)
      setValue('deliveryCondition', select?.code)
    }
  }, [watch('deliveryCondition'), optionDeliveryCondition])

  useEffect(() => {
    const add = getValues('addressShipping')
    if ((typeModalPO.modal?.value === 'Add' || typeModalPO.modal?.value === 'Duplicate') && isStringNullOrEmpty(add)) {
      const org = optionShippingAddress?.find((a: any) => a?.code === 'HN') ?? optionShippingAddress?.[0]
      setValue('addressShipping', org?.address)
    }
  }, [optionShippingAddress])

  useEffect(() => {
    if (openModalPO.modal && optionVendor && optionVendor.length > 0) {
      if (!isNullOrUndefined(dataSetPO.modal?.vendorCode) && !(optionVendor.some((a: any) => a.code === dataSetPO.modal?.vendorCode))) {
        optionVendor.unshift({
          value: dataSetPO.modal?.vendorId,
          label: `${dataSetPO.modal?.vendorCode} ${dataSetPO.modal?.vendorName}`,
          key: dataSetPO.modal?.vendorCode,
          id: dataSetPO.modal?.vendorId,
          code: dataSetPO.modal?.vendorCode,
          name: dataSetPO.modal?.vendorName
        })
      }
    }
  }, [optionVendor, openModalPO.modal])

  useEffect(() => {
    const currency = getValues('currencyCode')
    if (isStringNullOrEmpty(currency) && optionCurrency.length > 0) {
      setValue('currencyId', optionCurrency[0].id)
      setValue('currencyCode', optionCurrency[0].code)
      setValue('currencyName', optionCurrency[0].name)
      setValue('calculation', optionCurrency[0].calculation)
      setValue('exchangeRate', optionCurrency[0].rate)
    }
    if (!isStringNullOrEmpty(currency) && optionCurrency.length > 0) {
      const select = optionCurrency.find((a: any) => a.value === currency)
      setValue('currencyId', select?.id)
      setValue('currencyName', select?.name)
      setValue('calculation', select?.calculation)
      if (isNullOrUndefined(getValues('exchangeRate'))) {
        setValue('exchangeRate', select?.rate)
      }
    }
  }, [watch('currencyCode'), optionCurrency])

  useEffect(() => {
    if (optionPurchaseType?.length > 0 && (typeModalPO.modal?.value === 'Add' || typeModalPO.modal?.value === 'Duplicate') && isStringNullOrEmpty(getValues('purchaseTypeId'))) {
      setValue('purchaseTypeId', optionPurchaseType[0].value)
      setValue('purchaseType', optionPurchaseType[0].label)
    }
  }, [optionPurchaseType, openModalPO.modal])

  useEffect(() => {
    if (isStringNullOrEmpty(getValues('purchaseType'))) {
      setValue('purchaseType', findItem(optionPurchaseType, 'value', watch('purchaseTypeId'))?.label)
    }
    setValue('purchaseTypeCode', findItem(optionPurchaseType, 'value', watch('purchaseTypeId'))?.key)
  }, [optionPurchaseType, watch('purchaseTypeId')])

  useEffect(() => {
    if (isStringNullOrEmpty(getValues('purchaseContentName'))) {
      setValue('purchaseContentName', findItem(optionPurchaseContent, 'value', watch('purchaseContent'))?.label)
    }
    setValue('purchaseContent_Mua_SX_bu', findItem(optionPurchaseContent, 'value', watch('purchaseContent'))?.checkBoxB) //là mua/sản xuất bù
  }, [optionPurchaseContent, watch('purchaseContent')])

  useEffect(() => {
    const defaultContract = optionEmployee.find((x: any) => x.default === true)

    if (defaultContract) {
      setValue('employeeContactId', defaultContract.id)
      setValue('employeeContactName', defaultContract.name)
    }
  }, [optionEmployee])


  return (
    <div>
      <Modal
        isOpen={openModalPO.modal}
        toggle={handleCancel}
        className='modal-dialog-centered modal-fullsize modal-tabs'
        contentClassName='p-0'
        onOpened={handleModalOpened}
        onClosed={handleModalClosed}
        backdrop='static'
        keyboard={false}
        name={[userSubject.PurchaseOrder, typeModalPO.modal?.value].join('#')}
      >
        <Form
          id='form-modal-tenants'
          className='todo-modal'
          onSubmit={handleSubmit(onSubmit)}
        >
          <ModalHeader typeModal={(isUpdateDeliveryInformation || isUpdateImportTax || isUpdateImportTax) ? 'Edit' : typeModalPO.modal?.value} handleModal={handleCancel} title='Purchase order' stageId={`${userSubject.PurchaseOrder}_${typeModalPO.modal?.value}`} />
          <Scrollbars
            autoHide
            autoHeight
            autoHeightMax={windowSize.innerHeight - (typeModalPO.modal.value === 'View' ? 118 : 105)}
            autoHeightMin={windowSize.innerHeight - (typeModalPO.modal.value === 'View' ? 118 : 105)}
          >
            <ModalBody className='p-1'>
              <Row className='m-0'>
                <Col xs={12} md={9} className='p-0' id='col-left'>
                  <Row>
                    <Col md={8} xs={12} className='pe-0'>
                      {
                        //#region Thông tin chung
                      }
                      <div className="box form-box__border d-flex flex-column p-2 h-100">
                        <h5 className="m-0 form-box__border--title">{t('generalInformation')}</h5>
                        <Row className='gy-1'>
                          <Col lg={12} md={12} xs={12}>
                            <SelectTableBox
                              control={control}
                              name='vendorId'
                              label={t('Vendor')}
                              columns={columnsSelectTable_Code_Name}
                              required={true}
                              labelSize='label-medium'
                              errors={errors.vendorId}
                              options={optionVendor}
                              showFooter
                              userSubject={userSubject.Vendor}
                              loadOptions={(a: any, b: any) => loadOptionsVendor(a, b)}
                              placeholder={t('')}
                              callback={(val: any) => {
                                setValue('vendorName', val?.name)
                                setValue('vendorCode', val?.code)
                                // setValue('purchaseEmployeeId', val?.purchaseEmployeeId)
                                // setValue('purchaseEmployeeCode', val?.purchaseEmployeeCode)
                                // setValue('purchaseEmployeeName', val?.purchaseEmployeeName)
                                setValue('paymentTermId', val?.paymentTermId)
                                setValue('paymentTermName', val?.paymentTermName)
                                setValue('deliveryCondition', val?.deliveryConditionId)
                                // setValue('contractId', undefined)
                                // setValue('contractCode', undefined)
                                setValue('debtDay', val?.debtDay)
                                getDataObject(val?.id, true)
                                setValue('contractId', undefined)
                                setValue('contractCode', undefined)
                                getPurchaseContract('', setOptionContract, { currencyCode: getValues('currencyCode'), vendorCode: val?.code })

                                if (val?.code) {
                                  getCode()
                                }
                              }}
                              disabled={isView}
                              isView={isView}
                              nameView='vendorName'
                            />
                          </Col>

                          <Col lg={12} md={12} xs={12}>
                            <TextInputGroup
                              control={control}
                              name='vendorAddress'
                              label={t('Address')}
                              labelSize='label-medium'
                              iconGroup={<Icon.RefreshCw fontSize={14} />}
                              handleGroupClick={() => {
                                if (!isNullOrUndefined(getValues('vendorCode'))) {
                                  handleModalPO('modalAddress')
                                }
                              }}
                              disabledIcon={isView}
                              disabled={true}
                            />
                          </Col>
                          <Col lg={6} md={6} xs={12}>
                            <SelectTableBox
                              control={control}
                              name='contractId'
                              label={t('contractNumber')}
                              columns={columnsSelectTable_Contract}
                              labelSize='label-medium'
                              options={optionContract}
                              loadOptions={loadOptionContract}
                              placeholder={t('')}
                              fieldValue='id'
                              fieldLabel='code'
                              callback={(v: any) => {
                                setValue('contractCode', v?.code)
                              }}
                              disabled={isView}
                              isView={isView}
                              nameView='contractCode'
                            />
                          </Col>

                          <Col lg={6} md={6} xs={12}>
                            <div className='form-row-inline d-flex label-medium'>
                              <Label className="form-label">{t("Currency")}<span className="text-danger">*</span></Label>
                              <div className='form-input-content'>
                                <Row className='gx-50'>
                                  <Col lg={7} md={7} xs={7}>
                                    <SelectTableBox
                                      options={optionCurrency}
                                      control={control}
                                      name='currencyCode'
                                      columns={columnsSelectTable_Code_Name}
                                      fieldValue={'key'}
                                      label=''
                                      isLabel={false}
                                      labelSize="label-small"
                                      callback={(e: any) => {
                                        if (e?.key === 'VND') {
                                          setValue('exchangeRate', 1)
                                          setValue('calculation', '*')
                                        } else {
                                          setValue('exchangeRate', e?.rate)
                                          setValue('calculation', e?.calculation)
                                        }
                                        getPurchaseContract('', setOptionContract, { currencyCode: e?.key, vendorCode: getValues('vendorCode') })
                                        clearTimeout(timeOut)
                                        timeOut = setTimeout(() => {
                                          const d = getValues('details')
                                          d?.forEach(item => {
                                            setExchange(item, e?.calculation ?? '*', e?.rate ?? 1)
                                          })
                                          setValue('details', [...d])
                                        }, 300)
                                      }}
                                      disabled={isView}
                                      isView={isView}
                                    />
                                  </Col>
                                  <Col lg={5} md={5} xs={5}>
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
                                      decimalScale={typeDecimal('rate')}
                                      exchangeCurrency={watch('currencyCode')}
                                      disabled={watch('currencyCode') === 'VND'}
                                      callback={() => {
                                        clearTimeout(timeOut)
                                        timeOut = setTimeout(() => {
                                          const d = getValues('details')
                                          d?.forEach(item => {
                                            setExchange(item, getValues('calculation'), getValues('exchangeRate'))
                                          })
                                          setValue('details', [...d])
                                        }, 300)
                                      }}
                                    />
                                  </Col>
                                </Row>
                              </div>
                            </div>
                          </Col>
                          <Col lg={6} md={6} xs={12}>
                            <SelectTableBox
                              control={control}
                              name='taxCategoryId'
                              label={t('%VAT')}
                              labelSize='label-medium'
                              options={optionTaxCategory}
                              callback={(val: any) => {
                                setValue('tax', val?.label)
                                setValue('taxRate', val?.rate)
                                clearTimeout(timeOut)
                                timeOut = setTimeout(() => {
                                  const d = getValues('details')
                                  d?.forEach(item => {
                                    item.tax = val?.label
                                    item.taxCategoryId = val?.value
                                    item.taxRate = val?.rate
                                  })
                                  setDefaultValueDetail((prev) => ({ ...prev, tax: val?.label, taxCategoryId: val?.value, taxRate: val?.rate }))
                                  setValue('details', [...d])
                                  setValue('isChangeTax', true)
                                }, 300)
                              }}
                              disabled={isView}
                              isView={isView}
                              nameView='tax'
                            />
                          </Col>
                          <Col lg={6} md={12} xs={12}>
                            <SelectTableBox
                              control={control}
                              name='purchaseEmployeeId'
                              options={optionEmployeeHrm}
                              label={t('EmpPurchase')}
                              labelSize='label-medium'
                              labelComponent={(props: any) => {
                                return (
                                  <div className="d-flex align-items-center">
                                    <Avatar img={props.image} initials content={props.name ?? ''} imgHeight='23' imgWidth='23' />
                                    <span className='ms-50'>{props.name}</span>
                                  </div>)
                              }}
                              required
                              disabled
                              errors={errors.purchaseEmployeeId}
                            />
                          </Col>
                          <Col lg={12} md={12} xs={12}>
                            <div
                              className='form-row-inline d-flex label-small align-items-center'>
                              <RefDocumentComponent
                                data={watch('refDocument')}
                                currentDocument={watch('id')}
                                t={t}
                                labelSize='label-medium'
                              />
                            </div>
                          </Col>
                          <Col lg={12} md={12} xs={12}>
                            <TextInput
                              control={control}
                              name='note'
                              type='textarea'
                              label={t('Note')}
                              row={2}
                              labelSize='label-medium'
                              disabled={isView}
                            />
                          </Col>
                        </Row>
                      </div>
                      {
                        //#endregion
                      }
                    </Col>
                    <Col md={4} xs={12} className='ps-0'>
                      {
                        //#region Thông tin đơn hàng
                      }
                      <div className="box form-box__border d-flex flex-column p-2 bs-0 h-100">
                        <Row className='gy-1'>
                          <Col xs={12}>
                            <TextInput
                              control={control}
                              name='code'
                              label={t('OrderNumber')}
                              required={true}
                              labelSize='label-small w-100'
                              errors={errors.code}
                              disabled={!(typeModalPO.modal.value === 'Add' || typeModalPO.modal?.value === 'Duplicate')}
                            />
                          </Col>

                          <Col lg={12} md={12} xs={12}>
                            <SelectTableBox
                              control={control}
                              name='purchaseTypeId'
                              label={t('PurchaseType')}
                              required={true}
                              labelSize='label-small'
                              errors={errors.purchaseTypeId}
                              options={optionPurchaseType}
                              placeholder={t('')}
                              callback={(val: any) => {
                                setValue('purchaseType', val?.label)
                              }}
                              disabled={isView}
                              isView={isView}
                              nameView='purchaseType'
                            />
                          </Col>
                          <Col lg={12} md={12} xs={12}>
                            <SelectTableBox
                              control={control}
                              name='purchaseContent'
                              label={t('PurchaseContent')}
                              // required={true}
                              labelSize='label-small'
                              errors={errors.purchaseContent}
                              options={optionPurchaseContent ?? []}
                              placeholder={t('selectType')}
                              disabled={isView}
                              isView={isView}
                              nameView='purchaseContentName'
                            />
                          </Col>
                          <Col lg={12} md={12} xs={12}>
                            <DatePickerInput
                              control={control}
                              name='purchaseDate'
                              label={t('orderDate')}
                              labelSize='label-small'
                              required={true}
                              errors={errors.purchaseDate}
                              disabled={isView}
                            />
                          </Col>
                          <Col lg={12} md={12} xs={12}>
                            <SelectTableBox
                              control={control}
                              name='purchaseForm'
                              label={t('Form of purchase')}
                              options={optionHinhThucMua}
                              labelSize='label-small'
                              disabled={isView}
                            />
                          </Col>
                          <Col lg={12} md={12} xs={12}>
                            <SelectTableBox
                              control={control}
                              name='status'
                              label={t('Status')}
                              labelSize='label-small'
                              options={optionStatus}
                              required
                              disabled
                            />
                          </Col>

                          {watch('purchaseForm') !== 0 && <Col xs={12}>
                            <SelectTableBox
                              control={control}
                              name='deliveryCondition'
                              label={t('Delivery conditions')}
                              labelSize='label-small'
                              fieldValue='code'
                              fieldLabel='name'
                              options={optionDeliveryCondition}
                              disabled={isView}
                            />
                          </Col>}
                        </Row>
                      </div>
                      {
                        //#endregion
                      }
                    </Col>

                    <Col xs={12} className='mt-2'>
                      <div className="box form-box__border d-flex flex-column p-2 h-100">
                        <h5 className="m-0 form-box__border--title">{t('deliveryInformation')}</h5>
                        <Row className='gy-50'>
                          {/* <Col lg={4} md={4} xs={12}>
                            <NumericInputCustom
                              control={control}
                              name='decimalField10'
                              label={t('TotalPurchaseCost')}
                              labelSize='label-medium'
                              disabled={isView}
                              decimalScale={typeDecimal('exchangeMoney')}
                              callback={() => {
                                on_setPurchaseCost()
                              }}
                            />
                          </Col> */}
                          <Col lg={6} md={6} xs={12}>
                            <SelectTableCustom
                              options={optionShippingAddress}
                              control={control}
                              name='addressShipping'
                              label={t('addressShipping')}
                              labelSize="label-medium"
                              menuWidth={1000}
                              disabled={isView}
                              isClearable
                              searchTextAsValue={true}
                              isView={isView}
                              nameView='addressShipping'
                            />
                          </Col>
                          <Col lg={6} md={6} xs={12}>
                            <SelectTableBox
                              control={control}
                              name='importWarehouseForm'
                              label={t('ImportWarehouseForm')}
                              options={optionImportWarehouse}
                              labelSize='label-medium'
                              required
                              errors={errors.importWarehouseForm}
                              disabled={isView}
                            />
                          </Col>
                          <Col lg={6} md={6} xs={12}>
                            <SelectTableBox
                              control={control}
                              name="employeeContactId"
                              label={t("Contactname")}
                              labelSize="label-medium"
                              options={optionEmployee}
                              isClearable={true}
                              fieldValue='id'
                              fieldLabel='name'
                              placeholder={t("")}
                              callback={(val: any) => {
                                setValue('employeeContactName', val?.name)
                              }}
                              disabled={isView}
                              isView={isView}
                              nameView='employeeContactName'
                            />
                          </Col>

                          {watch('importWarehouseForm') === 2 && <Col lg={6} md={6} xs={12}>
                            <DatePickerInput
                              control={control}
                              name='invoiceDate'
                              label={t('InvoiceDate')}
                              labelSize='label-medium'
                              disabled={typeModalPO.modal.value === 'UpdateImportTax' ? false : isView}
                            />
                          </Col>}
                          <Col lg={6} md={6} xs={12}>
                            <NumericInputCustom
                              control={control}
                              name='debtDay'
                              label={t('DebtDay')}
                              decimalScale={0}
                              labelSize='label-medium'
                              disabled={isView}
                            />
                          </Col>

                          {watch('importWarehouseForm') === 2 && <Col lg={6} md={6} xs={12}>
                            <TextInput
                              control={control}
                              name='invoiceNumber'
                              label={t('InvoiceNumber')}
                              labelSize='label-medium'
                              disabled={typeModalPO.modal.value === 'UpdateImportTax' ? false : isView}
                            />
                          </Col>}
                        </Row>
                      </div>
                    </Col>
                  </Row>
                </Col>
                <TabAmount
                  listTotal={listTotal}
                  watch={watch}
                  lg={3} md={3} xs={12}
                />
              </Row>
              <Row className='m-0 mt-2'>

                <Col md={12} className='ps-0'>

                  <DynamicExtensionColumn
                    stateId={userSubject.PurchaseOrder}
                    dataItem={dataSetPO.modal}
                    onDataChange={handleDynamicChange}
                    windowSize={windowSize}
                  />

                </Col>
              </Row>
              <section className='mt-1'>
                <TabComponent
                  overflowMode='Popup'
                  heightAdjustMode='Auto'
                  animation={{ next: { effect: 'None' }, previous: { effect: 'None' } }}
                  selectedItem={activeTab}
                  selected={(e) => {
                    setActiveTab(e.selectedIndex)
                  }}
                >
                  <TabItemsDirective>
                    <TabItemDirective header={{ text: `${t('OrderDetail')} (${watch('details')?.length})` }} />
                    <TabItemDirective header={{ text: t("paymentTerm") }} />
                    <TabItemDirective header={{ text: t("purchaseTerm") }} />
                    <TabItemDirective header={{ text: `${t('deliveryInformation')} (${watch('listReceiptGoods')?.length})` }} visible={watch('purchaseForm') === 2} />
                    <TabItemDirective header={{ text: `${t('Purchase cost')} (${watch('listPurchaseCost')?.length})` }} />
                    <TabItemDirective header={{ text: `${t('Payment plan')} (${watch('listPaymentPlan')?.length})` }} />
                    <TabItemDirective header={{ text: `${t('File attached')} (${listFile?.length})` }} />
                  </TabItemsDirective>
                </TabComponent>
                <TabContent activeTab={activeTab} className='modal-tab-content ps-0 pt-0'>
                  <TabPane tabId={0} >
                    <TabOrderDetail
                      watch={watch}
                      setValue={setValue}
                      getValues={getValues}
                      defaultValueDetail={defaultValueDetail}
                      control={control}
                      errors={errors}
                      isSelectPurchaseContract={isSelectPurchaseContract}
                      openModalPO={openModalPO}
                      optionCurrency={optionCurrency}
                      optionWarehouse={optionWarehouse}
                      optionTaxCategory={optionTaxCategory}
                      windowSize={windowSize}
                      typeModal={typeModalPO.modal.value}
                      isUpdateDeliveryInformation={isUpdateDeliveryInformation}
                      isUpdateImportTax={isUpdateImportTax}
                      isUpdateUnitPrice={isUpdateUnitPrice}
                      isUpdateMass={isUpdateMass}
                      optionUnit={optionUnit}
                    />
                  </TabPane>
                  <TabPane tabId={1}>
                    <TabPaymentTerms control={control} setValue={setValue} tabIndex={activeTab} typeModal={typeModalPO.modal.value} />
                  </TabPane>
                  <TabPane tabId={2}>
                    <TabTerms control={control} setValue={setValue} tabIndex={activeTab} typeModal={typeModalPO.modal.value} />
                  </TabPane>
                  <TabPane tabId={3} hidden={!(watch('purchaseForm') === 2)}>
                    <TabReceiptGoods
                      optionTaxCategory={optionTaxCategory}
                      setValue={setValue}
                      watch={watch}
                      getValues={getValues}
                      optionVendor={optionVendor}
                      optionDeliveryCondition={optionDeliveryCondition}
                      optionShippingMethod={optionShippingMethod}
                      optionPort={optionPort}
                      typeModal={typeModalPO.modal.value}
                    />
                  </TabPane>
                  <TabPane tabId={4}>
                    <TabPurchaseCost
                      openModalPO={openModalPO}
                      optionTaxCategory={optionTaxCategory}
                      setValue={setValue}
                      watch={watch}
                      getValues={getValues}
                      optionVendor={optionVendor}
                      optionCurrency={optionCurrency}
                      typeModal={typeModalPO.modal.value}
                    />
                  </TabPane>
                  <TabPane tabId={5}>
                    <TabPaymentPlan getValues={getValues} setValue={setValue} typeModalPO={typeModalPO.modal.value} watch={watch} />
                  </TabPane>
                  <TabPane tabId={6}>
                    <TabAttachFilePermission
                      typeModal={typeModalPO.modal?.value}
                      listFile={listFile}
                      setListFile={setListFile}
                      editApi={editPurchaseOrderApi}
                      id={dataSetPO?.modal?.id}
                      userSubject={userSubject.PurchaseOrder}
                    />
                  </TabPane>
                </TabContent>
              </section>
            </ModalBody>
          </Scrollbars>
        </Form>
        <div
          className='d-flex justify-content-end p-1'
          style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
        >
          {typeModalPO.modal?.value === 'View' ? <ModalFooterView
            createdDate={dataSetPO.modal?.createdDate}
            updatedDate={dataSetPO.modal?.updatedDate}
            createdByName={dataSetPO.modal?.createdByName}
            updatedByName={dataSetPO.modal?.updatedByName}
            data={dataSetPO.modal}
            handleModal={handleCancel}
          /> : renderFooterButtons()}
        </div>
        <ModalAddress
          list={listAddressVendor}
          watch={watch}
          getValues={getValues}
          handleCheck={handleChooseAddress}
          openModal={openModalPO?.modalAddress}
          handleClose={() => { handleModalPO('modalAddress') }}
          windowSize={windowSize}
        />
      </Modal>
    </div>
  )
}

export default ModalComponent
