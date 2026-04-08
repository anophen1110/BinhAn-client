// ** React Imports
import { Dispatch, Fragment, SetStateAction, useEffect } from 'react'
import { X } from 'becoxy-icons'
import { UseFormGetValues, UseFormSetValue, UseFormWatch, useForm } from 'react-hook-form'
import { Button, Form, Row, Col } from 'reactstrap'
import '@styles/react/libs/editor/editor.scss'
import * as yup from "yup"
import { yupResolver } from '@hookform/resolvers/yup'
import { isObjEmpty } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import classNames from 'classnames'
import { RadioInput, TextInput } from '@components/input'
import { IFDataVendorContact } from '@src/domain/models/IVendorContact'
import { SelectBox } from '@components/select'
import { connectString } from '@src/utility/context/map-object'
import { IFDataObject } from '@src/domain/models/IObject'
import { getOption } from "@src/utility/stores/getOption"

interface IFPropsModalContact {
  setValueObject: UseFormSetValue<IFDataObject>
  getValueObject: UseFormGetValues<IFDataObject>
  watchObject: UseFormWatch<IFDataObject>
  typeSidebar: string
  dataSidebar: IFDataVendorContact
  setDataSidebar: Dispatch<SetStateAction<any>>
  setTypeSidebar: Dispatch<SetStateAction<string>>
  windowSize: any
}

const SidebarContact = (props: IFPropsModalContact) => {
  const { t } = useTranslation()
  const {
    setValueObject,
    getValueObject,
    typeSidebar,
    setDataSidebar,
    windowSize,
    dataSidebar,
    setTypeSidebar
  } = props
  const optionStatusActive = getOption({name: 'TRANG_THAI_SU_DUNG'})

  // ** States
  const formSchema = yup.object().shape({
    name: yup
      .string()
      .required(connectString(t, ['Name', 'isRequired']))
      .max(255, connectString(t, ["Name", "must less than 255 characters"]))
      .min(2, connectString(t, ["Name", "must greater than 2 characters"])),
    address: yup
      .string()
      .nullable()
      .max(255, connectString(t, ["Address", "must less than 255 characters"])),
    jobTitle: yup
      .string()
      .nullable()
      .max(255, connectString(t, ["JobTitle", "must less than 150 characters"])),
    facebook: yup
      .string()
      .nullable()
      .max(255, connectString(t, ["Facebook", "must less than 255 characters"])),
    email: yup
      .string()
      .email(`${t('Email')} ${t('malformed')}`)
      .nullable()
      .max(255, connectString(t, ["Email", "must less than 255 characters"])),
    phone: yup
      .string()
      .required(connectString(t, ['Phone number', 'isRequired']))
      .matches(/^0\d{10}$|^0\d{9}$|^$/, connectString(t, ['Phone number', 'malformed']))
      .nullable()
      .max(11, connectString(t, ['Phone number', 'malformed'])),
    note: yup
      .string()
      .nullable()
      .max(255, connectString(t, ["Note", "must less than 255 characters"]))
  })

  const optionGender = [
    {
      value: 0,
      label: t('Male')
    },
    {
      value: 1,
      label: t('Female')
    },
    {
      value: 2,
      label: t('Other')
    }
  ]
  const defaultValues: IFDataVendorContact = {
    email: '',
    // tags: [],
    status: 1
  }

  const {
    control,
    handleSubmit,
    clearErrors,
    setValue,
    reset,
    formState: { errors }
  } = useForm<IFDataVendorContact>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })
  useEffect(() => {
    if (typeSidebar === 'EditContact' || typeSidebar === 'AddContact') {
      if (dataSidebar && !isObjEmpty(dataSidebar)) {
        Object.entries(dataSidebar).forEach(
          ([name, value]: any) => {
            if (name.includes("Date") || name.includes("date")) {
              setValue(name, value ? new Date(value) : undefined)
            } else {
              setValue(name, value)
            }
          }
        )
      }
    }
  }, [typeSidebar])

  // ** Function to reset fileds
  const handleCancel = () => {
    clearErrors()
    reset()
    setDataSidebar({})
    setTypeSidebar('')
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color="primary" type="submit" onClick={handleSubmit(onSubmit)} className="me-1">
          {t('Save')}
        </Button>
        <Button color="secondary" onClick={handleCancel} outline className="me-1">
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const onSubmit = async (data: any) => {
    const arr = getValueObject('listContact') ?? []
    if (typeSidebar === 'AddContact') {
      setValueObject('listContact', [...arr, { ...data, index: arr.length }])
      handleCancel()
    } else {
      arr[data.index] = data
      setValueObject('listContact', [...arr])
      handleCancel()
    }
  }

  return <div
    className={classNames('customizer customizer-500 d-none d-md-block', {
      open: typeSidebar === 'AddContact' || typeSidebar === 'EditContact'
    })}
  >
    <Form id='form-address' className='todo-modal' onSubmit={handleSubmit(onSubmit)}>
      <div className="d-flex align-items-center justify-content-between" style={{ backgroundColor: '#f8f8f8' }}>
        <div className="my-1 ms-1 d-flex ">
          {typeSidebar === 'Add' && <h5 className='mb-0 ms-50'>{t('Add')} - </h5>}
          {typeSidebar === 'Edit' && <h5 className='mb-0 ms-50'>{t('Edit')} - </h5>}
          <h5 className='mb-0 ms-50'>{t('AddContact')}</h5>
        </div>
        <X className="m-50 my-1 cursor-pointer" onClick={handleCancel} />
      </div>
      <Scrollbars
        autoHide
        style={{ height: `calc(${windowSize.innerHeight - 110}px)` }}
      >
        <div className='modal-body flex-grow-1 pb-sm-0 pb-3'>
          <div className="box form-box__border mt-1 mb-2">
            <h6 className="m-0 form-box__border--title">
              {t("General information")}
            </h6>
            <Row className="m-0 gy-1 mb-2 me-1">
              <Col lg={12}>
                <TextInput
                  control={control}
                  name='name'
                  inLine={false}
                  label={t('Name')}
                  required={true}
                  errors={errors.name}
                  labelSize='label-small'
                />
              </Col>
              <Col lg={12}>
                <RadioInput
                  control={control}
                  name="gender"
                  radioOptions={optionGender}
                  label={t('Gender')}
                  inLine={false}
                  labelSize="label-small"
                />
              </Col>
              <Col lg={12}>
                <TextInput
                  control={control}
                  name='address'
                  label={t('Address')}
                  required={false}
                  inLine={false}
                  errors={errors.address}
                  labelSize='label-small'
                />
              </Col>
              <Col lg={12}>
                <TextInput
                  control={control}
                  name='jobTitle'
                  label={t('JobTitle')}
                  required={false}
                  inLine={false}
                  errors={errors.jobTitle}
                  labelSize='label-small'
                />
              </Col>
              <Col lg={12}>
                <TextInput
                  control={control}
                  name='facebook'
                  label={t('Facebook')}
                  required={false}
                  inLine={false}
                  errors={errors.facebook}
                  labelSize='label-small'
                />
              </Col>
              <Col lg={12}>
                <TextInput
                  control={control}
                  name='phone'
                  label={t('Phone number')}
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
                  errors={errors.email}
                  inLine={false}
                  labelSize='label-small'
                />
              </Col>
              {/* <Col xs={12}>
                <CreateInput
                  control={control}
                  name="tags"
                  labelSize="label-medium"
                  label='Tags'
                  inLine={false}
                />
              </Col> */}
              <SelectBox
                control={control}
                name='status'
                required={false}
                label={t('Status')}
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
                  errors={errors.note}
                  labelSize='label-small'
                />
              </Col>
            </Row>
          </div>
        </div>
      </Scrollbars>
      <div
        className="d-flex justify-content-end p-1"
        style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}
      >
        {renderFooterButtons()}
      </div>
    </Form>
  </div>
}

export default SidebarContact
