// ** React Imports
import { Fragment, useContext } from 'react'
import { Modal, ModalBody, Button, Form, Label, Row, Col } from 'reactstrap'
import Select from "react-select"
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from "yup"
import { getCurrentOrganizationId, isObjEmpty } from '@src/utility/Utils'
import { notificationError, notificationSuccess } from '@components/notifications'
import { IFDataBusinessindustry } from '@src/domain/models/IBusinessindustry'
import ModalHeader from '@components/modal-header'
import { connectString } from '@src/utility/context/map-object'
import { ISelectDefault } from '@src/domain/models'
import { CheckboxInput, TextInput } from '@components/input'
import { getOption } from "@src/utility/stores/getOption"
import { PurchasedcontentContext } from './useContext'
import { usecommon } from '../common/hook'

const ModalComponent = () => {
  // ** Props
  const { t } = useTranslation()

  const {
    openModal,
    handleModal,
    windowSize,
    dataItem,
    typeModal,
    setDataItem
  } = useContext(PurchasedcontentContext)
  // ** States

  const {
    addCommonApi,
    editCommonApi,
    checkInit
  } = usecommon()

  const optionStatusActive = getOption({name: 'TRANG_THAI_SU_DUNG'})

  const defaultValues: IFDataBusinessindustry = {
    code: '',
    name: '',
    description: '',
    status: 1,
    type: 4,
    organizationId: getCurrentOrganizationId()
  }

  const formSchema = yup.object().shape({
    name: yup.string()
      .required(connectString(t, ['purchasedcontentName', 'isRequired']))
      .max(255, connectString(t, ["purchasedcontentName", "must less than 255 characters"]))
      .min(2, connectString(t, ["purchasedcontentName", "must greater than 2 characters"])),
    code: yup.string()
      .required(connectString(t, ['purchasedcontentCode', 'isRequired']))
      .matches(/^[A-Za-z0-9]+$/, t("notContainSpecialCharacters"))
      .max(50, connectString(t, ["purchasedcontentCode", "must less than 50 characters"]))
      .min(2, connectString(t, ["purchasedcontentCode", "must greater than 2 characters"]))
  })

  const {
    control,
    handleSubmit,
    clearErrors,
    setValue,
    setError,
    reset,
    // watch,
    formState: { errors }
  } = useForm<any>({
    defaultValues,
    mode: 'onChange',
    resolver: yupResolver(formSchema)
  })

  // ** Function to run when sidebar opens
  const handleFormOpened = () => {
    if (!isObjEmpty(dataItem)) {
      Object.entries(dataItem).forEach(
        ([name, value]: any) => {
          setValue(name, value)
        }
      )
    }
  }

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

  const onSubmit = (data: IFDataBusinessindustry) => {
    if (typeModal === 'Add') {
      addCommonApi({
        ...data, organizationId: getCurrentOrganizationId()
      }).unwrap()
        .then((rs) => {
          if (rs.isValid === true) {
            handleModalClosed()
            handleModal()
            notificationSuccess(t('addSuccess'))
          } else {
            mapOjectError(rs)
            notificationError(t(rs?.errors[0]?.errorMessage))
          }
        }).catch(() => notificationError(t('addFailed')))
    }

    if (typeModal === 'Edit') {

      editCommonApi(data).unwrap()
        .then((rs) => {
          if (rs.isValid === true) {
            notificationSuccess(t('editSuccess'))
            handleModalClosed()
            handleModal()
          } else {
            mapOjectError(rs)
            notificationError(t(rs?.errors[0]?.errorMessage))
          }
        }).catch(() => notificationError(t('editFailed')))
    }
  }


  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button disabled={checkInit} color='primary' className='add-todo-item me-1'>
          {t('Save')}
        </Button>
        <Button color='secondary' onClick={handleModal} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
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
        <ModalHeader
          handleModal={handleModal}
          typeModal={typeModal}
          title="Purchasedcontent"
        />
        <Scrollbars
          autoHide
          universal
          autoHeight
          autoHeightMin={180}
          autoHeightMax={windowSize.innerHeight - 180}
        >
          <ModalBody>
            <section>
              <div className="box form-box__border mb-3">
                <h6 className="m-0 form-box__border--title">
                  {t("generalInformation")}
                </h6>
                <Row className='gy-1 mb-1'>
                  <Col xs={12}>
                    <TextInput
                      control={control}
                      name='code'
                      label={t('purchasedcontentCode')}
                      required={true}
                      labelSize='label-small'
                      errors={errors.code}
                    />
                  </Col>
                  <Col xs={12}>
                    <TextInput
                      control={control}
                      name='name'
                      label={t('purchasedcontentName')}
                      required={true}
                      labelSize='label-small'
                      errors={errors.name}
                    />
                  </Col>

                  <Col xs={12}>
                    <div className='d-flex form-row-inline label-small'>
                      <Label className='form-label'>{t('Status')}</Label>
                      <div className='form-input-content'>
                        <Controller
                          name='status'
                          control={control}
                          render={({ field: { value, onChange } }) => (
                            <Select
                              form='status'
                              value={optionStatusActive.find((val: ISelectDefault) => val.value === value)}
                              onChange={(val: any) => onChange(val.value)}
                              placeholder={t('Select')}
                              classNamePrefix='select'
                              className='react-select'
                              options={optionStatusActive}
                            />
                          )}
                        />
                      </div>
                    </div>
                  </Col>
                  <Col xs={12}>
                    <TextInput
                      control={control}
                      name='description'
                      type='textarea'
                      row={3}
                      label={t('Description')}
                      labelSize='label-small'
                    />
                  </Col>
                  <Col md={6} xs={12}>
                    <CheckboxInput
                      control={control}
                      name='checkBoxA'
                      reverse={true}
                      label={t('CheckboxPurchasedA')}
                      labelSize='d-flex form-row-inline label-medium'
                      disabled={typeModal === 'View'}
                    />
                  </Col>
                  <Col md={6} xs={12}>
                    <CheckboxInput
                      control={control}
                      name='checkBoxB'
                      reverse={true}
                      label={t('CheckboxPurchasedB')}
                      labelSize='d-flex form-row-inline label-medium'
                      disabled={typeModal === 'View'}
                    />
                  </Col>
                </Row>
              </div >
            </section>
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
