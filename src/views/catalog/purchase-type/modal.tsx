// ** React Imports
import { Fragment, useContext, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Modal, ModalBody, Button, Form, Row, Col } from 'reactstrap'
import * as yup from "yup"
import { yupResolver } from '@hookform/resolvers/yup'
import { getCurrentOrganizationId, getFirstLetter, isObjEmpty } from '@src/utility/Utils'
import { PurchaseTypeContext } from './useContext'
import { useTranslation } from 'react-i18next'
import { usePurchaseType } from './hooks'
import { IFDataPurchaseType } from '@src/domain/models/IPurchaseType'
import { TextInput } from '@components/input'
import { SelectBox } from '@components/select'
import { notificationSuccess, notificationError } from '@components/notifications'
import ModalHeader from '@components/modal-header'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { connectString } from '@src/utility/context/map-object'
import { getOption } from '@src/utility/stores/getOption'

const ModalComponent = () => {
  // ** Props
  const { t } = useTranslation()
  const { openModal, handleModal, dataItem, typeModal, setDataItem } = useContext(PurchaseTypeContext)
  // ** States
  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }
  const {
    addPurchaseTypeApi,
    editPurchaseTypeApi
  } = usePurchaseType()

  // ** States
  const formSchema = yup.object().shape({
    code: yup
      .string()
      .required(connectString(t, ['purchaseTypeCode', 'isRequired']))
      .matches(/^[A-Za-z0-9]+$/, t("notContainSpecialCharacters"))
      .max(50, connectString(t, ["purchaseTypeCode", "must less than 50 characters"])),      // .min(2, connectString(t, ["purchaseTypeCode", "must greater than 2 characters"]))

    name: yup.string()
      .required(connectString(t, ['purchaseTypeName', 'isRequired']))
      .max(255, connectString(t, ["purchaseTypeName", "must less than 255 characters"]))
      .min(2, connectString(t, ["purchaseTypeName", "must greater than 2 characters"])),
    description: yup
      .string()
      .max(500, connectString(t, ["Description", "must less than 500 characters"]))
  })
  const optionStatusActive = getOption({ name: 'TRANG_THAI_SU_DUNG' })

  const defaultValues: IFDataPurchaseType = {
    description: "",
    id: "",
    code: "",
    name: "",
    displayOrder: 0,
    status: 1,
    type: 1
  }

  const {
    control,
    handleSubmit,
    clearErrors,
    reset,
    setValue,
    watch,
    setError,
    formState: { errors }
  } = useForm<IFDataPurchaseType>({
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
  }, [watch('code')])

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

  useEffect(() => {
    if (typeModal === 'Edit' && watch("name") === dataItem.name) {
      setValue('code', dataItem.code)
    } else {
      clearErrors('code')
      setValue('code', getFirstLetter(watch("name")))
    }
  }, [watch("name")])


  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    clearErrors()
    reset()
    setDataItem({})
  }

  const mapOjectError = (rs: any) => {
    for (let i = 0; i < rs.errors.length; i++) {
      setError(
        rs.errors[i].propertyName.toLowerCase(),
        { type: 'custom', message: `${t(rs.errors[i].errorMessage)}` }
      )
    }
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

  const onSubmit = (data: any) => {
    data.type = 1
    if (typeModal === 'Add') {
      addPurchaseTypeApi({
        ...data,
        organizationId: getCurrentOrganizationId()
      }).unwrap()
        .then((rs: any) => {
          if (rs.isValid === true) {
            handleModalClosed()
            handleModal()
            notificationSuccess(t('addSuccess'))
          } else {
            mapOjectError(rs)
            notificationError(t('addFailed'))

          }
        })
        .catch(() => notificationError(t('addFailed')))
    } else {
      editPurchaseTypeApi(data).unwrap()
        .then((rs: any) => {
          if (rs.isValid === true) {
            handleModalClosed()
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
      onClosed={handleModalClosed}
    >
      <Form id='form-modal-globalzone' className='todo-modal' onSubmit={handleSubmit(onSubmit)}>
        <ModalHeader handleModal={handleModal} typeModal={typeModal} title='PurchaseType' />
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
                    label={t('purchaseTypeCode')}
                    disabled={typeModal === 'Detail'}
                    required={true}
                    labelSize='d-flex form-row-inline label-medium'
                    // placeholder={t("AutomaticGeneration")}
                    errors={errors.code} />
                </Col>
                <Col md={12} xs={12}>
                  <TextInput
                    control={control}
                    name='name'
                    label={t('purchaseTypeName')}
                    disabled={typeModal === 'Detail'}
                    required={true}
                    labelSize='d-flex form-row-inline label-medium'
                    errors={errors.name} />
                </Col>
                <Col md={6} xs={6}>
                  <SelectBox
                    control={control}
                    name="status"
                    labelSize='d-flex form-row-inline label-medium'
                    label={t("Status")}
                    disabled={typeModal === 'Detail'}
                    errors={errors.status}
                    placeholder={t("Select")}
                    options={optionStatusActive}
                  />
                </Col>
                <Col md={6} xs={12}>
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
                    labelSize='d-flex form-row-inline label-medium'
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
