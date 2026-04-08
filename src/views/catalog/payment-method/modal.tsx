// ** React Imports
import { Fragment, useContext, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Modal, ModalBody, Button, Form, Row, Col } from 'reactstrap'
import * as yup from "yup"
import { yupResolver } from '@hookform/resolvers/yup'
import { getCurrentOrganizationId, isObjEmpty } from '@src/utility/Utils'
import { PaymentMethodContext } from './useContext'
import { useTranslation } from 'react-i18next'
import { usePaymentMethod } from './hooks'
import { IFDataPaymentMethod } from '@src/domain/models/IPaymentMethod'
import {TextInput} from '@components/input'
import {SelectBox} from '@components/select'
import { notificationSuccess, notificationError } from '@components/notifications'
import ModalHeader from '@components/modal-header'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { connectString } from '@src/utility/context/map-object'
import { getOption } from '@src/utility/stores/getOption'

const ModalComponent = () => {
  // ** Props
  const { t } = useTranslation()
  const { openModal, handleModal, dataItem, typeModal, setDataItem } = useContext(PaymentMethodContext)
  // ** States
  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }
  const {
    addPaymentMethodApi,
    editPaymentMethodApi
  } = usePaymentMethod()

  // ** States
  const formSchema = yup.object().shape({
    code: yup
      .string()
      .required(connectString(t, ['paymentMethodCode', 'isRequired']))
      .matches(/^[A-Za-z0-9]+$/, t("notContainSpecialCharacters"))
      .max(50, connectString(t, ["paymentMethodCode", "must less than 50 characters"])),
    name: yup.string()
      .required(connectString(t, ['paymentMethodName', 'isRequired']))
      .max(255, connectString(t, ['paymentMethodName', "must less than 255 characters"])),
    description: yup
      .string()
      .max(500, connectString(t, ["Description", "must less than 500 characters"]))
  })

  const optionStatusActive = getOption({name: 'TRANG_THAI_SU_DUNG'})
  const defaultValues: IFDataPaymentMethod = {
    description: "",
    id: "",
    code: "",
    name: "",
    displayOrder: 0,
    status: 1,
    organizationId: getCurrentOrganizationId()
  }

  const {
    control,
    handleSubmit,
    clearErrors,
    reset,
    setValue,
    // watch,
    setError,
    formState: { errors }
  } = useForm<IFDataPaymentMethod>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })
  const [windowSize, setWindowSize] = useState(getWindowSize())

  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize(getWindowSize())
    }
    window.addEventListener("resize", handleWindowResize)
    return () => {
      window.removeEventListener("resize", handleWindowResize)
    }
  }, [])

  // ** Function to run when sidebar opens
  const handleFormOpened = () => {
    if (!isObjEmpty(dataItem)) {
      Object.entries(dataItem).forEach(
        ([name, value]: any) => {
          if (name.includes("Date") || name.includes("date")) {
            setValue(name, value ? new Date(value) : undefined)
          } else {
            setValue(name, value)
          }
        }
      )
    } else {
      reset()
    }
  }

  // ** Function to run when sidebar closes
  const handleFormClosed = () => {
    clearErrors()
    reset()
    setDataItem({}) 
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color="primary" className="mb-75 me-1">
          {t('Save')}
        </Button>
        <Button color="secondary" onClick={handleModal} outline className="mb-75 me-1">
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const mapOjectError = (rs: any) => {
    for (let i = 0; i < rs.errors.length; i++) {
      setError(
        rs.errors[i].propertyName.toLowerCase(),
        { type: 'custom', message: `${t(rs.errors[i].errorMessage)}`}
      )
    }
  }

  const onSubmit = (data: any) => {
    if (typeModal === 'Add') {
      addPaymentMethodApi(data).unwrap()
        .then((rs:any) => {
          if (rs.isValid === true) {
            handleFormClosed()
            handleModal()
            notificationSuccess(t('addSuccess'))
          } else {
            mapOjectError(rs)
            notificationError(t('addFailed')) 

          }
        })
        .catch(() => notificationError(t('addFailed')))
    } else {
      editPaymentMethodApi(data).unwrap()
        .then((rs:any) => {
          if (rs.isValid === true) {
            handleFormClosed()
            handleModal()
            notificationSuccess(t("editSuccess"))
          } else {
            mapOjectError(rs)
            notificationError(t('editFailed')) 

          }
        })
        .catch(() => notificationError(t('editFailed')))
    }
  }
  return (
    <Modal
      isOpen={openModal}
      toggle={handleModal}
      className='modal-dialog-centered modal-lg'
      contentClassName='p-0'
      onOpened={handleFormOpened}
      onClosed={handleFormClosed}
    >
      <Form id='form-modal-globalzone' className='todo-modal' onSubmit={handleSubmit(onSubmit)}>
        <ModalHeader handleModal={handleModal} typeModal={typeModal} title='paymentMethod' />
        <Scrollbars
          autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            <div>
              <Row className="m-0 gy-1 mb-2 me-1">
                <Col md={12} xs={12}>
                  <TextInput
                    control={control}
                    name='code'
                    label={t('paymentMethodCode')}
                    disabled={typeModal === 'Detail'}
                    required={true}
                    labelSize='d-flex form-row-inline label-large'
                    errors={errors.code} />
                </Col>
                <Col md={12} xs={12}>
                  <TextInput
                    control={control}
                    name='name'
                    label={t('paymentMethodName')}
                    disabled={typeModal === 'Detail'}
                    required={true}
                    labelSize='d-flex form-row-inline label-large'
                    errors={errors.name} />
                </Col>
                <Col md={7} xs={7}>
                  <SelectBox
                    control={control}
                    name="status"
                    labelSize='d-flex form-row-inline label-large'
                    label={t("Status")}
                    disabled={typeModal === 'Detail'}
                    errors={errors.status}
                    placeholder={t("Select")}
                    options={optionStatusActive}
                  />
                </Col>
                <Col md={5} xs={5}>
                  <TextInput
                    control={control}
                    name='displayOrder'
                    type='number'
                    disabled={typeModal === 'Detail'}
                    label={t('Display order')}
                    labelSize='d-flex form-row-inline label-medium'
                    errors={errors.displayOrder} />
                </Col>
                <Col md={12} xs={12}>
                  <TextInput
                    control={control}
                    name='description'
                    type='textarea'
                    row={3}
                    disabled={typeModal === 'Detail'}
                    label={t('Description')}
                    labelSize='d-flex form-row-inline label-large'
                    errors={errors.description} />
                </Col>
              </Row>
            </div>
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
