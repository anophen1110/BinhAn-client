import { Fragment, useContext, useEffect, useState } from 'react'
import { X } from 'becoxy-icons'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { Button, Form, Row, Col } from 'reactstrap'
import { generateUUID, isObjEmpty } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { TextInput } from '@components/input'
import { VendorContext, IContext } from '../useContext'
import classNames from 'classnames'
import { checkNull } from '@src/utility/hooks/checkNull'
import { SelectBox } from '@components/select'
import { connectString } from '@src/utility/context/map-object'
import { IFDataVendorContact } from '@src/domain/models/IVendorContact'
import { notificationError, notificationSuccess } from '@components/notifications'
import { useObject } from '@src/views/object/hook'
import { getOption } from '@src/utility/stores/getOption'

const SidebarContact = () => {
  const { t } = useTranslation()
  const { addContactApi, editContactApi } = useObject()
  // ** Props
  const {
    openModal, handleModal, dataSet, windowSize, setDataSet, typeModal, setTypeModal
  } = useContext<IContext>(VendorContext)
  const [dataModal, setDataModal] = useState<any>({})
  const defaultValues: IFDataVendorContact = {
    email: '',
    status: 1
  }

  const formSchema = yup.object().shape({
    name: yup.string().required(connectString(t, ['requestEnter', 'name'])),
    phone: yup.string().required(connectString(t, ['requestEnter', 'Phone number'])),
    email: yup.string().email(connectString(t, ['Email', 'malformed']))
  })

  const {
    control,
    setValue,
    reset,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors }
  } = useForm<IFDataVendorContact>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })


  const listGender = getOption({ name: 'GIOI_TINH' })
  const optionStatusActive = getOption({ name: 'STATUS_USE' })

  // focus input file when errors
  useEffect(() => {
    // @ts-ignore
    const firstErrorKey = Object.keys(errors).find((key: any) => errors[key])
    if (firstErrorKey) {
      (document.querySelector(
        `input[name="${firstErrorKey}"]`
      ) as HTMLInputElement | null)?.focus();

      (document.querySelector(
        `input[form="${firstErrorKey}"]`
      ) as HTMLInputElement | null)?.focus()
    }
  }, [errors])

  useEffect(() => {
    if (openModal.sbContact === false) {
      reset()
      clearErrors()
      setDataSet((old: any) => ({ ...old, sbContact: {} }))
    } else {
      if (!isObjEmpty(dataSet.sbContact)) {
        setTimeout(() => {
          Object.entries(dataSet.sbContact).forEach(
            ([name, value]: any) => {
              if (name !== null) {
                setValue(name, value)
                if (name.includes("Date") || name.includes("date")) {
                  setValue(name, checkNull(value) ? new Date(value) : undefined)
                }
              }
            }
          )
        }, 200)
      }
    }
  }, [openModal.sbContact])

  useEffect(() => {
    if (openModal.sbContact === false) {
      reset()
      clearErrors()
    } else {
      if (!isObjEmpty(dataSet.sbContact)) {
        setTimeout(() => {
          Object.entries(dataSet.sbContact).forEach(
            ([name, value]: any) => {
              if (name !== null) {
                setValue(name, value)
                if (name.includes("Date") || name.includes("date")) {
                  setValue(name, checkNull(value) ? new Date(value) : undefined)
                }
              }
            }
          )
        }, 200)
      }
    }
  }, [dataSet.sbContact])

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModal('sbContact')
    clearErrors()
    reset()
    setDataSet((old: any) => ({ ...old, sbContact: {} }))
  }

  const onSubmit = (data: any) => {
    const check = dataModal.tableContact.find((x: any) => x.phone === data?.phone && x.id !== data?.id)
    if (check) {
      return notificationError('Số điện thoại đã tồn tại')
    }
    if (openModal.modalContact === true) {

      const obj = data
      obj.objectId = dataSet.modal?.id
      obj.tags = data.tags?.toString()
      if (typeModal.sbContact === 'Add') {
        addContactApi(obj).unwrap()
          .then((rs: any) => {
            if (rs.errors.length === 0) {
              handleCancel()
              notificationSuccess(t('addSuccess'))
            } else {
              notificationError(t('addFailed'))
              for (let i = 0; i < rs.errors.length; i++) {
                setError(
                  rs.errors[i].propertyName.toLowerCase(),
                  { type: 'custom', message: t(rs.errors[i].errorMessage) }
                )
              }
            }
          })
          .catch()
      } else {
        editContactApi(obj).unwrap()
          .then((rs: any) => {
            if (rs.errors.length === 0) {
              handleCancel()
              notificationSuccess(t('editSuccess'))
            } else {
              notificationError(t('editFailed'))
              for (let i = 0; i < rs.errors.length; i++) {
                setError(
                  rs.errors[i].propertyName.toLowerCase(),
                  { type: 'custom', message: t(rs.errors[i].errorMessage) }
                )
              }
            }
          })
          .catch()
      }
    } else {
      const obj = data
      obj.tags = data.tags?.toString()
      if (typeModal.sbContact === 'Add') {
        obj.fieldId = generateUUID()
        setDataModal((old: any) => ({ ...old, tableContact: [...old.tableContact, obj] }))
      } else {
        const item = dataModal.tableContact
        setDataModal((old: any) => ({
          ...old,
          tableContact: item.map((a: any) => {
            if (a.fieldId !== obj.fieldId) {
              return a
            } else if (a.fieldId === obj.fieldId) {
              return obj
            }
          })
        }))
      }
    }

    setDataSet((old: any) => ({ ...old, sbContact: {} }))
    setTypeModal((old: any) => ({ ...old, sbContact: 'Add' }))
    clearErrors()
    reset()
  }

  const render = () => {
    if (typeModal.sbContact === 'Add' || typeModal.sbContact === 'Edit') {
      return <div
        className={classNames('customizer customizer-500 po-cus po-sidebar d-none d-md-block', {
          open: openModal.sbContact
        })}
      >
        <Form
          id='form-detail'
          className='todo-modal'
          onSubmit={handleSubmit(onSubmit)}
        >
          <Scrollbars
            className='customizer-content'
            style={{ height: `calc(${windowSize.innerHeight - 60}px)` }}>
            <div className='customizer-header p-50 position-relative bb-1 d-flex align-items-center'>
              <span className='cursor-poiter' ><X onClick={handleCancel} /></span>
              {typeModal?.sbContact === 'Add' && <h5 className='mb-0 ms-50'>{t('Add')} </h5>}
              {typeModal?.sbContact === 'Edit' && <h5 className='mb-0 ms-50'>{t('Edit')} </h5>}
              <h5 className='mb-0 ms-50'>{t('contact')}</h5>
            </div>
            <div className='modal-body pb-sm-0 pb-3'>
              <Row className='mb-1'>
                <Col lg={12}>
                  <TextInput
                    control={control}
                    name='name'
                    classes='mb-50'
                    inLine={false}
                    label={t('Name')}
                    required={true}
                    errors={errors.name}
                    labelSize='label-small'
                  />
                </Col>
                <Col lg={12}>
                  <Col xs={12}>
                    <SelectBox
                      control={control}
                      name='gender'
                      label={t('Gender')}
                      required={false}
                      labelSize='label-medium'
                      errors={null}
                      inLine={false}
                      classes='mb-50'
                      options={listGender}
                      placeholder={t('')}
                    />
                  </Col>
                </Col>
                <Col lg={12}>
                  <TextInput
                    control={control}
                    name='address'
                    label={t('Address')}
                    classes='mb-50'
                    required={false}
                    inLine={false}
                    labelSize='label-small'
                  />
                </Col>
                <Col lg={12}>
                  <TextInput
                    control={control}
                    name='jobTitle'
                    label={t('JobTitle')}
                    classes='mb-50'
                    required={false}
                    inLine={false}
                    labelSize='label-small'
                  />
                </Col>
                <Col lg={12}>
                  <TextInput
                    control={control}
                    name='facebook'
                    label={t('Facebook')}
                    classes='mb-50'
                    required={false}
                    inLine={false}
                    labelSize='label-small'
                  />
                </Col>
                <Col lg={12}>
                  <TextInput
                    control={control}
                    name='phone'
                    label={t('Phone number')}
                    classes='mb-50'
                    required={true}
                    inLine={false}
                    errors={errors.phone}
                    labelSize='label-small'
                  />
                </Col>

                <Col lg={12}>
                  <TextInput
                    control={control}
                    name='email'
                    label={t('Email')}
                    required={false}
                    classes='mb-50'
                    errors={errors.email}
                    inLine={false}
                    labelSize='label-small'
                  />
                </Col>

                <SelectBox
                  control={control}
                  name='status'
                  required={false}
                  label={t('Status')}
                  classes='mb-50'
                  labelSize='label-medium'
                  errors={null}
                  options={optionStatusActive}
                  placeholder={t('')}
                  callback={null}
                  inLine={false}
                />
                <Col xs={12}>
                  <TextInput
                    control={control}
                    type='textarea'
                    name='note'
                    inLine={false}
                    label={t('Note')}
                    required={false}
                    labelSize='label-small'
                  />
                </Col>
              </Row>
            </div>
          </Scrollbars>
          <div
            className="d-flex justify-content-end p-1"
            style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}>
            <Fragment>
              <Button color='primary' className='add-todo-item me-1'>
                {t('Save')}
              </Button>
              <Button color='secondary' onClick={handleCancel} outline>
                {t('Close')}
              </Button>
            </Fragment>
          </div>
        </Form>
      </div>
    } else {
      return <></>
    }
  }
  return render()
}

export default SidebarContact