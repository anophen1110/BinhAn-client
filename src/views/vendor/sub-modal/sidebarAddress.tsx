import { Fragment, useContext, useState, useEffect } from 'react'
import { X } from 'becoxy-icons'
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { Button, Form, Label, Row, Col, Input } from 'reactstrap'
import { generateUUID, isObjEmpty } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { TextInput } from '@components/input'
import { VendorContext, IContext } from '../useContext'
import { useCountry } from '../../catalog/countries/hooks'
import { useStateProvince } from '../../catalog/state-province/hooks'
import { useDistrict } from '../../catalog/district/hooks'
import { IFDataVendorAddress } from '@src/domain/models/IVendorAddress'
import classNames from 'classnames'
import { checkNull } from '@src/utility/hooks/checkNull'
import { SelectBox } from '@components/select'
import { connectString } from '@src/utility/context/map-object'
import { notificationError, notificationSuccess } from '@components/notifications'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { useObject } from '@src/views/object/hook'
import { getOption } from "@src/utility/stores/getOption"


const SidebarAddress = () => {
  const { t } = useTranslation()
  const { getListCountryApi } = useCountry()
  const { getListStateProvinceApi } = useStateProvince()
  const { getListDistrictApi } = useDistrict()
  const { addAddressApi, editAddressApi } = useObject()

  // ** Props
  const {
    openModal, handleModal, dataSet, windowSize, setDataSet, typeModal,  setTypeModal
  } = useContext<IContext>(VendorContext)
  const optionStatusActive = getOption({name: 'TRANG_THAI_SU_DUNG'})

  const defaultValues: IFDataVendorAddress = {
    email: '',
    billingDefault: false,
    shippingDefault: false,
    status: 1
  }
  const [dataModal, setDataModal] = useState<any>({})
  const formSchema = yup.object().shape({
    // country: yup.string().required(connectString(t, ['requestEnter', 'fullAddress'])),
    // province: yup.string().required(connectString(t, ['requestEnter', 'fullAddress'])),
    // district: yup.string().required(connectString(t, ['requestEnter', 'fullAddress'])),
    // ward: yup.string().required(connectString(t, ['requestEnter', 'fullAddress'])),
    email: yup.string().email(connectString(t, ['Email', 'malformed']))
  })

  const {
    control,
    setValue,
    reset,
    handleSubmit,
    getValues,
    clearErrors,
    setError,
    watch,
    formState: { errors }
  } = useForm<IFDataVendorAddress>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })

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

  const [optionCountry, setOptionCountry] = useState<any[]>([])
  const [optionProvince, setOptionProvince] = useState<any[]>([])
  const [optionDistrict, setOptionDistrict] = useState<any[]>([])
  const [dataForm, setDataForm] = useState<any>({})

  useEffect(() => {
    if (openModal.sbAddress === false) {
      reset()
      clearErrors()
      setDataSet((old: any) => ({ ...old, sbAddress: {} }))
    } else {
      if (!isObjEmpty(dataSet.sbAddress)) {
        setTimeout(() => {
          Object.entries(dataSet.sbAddress).forEach(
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

      getListCountryApi({ $status: 1 }).unwrap()
        .then((rs: any) => {
          if (rs) {
            const newrs = rs.map((a: any) => ({ value: a?.label, label: a?.label, code: a?.key, id: a?.value }))
            setTimeout(() => {
              if (typeModal.sbAddress === 'Add') {
                setValue('country', newrs.find((n: any) => n.code === 'VN').label)
              }
              setOptionCountry(newrs)
            }, 100)
          }
        })

    }
  }, [openModal.sbAddress])


  useEffect(() => {
    const country = getValues('country')
    if (!isNullOrUndefined(country) && country !== '' && optionCountry.length > 0) {
      const x = optionCountry.find((a: any) => a.value === country)?.id
      if (x) {
        getListStateProvinceApi({
          $country: x,
          $status: 1
        }).unwrap()
          .then((rsP: any) => {
            if (rsP) {
              const newrsP = rsP.map((a: any) => ({ value: a?.label, label: a?.label, code: a?.key, id: a?.value }))
              setTimeout(() => {
                setOptionProvince(newrsP)
              }, 100)
            }
          })
      }
    }
  }, [watch('country'), optionCountry])

  useEffect(() => {
    const province = getValues('province')
    if (!isNullOrUndefined(province) && province !== '' && optionProvince.length > 0) {
      const y = optionProvince.find((a: any) => a.value === province)?.id
      if (y) {
        getListDistrictApi({
          $stateProvince: y,
          $status: 1
        }).unwrap()
          .then((rsD: any) => {
            if (rsD) {
              const newrsD = rsD.map((a: any) => ({ value: a?.label, label: a?.label, code: a?.key, id: a?.value }))
              setTimeout(() => {
                setOptionDistrict(newrsD)
              }, 100)
            }
          })
      }
    }
  }, [watch('province'), optionProvince])

  useEffect(() => {
    if (openModal.sbAddress === false) {
      reset()
      clearErrors()
    } else {
      if (!isObjEmpty(dataSet.sbAddress)) {
        setTimeout(() => {
          Object.entries(dataSet.sbAddress).forEach(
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
  }, [dataSet.sbAddress])

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModal('sbAddress')
    clearErrors()
    reset()
    setDataSet((old: any) => ({ ...old, sbAddress: {} }))
  }

  const onSubmit = (data: any) => {
    if (data.shippingDefault) {
      const isShippingDefault = dataModal.tableAddress.find((x: any) => x.shippingDefault && x.fieldId !== data?.fieldId)
      if (isShippingDefault) {
        return notificationError(t('Default shipping address already exists'))
      }
    }
    if (data.billingDefault) {
      const isBillingDefault = dataModal.tableAddress.find((x: any) => x.billingDefault && x.fieldId !== data?.fieldId)
      if (isBillingDefault) {
        return notificationError(t('Default billing address already exists'))
      }
    }

    if (openModal.modalAddress === true) {
      const obj = data
      obj.objectId = dataSet.modal?.id
      if (typeModal.sbAddress === 'Add') {
        addAddressApi(obj).unwrap()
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
        editAddressApi(obj).unwrap()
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
      if (typeModal.sbAddress === 'Add') {
        data.fieldId = generateUUID()
        setDataModal((old: any) => ({ ...old, tableAddress: [data, ...old.tableAddress] }))
      } else {
        const item = dataModal.tableAddress
        if (item) {
          setDataModal((old: any) => ({
            ...old,
            tableAddress: item.map((a: any) => {
              if (a.fieldId !== data.fieldId) {
                return a
              } else if (a.fieldId === data.fieldId) {
                return data
              }
            })
          }))
        }
      }
    }
    setDataSet((old: any) => ({ ...old, sbAddress: {} }))
    setTypeModal((old: any) => ({ ...old, sbAddress: 'Add' }))
    clearErrors()
    reset()
  }


  const getProvince = (parentid: string) => {
    getListStateProvinceApi({
      $country: parentid,
      $status: 1
    }).unwrap()
      .then((rs: any) => {
        if (rs) {
          const newrs = rs.map((a: any) => ({ value: a?.label, label: a?.label, code: a?.key, id: a?.value }))
          setTimeout(() => {
            setOptionProvince(newrs)
          }, 100)
        }
      })
  }

  const getDistrict = (parentid: string) => {
    getListDistrictApi({
      $stateProvince: parentid,
      $status: 1
    }).unwrap()
      .then((rs: any) => {
        if (rs) {
          const newrs = rs.map((a: any) => ({ value: a?.label, label: a?.label, code: a?.key, id: a?.value }))
          setTimeout(() => {
            setOptionDistrict(newrs)
          }, 100)
        }
      })
  }
  const render = () => {
    if (typeModal.sbAddress === 'Add' || typeModal.sbAddress === 'Edit') {
      return <div
        className={classNames('customizer customizer-600 po-cus po-sidebar d-none d-md-block', {
          open: openModal.sbAddress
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
              {typeModal?.sbAddress === 'Add' && <h5 className='mb-0 ms-50'>{t('Add')} </h5>}
              {typeModal?.sbAddress === 'Edit' && <h5 className='mb-0 ms-50'>{t('Edit')} </h5>}
              <h5 className='mb-0 ms-50'>{t('address')}</h5>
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
                    required={false}
                    labelSize='label-small'
                  />
                </Col>
                <Col xs={12}>
                  <div className='form-group label-medium mb-50'>
                    <Label >{t('Address')}</Label>
                    <div className='form-input-content'>
                      <Row className=''>
                        <Col xs={6}>
                          {optionCountry.length > 0 ? <SelectBox
                            control={control}
                            name='country'
                            required={false}
                            isLabel={false}
                            labelSize='label-medium'
                            classes='mb-50'
                            options={optionCountry}
                            placeholder={t('Country')}
                            callback={(val: any) => {
                              if (val.value !== dataForm?.country) {
                                setOptionDistrict([])
                                setValue('province', '')
                                setValue('district', '')
                                setValue('ward', '')
                                setValue('address', '')
                                getProvince(val?.id)
                                setDataForm(getValues())
                              }
                            }}
                          /> : <TextInput
                            control={control}
                            name='country'
                            label=''
                            classes='mb-50'
                            placeholder={t('Country')}
                            disabled={false}
                            required={false}
                            isLabel={false}
                            labelSize='label-medium'
                          />}
                        </Col>
                        <Col xs={6}>
                          {optionProvince.length > 0 ? <SelectBox
                            control={control}
                            name='province'
                            required={false}
                            isLabel={false}
                            labelSize='label-medium'
                            classes='mb-50'
                            options={optionProvince}
                            placeholder={t('Province')}
                            callback={(val: any) => {
                              if (val.value !== dataForm?.province) {
                                setValue('district', '')
                                setValue('ward', '')
                                setValue('address', '')
                                getDistrict(val?.id)

                                setDataForm(getValues())
                              }

                            }}
                          /> : <TextInput
                            control={control}
                            name='province'
                            label=''
                            classes='mb-50'
                            placeholder={t('Province')}
                            disabled={false}
                            required={false}
                            isLabel={false}
                            labelSize='label-medium'
                          />}
                        </Col>
                        <Col xs={6}>
                          {optionDistrict.length > 0 ? <SelectBox
                            control={control}
                            name='ward'
                            required={false}
                            isLabel={false}
                            classes='mb-50'
                            labelSize='label-medium'
                            options={optionDistrict}
                            placeholder={t('Ward')}
                            callback={null}
                          /> : <TextInput
                            control={control}
                            name='ward'
                            label=''
                            classes='mb-50'
                            placeholder={t('Ward')}
                            disabled={false}
                            required={false}
                            isLabel={false}
                            labelSize='label-medium'
                          />}
                        </Col>
                        <Col xs={12}>
                          <TextInput
                            control={control}
                            name='address'
                            label=''
                            placeholder={t('addressDetailPlaceholder')}
                            disabled={false}
                            required={false}
                            isLabel={false}
                            labelSize='label-medium'
                          />
                        </Col>
                      </Row>
                    </div>
                  </div>
                </Col>
                <Col lg={12}>
                  <TextInput
                    control={control}
                    name='phone'
                    label={t('Phone number')}
                    classes='mb-50'
                    required={false}
                    inLine={false}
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
                <Col xs={12}>
                  <div className='d-flex form-row-inline label-small mb-50'>
                    <div className='form-input-content'>
                      <Controller
                        name='shippingDefault'
                        control={control}
                        render={({ field: { onChange, value, ...props } }) => (
                          <Input
                            {...props}
                            id='shippingDefault'
                            type='checkbox'
                            checked={value}
                            onChange={(e: any) => onChange(e.target.checked)}
                          />
                        )}
                      />
                      <label className='ms-1 cursor-pointer' htmlFor='shippingDefault'>
                        {t('DeliveryAddress')}
                      </label>
                    </div>
                  </div>
                </Col>
                <Col xs={12}>
                  <div className='d-flex form-row-inline label-small mb-50'>
                    <div className='form-input-content'>
                      <Controller
                        name='billingDefault'
                        control={control}
                        render={({ field: { onChange, value, ...props } }) => (
                          <Input
                            {...props}
                            id='billingDefault'
                            type='checkbox'
                            checked={value}
                            onChange={(e: any) => onChange(e.target.checked)}
                          />
                        )}
                      />
                      <label className='ms-1 cursor-pointer' htmlFor='billingDefault'>
                        {t('BillingDefault')}
                      </label>
                    </div>
                  </div>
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

export default SidebarAddress