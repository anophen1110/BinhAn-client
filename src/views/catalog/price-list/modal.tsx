// ** React Imports
import { Fragment, useContext, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import {
  Modal,
  ModalBody,
  Button,
  Form,
  Input,
  Row,
  Col,
  TabContent,
  TabPane
} from 'reactstrap'
import { TabComponent, TabItemDirective, TabItemsDirective } from "@syncfusion/ej2-react-navigations"
import { convertToLocalDate, formatDate, getLineNumber, getSelectOrganization, isObjEmpty } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { TextInput } from '@components/input'
import { IContext, PriceListContext } from './useContext'
import TabOrderDetail from './components/tabOrderDetail'
import { usePriceList } from './hooks'
import { notificationError, notificationSuccess, messageBoxError } from '@components/notifications'
import ModalHeader from '@components/modal-header'
import { SelectBox } from '@components/select'
import { MODULECODE } from '@src/domain/constants'
import { useCodeSyntax } from '@src/views/system/codesyntax/hooks'
import { checkNull } from '@src/utility/hooks/checkNull'
import { IFDataPriceList } from '@src/domain/models/IPriceList'
import { mapObjectError, connectString } from '@src/utility/context/map-object'
import { IFileResponse } from '@src/domain/models/IFileResponse'
import { loadOptionsVendor } from '@src/views/shared-modal/function/loadOption'
import { userSubject } from '@src/configs/acl/ability'
import TabAttachFile from '@src/views/shared-modal/component/tabAttachFile'
import DatePickerInput from '@components/datepicker'
import { getOptionsVendor } from '@src/views/shared-modal/function/getData'
import ModalFooterView from '@components/modal-footer-view'
import SelectTableBox from '@components/select/select-table'
import { columnsSelectTable_Code_Name } from '@src/utility/selectTable'
import '@src/assets/scss/custom.scss'

const ModalComponent = () => {
  const { t } = useTranslation()
  const { addPriceListApi, editPriceListApi, checkInit, getListPriceListApi } = usePriceList()
  // ** Props
  const {
    setDataDeleteDetail,
    setDataTableDetail,
    setDataItem,
    optionUnit,
    dataTableDetail,
    dataDeleteDetail,
    optionCurrency,
    openModal,
    handleModal,
    dataItem,
    typeModal,
    setTypeModal,
    windowSize
  } = useContext<IContext>(PriceListContext)

  const [optionVendor, setOptionVendor] = useState<any[]>([])
  const [activeTab, setActiveTab] = useState<number>(0)
  const [listFile, setListFile] = useState<IFileResponse[]>([])
  const [oldPriceListInfo, setOldPriceListInfo] = useState<any>({})
  // const stageId = 'pricelist'
  const [dynamicFormObject] = useState<Record<string, any>>({})

  const defaultValues: IFDataPriceList = {
    code: '',
    name: '',
    objectId: '',
    objectName: '',
    startDate: new Date(),
    endDate: undefined,
    purchaseType: 0,
    description: '',
    date: undefined,
    status: 1,
    type: 1,
    isAuto: true,
    moduleCode: MODULECODE.PL,
    organizationId: getSelectOrganization()?.id
  }

  const formSchema = yup.object().shape({
    code: yup.string().nullable().when([], {
      is: () => getValues('isAuto') === false,
      then: yup.string()
        .required(connectString(t, ['priceListCode', 'isRequired']))
        .matches(/^(?!.*[\u00C0-\u1FFF\u2C00-\uD7FF])\S+$/, t("notContainSpecialCharacters"))
        .max(50, connectString(t, ["priceListCode", "must less than 50 characters"]))
        .min(2, connectString(t, ["priceListCode", "must greater than 2 characters"]))
    }),
    objectId: yup.string().required(connectString(t, ['requestChoose', 'Vendor'])).nullable(),
    name: yup.string().required(connectString(t, ['priceListName', 'isRequired'])),
    currency: yup.string().required(connectString(t, ['Currency', 'isRequired'])),
    startDate: yup
      .date().typeError(`${t("ErrorType")}`)
      .required(connectString(t, ['requestEnter', 'startDate']))
  })
  
  const formSchemaDetail = yup.object().shape({
    productId: yup.string().required(connectString(t, ['requestEnter', 'Product'])),
    quantityMin: yup.number().nullable().min(0.0000001, connectString(t, ['requestEnter', 'Quantity'])),
    unitPriceBuy: yup.number().nullable().min(0.0000001, connectString(t, ['requestEnter', 'UnitPrice']))
  })


  const {
    control,
    setValue,
    reset,
    watch,
    handleSubmit,
    setError,
    getValues,
    clearErrors,
    formState: { errors }
  } = useForm<IFDataPriceList>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })

  const {
    getCodeSyntaxPagingApi
  } = useCodeSyntax()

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

  const getCodeSyntax = () => {
    getCodeSyntaxPagingApi({
      $syntaxCode: defaultValues.moduleCode,
      $status: 0
    })
      .unwrap()
      .then((rs: any) => {
        setValue("code", rs?.code)
        clearErrors('code')
      })
      .catch(() => {
        notificationError(t('getDataError'))
      })
  }

  useEffect(() => {
    if (openModal === true && typeModal === 'Add') {
      getCodeSyntax()
      if (optionCurrency && optionCurrency?.length > 0) {
        setValue('currency', optionCurrency[0]?.code)
        setValue('currencyName', optionCurrency[0]?.name)
      }
    }
  }, [watch("isAuto"), openModal])


  const handleModalOpened = () => {
    if (!isObjEmpty(dataItem) && (typeModal === 'Edit' || typeModal === 'View')) {
      Object.entries(dataItem).forEach(
        ([name, value]: any) => {
          if (name !== 'details' && name !== null) {
            setValue(name, value)
            if (name.includes("Date") || name.includes("date")) {
              setValue(name, checkNull(value) ? new Date(value) : undefined)
            }
          } else if (name === 'details') {
            setDataTableDetail([...value]?.map((a: any) => ({ ...a, rowId: a.id })))
          }
        }
      )
      setValue('dateRange', [new Date(dataItem.startDate), new Date(dataItem.endDate)])
      setListFile(dataItem.files || [])
      setValue('currency', optionCurrency[0]?.code)
      setValue('currencyName', optionCurrency[0]?.name)
    } else {
      if (optionCurrency && optionCurrency?.length > 0) {
        setValue('currency', optionCurrency[0]?.code)
        setValue('currencyName', optionCurrency[0]?.name)
      }
    }

    getOptionsVendor({setOption: setOptionVendor})
  }

  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    clearErrors()
    reset()
    setDataItem({})
    setDataDeleteDetail([])
    setDataTableDetail([])
    setDataItem({})
    setActiveTab(0)
    setListFile([])
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModal()
    reset()
    clearErrors()
    setDataItem({})
    setDataTableDetail([])
    setDataDeleteDetail([])
    setDataItem({})
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    if (typeModal === 'Edit' || typeModal === 'Add') {
      return (
        <Fragment>
          <Button
            color='primary'
            disabled={!checkInit}
            onClick={() => {
              setValue('typeSubmit', 1)
              handleSubmit(onSubmit)()
            }}
            className='update-btn update-todo-item me-1'>
            {t('Save and Close')}
          </Button>
          <Button
            color='primary'
            disabled={!checkInit}
            onClick={() => {
              setValue('typeSubmit', 2)
              handleSubmit(onSubmit)()
            }}
            className='update-btn update-todo-item me-1'>
            {t('Save and Add new')}
          </Button>
          <Button color="secondary" onClick={handleCancel} outline>
            {t('Close')}
          </Button>
        </Fragment>
      )
    } else if (typeModal === 'View') {
      return (
        <ModalFooterView
          createdDate={dataItem.createdDate}
          updatedDate={dataItem.updatedDate}
          createdByName={dataItem.createdByName}
          updatedByName={dataItem.updatedByName}
          handleModal={handleModal}
        />
      )
    }
  }

  const onSubmit = async(data: IFDataPriceList) => {
    if (oldPriceListInfo) {
      const newStartDate = formatDate(data.startDate)
      const oldStartDate = formatDate(oldPriceListInfo.startDate)
      if (newStartDate && oldStartDate && newStartDate <= oldStartDate) {
        messageBoxError(t, connectString(t, ['requestChoose', 'Start Date', 'Greater than', 'StartDateOfPriceList', `${oldPriceListInfo.code}`]))
        return
      }
    }

    if (dataTableDetail.length === 0) {
      messageBoxError(t, connectString(t, ['Detail', 'blank']))
      return
    }
    try {
      await yup.array().of(formSchemaDetail).validate(dataTableDetail, { abortEarly: false })
    } catch (validationErrors: any) {
      const errors = validationErrors.inner?.map((err: any) => {
        const line = getLineNumber(err.path)
        return connectString(t, [`${t('Line')} ${line}: ${err.message}`])
      })
      notificationError(errors.join('\n'))
      return
    }

    const obj = {
      ...data,
      startDate: convertToLocalDate(data.startDate),
      files: listFile,
      details: dataTableDetail.map((a: any, i: number) => ({ ...a, displayOrder: i + 1 })),
      deletes: dataDeleteDetail,
      ...dynamicFormObject
    }
    if (typeModal === 'Edit') {
      editPriceListApi(obj).unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            if (data.typeSubmit === 1) {
              handleCancel()
            } else if (data.typeSubmit === 2) {
              handleModalClosed()
              if (setTypeModal) {
                setTypeModal('Add')
              }
              getCodeSyntax()
            }
            notificationSuccess(t('editSuccess'))
          } else {
            mapObjectError(rs, setError, t)
            notificationError(t('editFailed'))
          }
        })
        .catch(() => notificationError(t('editFailed')))
    }
    if (typeModal === 'Add') {
      addPriceListApi(obj).unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            if (data.typeSubmit === 1) {
              handleCancel()
            } else if (data.typeSubmit === 2) {
              handleModalClosed()
              if (setTypeModal) {
                setTypeModal('Add')
              }
              getCodeSyntax()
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

  const handleCallbackVendor = (vendor: any) => {
    setValue("objectId", vendor?.id)
    setValue("objectName", vendor?.label)
    setValue("objectCode", vendor?.key)
  }

  const handleCheckOldPriceList = (id: any) => {
    getListPriceListApi({ $objectId: id, $status: 1 }).unwrap()
      .then((rs: any) => {
        if (rs.length > 0) {
          const maxItem = rs.reduce((prev: any, curr: any) => (new Date(prev.startDate).getTime() > new Date(curr.startDate).getTime() ? prev : curr)
          )
          const oldDate = new Date(maxItem.startDate)
          setOldPriceListInfo({ startDate: oldDate, code: maxItem.key })
        } else {
          setOldPriceListInfo(null)
        }
      })
      .catch(() => {
        notificationError(t('getDataError'))
      })
  }

  return (
    <Modal
      isOpen={openModal}
      toggle={handleModal}
      className='modal-dialog-centered modal-xl'
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop={'static'}
      keyboard={false}
    >
      <Form id='form-modal-priceList' className='todo-modal' onSubmit={handleSubmit(onSubmit)}>
        <ModalHeader typeModal={typeModal} handleModal={handleModal} title='Price list' />
        <Scrollbars
          autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            <section>
              <div className='box form-box__border mb-1'>
                <h5 className="m-0 form-box__border--title">{t('generalInformation')}</h5>
                <Row className='m-0 gy-1 mb-1'>
                  {typeModal === 'Add' ? <Col lg={6} md={12} xs={12}>
                    <div className="d-flex">
                      <TextInput
                        control={control}
                        name='code'
                        label={t('priceListCode')}
                        required={!watch("isAuto")}
                        labelSize='flex-grow-1 form-row-inline label-small me-25'
                        errors={errors.code}
                        readOnly={watch("isAuto")}
                        // placeholder={watch("isAuto") ? t("AutomaticGeneration") : t('')}
                        disabled={watch("isAuto") || typeModal === 'Edit' || typeModal === 'View'}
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
                  </Col> : <Col lg={6} md={12} xs={12}>
                    <TextInput
                      control={control}
                      name='code'
                      label={t('priceListCode')}
                      required={true}
                      labelSize='label-small'
                      errors={errors.code}
                      placeholder={watch("isAuto") ? t("AutomaticGeneration") : t('')}
                      disabled={watch("isAuto") || typeModal === 'View'}
                    />
                  </Col>}
                  <Col lg={6} md={12} xs={12}>
                    <TextInput
                      control={control}
                      name='name'
                      label={t('priceListName')}
                      required={true}
                      labelSize='label-small'
                      errors={errors.name}
                      disabled={typeModal === 'View'}
                      placeholder={t('priceListName')}
                    />
                  </Col>
                  <Col lg={6} md={12} xs={12}>
                    <SelectTableBox
                      control={control}
                      name='objectId'
                      label={t('Vendor')}
                      columns={columnsSelectTable_Code_Name}
                      required={true}
                      labelSize='label-small'
                      errors={errors.objectId}
                      options={optionVendor}
                      loadOptions={(a: any, b: any) => loadOptionsVendor(a, b)}
                      placeholder={t('')}
                      callback={(vendor: any) => {
                        handleCallbackVendor(vendor)
                        if (vendor?.id) {
                          handleCheckOldPriceList(vendor.id)
                        } else {
                          setOldPriceListInfo(null)
                        }
                      }}
                      disabled={typeModal === 'View'}
                      isView={typeModal === 'View'}
                      nameView='objectName'
                      isClearable={true}
                    />
                  </Col>
                  <Col lg={6} md={12} xs={12}>
                    <SelectBox
                      control={control}
                      name={"currency"}
                      label={t("Currency")}
                      options={optionCurrency}
                      required={true}
                      errors={errors.currency}
                      disabled={typeModal === 'View'}
                      labelSize='label-small'
                      placeholder={t('')}
                      callback={(val: any) => {
                        setValue('currency', val?.code)
                        setValue('currencyName', val?.name)
                      }}
                      isClearable={false}
                    />
                  </Col>

                  <Col lg={6} md={12} xs={12}>
                    <DatePickerInput
                      control={control}
                      name='startDate'
                      required={true}
                      disabled={typeModal === 'View'}
                      label={t('startDate')}
                      labelSize='label-small'
                      errors={errors.startDate}
                    />
                  </Col>

                  <Col xs={12}>
                    <TextInput
                      control={control}
                      name='description'
                      type='textarea'
                      disabled={typeModal === 'View'}
                      label={t('Note')}
                      required={false}
                      labelSize='label-small'
                    />
                  </Col>
                </Row>
              </div>

              {/* <DynamicExtensionColumn
                stateId={stageId}
                windowSize={windowSize}
                onDataChange={setDynamicFormObject}
                dataItem={dataItem}
              /> */}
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
                  <TabItemDirective headerText={`${t('Detail')} (${dataTableDetail?.length})`} />
                  <TabItemDirective headerText={`${t('File attached')} (${listFile?.length})`} />
                </TabItemsDirective>
              </TabComponent>
              <div className="box form-box__border d-flex flex-column h-100">
                <TabContent activeTab={activeTab}>
                  <TabPane tabId={0}>
                    <TabOrderDetail
                      openModal={openModal}
                      typeModal={typeModal}
                      setDataDeleteDetail={setDataDeleteDetail}
                      dataTableDetail={dataTableDetail}
                      setDataTableDetail={setDataTableDetail}
                      optionUnit={optionUnit}
                      validate = {formSchemaDetail}
                    />
                  </TabPane>

                  <TabPane tabId={1}>
                    <TabAttachFile
                      id={dataItem?.id}
                      typeModal={typeModal}
                      listFile={listFile}
                      setListFile={setListFile}
                      editApi={editPriceListApi}
                      userSubject={userSubject.AdvanceRequest}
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
    </Modal>
  )
}

export default ModalComponent