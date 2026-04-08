// ** React Imports
import { Fragment, useContext, useRef } from 'react'
import { Modal, ModalBody, Button, Form, Label, Row, Col } from 'reactstrap'
import { TermPaymentContext } from './useContext'
import Select from "react-select"
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from "yup"
import { getCurrentOrganizationId, isObjEmpty } from '@src/utility/Utils'
import { usePaymentTerm } from './hook'
import { notificationError, notificationSuccess } from '@components/notifications'
import { IFDataPaymentTerm } from '@src/domain/models/IPaymentTerm'
import ModalHeader from '@components/modal-header'
import { connectString } from '@src/utility/context/map-object'
import { ISelectDefault } from '@src/domain/models'
import { TextInput } from '@components/input'
import { getOption } from "@src/utility/stores/getOption"
import { HtmlEditor, Image, Inject, Link, QuickToolbar, RichTextEditorComponent, Toolbar, Table, IToolbarSettings, ToolbarType } from '@syncfusion/ej2-react-richtexteditor'
import { toolbarSettings } from '../purchase-term/modal'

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
  } = useContext(TermPaymentContext)
  // ** States
  const editorRef = useRef<any>(null)
  const {
    addPaymentTermApi,
    editPaymentTermApi,
    checkInit
  } = usePaymentTerm()

  const optionStatusActive = getOption({ name: 'TRANG_THAI_SU_DUNG' })

  const defaultValues: IFDataPaymentTerm = {
    code: '',
    name: '',
    description: '',
    day: undefined,
    percent: undefined,
    value: undefined,
    status: 1,
    organizationId: getCurrentOrganizationId()
  }

  const formSchema = yup.object().shape({
    name: yup.string()
      .required(connectString(t, ['termName', 'isRequired']))
      .max(255, connectString(t, ["termName", "must less than 255 characters"]))
      .min(2, connectString(t, ["termName", "must greater than 2 characters"])),
    code: yup.string()
      .required(connectString(t, ['termCode', 'isRequired']))
      .matches(/^[A-Za-z0-9]+$/, t("notContainSpecialCharacters"))
      .max(50, connectString(t, ["termCode", "must less than 50 characters"]))
      .min(2, connectString(t, ["termCode", "must greater than 2 characters"]))
  })

  const {
    control,
    handleSubmit,
    clearErrors,
    setValue,
    setError,
    reset,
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
        { type: 'custom', message: `${t(rs.errors[i].errorMessage)}` }
      )
    }
  }

  const onSubmit = (data: IFDataPaymentTerm) => {
    if (typeModal === 'Add') {
      addPaymentTermApi(data).unwrap()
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

      editPaymentTermApi(data).unwrap()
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
      className='modal-dialog-centered modal-xl'
      contentClassName='p-0'
      onOpened={handleFormOpened}
      onClosed={handleModalClosed}
    >
      <Form id='form-modal-globalzone' className='todo-modal' onSubmit={handleSubmit(onSubmit)}>
        <ModalHeader
          handleModal={handleModal}
          typeModal={typeModal}
          title="TermsPayment"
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
                      label={t('termCode')}
                      required={true}
                      labelSize='label-small'
                      errors={errors.code}
                    />
                  </Col>
                  <Col xs={12}>
                    <TextInput
                      control={control}
                      name='name'
                      label={t('termName')}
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
                    <div className='d-flex form-row-inline label-small'>
                      <Label className='form-label'>{t('Description')}</Label>
                      <div className='form-input-content'>

                        <Controller
                          name='description'
                          control={control}
                          render={({ field: { value, onChange } }) => {
                            return (
                              <RichTextEditorComponent
                                toolbarSettings={toolbarSettings}
                                ref={editorRef}
                                name="fullDescription"
                                className="form-control"
                                height={300}
                                value={value}
                                change={(val: any) => onChange(val.value)}
                                afterPasteCleanup={(x: any) => console.log('afterPasteCleanup', x)}
                              >
                                <Inject services={[Toolbar, Image, Link, HtmlEditor, QuickToolbar, Table]} />
                              </RichTextEditorComponent>
                            )
                          }}
                        />

                      </div>
                    </div>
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
