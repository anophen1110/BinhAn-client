// ** React Imports
import { Fragment, useContext } from 'react'
import { useForm } from 'react-hook-form'
import { Modal, ModalBody, Button, Form, Row, Col } from 'reactstrap'
import * as yup from "yup"
import { yupResolver } from '@hookform/resolvers/yup'
import { getCurrentOrganizationId, isObjEmpty } from '@src/utility/Utils'
import { ShippingMethodContext } from './useContext'
import { useTranslation } from 'react-i18next'
import { useShippingMethod } from './hooks'
import { IPaymentTerm } from '@src/domain/models/IShippingMethod'
import {TextInput} from '@components/input'
import {SelectBox} from '@components/select'
import { notificationError, notificationSuccess } from '@components/notifications'
import ModalHeader from '@components/modal-header'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { mapObjectError, connectString } from '@src/utility/context/map-object'
import { getOption } from '@src/utility/stores/getOption'

const ModalComponent = () => {
  // ** Props
  const { t } = useTranslation()

  const { windowSize, openModal, handleModal, dataItem, typeModal, setDataItem } = useContext(ShippingMethodContext)

  const {
    addShippingMethodApi,
    editShippingMethodApi
  } = useShippingMethod()

  const formSchema = yup.object().shape({
    code: yup
      .string()
      .required(connectString(t, ['Shipping method code', 'isRequired']))
      .matches(/^[A-Za-z0-9]+$/, t("notContainSpecialCharacters"))
      .max(50, connectString(t, ["Shipping method code", "must less than 50 characters"])),
    name: yup.string()
      .required(connectString(t, ['Shipping method name', 'isRequired']))
      .max(255, connectString(t, ["Shipping method name", "must less than 255 characters"])),
    description: yup
      .string()
      .max(500, connectString(t, ["Description", "must less than 500 characters"]))
  })
  const optionStatusActive = getOption({name: 'TRANG_THAI_SU_DUNG'})
  const defaultValues: IPaymentTerm = {
    description: "",
    id: "",
    code: "",
    name: "",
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
    // watch,
    formState: { errors }
  } = useForm<IPaymentTerm>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })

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

  // useEffect(() => {
  //   if (typeModal === 'Edit' && watch("name") === dataItem.name) {
  //     setValue('code', dataItem.code)
  //   } else {
  //     clearErrors('code')
  //     setValue('code', getFirstLetter(watch("name")))
  //   }
  // }, [watch("name")])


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

  const onSubmit = (data: any) => {
    if (typeModal === 'Add') {
      addShippingMethodApi({
        ...data, 
        organizationId: getCurrentOrganizationId()
      }).unwrap()
        .then((rs:any) => {
          if (rs.isValid === true) {
            handleFormClosed()
            handleModal()
            notificationSuccess(t('addSuccess'))
          } else {
            mapObjectError(rs, setError, t)
            notificationError(t(rs?.errors[0]?.errorMessage))

          }
        })
        .catch(() => notificationError(t('addFailed')))
    } else {
      editShippingMethodApi(data).unwrap()
        .then((rs:any) => {
          if (rs.isValid === true) {
            handleFormClosed()
            handleModal()
            notificationSuccess(t("editSuccess"))
          } else {
            mapObjectError(rs, setError, t)
            notificationError(t(rs?.errors[0]?.errorMessage))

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
        <ModalHeader handleModal={handleModal} typeModal={typeModal} title='shippingMethod' />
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
                    label={t('Shipping method code')}
                    disabled={typeModal === 'Detail'}
                    required={true}
                    labelSize='d-flex form-row-inline label-large'
                    // placeholder={t("AutomaticGeneration")}
                    errors={errors.code} />
                </Col>
                <Col md={12} xs={12}>
                  <TextInput
                    control={control}
                    name='name'
                    label={t('Shipping method name')}
                    disabled={typeModal === 'Detail'}
                    required={true}
                    labelSize='d-flex form-row-inline label-large' 
                    errors={errors.name} />
                </Col>
                <Col md={12} xs={12}>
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
