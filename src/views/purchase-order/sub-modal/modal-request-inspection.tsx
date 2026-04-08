import { Fragment, useContext, useEffect, useState } from 'react'
import { Modal, ModalBody, Button, Form, Col, Row, Label, TabContent, TabPane } from 'reactstrap'
import { convertToLocalDate, formatDate, getCurrentOrganizationId, isObjEmpty, loginId, numberConvertRate, typeDecimal } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { CheckboxInput, TextInput } from '@components/input'
import { IContext, PurchaseOrderContext } from './../useContext'
import ModalHeader from '@components/modal-header'
import { useCodeSyntax } from '../../system/codesyntax/hooks'
import { TabComponent, TabItemDirective, TabItemsDirective } from '@syncfusion/ej2-react-navigations'
import { defaultValueRequestInspection } from './../function/modal'
import { messageBox, notificationError, notificationSuccess } from '@components/notifications'
import { connectString } from '@src/utility/context/map-object'
import { IFileResponse } from '@src/domain/models/IFileResponse'
import RateInputGroup from "@components/input/rate-input-group"
import TabAttachFile from '../../shared-modal/component/tabAttachFile'
import { userSubject } from '@src/configs/acl/ability'
import SelectTableBox from '@components/select/select-table'
import { getWarehousePagingData, getReceiptGoodsCbx, getProductPagingData, getOptionsEmployeeHr } from '../../shared-modal/function/getData'
import * as yup from "yup"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { useEmployeeHrm } from '@src/redux/hrm/hooks/employee'
import DatePickerInput from '@components/datepicker'
import TabRequestInspectionDetail from '../components/tabRequestInspectionDetail'
import { IAsn } from '@src/domain/models/IAsn'
import { columnsSelectTable_Code_Name } from '@src/utility/selectTable'
import { isNullOrUndefined, isNumberEmptyOrZero, isStringNullOrEmpty } from '@src/utility/hooks/isNullOrUndefined'
import { useAsn } from '@src/redux/wms/hook/asn'
import { getOption } from '@src/utility/stores/getOption'
import { useProduct } from '@src/redux/pim/hook/product'
import { RESOURCECODE } from '@src/domain/constants'
import { removeDuplicateArray } from '@src/utility/hooks/removeDuplicateArray'
import RefDocumentComponent from '@components/reference-document-2'
import { DynamicExtensionColumn } from '@esvndev/es-react-dynamic-column'
import { mapObjectError2 } from '@src/utility/MapObject'

const ModalRequestInspection = () => {
  const { t } = useTranslation()
  const { getCodeSyntaxPagingApi } = useCodeSyntax()
  const { getListEmployeeApi } = useEmployeeHrm()
  const { addDataApi, checkInit } = useAsn()
  const { getProductPagingApi } = useProduct()

  const { openModalPO, dataSetPO, typeModalPO, windowSize, setDataSetPO, handleModalPO } = useContext<IContext>(PurchaseOrderContext)

  const [listFile, setListFile] = useState<IFileResponse[]>([])
  const [optionEmployee, setOptionEmployee] = useState<any[]>([])
  const [optionWarehouse, setOptionWarehouse] = useState<any[]>([])
  const [optionReceiptGoods, setOptionReceiptGoods] = useState<any>([])
  const [optionProduct, setOptionProduct] = useState<any[]>([])
  const [activeTab, setActiveTab] = useState<number>(0)
  const [formDataDynamic, setFormDataDynamic] = useState<any>({})

  const handleDynamicChange = (data: any) => {
    setFormDataDynamic(data)
  }
  const optionPurchaseForm = getOption({ name: 'HINH_THUC_MUA' })

  const formSchema = yup.object().shape({
    code: yup
      .string()
      .required(connectString(t, ['TicketNumber', 'isRequired'])),
    requestEmployeeId: yup
      .string()
      .required(connectString(t, ['requestEnter', 'Requester'])),
    requestDate: yup
      .date()
      .required(connectString(t, ['requestEnter', 'YCDate']))
      .typeError(connectString(t, ['requestEnter', 'YCDate'])),
    warehouseId: yup
      .string()
      .required(connectString(t, ['requestEnter', 'WarehouseImport']))
  })

  const {
    control,
    setValue,
    watch,
    handleSubmit,
    getValues,
    clearErrors,
    reset,
    setError,
    formState: { errors }
  } = useForm<IAsn>({
    mode: 'onChange',
    defaultValues: defaultValueRequestInspection,
    resolver: yupResolver(formSchema)
  })

  const optionType: any = [{ value: 0, label: "Nhập mua" }]

  useEffect(() => {
    if (openModalPO.requestInspection === true && optionEmployee.length > 0) {
      const employee = optionEmployee?.find((x: any) => x.userId === loginId)
      if (employee) {
        onChangeEmployee(employee)
      }
    }
  }, [openModalPO, optionEmployee])

  const onChangeEmployee = (rs: any) => {
    setValue('requestEmployeeId', rs.value)
    setValue('requestEmployeeCode', rs.key)
    setValue('requestEmployeeName', rs.label)
    setValue('departmentId', rs.departmentId)
    setValue('departmentName', rs.departmentName)
  }

  const handleModalOpened = () => {
    if (!isObjEmpty(dataSetPO.requestInspection)) {
      const details = dataSetPO.requestInspection.details
      const details2 = dataSetPO.requestInspection.details2
      if (details?.length > 0) {
        const data = details?.filter((item: any) => item.decimalField5 > 0).map((item: any) => {
          const item_sub = details2.find((x: any) => item.id === x.id)
          const exchangeRate = item?.exchangeRate ?? dataSetPO.requestInspection?.exchangeRate
          const calculation = item?.calculation ?? dataSetPO.requestInspection?.calculation
          const obj = { ...item }
          obj.purchaseOrderProductId = item.id
          obj.customerProductCode = item.productCodeKh
          obj.customerProductName = item.productNameKh
          obj.poNumber = dataSetPO.requestInspection?.code ?? item?.purchaseOrderCode
          obj.poNumberId = dataSetPO.requestInspection?.id ?? item?.purchaseOrderId
          obj.orderCode = item?.saleOrderNumber
          obj.orderId = item?.soId
          obj.organizationId = getCurrentOrganizationId()
          obj.columnText13 = JSON.stringify(item)
          obj.deliveryDate = (item?.expectedDelivery ?? [])?.length <= 1 ? item?.expectedDelivery?.[0]?.expectedDate : undefined
          obj.expectedDeliveryId = (item?.expectedDelivery ?? [])?.length <= 1 ? item?.expectedDelivery?.[0]?.id : undefined
          obj.expectedDelivery = item?.expectedDelivery?.map((a: any) => ({ ...a, value: formatDate(a?.expectedDate) }))
          obj.ratePO = (item?.mass ?? 0) / item.quantity
          obj.quantityPO = item.quantity
          obj.quantityRemaining = item.decimalField5
          obj.quantityRemaining = item.decimalField5
          obj.quantity = item.decimalField5
          obj.unitPricePerQuantity = item.mass === 0 ? 0 : item.mass > 0 ? numberConvertRate(item.unitPrice, calculation, exchangeRate, false, typeDecimal('exchangeMoney')) : 0
          obj.unitPrice = isNumberEmptyOrZero(item.mass) ? numberConvertRate(item.unitPrice, calculation, exchangeRate, false, typeDecimal('exchangeMoney')) : item.mass > 0 ? numberConvertRate(item.unitPrice, calculation, exchangeRate, false, typeDecimal('exchangeMoney')) * (item.mass / item.quantity) : 0
          obj.unitPricePO = item.unitPrice
          obj.exportInvoice = item.hasInvoice ?? item.boolField1
          obj.needDate = item.requestDate
          
          if (isNumberEmptyOrZero(item.unitRate) && isStringNullOrEmpty(item_sub?.unitCodeRequest)) {
            obj.subUnitCode = item?.subUnitCode
            obj.subUnitName = item?.subUnitName
            obj.unitCode = item?.subUnitCode
            obj.unitName = item?.subUnitName
          } else if (isNumberEmptyOrZero(item.unitRate) && !isStringNullOrEmpty(item_sub?.unitCodeRequest)) {
            obj.subUnitCode = item_sub?.unitCodeRequest
            obj.subUnitName = item_sub?.unitNameRequest
            obj.unitCode = item_sub?.unitCodeRequest
            obj.unitName = item_sub?.unitNameRequest
          } else if (!isNumberEmptyOrZero(item.unitRate)) {
            obj.subUnitCode = item?.unitCode
            obj.subUnitName = item?.unitName
            obj.unitCode = item?.unitCode
            obj.unitName = item?.unitName
          }
          obj.specificationCode1 = item.specificationCode
          return { ...item_sub, ...obj }
        })

        setValue('Detail', [...data])
      }
      setValue("vendorId", dataSetPO.requestInspection.vendorId)
      setValue("vendorCode", dataSetPO.requestInspection.vendorCode)
      setValue("vendorName", dataSetPO.requestInspection.vendorName)
      setValue("currencyCode", dataSetPO.requestInspection.currencyCode)
      setValue("calculation", dataSetPO.requestInspection.calculation)
      setValue("exchangeRate", dataSetPO.requestInspection.exchangeRate)
      const selectedOption = optionPurchaseForm.find(option => option.value === dataSetPO.requestInspection.purchaseForm)
      if (selectedOption) {
        setValue("form", selectedOption.label)
      }
      setValue("checkAll", false)
      setValue("typeSubmit", dataSetPO.requestInspection.typeSubmit)

      const checkdouble = details.filter((x: any) => !!x.id).filter((a: any, i: any) => details.findIndex((s: any) => a.purchaseOrderCode === s.purchaseOrderCode) === i)
      const refDocument: any[] = checkdouble.map((x: any) => ({ refId: x?.purchaseOrderId, refCode: x?.purchaseOrderCode, refResourceCode: RESOURCECODE.PO })).filter((x: any) => x.refId)

      setValue('refDocument', removeDuplicateArray(refDocument))
      setListFile([])

      if (dataSetPO.requestInspection.typeSubmit === 0 || dataSetPO.requestInspection.typeSubmit === 1) {
        const listPurchaseProductId = details.map((a: any) => a.purchaseOrderId).filter((x: any) => !!x).join(',')
        getReceiptGoodsCbx({ setOption: setOptionReceiptGoods, purchaseOrderIds: listPurchaseProductId })
      } else {
        setOptionReceiptGoods(dataSetPO.requestInspection.listReceiptGoods)
      }
    }
    //nhân viên
    getOptionsEmployeeHr(getListEmployeeApi, setOptionEmployee, t)
    //Kho
    getWarehousePagingData(t, setOptionWarehouse)

    getProductPagingData(t, getProductPagingApi, setOptionProduct)
  }

  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    clearErrors()
    setDataSetPO((old: any) => ({ ...old, modal: {} }))
    setActiveTab(0)
    reset()
    setListFile([])

    setFormDataDynamic({})
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModalPO('requestInspection')
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return <Fragment>
      <Button
        color='primary'
        disabled={checkInit === 1}
        onClick={() => {
          handleSubmit(onSubmit)()
        }}
        className='update-btn update-todo-item me-1'>
        {t('Save')}
      </Button>
      <Button color='secondary' onClick={handleCancel} outline>
        {t('Close')}
      </Button>
    </Fragment>
  }

  //#region Submit
  const onSubmit = async (data: IAsn) => {
    Object.keys(data).forEach((name: string, value: any) => {
      if (value === null) {
        delete data[name as keyof IAsn]
      }
    })

    const errors: string[] = []
    const Delete = dataSetPO.requestInspection.details ?? []
    const Detail = data.Detail ?? []
    if (Detail.length === 0) {
      errors.push(connectString(t, ['Require detail']))
    }

    const updatedDetail = Detail.map((item) => {
      if (data.typeSubmit === 1) {
        return {
          ...item,
          quantityReceipt: item.subQuantity,
          columnNumber1: item.subQuantity,
          quantityOK: item.subQuantity,
          SubQuantityOK: item.subQuantity
        }
      }
      return item
    })

    for (let i = 0; i < Detail.length; i++) {
      if (isNumberEmptyOrZero(Detail[i]?.quantity)) {
        errors.push(connectString(t, ['Row', (i + 1).toString(), ':', 'requestEnter', 'QtyRequest']))
      }
    }
    if (errors.length > 0) {
      mapObjectError2(errors.join('\n'), t) // show 1 lần, full lỗi
      return
    }
    const obj: IAsn = {
      ...data,

      ...(formDataDynamic ?? {}),
      id: undefined,
      isAuto: 0,
      requestDate: convertToLocalDate(data.requestDate) ?? new Date(),
      Detail: updatedDetail,
      Delete,
      files: listFile,
      columnText: JSON.stringify({ currencyCode: data.currencyCode, exchangeRate: data.exchangeRate, calculation: data.calculation }),
      columnText2: data.checkAll ? '1' : '0',
      status: 1,
      type: dataSetPO.requestInspection.purchaseForm === 0 ? 0 : 1,
      columnText3: data.typeSubmit === 1 ? '0' : '1',
      columnText18: data.typeSubmit === 1 ? 'ASN' : ''
    }

    addDataApi(obj).unwrap()
      .then((rs: any) => {
        if (rs.isValid === true) {
          notificationSuccess(t('addSuccess'))
          // if (obj.typeSubmit === 0 || obj.typeSubmit === 1) {
          //   const purchaseOrderIds = removeDuplicateArray(dataSetPO.requestInspection.details?.map((a: any) => a.poNumberId)).join()
          //   const purchaseOrderCodes = removeDuplicateArray(dataSetPO.requestInspection.details?.map((a: any) => a.poNumber)).join()

          //   updateActionApi({
          //     Action: 'AfterAddAdvanceShippingNote',
          //     Screen: 'PurchaseOrder',
          //     JData: JSON.stringify({
          //       ...({id: purchaseOrderIds, code: purchaseOrderCodes, asnCode: obj.code }),
          //       details: []
          //     })
          //   })
          // } else {
          //   updateActionApi({
          //     Action: 'AfterAddAdvanceShippingNote',
          //     Screen: 'PurchaseOrder',
          //     JData: JSON.stringify({
          //       ...({id: dataSetPO.requestInspection?.id, code: dataSetPO.requestInspection?.code, asnCode: obj.code}),
          //       details: []
          //     })
          //   })
          // }
          handleCancel()
        } else {
          if (rs?.errors?.some((a: any) => a?.errorMessage === 'AsnCode AlreadyExists')) {
            setError(
              'code',
              { type: 'custom', message: t('Code already exists') }
            )
            messageBox({
              t,
              handle: () => { getCode(1) },
              icon: 'error',
              message: t('The ticket number has been duplicated. Confirm to receive new vote number'),
              showConfirm: true,
              textConfirm: t('Confirm')
            })
          }
        }
      }).catch((ex: any) => console.log(ex))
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

  const getCode = (_: number) => {
    getCodeSyntaxPagingApi({
      $syntaxCode: defaultValueRequestInspection.moduleCode,
      $status: _
    }).unwrap()
      .then((rs: any) => {
        setValue("code", rs?.code)
        clearErrors('code')
      })
      .catch(() => notificationError(t('getDataError')))
  }

  useEffect(() => {
    if (openModalPO.requestInspection === true) {
      getCode(0)
    }
  }, [openModalPO.requestInspection])

  return (
    <div>
      <Modal
        isOpen={openModalPO.requestInspection}
        toggle={handleCancel}
        className='modal-dialog-centered modal-fullsize modal-tabs'
        contentClassName='p-0'
        onOpened={handleModalOpened}
        onClosed={handleModalClosed}
        backdrop='static'
        keyboard={false}
        name={[userSubject.PurchaseOrder, typeModalPO.requestInspection?.value].join('#')}
      >
        <Form
          id='form-modal-tenants'
          className='todo-modal'
          onSubmit={handleSubmit(onSubmit)}
        >
          <ModalHeader typeModal={typeModalPO.requestInspection?.value} handleModal={handleCancel} title={watch('typeSubmit') === 1 ? 'RequestImportWarehouse' : 'Request inspection'} stageId={`${userSubject.PurchaseOrder}_${"RequestInspection"}`} />
          <Scrollbars
            autoHide
            autoHeight
            autoHeightMax={windowSize.innerHeight - 105}
            autoHeightMin={windowSize.innerHeight - 105}>
            <ModalBody className='p-1'>
              <Row className='m-0'>
                <div className="box form-box__border d-flex flex-column p-2 h-100">
                  <h5 className="m-0 form-box__border--title">{t('generalInformation')}</h5>
                  <Row className='gy-1'>
                    <Col lg={4} md={4} xs={12}>
                      <TextInput
                        control={control}
                        name='code'
                        label={t('TicketNumber')}
                        labelSize='label-medium'
                        required={true}
                        disabled={true}
                        errors={errors.code}
                      />
                    </Col>
                    <Col lg={4} md={4} xs={12}>
                      <SelectTableBox
                        control={control}
                        name='type'
                        label={t('TypeTicket')}
                        labelSize='label-medium'
                        options={optionType}
                        required={true}
                        disabled={true}
                      />
                    </Col>
                    <Col lg={4} md={4} xs={12}>
                      <SelectTableBox
                        control={control}
                        name='requestEmployeeId'
                        label={t('Requester')}
                        labelSize='label-medium'
                        options={optionEmployee}
                        callback={(e: any) => onChangeEmployee(e)}
                        required={true}
                        disabled={!isNullOrUndefined(optionEmployee?.find((x: any) => x.userId === loginId))}
                        errors={errors.requestEmployeeId}
                      />
                    </Col>
                    <Col lg={4} md={4} xs={12}>
                      <TextInput
                        control={control}
                        name='vendorName'
                        label={t('Identity')}
                        labelSize='label-medium'
                        required={true}
                        disabled={true}
                      />
                    </Col>
                    <Col lg={4} md={4} xs={12}>
                      <DatePickerInput
                        control={control}
                        name='requestDate'
                        label={t('YCDate')}
                        labelSize='label-medium'
                        required={true}
                        errors={errors.requestDate}
                      />
                    </Col>
                    <Col lg={4} md={4} xs={12}>
                      <TextInput
                        control={control}
                        name='departmentName'
                        label={t('Department')}
                        labelSize='label-medium'
                        required={true}
                        disabled={true}
                      />
                    </Col>
                    <Col lg={4} md={4} xs={12}>
                      <TextInput
                        control={control}
                        name='deliveryMan'
                        label={t('DeliveryEmployee')}
                        labelSize='label-medium'
                      />
                    </Col>
                    <Col lg={4} md={4} xs={12}>
                      <div className='form-row-inline d-flex label-medium'>
                        <Label className="form-label">{t("Currency")}<span className="text-danger">*</span></Label>
                        <div className='form-input-content'>
                          <Row className='gx-50'>
                            <Col lg={7} md={7} xs={7}>
                              <TextInput
                                control={control}
                                name='currencyCode'
                                label=''
                                isLabel={false}
                                labelSize="label-medium"
                                disabled={true}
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
                                labelSize="label-medium"
                                operator={watch('calculation')}
                                originCurrency={'VND'}
                                decimalScale={typeDecimal('rate')}
                                exchangeCurrency={watch('currencyCode')}
                                disabled={true}
                              />
                            </Col>
                          </Row>
                        </div>
                      </div>
                    </Col>
                    <Col lg={4} md={4} xs={12}>
                      <SelectTableBox
                        control={control}
                        name='columnText1'
                        label={t('DeclarationNumber')}
                        labelSize='label-medium'
                        options={optionReceiptGoods}
                        placeholder={t('Select')}
                        fieldValue='code'
                        fieldLabel='code'
                      />
                    </Col>
                    <Col lg={4} md={4} xs={12}>
                      <SelectTableBox
                        control={control}
                        name='warehouseId'
                        label={t('WarehouseImport')}
                        required={true}
                        errors={errors.warehouseId}
                        labelSize='label-medium'
                        options={optionWarehouse}
                        columns={columnsSelectTable_Code_Name}
                        placeholder={t('Select')}
                        fieldValue='id'
                        fieldLabel='name'
                        callback={(e: any) => {
                          setValue("warehouseCode", e.code)
                          setValue("warehouseName", e.name)
                        }}
                      />
                    </Col>
                    <Col lg={4} md={4} xs={12}>
                      <CheckboxInput
                        control={control}
                        name='checkAll'
                        labelSize='label-medium'
                        reverse={false}
                        label={t('CheckAll')}
                      />
                    </Col>
                    <Col lg={4} md={4} xs={12}>
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <div className='form-row-inline d-flex label-medium align-items-center'>
                        <div className='text-primary form-input-content text-nowrap' style={{ textOverflow: 'ellipsis', overflow: 'hidden' }}>
                          <RefDocumentComponent data={watch('refDocument') ?? []} currentDocument={watch('id')} labelSize='label-medium' t={t} />
                        </div>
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
                      />
                    </Col>
                  </Row>
                </div>
              </Row>

              <Row className='m-0 mt-2'>

                <Col md={12} className='ps-0'>

                  <DynamicExtensionColumn
                    stateId={'Asn'}
                    dataItem={dataSetPO.modal}
                    onDataChange={handleDynamicChange}
                    windowSize={windowSize}
                  />

                </Col>
              </Row>

              <section className=''>
                <TabComponent
                  overflowMode='Popup'
                  heightAdjustMode='Auto'
                  animation={{ next: { effect: 'None' }, previous: { effect: 'None' } }}
                  selectedItem={activeTab}
                  selected={(e) => {
                    setActiveTab(e.selectedIndex)
                  }}>
                  <TabItemsDirective>
                    <TabItemDirective header={{ text: `${t("Detail")} (${watch('Detail')?.length})` }} />
                    <TabItemDirective header={{ text: `${t('File attached')} (${listFile?.length})` }} />
                  </TabItemsDirective>
                </TabComponent>
                <TabContent activeTab={activeTab} className='modal-tab-content ps-0 pt-0'>
                  <TabPane key={0} tabId={0}>
                    <TabRequestInspectionDetail
                      watch={watch}
                      setValue={setValue}
                      getValues={getValues}
                      control={control}
                      errors={errors}
                      openModalPO={openModalPO}
                      optionWarehouse={optionWarehouse}
                      optionProduct={optionProduct}
                      windowSize={windowSize}
                      dataSetPO={dataSetPO}
                    />
                  </TabPane>
                  <TabPane key={1} tabId={1}>
                    <TabAttachFile
                      typeModal={typeModalPO.requestInspection?.value}
                      listFile={listFile}
                      setListFile={setListFile}
                      editApi={{}}
                      id=''
                      userSubject={userSubject.PurchaseOrder}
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
      </Modal>
    </div>
  )
}

export default ModalRequestInspection