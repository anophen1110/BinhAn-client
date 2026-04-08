import { Fragment, useContext } from 'react'
import { useForm } from 'react-hook-form'
import { Modal, ModalBody, Button, Form, Row, Col } from 'reactstrap'
import '@styles/react/libs/editor/editor.scss'
import * as yup from "yup"
import { yupResolver } from '@hookform/resolvers/yup'
import { isObjEmpty } from '@src/utility/Utils'
import { BankContext } from './useContext'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { IFDataBanks } from '@src/domain/models/IBank'
import { TextInput } from '@components/input'
import ModalHeader from '@components/modal-header'
import { SelectBox } from '@components/select'
import AvatarUpload from '@components/avatar-upload'
import { useBanks } from './hook'
import { mapObjectError } from '@src/utility/context/map-object' 
import { notificationError, notificationSuccess } from '@components/notifications'
import { getOption } from '@src/utility/stores/getOption'

const ModalComponent = () => {
  // ** Props
  const { t } = useTranslation()
  const { openModal, typeModal, handleModal, dataItem, setDataItem, windowSize } = useContext(BankContext)

  const { addApi, updateApi, checkInit } = useBanks()
  const optionStatusActive = getOption({name: 'TRANG_THAI_SU_DUNG'})
  // ** States
  const formSchema = yup.object().shape({
    code: yup
      .string()
      .required(`${t("bankCode")} ${t("isRequired")}`)
      .max(50, `${t("bankCode")} ${t("must less than 50 characters")}`),
    name: yup
      .string()
      .required(`${t("Full Name")} ${t("isRequired")}`)
      .max(150, `${t("Full Name")} ${t("must less than 255 characters")}`)
  })

  const defaultValues: IFDataBanks = {
    image: "",
    code: "",
    displayOrder: 0,
    id: '',
    address: '',
    englishName: '',
    name: '',
    note: '',
    status: 1,
    shortName:''
  }

  const {
    control,
    handleSubmit,
    reset,
    clearErrors,
    setError,
    setValue,
    formState: { errors }
  } = useForm<IFDataBanks>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })
  const handleFormOpened = async () => {
    if (typeModal === 'Edit') {
      if (!isObjEmpty(dataItem)) {
        Object.entries(dataItem).forEach(
          ([name, value]: any) => {
            setValue(name, value)
          }
        )
      }
    } else {
      handleFormClosed()
    }
  }
  // ** Function to run when sidebar closes
  const handleFormClosed = () => {
    reset()
    clearErrors()
    setDataItem({})
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModal()
  }


  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button disabled={!checkInit} color="primary" className="me-1">
          {t('Save')}
        </Button>
        <Button color="secondary" onClick={handleCancel} outline className="me-1">
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const onSubmit = (data: any) => {
    if (typeModal === 'Add') {
      addApi(data).unwrap()
        .then((rs) => {
          if (rs.isValid === true) {
            handleFormClosed()
            handleModal()
            notificationSuccess(t('addSuccess'))
          } else {
            mapObjectError(rs, setError, t)
            notificationError(t('addFailed'))
          }
        }).catch(() => notificationError(t('addFailed')))
    } else {
      updateApi(data).unwrap()
        .then((rs) => {
          if (rs.isValid === true) {
            handleFormClosed()
            handleModal()
            notificationSuccess(t('editSuccess'))
          } else {
            mapObjectError(rs, setError, t)
            notificationError(t('editFailed'))
          }
        }).catch(() => notificationError(t('editFailed')))
    }
  }

  return (
    <Modal
      isOpen={openModal && (typeModal === 'Add' || typeModal === 'Edit')}
      toggle={handleModal}
      className='modal-dialog-centered modal-lg-1'
      contentClassName='p-0'
      onOpened={handleFormOpened}
      backdrop='static'
      onClosed={handleFormClosed}
    >
      <Form id='form-modal-globalzone' className='todo-modal' onSubmit={handleSubmit(onSubmit)}>
        <ModalHeader typeModal={typeModal} handleModal={() => handleModal()} title='Bank' />
        <Scrollbars autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            <div className='mb-1'>
              <AvatarUpload
                image={dataItem.image}
                isLabel={false}
                name='image'
                height={120}
                width={120}
                labelSize='label-medium'
                callback={(val: any) => setValue('image', val)}
              />
            </div>
            <div className='box form-box__border mb-2'>
              <h5 className='m-0 form-box__border--title'>{t('General information')}</h5>
              <Row className="m-0 gy-1 me-1">
                <Col md={6} xs={12}>
                  <TextInput
                    control={control}
                    name='code'
                    label={t('bankCode')}
                    required={true}
                    labelSize='label-small'
                    errors={errors.code} />
                </Col>
               
                <Col md={6} xs={12}>
                  <TextInput
                    control={control}
                    name='shortName'
                    label={t('Short name')}
                    labelSize='label-small'
                    errors={errors.shortName} />
                </Col>
                <Col xs={12}>
                  <TextInput
                    control={control}
                    name='name'
                    label={t('bankName')}
                    required={true}
                    labelSize='label-small'
                    errors={errors.name} />
                </Col>
                <Col md={12} xs={12}>
                  <TextInput
                    control={control}
                    name='englishName'
                    label={t('International name')}
                    labelSize='label-small'
                    errors={errors.englishName} />
                </Col>
                <Col md={12} xs={12}>
                  <TextInput
                    control={control}
                    name='address'
                    label={t('Head quarters')}
                    labelSize='label-small'
                    errors={errors.address} />
                </Col>
                <Col md={6} xs={12}>
                  <TextInput
                    control={control}
                    name='swiftCode'
                    label={t('Swift code')}
                    labelSize='label-small'
                    errors={errors.swiftCode} />
                </Col>
                <Col md={6} xs={12}>
                  <SelectBox
                    options={optionStatusActive}
                    control={control}
                    name='status'
                    label={t('Status')}
                    required={false}
                    labelSize='label-small'
                    errors={errors.status}
                    placeholder={t("Select")} />
                </Col>
                <Col md={12} xs={12}>
                  <TextInput
                    type='textarea'
                    control={control}
                    name='note'
                    label={t('Note')}
                    required={false}
                    errors={errors.note}
                    labelSize='label-small' />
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
    </Modal >
  )
}

export default ModalComponent
