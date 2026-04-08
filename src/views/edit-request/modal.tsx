// ** React Imports
import { Fragment, useContext, useEffect, useState } from 'react'

// ** Third Party Components
import { X } from 'becoxy-icons'
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { DatePickerComponent } from '@syncfusion/ej2-react-calendars'
import {
  Modal,
  ModalBody,
  Button,
  Form,
  Label,
  Row,
  Col
} from 'reactstrap'

// ** Styles Imports
// import { isObjEmpty } from '@src/utility/Utils'
import { isObjEmpty } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import {TextInput} from '@components/input'
import { IContext, EditRequestContext, IItem } from './useContext'
import {SelectBox} from '@components/select'
import { checkNull } from '@src/utility/hooks/checkNull'
import { useEditRequest } from './hooks'
import { notificationError, notificationSuccess } from '@components/notifications'
import { usePurchaseRequest } from '../purchase-request/hooks'
import { useObject} from '../object/hook'
import { getOption } from '@src/utility/stores/getOption'

// ** Modal Header
const ModalHeader = (props: any) => {
  // ** Props
  const { children, handleModal } = props

  return (
    <div className='modal-header d-flex align-items-center justify-content-between mb-1'>
      <h5 className='modal-title'>{children}</h5>
      <div className='todo-item-action d-flex align-items-center'>
        <X
          className='fw-normal mt-25 cursor-pointer'
          fontSize={16}
          onClick={handleModal}
        />
      </div>
    </div>
  )
}

const ModalComponent = () => {
  const { t } = useTranslation()
  const { getListPurchaseRequestApi } = usePurchaseRequest()
  const { getListObjectApi } = useObject()
  const { addEditRequestApi, editEditRequestApi } = useEditRequest()
  // ** Props
  const { openModal, handleModal, dataItem, typeModal, windowSize, typeRequest, setTypeRequest, setDataItem } = useContext<IContext>(EditRequestContext)

  const [optionPurchaseRequest, setOptionPurChaseRequest] = useState<any[]>([])
  const [optionVendor, setOptionVendor] = useState<any[]>([])
  const optionApprovedStatus = getOption({name: 'TRANG_THAI_DUYET'})
  const RequestType = getOption({name: 'Type_create_edit_request'})
  const defaultValues: IItem = {
    title:'',
    type: 0,
    reason: '',
    date: new Date(),
    status: 0
  }

  const formSchema = yup.object().shape({
    purchaseRequestId: yup.string().nullable()
      .when('type', {
        is: (type:any) => type === 0,
        then: yup.string().required('Yêu cầu chọn đề nghị mua hàng')
      }),
    purchaseOrderId: yup.string().nullable()
      .when('type', {
        is: (type:any) => type === 1,
        then: yup.string().required('Yêu cầu chọn đơn mua hàng')
      }),
    reason: yup.string().required("Yêu cầu nhập lý do").max(250, "Lý do không vượt quá 250 ký tự"),
    date: yup.date().required("Yêu cầu chọn ngày đề nghị")
  })

  const {
    control,
    setValue,
    handleSubmit,
    // setFocus,
    reset,
    resetField,
    clearErrors,
    formState: { errors }
  } = useForm<IItem>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })

  useEffect(() => {
    if (openModal === true) {
      getListPurchaseRequestApi('1').unwrap()
        .then((rs:any) => {
          setTimeout(() => {
            setOptionPurChaseRequest(rs)
          }, 500)
        })
        .catch(() => notificationError(t(t('getDataError'))))

      //get setOptionVendor option
      getListObjectApi('1').unwrap()
        .then((rs:any) => {
          setTimeout(() => {
            setOptionVendor(rs)
          }, 500)
        })
        .catch(() => notificationError(t(t('getDataError'))))

    }
  }, [openModal])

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

  const TitleComp = () => {
    return (typeRequest === 0 ? <SelectBox
      control={control}
      name='purchaseRequestId'
      label={t('Purchase request')}
      required={true}
      labelSize='label-medium'
      errors={errors.purchaseRequestId}
      options={optionPurchaseRequest}
      placeholder={t('selectPurchaseRequest')}
      callback={(rs:any) => {
        const item = optionPurchaseRequest.find(x => x.value === rs.value)
        if (item) {
          setValue('title', item.key)
        }
      }}
    /> : <SelectBox
      control={control}
      name='purchaseOrderId'
      label={t('Purchase order')}
      required={true}
      labelSize='label-medium'
      errors={errors.purchaseOrderId}
      options={optionPurchaseRequest}
      placeholder={t('selectPurchaseOrder')}
      callback={(rs:any) => {
        const item = optionPurchaseRequest.find(x => x.value === rs.value)
        if (item) {
          setValue('title', item.key)
        }
      }}
    />
    )
  }

  const handleModalOpened = () => {
    if (!isObjEmpty(dataItem) && (typeModal === 'Edit' || typeModal === 'View')) {
      setTimeout(() => {
        Object.entries(dataItem).forEach(
          ([name, value]: any) =>  {
            setValue(name, value)
            if (name.includes("Date") || name.includes("date")) {
              setValue(name, checkNull(value) ? new Date(value) : undefined)
            }
          }
        )
      }, 200)
    }
  }

  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    clearErrors()
    reset()
    setDataItem([])
    setOptionPurChaseRequest([])
    setOptionVendor([])
  }

  // ** Returns sidebar title
  const handleModalTitle = () => {
    if (typeModal === 'Edit') {
      return t('editEditRequest')
    } else if (typeModal === 'Add') {
      return t('addEditRequest')
    } {
      return t('viewEditRequest')
    }
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModal()
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    if (typeModal === 'Edit' || typeModal === 'Add') {
      return (
        <Fragment>
          <Button color='primary' className='update-btn update-todo-item me-1'>
            {t('Save')}
          </Button>
          <Button color='secondary' onClick={handleCancel} outline>
            {t('Close')}
          </Button>
        </Fragment>
      )
    } else {
      return (
        <Fragment>
          <Button color='secondary' onClick={handleModal} outline>
            {t('Close')}
          </Button>
        </Fragment>
      )
    }
  }

  const onSubmit = (data: IItem) => {
    Object.keys(data).forEach((name: string, value: any) => {
      if (value === null) {
        delete data[name as keyof IItem]
      }
    })
    if (typeModal === 'Edit') {
      editEditRequestApi(data)
        .unwrap()
        .then((rs:any) => {
          if (rs.errors.length === 0) {
            handleModal()
            notificationSuccess(t('editSuccess'))
          } else {
            notificationError(t(rs.errors[0].errorMessage))
          }
        })
        .catch()
    }
    if (typeModal === 'Add') {
      addEditRequestApi(data)
        .unwrap()
        .then((rs:any) => {
          if (rs.errors.length === 0) {
            handleModal()
            notificationSuccess(t('addSuccess'))
          } else {
            notificationError(t(rs.errors[0].errorMessage))
          }
        })
        .catch()
    }
  }
  
  return (
    <Modal
      isOpen={openModal}
      toggle={handleModal}
      className='modal-dialog-centered modal-xl'
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
    >
      <Form
        id='form-modal-tenants'
        className='todo-modal'
        onSubmit={handleSubmit(onSubmit)}
      >
        <ModalHeader handleModal={handleModal}>
          {handleModalTitle()}
        </ModalHeader>
        <Scrollbars
          autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>

            <section>
              <Row className='gy-1 mb-1'>
                <Col lg={6} md={12} xs={12}>
                  <SelectBox
                    control={control}
                    name='type'
                    label={t('requestType')}
                    required={true}
                    labelSize='label-medium'
                    errors={errors.type}
                    options={RequestType}
                    placeholder={t('selectType')}
                    callback={(a: any) => {
                      setTypeRequest(a.value)
                      resetField('purchaseOrderId')
                      resetField('purchaseRequestId')
                      resetField('title')
                    }}
                  />
                </Col>
                <Col lg={6} md={12} xs={12}>
                  <TitleComp></TitleComp>
                </Col>
                <Col lg={6} md={12} xs={12}>
                  <div className='d-flex form-row-inline label-medium'>
                    <Label className='form-label'>{t('requestDate')} <span className="text-danger">*</span></Label>
                    <div className='form-input-content'>
                      <Controller
                        name='date'
                        control={control}
                        render={({field: {value, onChange}}) => (
                          <DatePickerComponent
                            openOnFocus={true}
                            cssClass='sync-datepicker'
                            value={value}
                            name='startDate'
                            placeholder={t('pickDate')}
                            onChange={(e: any) => onChange(e.target.value)}
                          />
                        )}
                      />
                    </div>
                  </div>
                </Col>
                <Col lg={6} md={12} xs={12}>
                  <SelectBox
                    control={control}
                    name='vendorId'
                    label={t('Vendor')}
                    required={false}
                    labelSize='label-medium'
                    errors={false}
                    options={optionVendor}
                    placeholder={t('selectVendor')}
                    callback={null}
                  />
                </Col>

                <Col lg={6} md={12} xs={12}>
                  <SelectBox
                    control={control}
                    name='status'
                    label={t('Status')}
                    required={false}
                    labelSize='label-medium'
                    errors={false}
                    options={optionApprovedStatus}
                    placeholder={t('selectStatus')}
                    callback={null}
                  />
                </Col>

                <Col xs={12}>
                  <TextInput
                    control={control}
                    name='reason'
                    type='textarea'
                    label={t('Reason')}
                    required={true}
                    labelSize='label-medium'
                    errors={errors.reason}
                  />
                </Col>

              </Row>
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

export default ModalComponent