// ** React Imports
import { Fragment, useContext, useEffect } from 'react'
import { Modal, ModalBody, Button, Form, Row, Col, Label } from 'reactstrap'
import { salesGroupContext } from './useContext'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from "yup"
import { getFirstLetter, isObjEmpty } from '@src/utility/Utils'
import { useEmployeeGroup } from './hook'
import {TextInput} from '@components/input'
import { notificationError, notificationSuccess } from '@components/notifications'
import { IFDataEmployeeGroup } from '@src/domain/models/IEmployeeGroup'
import ModalHeader from '@components/modal-header'
import { getOption } from "@src/utility/stores/getOption"
import Select from "react-select"
import { mapObjectError, connectString } from '@src/utility/context/map-object'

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
  } = useContext(salesGroupContext)

  const {
    addEmployeeGroupApi,
    editEmployeeGroupApi
  } = useEmployeeGroup()
  const optionStatusActive = getOption({name: 'TRANG_THAI_SU_DUNG'})


  const defaultValues: IFDataEmployeeGroup = {
    code: '',
    name: '',
    description: '',
    status: 1
  }

  const formSchema = yup.object().shape({
    code: yup
      .string()
      .required(connectString(t, ['groupCode', 'isRequired']))
      .max(50, connectString(t, ["groupCode", "must less than 50 characters"]))
      .min(2, connectString(t, ["groupCode", "must greater than 2 characters"])),
    name: yup.string()
      .required(connectString(t, ['groupName', 'isRequired']))
      .max(255, connectString(t, ["groupName", "must less than 255 characters"]))
      .min(2, connectString(t, ["groupName", "must greater than 2 characters"]))
  })

  const {
    control,
    handleSubmit,
    clearErrors,
    setValue,
    setError,
    reset,
    watch,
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
    } else {
      handleModalClosed()
    }
  }


  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    clearErrors()
    reset()
    setDataItem({})
  }

  const onSubmit = (data: IFDataEmployeeGroup) => {
    if (typeModal === 'Add') {
      addEmployeeGroupApi(data).unwrap()
        .then((rs:any) => {
          if (rs.isValid === true) {
            handleModalClosed()
            handleModal()
            notificationSuccess(t('addSuccess'))
          } else {
            mapObjectError(rs, setError, t)
            notificationError(t('addFailed'))
          }
        }).catch(() => notificationError(t('addFailed')))
    }

    if (typeModal === 'Edit') {
      editEmployeeGroupApi(data).unwrap()
        .then((rs:any) => {
          if (rs.isValid === true) {
            handleModalClosed()
            handleModal()
            notificationSuccess(t("editSuccess"))
          } else {
            mapObjectError(rs, setError, t)
            notificationError(t('editFailed'))
          }
        }).catch(() => notificationError(t('editFailed')))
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

  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color="primary" className="update-btn update-todo-item me-1">
          {t('Save')}
        </Button>
        <Button color="secondary" onClick={handleModal} outline>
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
      <Form
        id='form-modal-globalzone'
        className='todo-modal'
        onSubmit={handleSubmit(onSubmit)}
      >
        <ModalHeader
          handleModal={handleModal}
          typeModal={typeModal}
          title="groupPurchase"
        />
        <Scrollbars
          autoHide
          universal
          autoHeight
          autoHeightMin={180}
          autoHeightMax={windowSize.innerHeight - 180}
        >
          <ModalBody>
            <Row className='gy-1 mb-0'>

              <Col lg={12} md={8} xs={8}>
                <TextInput
                  control={control}
                  name='code'
                  label={t('groupCode')}
                  required={true}
                  labelSize='label-small'
                  errors={errors.code}
                  placeholder={t("AutomaticGeneration")}
                />
              </Col>

              <Col xs={12}>
                <TextInput
                  control={control}
                  name='name'
                  label={t('groupName')}
                  required={true}
                  labelSize='label-small'
                  errors={errors.name}
                />
              </Col>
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
              <Col xs={12}>
                <TextInput
                  control={control}
                  name='description'
                  type='textarea'
                  label={t('Description')}
                  required={false}
                  labelSize='label-small' />
              </Col>

            </Row>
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
