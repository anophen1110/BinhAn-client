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
  // Label, 
  Row,
  Col,
  TabContent,
  TabPane,
  Input
} from 'reactstrap'
import { TabComponent, TabItemDirective, TabItemsDirective } from "@syncfusion/ej2-react-navigations"
import { convertToLocalDate, getCurrentOrganizationId, isObjEmpty } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { RadioInput, TextInput } from '@components/input'
import { IContext, PurchaserecommendContext } from './useContext'
import TabOrderDetail from './components/tabOrderDetail'
import { notificationError, notificationSuccess, messageBoxError } from '@components/notifications'
import ModalHeader from '@components/modal-header'
import { SelectBox } from '@components/select'
import { MODULECODE } from '@src/domain/constants'
import { useCodeSyntax } from '@src/views/system/codesyntax/hooks'
import { checkNull } from '@src/utility/hooks/checkNull'
import { mapObjectError, connectString } from '@src/utility/context/map-object'
import { IFileResponse } from '@src/domain/models/IFileResponse'
import { useObject } from '@src/views/object/hook'

import { userSubject } from '@src/configs/acl/ability'
import TabAttachFile from '@src/views/shared-modal/component/tabAttachFile'
import { IFDataPurchaserecommend } from '@src/domain/models/IPurchaseRecommends'
import { usePurchaserecommend } from './hooks'
import DatePickerInput from '@components/datepicker'
import api from '@src/infra/api'
import { getOption } from '@src/utility/stores/getOption'
import ModalFooterView from '@components/modal-footer-view'
import { checkHasWorkflow } from '../workflow/utility/Utils'

const ModalComponent = () => {
  const { t } = useTranslation()
  const { addPurchaserecommendApi, editPurchaserecommendApi, checkInit } = usePurchaserecommend()
  // ** Props
  const {
    setDataTableDetail,
    setDataItem,
    optionUnit,
    dataTableDetail,
    optionCurrency,
    openModal,
    handleModalDX,
    dataItem,
    typeModal,
    windowSize,
    openModalDX,
    typeModalDX,
    dataSetDX,
    setTypeModalDX
  } = useContext<IContext>(PurchaserecommendContext)

  const defaultValues: IFDataPurchaserecommend = {
    code: '',
    name: '',
    date: new Date(),
    status: 0,
    typeWorkflow: 1,
    isAuto: true,
    moduleCode: MODULECODE.DXMH,
    organizationId: getCurrentOrganizationId()
  }

  const formSchema = yup.object().shape({
    code: yup.string().nullable().when([], {
      is: () => getValues('isAuto'), then: yup.string().required(connectString(t, ['requestEnter', 'NumberOfVotes']))
    })
    /* startDate: yup
       .date().typeError(`${t("ErrorType")}`)
       .required(connectString(t, ['requestEnter', 'startDate'])),
     endDate: yup
       .date().typeError(`${t("ErrorType")}`)
       .min(yup.ref('startDate'), connectString(t, ['endDate', 'mustGreaterThan', 'startDate']))*/
  })

  const {
    control,
    setValue,
    reset,
    watch,
    handleSubmit,
    setError,
    getValues,
    // setFocus,
    clearErrors,
    formState: { errors }
  } = useForm<IFDataPurchaserecommend>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })

  const [optionVendor, setOptionVendor] = useState<any[]>([])
  const [activeTab, setActiveTab] = useState<number>(0)
  const [listFile, setListFile] = useState<IFileResponse[]>([])
  const optionQuyTrinhDuyet = getOption({ name: 'QUY_TRINH_DUYET' }).filter(x => x.value <= 2)
  const optionStatus = getOption({ name: 'TRANG_THAI_DUYET' }).filter(x => x.value <= 2)
  const [dataDeleteDetail, setDataDeleteDetail] = useState<any[]>([])

  const hasWorkflow = checkHasWorkflow(userSubject.PurchaseRecommend)
  const {
    getCodeSyntaxPagingApi
  } = useCodeSyntax()
  const { getObjectPagingApi } = useObject()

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
    if (openModal || typeModalDX.modal?.value === 'Add') {
      api.userApi.getPagingUserApi({
        $filter: 'status==1',
        $order: 'createdDate;desc',
        $pageIndex: 1,
        $pageSize: 100,
        $keyword: ''
      })
        .then((rs: any) => {
          const options = rs.items.map((a: any) => ({ ...a, value: a.loginID, label: `${a.firstName} ${a.lastName}`, key: a.loginName }))
          setTimeout(async () => {
            if (typeModal === 'Add' || typeModalDX.modal?.value === 'Add') {
              const userId = await localStorage.getItem("sub")
              if (userId && userId !== "undefined") {
                const user = options.find((x: any) => x.value === userId)
                setValue('createdByName', `${user?.firstName} ${user?.lastName}`)
              }
            }
          }, 100)
        })
        .catch(() => {
          notificationError(t('getDataError'))
        })
    }
  }, [openModal, openModalDX.modal])
  useEffect(() => {
    if ((openModal === true || openModalDX.modal === true) && (typeModal === 'Add' || typeModalDX.modal?.value === 'Add')) {
      getCodeSyntaxPagingApi({
        $syntaxCode: defaultValues.moduleCode,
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
  }, [watch("isAuto"), openModal, openModalDX.modal])

  useEffect(() => {
    if (openModal === true || openModalDX.modal === true) {
      if (optionVendor?.length === 0) {
        getObjectPagingApi({
          Filter: 'isVendor==true;status==1;and',
          Order: 'createdDate;desc',
          PageNumber: 0,
          PageSize: 100,
          Keyword: ''
        })
          .unwrap()
          .then((rs: any) => {
            setTimeout(() => {
              const data = rs.items?.map((x: any) => ({ ...x, value: x.id, label: x.name, key: x.code }))
              setTimeout(() => {
                if (!isObjEmpty(dataItem) && (typeModalDX.modal?.value === 'Edit') && dataItem.vendorId) {
                  const filterList = [...data].filter((x: any) => x.value !== dataItem.vendorId)
                  const newData = [
                    {
                      value: dataItem.vendorId,
                      label: dataItem.vendorName,
                      key: dataItem.vendorCode,
                      image: dataItem.vendorImage
                    }, ...filterList
                  ]
                  setOptionVendor(newData)
                } else {
                  setOptionVendor(data)
                }
              }, 100)
            }, 100)
          })
          .catch(() => {
          })
      }
    }
  }, [openModal, openModalDX.modal])

  const handleModalOpened = () => {
    if (!isObjEmpty(dataSetDX.modal)) {
      Object.entries(dataSetDX.modal).forEach(
        ([name, value]: any) => {
          if (name !== 'details' && name !== null) {
            setValue(name, value)
            if (name.includes("Date") || name.includes("date")) {
              setValue(name, checkNull(value) ? new Date(value) : undefined)
            }
          } else if (name === 'details') {
            setDataTableDetail([...value]?.map((a: any) => ({
              ...a,
              purchaseRequestDetailId: a.id,
              quantity: a.subQuantity,
              quantityRecommende: a.subQuantity,
              unitCode: a.subUnitName
            })))
          }
        }
      )
    }
    if (!isObjEmpty(dataItem) && (typeModalDX.modal?.value === 'Edit' || typeModalDX.modal?.value === 'View' || typeModalDX.modal?.value === 'Update')) {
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
      setListFile(dataItem.files || [])
    } else {
      if (optionCurrency && optionCurrency?.length > 0) {
        setValue('currencyCode', optionCurrency[0]?.value)
        setValue('currencyName', optionCurrency[0].label)
      }
    }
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
    handleModalDX('modal')
    reset()
    clearErrors()
    setDataItem({})
    setDataTableDetail([])
    setDataDeleteDetail([])
    setDataItem({})
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return <Fragment>
      {typeModalDX !== 'View' && <Button
        color='primary'
        disabled={!checkInit}
        onClick={() => {
          setValue('typeSubmit', 1)
          setValue('isTransferProcess', true)
          handleSubmit(onSubmit)()
        }}
        className='update-btn update-todo-item me-1'>
        {t('SaveAndApproval')}
      </Button>}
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
  }

  const onSubmit = (data: IFDataPurchaserecommend) => {
    if (dataTableDetail.length === 0) {
      messageBoxError(t, connectString(t, ['Detail', 'blank']))
      return
    }

    for (let i: number = 0; i < dataTableDetail.length; i++) {
      const rowIndex = i + 1
      const row: any = dataTableDetail[i]
      if (row.quantityRecommende <= 0) {
        notificationError(connectString(t, ['Number of purchase requests', 'line', `${rowIndex}`, 'mustGreaterThan', '0']))
        return true
      }
      if (row.quantityRecommende > row.subQuantity) {
        notificationError(connectString(t, ['Number of purchase requests', 'line', `${rowIndex}`, 'mustLessThanOrEqualTo', 'quantityRequestDes']))
        return true
      }
      // if (row.productId === '' || isNullOrUndefined(row.productId)) {
      //   messageBoxError(t, connectString(t, ['Row', rowIndex.toString(), ': ', 'requestEnter', 'Product']))
      //   return
      // } else if (row.unitCode === '' || isNullOrUndefined(row.unitCode)) {
      //   messageBoxError(t, connectString(t, ['Row', rowIndex.toString(), ': ', 'requestEnter', 'unit']))
      //   return
      // }
    }

    const obj = {
      ...data,
      date: convertToLocalDate(data.date),
      files: listFile,
      hasWorkflow,
      details: dataTableDetail.map((a: any, i: number) => ({ ...a, displayOrder: i + 1 })),
      deletes: dataDeleteDetail
    }
    if (typeModalDX.modal?.value === 'Edit' || typeModalDX.modal?.value === 'Update') {
      editPurchaserecommendApi(obj).unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            if (data.typeSubmit === 1) {
              handleCancel()
            } else if (data.typeSubmit === 2) {
              handleModalClosed()
              if (setTypeModalDX) {
                setTypeModalDX((old: any) => ({ ...old, modal: 'Add' }))
              }
            }
            notificationSuccess(t('editSuccess'))
          } else {
            mapObjectError(rs, setError, t)
            notificationError(t('editFailed'))
          }
        })
        .catch(() => notificationError(t('editFailed')))
    }
    if (typeModal === 'Add' || typeModalDX.modal?.value === 'Add') {
      addPurchaserecommendApi(obj).unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            if (watch('typeSubmit') === 1) {
              handleCancel()
            } else if (watch('typeSubmit') === 2) {
              handleModalClosed()
              if (setTypeModalDX) {
                setTypeModalDX((old: any) => ({ ...old, modal: 'Add' }))
              }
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

  return (
    <Modal
      isOpen={openModalDX.modal}
      toggle={handleCancel}
      className='modal-xl'
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop={'static'}
      keyboard={false}
    >
      <Form id='form-modal-priceList' className='todo-modal' onSubmit={handleSubmit(onSubmit)}>
        <ModalHeader typeModal={typeModalDX.modal?.value} handleModal={handleCancel} title='Purchase recommend' />
        <Scrollbars
          autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            <section>
              <div className='box form-box__border mb-1'>
                <h5 className="m-0 form-box__border--title">{t('generalInformation')}</h5>
                <Row className='gy-1 mb-1'>
                  <Col lg={6} md={6} xs={12}>
                    <div className="d-flex">
                      <TextInput
                        control={control}
                        name='code'
                        label={t('NumberOfVotes')}
                        required={true}
                        labelSize='label-medium w-100'
                        errors={errors.code}
                        disabled={watch("isAuto") || typeModalDX.modal?.value === 'Edit' || typeModalDX.modal?.value === 'View'}
                      />
                      <Input
                        className={`ms-50 ${typeModalDX.modal?.value !== 'Add' ? 'd-none' : ''}`}
                        defaultChecked={(watch('isAuto') === true)}
                        onChange={(e: any) => {
                          setValue('isAuto', !!e.target.checked)
                        }}
                        type='checkbox'
                      />
                    </div>
                  </Col>
                  <Col lg={6} md={12} xs={12}>
                    <DatePickerInput
                      control={control}
                      name='date'
                      label={t('createdDate')}
                      labelSize='label-medium'
                      disabled={typeModalDX.modal?.value === 'View' || typeModalDX.modal?.value === 'Update'}
                      required={true}
                      errors={errors.date}
                    />
                  </Col>
                  <Col lg={6} md={12} xs={12}>
                    <TextInput
                      control={control}
                      name='createdByName'
                      disabled={true}
                      label={t('CreatedBy')}
                      labelSize='label-medium'
                    />
                  </Col>
                  <Col lg={6} md={12} xs={12}>
                    <SelectBox
                      control={control}
                      name='status'
                      label={t('Status')}
                      labelSize='label-medium'
                      errors={null}
                      disabled={true}
                      options={optionStatus}
                      placeholder={t('selectStatus')}
                      callback={null}
                      required={false}
                      isClearable={false}
                    />
                  </Col>
                  <Col lg={6} md={12} xs={12}>
                    <SelectBox
                      control={control}
                      name={"currencyCode"}
                      label={t("Currency")}
                      options={optionCurrency}
                      required={true}
                      errors={errors.currencyCode}
                      disabled={typeModalDX.modal?.value === 'View' || typeModalDX.modal?.value === 'Update'}
                      labelSize='label-medium'
                      placeholder={t('')}
                      callback={(val: any) => {
                        setValue('currencyCode', val?.value)
                        setValue('currencyName', val?.label)
                      }}
                      isClearable={false}
                    />
                  </Col>
                  <Col lg={12} md={12} xs={12}>
                    <TextInput
                      control={control}
                      name='note'
                      type='textarea'
                      disabled={typeModalDX.modal?.value === 'View' || typeModalDX.modal?.value === 'Update'}
                      label={t('Note')}
                      required={false}
                      labelSize='label-medium'
                    />
                  </Col>
                  <Col md={6} xs={12}>
                    <RadioInput
                      control={control}
                      name='typeWorkflow'
                      label='ApprovalProcess'
                      marginElement={20}
                      labelSize='ms-3 me-3'
                      disabled={typeModalDX.modal?.value === 'View' || typeModalDX.modal?.value === 'Update'}
                      radioOptions={optionQuyTrinhDuyet}
                    />
                  </Col>
                </Row>
              </div>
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
                      openModal={openModal || openModalDX.modal}
                      typeModalDX={typeModalDX}
                      setDataDeleteDetail={setDataDeleteDetail}
                      dataTableDetail={dataTableDetail}
                      setDataTableDetail={setDataTableDetail}
                      optionUnit={optionUnit}
                      windowSize={windowSize}
                    />
                  </TabPane>
                  <TabPane tabId={1}>
                    <TabAttachFile
                      id={dataItem?.id}
                      typeModal={typeModalDX.modal}
                      listFile={listFile}
                      setListFile={setListFile}
                      editApi={editPurchaserecommendApi}
                      userSubject={userSubject.PurchaseRecommend}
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
          {typeModalDX.modal?.value === 'View' ? <ModalFooterView
            createdDate={dataItem?.createdDate}
            updatedDate={dataItem?.updatedDate}
            createdByName={dataItem?.createdByName}
            updatedByName={dataItem?.updatedByName}
            handleModal={handleCancel}
          /> : renderFooterButtons()}
        </div>
      </Form>
    </Modal>
  )
}

export default ModalComponent