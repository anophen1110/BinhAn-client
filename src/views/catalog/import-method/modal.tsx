// ** React Imports
import { Fragment, useContext, useEffect, useState } from 'react'
import { X } from 'becoxy-icons'
import { useForm, Controller } from 'react-hook-form'
import { Modal, ModalBody, Button, Form, Label, Row, Col } from 'reactstrap'
import Select from "react-select"
import * as yup from "yup"
import { yupResolver } from '@hookform/resolvers/yup'
import { isObjEmpty } from '@src/utility/Utils'
import { IContext, ImportMethodContext, IItem } from './useContext'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { TextInput } from "@components/input"
import { useImportMethod } from './hooks'
import { notificationError, notificationSuccess } from '@components/notifications'
import { getOption } from '@src/utility/stores/getOption'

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
  const { addImportMethodApi, editImportMethodApi } = useImportMethod()
  const { openModal, handleModal, dataItem, setDataItem, typeModal } = useContext<IContext>(ImportMethodContext)
  // ** States
  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }
  const optionStatusActive = getOption({ name: 'TRANG_THAI_SU_DUNG' })
  const defaultValues: IItem = {
    id: '',
    code: '',
    name: '',
    status: 1,
    description: ''
  }

  const formSchema = yup.object().shape({
    name: yup.string().required()
  })

  const {
    control,
    setValue,
    reset,
    // watch,
    handleSubmit,
    clearErrors,
    formState: { errors }
  } = useForm<IItem>({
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

  const dataToRender = () => {
    // getListGlobalZoneApi().then((rs: any) => {
    //   if (!rs.error) {
    //     setOptionGlobalzone(rs.payload)
    //   }
    // })
  }

  // ** Function to run when sidebar opens
  const handleFormOpened = () => {
    dataToRender()
    if (!isObjEmpty(dataItem)) {
      setValue("id", dataItem.id)
      setValue("code", dataItem.code)
      setValue("name", dataItem.name)
      setValue("status", dataItem.status)
      setValue("description", dataItem.description)
    }
  }

  // ** Function to run when sidebar closes
  const handleFormClosed = () => {
    clearErrors()
    reset()
    setDataItem({})
  }
  const handlehandleFormTitle = () => {
    if (typeModal === "Edit") {
      return t("editImportMethod")
    } else if (typeModal === "Add") {
      return t("addImportMethod")
    } else {
      return t("viewImportMethod")
    }
  }
  // ** Function to reset fileds
  const handleCancel = () => {
    handleModal()
    reset()
  }


  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    if (typeModal === 'Edit' || typeModal === 'Add') {
      return (
        <Fragment>
          <Button color="primary" className="mb-75 me-1">
            {t('Save')}
          </Button>
          <Button color="secondary" onClick={handleCancel} outline className="mb-75 me-1">
            {t('Close')}
          </Button>
        </Fragment>
      )
    } else if (typeModal === 'View') {
      return (
        <Fragment>
          <Button color="secondary" onClick={handleCancel} outline className="mb-75 me-1">
            {t('Close')}
          </Button>
        </Fragment>
      )
    }
  }


  const onSubmit = (data: any) => {
    if (typeModal === 'Add') {
      addImportMethodApi(data).unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            handleModal()
            notificationSuccess(t('addSuccess'))
          } else {
            notificationError(t(rs.errors[0].errorMessage))
          }

        })
        .catch()
    } else {
      editImportMethodApi(data).unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            notificationSuccess(t('editSuccess'))
            handleModal()
          } else {
            notificationError(t(rs.errors[0].errorMessage))
          }
          // handle result here
        })
        .catch()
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
        <Scrollbars autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            <div>
              <Row className="m-0 gy-1 mb-2 me-1">

                <Col xs={12}>
                  <TextInput
                    control={control}
                    name='code'
                    label={t('methodCode')}
                    required={true}
                    labelSize='label-medium'
                    errors={errors.code} />
                </Col>

                <Col xs={12}>
                  <TextInput
                    control={control}
                    name='name'
                    label={t('methodName')}
                    required={true}
                    labelSize='label-medium'
                    errors={errors.name} />
                </Col>


                <Col md={12} xs={12}>
                  <div className="d-flex form-row-inline label-medium">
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
                            menuPosition='fixed'
                            isClearable={true}
                          />
                        )}
                      />
                    </div>
                  </div>
                </Col>

                <Col xs={12}>
                  <TextInput
                    control={control}
                    type='textarea'
                    name='description'
                    label={t('Description')}
                    required={false}
                    labelSize='label-medium'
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
