// ** React Imports
import { Dispatch, Fragment, SetStateAction, useEffect, useState } from 'react'
import { X } from 'becoxy-icons'
import { Controller, UseFormGetValues, UseFormSetValue, UseFormWatch, useForm } from 'react-hook-form'
import { Button, Form, Row, Col, Input } from 'reactstrap'
import '@styles/react/libs/editor/editor.scss'
import * as yup from "yup"
import { yupResolver } from '@hookform/resolvers/yup'
import { isObjEmpty } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import classNames from 'classnames'
import { CreatableSelectBox } from '@components/select'
import { CheckboxInput, TextInput } from '@components/input'
import { notificationError } from '@components/notifications'
import { IFDataVendorAddress } from '@src/domain/models/IVendorAddress'
import { useCountry } from '../../countries/hooks'
import { useStateProvince } from '../../state-province/hooks'
import { useDistrict } from '../../district/hooks'
import { useWard } from '../../ward/hooks'
import { connectString } from '@src/utility/context/map-object'
import { IFDataObject } from '@src/domain/models/IObject'

interface IFPropsModalAddress {
  setValueObject: UseFormSetValue<IFDataObject>
  getValueObject: UseFormGetValues<IFDataObject>
  watchObject: UseFormWatch<IFDataObject>
  typeSidebar: string
  dataSidebar: IFDataVendorAddress
  setDataSidebar: Dispatch<SetStateAction<any>>
  setTypeSidebar: Dispatch<SetStateAction<string>>
  windowSize: any
}

const SidebarAddress = (props: IFPropsModalAddress) => {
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
  const { getListCountryApi } = useCountry()
  const [lstCountry, setlstCountry] = useState<any[]>([])
  const { getListStateProvinceApi } = useStateProvince()
  const [lstStateProvince, setlstStateProvince] = useState<any[]>([])
  const { getListDistrictApi } = useDistrict()
  const [lstDistrict, setlstDistrict] = useState<any[]>([])
  const { getListWardApi } = useWard()
  const [lstWard, setlstWard] = useState<any[]>([])

  const formSchema = yup.object().shape({
    name: yup
      .string()
      .nullable()
      .max(255, connectString(t, ["Name", "must less than 255 characters"])),
    email: yup
      .string()
      .email(`${t('Email')} ${t('malformed')}`)
      .nullable()
      .max(255, connectString(t, ["Email", "must less than 255 characters"])),
    phone: yup
      .string()
      .matches(/^0\d{10}$|^0\d{9}$|^$/, connectString(t, ['Phone number', 'malformed']))
      .nullable()
      .max(10, connectString(t, ['Phone number', 'malformed']))
  })


  const defaultValues: IFDataVendorAddress = {
    name: '',
    address: '',
    phone: '',
    email: '',
    shippingDefault: false,
    billingDefault: false,
    status: 1
  }

  const {
    control,
    handleSubmit,
    clearErrors,
    setValue,
    reset,
    formState: { errors }
  } = useForm<IFDataVendorAddress>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })

  const changeCountry = (data: any) => {
    setlstStateProvince([])
    setlstDistrict([])
    setlstWard([])
    if (data?.value) {
      const obj = lstCountry.find((a: any) => a.value === data.value)
      if (obj) {
        getListStateProvinceApi({ $country: obj?.id, $status: 1 }).unwrap()
          .then((rs: any) => {
            setTimeout(() => {
              if (rs.length > 0) {
                const newData = rs.map((a: any) => ({ value: a.label, label: a.label, id: a.value }))
                if (typeSidebar !== "AddAddress" && !rs.find((c: any) => c.label === dataSidebar?.province)) {
                  newData.unshift({ value: dataSidebar?.province, label: dataSidebar?.province })
                }
                setlstStateProvince(newData)
              }
            }, 100)
          }).catch(() => notificationError(t('getDataError')))
      }
    } else {
      getCountry()
    }
    if (typeSidebar === "EditAddress" && dataSidebar?.province) {
      setlstStateProvince([{ value: dataSidebar?.province, label: dataSidebar?.province }])
    }
  }

  const changeProvince = (data: any) => {
    setlstDistrict([])
    setlstWard([])
    if (data?.value) {
      const obj = lstStateProvince.find((a: any) => a.value === data.value)
      if (obj) {
        getListDistrictApi({ $stateProvince: obj?.id, $status: 1 }).unwrap()
          .then((rs: any) => {
            setTimeout(() => {
              if (rs.length > 0) {
                const newData = rs.map((a: any) => ({ value: a.label, label: a.label, id: a.value }))
                if (typeSidebar !== "AddAddress" && !rs.find((c: any) => c.label === dataSidebar?.district)) {
                  newData.unshift({ value: dataSidebar?.district, label: dataSidebar?.district })
                }
                setlstDistrict(newData)
              }
            }, 100)
          }).catch(() => notificationError(t('getDataError')))
      }
    }
    if (typeSidebar === "EditAddress" && dataSidebar?.district) {
      setlstDistrict([{ value: dataSidebar?.district, label: dataSidebar?.district }])
    }
  }

  const changeDistrict = (data: any) => {
    setlstWard([])
    if (data?.value) {
      const obj = lstDistrict.find((a: any) => a.value === data.value)
      if (obj) {
        getListWardApi({ $district: obj?.id, $status: 1 }).unwrap()
          .then((rs: any) => {
            setTimeout(() => {
              if (rs.length > 0) {
                const newData = rs.map((a: any) => ({ value: a.label, label: a.label, id: a.value }))
                if (typeSidebar !== "AddAddress" && !rs.find((c: any) => c.label === dataSidebar?.ward)) {
                  newData.unshift({ value: dataSidebar?.ward, label: dataSidebar?.ward })
                }
                setlstWard(newData)
              }
            }, 100)
          }).catch(() => notificationError(t('getDataError')))
      }
    }
    if (typeSidebar === "EditAddress" && dataSidebar?.ward) {
      setlstWard([{ value: dataSidebar?.ward, label: dataSidebar?.ward }])
    }
  }
  useEffect(() => {
    if (typeSidebar === 'EditAddress' || typeSidebar === 'AddAddress') {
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
        changeCountry({ value: dataSidebar?.country })
        changeProvince({ value: dataSidebar?.province })
        changeDistrict({ value: dataSidebar?.district })
      }
      getCountry()
    }
  }, [typeSidebar])


  const getCountry = () => {
    getListCountryApi({ $status: 1 })
      .unwrap()
      .then((rs: any) => {
        setTimeout(() => {
          if (rs.length > 0) {
            const newData = rs.map((a: any) => ({ value: a.label, label: a.label, id: a.value }))
            if (typeSidebar !== "AddAddress" && !rs.find((c: any) => c.label === dataSidebar?.country)) {
              newData.unshift({ value: dataSidebar?.country, label: dataSidebar?.country })
            }
            setlstCountry(newData)
          }
        }, 100)
      }).catch(() => notificationError(t('getDataError')))
  }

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
    const arr = getValueObject('listAddress') ?? []
    if (data.shippingDefault) {
      if (arr.some((x: any, index: number) => x.shippingDefault && index !== data?.index)) {
        return notificationError(t('Default shipping address already exists'))
      }
    }
    if (data.billingDefault) {
      if (arr.some((x: any, index: number) => x.billingDefault && index !== data?.index)) {
        return notificationError(t('Default billing address already exists'))
      }
    }
    if (typeSidebar === 'AddAddress') {
      setValueObject('listAddress', [...arr, { ...data, index: arr.length }])
      handleCancel()
    } else {
      arr[data.index] = data
      setValueObject('listAddress', [...arr])
      handleCancel()
    }
  }

  return <div
    className={classNames('customizer customizer-500 d-none d-md-block', {
      open: typeSidebar === 'AddAddress' || typeSidebar === 'EditAddress'
    })}
  >
    <Form id='form-address' className='todo-modal' onSubmit={handleSubmit(onSubmit)}>
      <div className="d-flex align-items-center justify-content-between" style={{ backgroundColor: '#f8f8f8' }}>
        <div className="my-1 ms-1 d-flex ">
          {typeSidebar === 'Add' && <h5 className='mb-0 ms-50'>{t('Add')} - </h5>}
          {typeSidebar === 'Edit' && <h5 className='mb-0 ms-50'>{t('Edit')} - </h5>}
          <h5 className='mb-0 ms-50'>{t('AddAddress')}</h5>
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
              <Col md={12} xs={12}>
                <div className="">
                  <div className="form-input-content">
                    <Row className="gy-50">
                      <Col lg={12} md={12} xs={12}>
                        <TextInput
                          control={control}
                          name="name"
                          labelSize="label-small"
                          inLine={false}
                          errors={errors.name}
                          label='Name'
                        />
                      </Col>
                      <Col lg={6}>
                        <CreatableSelectBox
                          control={control}
                          name="country"
                          callback={(val: any) => changeCountry(val)}
                          isLabel={false}
                          isClearable={true}
                          options={lstCountry}
                          placeholder={t("SelectCountry")}
                        />
                      </Col>
                      <Col lg={6}>
                        <CreatableSelectBox
                          control={control}
                          name="province"
                          callback={(val: any) => changeProvince(val)}
                          isLabel={false}
                          isClearable={true}
                          options={lstStateProvince}
                          placeholder={t("SelectProvince")}
                        />
                      </Col>
                      <Col lg={6}>
                        <CreatableSelectBox
                          control={control}
                          name="district"
                          callback={(val: any) => changeDistrict(val)}
                          isLabel={false}
                          isClearable={true}
                          options={lstDistrict}
                          placeholder={t("SelectDistrict")}
                        />
                      </Col>
                      <Col lg={6}>
                        <CreatableSelectBox
                          control={control}
                          name="ward"
                          isLabel={false}
                          isClearable={true}
                          options={lstWard}
                          placeholder={t("SelectWard")}
                        />
                      </Col>
                      <Col lg={12}>
                        <Controller
                          name="address"
                          control={control}
                          render={({ field }) => (
                            <Input
                              {...field}
                            />
                          )}
                        />
                      </Col>
                    </Row>
                  </div>
                </div>
              </Col>

              <Col xs={12}>
                <TextInput
                  control={control}
                  name='phone'
                  label={t('Phone number')}
                  required={false}
                  labelSize='label-small'
                  errors={errors.phone}
                  inLine={false}
                />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <TextInput
                  control={control}
                  name="email"
                  labelSize="label-small"
                  inLine={false}
                  errors={errors.email}
                  label='Email'
                />
              </Col>
              <Col xs={12}>
                <CheckboxInput
                  name='shippingDefault'
                  control={control}
                  label='ShippingDefault'
                  reverse={true}
                />
              </Col>

              <Col xs={12}>
                <CheckboxInput
                  name='billingDefault'
                  control={control}
                  label='BillingDefault'
                  reverse={true}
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

export default SidebarAddress
