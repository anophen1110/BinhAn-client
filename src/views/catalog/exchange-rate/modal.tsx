// ** React Imports
import { Fragment, useContext, useEffect, useState } from 'react'
import { X } from 'becoxy-icons'
import { useForm } from 'react-hook-form'
import { Modal, ModalBody, Button, Form, Row, Col } from 'reactstrap'
import * as yup from "yup"
import { yupResolver } from '@hookform/resolvers/yup'
import { isObjEmpty } from '@src/utility/Utils'
import { ExchangeRateContext } from './useContext'
import { Scrollbars } from 'react-custom-scrollbars-2'
import toast from 'react-hot-toast'
import { useTranslation } from 'react-i18next'
import { useExchangeRate } from './hooks'
import { IFDataExchangeRate } from '@src/domain/models/IExchangeRate'
import {TextInput} from '@components/input'
import {SelectBox} from '@components/select'
import { useCurrency } from '../currency/hooks'
import DatePickerInput from '@components/datepicker'

const ModalHeader = (props: any) => {
  // ** Props
  const { children, handleModal } = props

  return (
    <div className="modal-header d-flex align-items-center justify-content-between mb-1">
      <h5 className="modal-title">{children}</h5>
      <div className="todo-item-action d-flex align-items-center">
        <X
          className="fw-normal mt-25 cursor-pointer"
          fontSize={16}
          onClick={handleModal}
        />
      </div>
    </div>
  )
}

const ModalComponent = () => {
  // ** Props
  const { t } = useTranslation()
  const { openModal, handleModal, dataItem, typeModal } = useContext(ExchangeRateContext)
  const [optionCurrency, setOptionCurrency] = useState<any>([])
  // ** States
  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }
  const {
    addExchangeRateApi,
    editExchangeRateApi
  } = useExchangeRate()

  const {
    getListCurrencyApi
  } = useCurrency()


  // ** States
  const formSchema = yup.object().shape({
    currencyCode: yup
      .string()
      .required("Code is required")
      .matches(/^[A-Za-z0-9]+$/, "Do not contain special characters")
      .max(50, "The code less than 50 characters")
      .min(2, "The code greater than 2 characters"),
    currencyId: yup
      .string()
      .required("Code is required"),
    note: yup
      .string()
      .max(500, "The note less than 500 characters")
  })

  const defaultValues: IFDataExchangeRate = {
    id: "",
    currencyId: "",
    currencyCode: "",
    rate: 0,
    activeDate: undefined,
    status: 1,
    createdBy: undefined,
    createdDate: undefined,
    updatedBy: undefined,
    updatedDate: undefined
  }

  const {
    control,
    handleSubmit,
    clearErrors,
    reset,
    setValue,
    setError,
    formState: { errors }
  } = useForm<IFDataExchangeRate>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })
  const [windowSize, setWindowSize] = useState(getWindowSize())
  const optionStatus = [
    {
      value: 1,
      label: t("Active")
    },
    {
      value: 0,
      label: t("Inactive")
    }
  ]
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
    getListCurrencyApi({ $status: 1 }).unwrap()
      .then((rs:any) => {
        setTimeout(() => {
          setOptionCurrency(rs)
        }, 10)
      })
      .catch((ex:any) => {
        console.log(ex)
      })
  }

  // ** Function to run when sidebar closes
  const handleFormClosed = () => {
    clearErrors()
  }
  const handlehandleFormTitle = () => {
    if (typeModal === 'Edit') {
      return t('Update')
    } else if (typeModal === 'Add') {
      return t('Add new')
    } else if (typeModal === 'Copy') {
      return t('Copy')
    } else if (typeModal === 'Open') {
      return t('Open')
    }
  }
  // ** Function to reset fileds
  const handleCancel = () => {
    handleModal()
  }


  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    if (typeModal === 'Edit') {
      return (
        <Fragment>
          <Button color='primary' className='update-btn update-todo-item me-1'>
            {t('Update')}
          </Button>
          <Button color='secondary' onClick={handleCancel} outline>
            {t('Close')}
          </Button>
        </Fragment>
      )
    } else if (typeModal === 'Copy' || typeModal === 'Add') {
      return (
        <Fragment>
          <Button color='primary' className='add-todo-item me-1'>
            {t('Add')}
          </Button>
          <Button color='secondary' onClick={handleCancel} outline>
            {t('Close')}
          </Button>
        </Fragment>
      )
    } else if (typeModal === 'Open') {
      return (
        <Fragment>
          <Button color='secondary' onClick={handleModal} outline>
            {t('Close')}
          </Button>
        </Fragment>
      )
    }
  }


  const notificationSuccess = (param: string) => {
    return (
      toast.success(
        <Fragment>
          <div className="toastify-header">
            <div className="title-wrapper">
              <h6 className="toast-title">{param} thành công</h6>
            </div>
          </div>
          <div className="toastify-body">
            <ul className="list-unstyled mb-0">
              <li></li>
            </ul>
          </div>
        </Fragment>
      )
    )
  }


  const onSubmit = (data: any) => {
    if (typeModal === 'Add') {
      addExchangeRateApi(data).unwrap()
        .then((rs:any) => {
          if (rs.isValid === true) {
            handleModal()
            notificationSuccess('Thêm mới')
          } else {
            for (let i = 0; i < rs.errors.length; i++) {
              setError(
                rs.errors[i].propertyName.toLowerCase(),
                { type: 'custom', message: t(rs.errors[i].errorMessage) }
              )
            }
          }
        })
        .catch((ex:any) => console.log(ex))
    } else {
      editExchangeRateApi(data).unwrap()
        .then((rs:any) => {
          if (rs.isValid === true) {
            handleModal()
            notificationSuccess('Cập nhật')
          } else {
            for (let i = 0; i < rs.errors.length; i++) {
              setError(
                rs.errors[i].propertyName.toLowerCase(),
                { type: 'custom', message: t(rs.errors[i].errorMessage) }
              )
            }
          }
        })
        .catch((ex:any) => console.log(ex))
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
        <ModalHeader handleModal={handleModal}>
          {handlehandleFormTitle()}
        </ModalHeader>
        <Scrollbars
          autoHide
          universal
          autoHeight
          autoHeightMin={180}
          autoHeightMax={windowSize.innerHeight - 180}
        >
          <ModalBody>
            <div>
              <Row className="m-0 gy-1 mb-2 me-1">
                <Col md={12} xs={12}>
                  <SelectBox
                    control={control}
                    name="currencyId"
                    labelSize='d-flex form-row-inline label-medium'
                    label={t("CurrencyName")}
                    disabled={typeModal === 'Detail'}
                    errors={errors.currencyId}
                    placeholder={t("Select")}
                    options={optionCurrency}
                  />
                </Col>
                <Col md={12} xs={12}>
                  <TextInput
                    control={control}
                    name='currencyCode'
                    label={t('CurrencyCode')}
                    disabled={typeModal === 'Detail'}
                    required={true}
                    labelSize='d-flex form-row-inline label-medium'
                    errors={errors.currencyCode} />
                </Col>
                <Col md={12} xs={12}>
                  <TextInput
                    control={control}
                    name='rate'
                    type='number'
                    disabled={typeModal === 'Detail'}
                    label={t('ExchangeRate')}
                    labelSize='d-flex form-row-inline label-medium'
                    errors={errors.rate} />
                </Col>
                <Col md={12} xs={12}>
                  <DatePickerInput
                    control={control}
                    name="activeDate"
                    label={t("ActiveDate")}
                    labelSize='label-medium'
                    // isDetail={typeModal === "Detail"}
                    errors={errors.activeDate}
                    required={true}
                  />
                </Col>
                <Col md={12} xs={12}>
                  <SelectBox
                    control={control}
                    name="status"
                    labelSize='d-flex form-row-inline label-medium'
                    label={t("Status")}
                    disabled={typeModal === 'Detail'}
                    errors={errors.status}
                    placeholder={t("Select")}
                    options={optionStatus}
                  />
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
