// ** React Imports
import { Fragment, useContext, useEffect, useRef } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { Modal, ModalBody, Button, Form, Row, Col, Label } from 'reactstrap'
import * as yup from "yup"
import { yupResolver } from '@hookform/resolvers/yup'
import { getCurrentOrganizationId, getFirstLetter, isObjEmpty } from '@src/utility/Utils'
import { PurchaseTermContext } from './useContext'
import { useTranslation } from 'react-i18next'
import { IPaymentTerm } from '@src/domain/models/IContractTerm'
import { TextInput } from '@components/input'
import { SelectBox } from '@components/select'
import { notificationSuccess, notificationError } from '@components/notifications'
import ModalHeader from '@components/modal-header'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { HtmlEditor, Image, Inject, Link, QuickToolbar, RichTextEditorComponent, Toolbar, Table, IToolbarSettings, ToolbarType } from '@syncfusion/ej2-react-richtexteditor'
import { mapObjectError, connectString } from '@src/utility/context/map-object'
import { useContractTerm } from '../contract-term/hooks'
import { getOption } from '@src/utility/stores/getOption'

export const toolbarSettings: IToolbarSettings = {
  items: [
    'Bold', 'Italic', 'Underline', 'StrikeThrough',
    'FontName', 'FontSize', 'FontColor', 'BackgroundColor',
    'LowerCase', 'UpperCase', '|',
    'Formats', 'Alignments', 'OrderedList', 'UnorderedList',
    'Outdent', 'Indent', '|',
    'CreateLink', 'Image', 'CreateTable', '|', 'ClearFormat', 'Print',
    'SourceCode', 'FullScreen', '|', 'Undo', 'Redo'
  ],
  type: ToolbarType.Expand
}
const ModalComponent = () => {
  // ** Props
  const { t } = useTranslation()
  const { windowSize, openModal, handleModal, dataItem, typeModal, setDataItem } = useContext(PurchaseTermContext)
  const editorRef = useRef<any>(null)

  const {
    addContractTermApi,
    editContractTermApi
  } = useContractTerm()
  const optionStatusActive = getOption({ name: 'TRANG_THAI_SU_DUNG' })
  // ** States
  const formSchema = yup.object().shape({
    code: yup
      .string()
      .required(connectString(t, ['termCode', 'isRequired']))
      .matches(/^[A-Za-z0-9]+$/, t("notContainSpecialCharacters"))
      .max(50, connectString(t, ["termCode", "must less than 50 characters"])),
    name: yup.string()
      .required(connectString(t, ['termName', 'isRequired']))
      .max(255, connectString(t, ["termName", "must less than 255 characters"]))
  })

  const defaultValues: IPaymentTerm = {
    description: "",
    id: "",
    code: "",
    name: "",
    status: 1,
    organizationId: getCurrentOrganizationId(),
    type: 2,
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
    watch,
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

  useEffect(() => {

    if (typeModal === 'Edit' && watch("name") === dataItem.name) {
      setValue('code', dataItem.code)
    } else {
      clearErrors('code')
      setValue('code', getFirstLetter(watch("name")))
    }
  }, [watch("name")])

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
      addContractTermApi({
        ...data,
        type: 2,
        organizationId: getCurrentOrganizationId()
      }).unwrap()
        .then((rs: any) => {
          if (rs.isValid === true) {
            handleFormClosed()
            handleModal()
            notificationSuccess(t('addSuccess'))
          } else {
            mapObjectError(rs, setError, t)
            notificationError(t('addFailed'))

          }
        })
        .catch(() => notificationError(t('addFailed')))
    } else {
      editContractTermApi(data).unwrap()
        .then((rs: any) => {
          if (rs.isValid === true) {
            handleFormClosed()
            handleModal()
            notificationSuccess(t("editSuccess"))
          } else {
            mapObjectError(rs, setError, t)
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
      className='modal-dialog-centered modal-xl'
      contentClassName='p-0'
      onOpened={handleFormOpened}
      onClosed={handleFormClosed}
    >
      <Form id='form-modal-globalzone' className='todo-modal' onSubmit={handleSubmit(onSubmit)}>
        <ModalHeader handleModal={handleModal} typeModal={typeModal} title='purchaseTerm' />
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
                    label={t('termCode')}
                    disabled={typeModal === 'Detail'}
                    required={true}
                    labelSize='d-flex form-row-inline label-small'
                    placeholder={t("AutomaticGeneration")}
                    errors={errors.code} />
                </Col>
                <Col md={12} xs={12}>
                  <TextInput
                    control={control}
                    name='name'
                    label={t('termName')}
                    disabled={typeModal === 'Detail'}
                    required={true}
                    labelSize='d-flex form-row-inline label-small'
                    errors={errors.name} />
                </Col>
                <Col md={12} xs={12}>
                  <SelectBox
                    control={control}
                    name="status"
                    labelSize='d-flex form-row-inline label-small'
                    label={t("Status")}
                    disabled={typeModal === 'Detail'}
                    errors={errors.status}
                    placeholder={t("Select")}
                    options={optionStatusActive}
                  />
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
