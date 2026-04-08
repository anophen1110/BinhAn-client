// ** React Imports
import { Fragment, useContext, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Modal, ModalBody, Button, Form, Row, Col } from 'reactstrap'
import * as yup from "yup"
import { yupResolver } from '@hookform/resolvers/yup'
import { getCurrentOrganizationId, getFirstLetter, isObjEmpty } from '@src/utility/Utils'
import { IContext, GroupVendorContext } from './useContext'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { notificationError, notificationSuccess } from '@components/notifications'
import { useTranslation } from 'react-i18next'
import ModalHeader from '@components/modal-header'
import { useGroupVendor } from './hooks'
import { IFDataGroupVendor } from '@src/domain/models/IGroupVendor'
import { TextInput } from '@components/input'
import { SelectBox } from '@components/select'
import { connectString, mapObjectError } from '@src/utility/context/map-object'
import { getOption } from '@src/utility/stores/getOption'

const ModalComponent = () => {
  const { t } = useTranslation()
  const { windowSize, openModal, handleModal, dataItem, setDataItem, typeModal } = useContext<IContext>(GroupVendorContext)

  const defaultValues: IFDataGroupVendor = {
    id: '',
    name: '',
    code: '',
    status: 1,
    description: '',
    organizationId: getCurrentOrganizationId()
  }
  const optionStatusActive = getOption({ name: 'TRANG_THAI_SU_DUNG' })
  const formSchema = yup.object().shape({
    code: yup
      .string()
      .required(connectString(t, ['groupVendorCode', 'isRequired']))
      .matches(/^[A-Za-z0-9]+$/, t("notContainSpecialCharacters"))
      .max(50, connectString(t, ["groupVendorCode", "must less than 50 characters"])),
    name: yup.string()
      .required(connectString(t, ['groupVendorName', 'isRequired']))
      .max(255, connectString(t, ["groupVendorName", "must less than 255 characters"])),
    description: yup
      .string()
      .max(500, connectString(t, ["Description", "must less than 500 characters"]))
  })

  const {
    addGroupVendorApi,
    editGroupVendorApi
  } = useGroupVendor()

  const {
    control,
    setValue,
    reset,
    watch,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors }
  } = useForm<IFDataGroupVendor>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })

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

  const handleFormClosed = () => {
    clearErrors()
    reset()
    setDataItem({})
  }

  useEffect(() => {
    if (typeModal === 'Edit' && watch("name") === dataItem.name) {
      setValue('code', dataItem.code)
    } else {
      clearErrors('code')
      setValue('code', getFirstLetter(watch("name")))
    }
  }, [watch("name")])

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
      addGroupVendorApi(data).unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            handleFormClosed()
            handleModal()
            notificationSuccess(t('addSuccess'))
          } else {
            mapObjectError(rs, setError, t)
            notificationError(t('addFailed'))
          }
        })
        .catch()
    } else {
      editGroupVendorApi(data).unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            handleFormClosed()
            handleModal()
            notificationSuccess(t("editSuccess"))
          } else {
            mapObjectError(rs, setError, t)
            notificationError(t('editFailed'))
          }
        })
        .catch()
    }
  }
  // const handleImport = () => {
  //   handleModalImport()
  // }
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
        <ModalHeader handleModal={handleModal} typeModal={typeModal} title='Group vendor' />

        <Scrollbars autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            <div>
              <Row className="m-0 gy-1 mb-2 me-1">
                <Col md={12} xs={12}>
                  <TextInput
                    control={control}
                    name='code'
                    label={t('groupVendorCode')}
                    disabled={typeModal === 'Detail'}
                    required={true}
                    labelSize='d-flex form-row-inline label-large'
                    placeholder={t("AutomaticGeneration")}
                    errors={errors.code} />
                </Col>
                <Col md={12} xs={12}>
                  <TextInput
                    control={control}
                    name='name'
                    label={t('groupVendorName')}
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
                {/* <Col md={12} xs={12}>
                  <Button color='primary' onClick={handleImport} className='d-flex'>
                    <Icon.ImportFile fontSize={14} className='me-50' />
                    {t('Import excel')}
                  </Button>
                </Col> */}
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
