// ** React Imports
import { Fragment, useContext, useEffect, useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { Modal, ModalBody, Button, Form, Label, Row, Col} from 'reactstrap'
import Select from "react-select"
import * as yup from "yup"
import { yupResolver } from '@hookform/resolvers/yup'
import { isObjEmpty } from '@src/utility/Utils'
import {IContext, ReasonReturnContext} from './useContext'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import {TextInput} from "@components/input"
import { IFDataReasonReturn } from '@src/domain/models/IReasonReturn'
import { notificationError, notificationSuccess } from '@components/notifications'
import { useReasonReturn } from './hooks'
import ModalHeader from '@components/modal-header'
import { connectString } from '@src/utility/context/map-object'
import { getOption } from '@src/utility/stores/getOption'

const ModalComponent = () => {
  // ** Props
  const { t } = useTranslation()
  const {addReasonReturnApi, editReasonReturnApi} = useReasonReturn()
  const { openModal, handleModal, dataItem, setDataItem, typeModal} = useContext<IContext>(ReasonReturnContext)
  // ** States
  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const defaultValues: IFDataReasonReturn = {
    name: '',
    status: 1,
    description: ''
  }

  const optionStatusActive = getOption({name: 'TRANG_THAI_SU_DUNG'})
  const formSchema = yup.object().shape({
    name: yup.string()
      .required(connectString(t, ['ReasonReturnName', 'isRequired']))
      .max(255, connectString(t, ["ReasonReturnName", "must less than 255 characters"]))
      .min(2, connectString(t, ["ReasonReturnName", "must greater than 2 characters"]))
  })

  const {
    control,
    setValue,
    reset,
    setError,
    handleSubmit,
    clearErrors,
    formState: { errors }
  } = useForm<IFDataReasonReturn>({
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

  // ** handleModalClosed to run when sidebar closes
  const handleModalClosed = () => {
    clearErrors()
    reset()
    setDataItem({})
  }

  const mapOjectError = (rs: any) => {
    for (let i = 0; i < rs.errors.length; i++) {
      setError(
        rs.errors[i].propertyName.toLowerCase(), 
        { type: 'custom', message: `${t(rs.errors[i].errorMessage)}`}
      )
    }
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    if (typeModal === 'Edit' || typeModal === 'Add') {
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
    } else if (typeModal === 'View') {
      return (
        <Fragment>
          <Button color="secondary" onClick={handleModal} outline className="mb-75 me-1">
            {t('Close')}
          </Button>
        </Fragment>
      )
    }
  }

  const onSubmit = (data: any) => {
    if (typeModal === 'Add') {
      addReasonReturnApi(data).unwrap()
        .then((rs:any) => {
          if (rs.errors.length === 0) {
            handleModalClosed()
            handleModal()
            notificationSuccess(t('addSuccess'))
          } else {
            mapOjectError(rs)
            notificationError(t('addFailed'))          
          }

        })
        .catch(() => {})
    } else {
      editReasonReturnApi(data).unwrap()
        .then((rs:any) => {
          if (rs.errors.length === 0) {
            handleModalClosed()
            handleModal()
            notificationSuccess(t("editSuccess"))
          } else {
            mapOjectError(rs)
            notificationError(t('editFailed'))          
          }
          // handle result here
        })
        .catch(() => {})

    }
  }
  return (
    <Modal
      isOpen={openModal}
      toggle={handleModal}
      className='modal-dialog-centered modal-lg'
      contentClassName='p-0'
      onOpened={handleFormOpened}
      onClosed={handleModalClosed}
    >
      <Form id='form-modal-globalzone' className='todo-modal' onSubmit={handleSubmit(onSubmit)}>
        <ModalHeader typeModal={typeModal} handleModal={handleModal} title='Reason return' />
        <Scrollbars autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            <div>
              <Row className="m-0 gy-1 mb-2 me-1">
                <Col xs={12}>
                  <TextInput
                    control={control}
                    name='name'
                    label={t('ReasonReturnName')}
                    required={true}
                    labelSize='label-small'
                    errors={errors.name} />
                </Col>

                <Col md={12} xs={12}>
                  <Col xs={12}>
                    <div className="d-flex form-row-inline label-small">
                      <Label className="form-label">
                        {t("Status")}<span className='text-danger'>*</span>
                      </Label>
                      <div className='form-input-content'>
                        <Controller
                          name="status"
                          control={control}
                          render={({ field: { value, onChange } }) => (
                            <Select
                              value={optionStatusActive.find((val: any) => val.value === value)}
                              onChange={(val: any) => onChange(val.value)}
                              placeholder={t("Select")}
                              classNamePrefix="select"
                              className='react-select'
                              options={optionStatusActive}
                            />
                          )}
                        />
                      </div>
                    </div>
                  </Col>
                </Col>

                <Col xs={12}>
                  <TextInput
                    control={control}
                    type='textarea'
                    name='description'
                    label={t('Description')}
                    required={false}
                    labelSize='label-small'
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
