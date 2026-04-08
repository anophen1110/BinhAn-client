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
import { SelectBox } from '@components/select'
import { TextInput } from '@components/input'
import { notificationError } from '@components/notifications'
import { IFDataVendorBank } from '@src/domain/models/IVendorBank'
import { useBanks } from '../../bank/hook'
import { connectString } from '@src/utility/context/map-object'
import { IFDataObject } from '@src/domain/models/IObject'

interface IFPropsModalBank {
  setValueObject: UseFormSetValue<IFDataObject>
  getValueObject: UseFormGetValues<IFDataObject>
  watchObject: UseFormWatch<IFDataObject>
  typeSidebar: string
  dataSidebar: IFDataVendorBank
  setDataSidebar: Dispatch<SetStateAction<any>>
  setTypeSidebar: Dispatch<SetStateAction<string>>
  windowSize: any
}

const SidebarBank = (props: IFPropsModalBank) => {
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
  // ** States
  const formSchema = yup.object().shape({
    bankId: yup.string()
      .required(`${t("bankName")} ${t("isRequired")}`)
      .max(255, connectString(t, ["bankName", "must less than 255 characters"])),
    bankBranch: yup.string()
      .required(`${t("BankBranch")} ${t("isRequired")}`)
      .max(255, connectString(t, ["BankBranch", "must less than 255 characters"])),
    accountName: yup.string()
      .required(`${t("owner")} ${t("isRequired")}`)
      .max(255, connectString(t, ["owner", "must less than 255 characters"])),
    accountNumber: yup.string()
      .required(`${t("AccountNumber")} ${t("isRequired")}`)
      .max(255, connectString(t, ["AccountNumber", "must less than 255 characters"]))
  })

  const { getListBoxBanksApi } = useBanks()
  const [optionBank, setOptionBank] = useState<any[]>([])

  const defaultValues: IFDataVendorBank = {
    bankId: '',
    bankBranch: '',
    accountName: '',
    accountNumber: '',
    isDefault: false,
    status: 1
  }

  const optionStatus = [
    { value: 1, label: t("Active") },
    { value: 0, label: t("Inactive") }
  ]

  const {
    control,
    handleSubmit,
    clearErrors,
    setValue,
    formState: { errors },
    reset
  } = useForm<IFDataVendorBank>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })

  useEffect(() => {
    if (typeSidebar === 'EditBank') {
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

  useEffect(() => {
    if (typeSidebar === 'AddBank' || typeSidebar === 'EditBank') {
      if (optionBank.length === 0) {
        getListBoxBanksApi({ $status: 1 }).unwrap()
          .then((rs: any) => {
            setTimeout(() => {
              const newOptionBanks = rs.map((bank: any) => {
                return {
                  ...bank,
                  name: bank.label,
                  code: bank.key,
                  id: bank.value,
                  label: bank.shortName !== null ? `${bank.shortName} - ${bank.label}` : `${bank.label}`
                }
              })
              setOptionBank(newOptionBanks)
            }, 100)
          })
          .catch(() => notificationError(t(t('getDataError'))))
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
    const arr = getValueObject('listBank') ?? []
    if (data.isDefault) {
      if (arr.some((x: any, index: number) => x.isDefault && index !== data?.index)) {
        return notificationError(t('Default bank account already exists'))
      }
    }
    if (typeSidebar === 'AddBank') {
      setValueObject('listBank', [...arr, { ...data, index: arr.length }])
      handleCancel()
    } else {
      arr[data.index] = data
      setValueObject('listBank', [...arr])
      handleCancel()
    }
  }

  return <div
    className={classNames('customizer customizer-500 d-none d-md-block', {
      open: typeSidebar === 'AddBank' || typeSidebar === 'EditBank'
    })}
  >
    <Form id='form-address' className='todo-modal' onSubmit={handleSubmit(onSubmit)}>
      <div className="d-flex align-items-center justify-content-between" style={{ backgroundColor: '#f8f8f8' }}>
        <div className="my-1 ms-1 d-flex ">
          {typeSidebar === 'Add' && <h5 className='mb-0 ms-50'>{t('Add')} - </h5>}
          {typeSidebar === 'Edit' && <h5 className='mb-0 ms-50'>{t('Edit')} - </h5>}
          <h5 className='mb-0 ms-50'>{t('AddBank')}</h5>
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
                <SelectBox
                  control={control}
                  name='bankId'
                  label={t('bankName')}
                  classes='mb-50'
                  labelSize='label-small'
                  errors={errors.bankId}
                  options={optionBank}
                  placeholder={t('')}
                  inLine={false}
                  required={true}
                  callback={(val: any) => {
                    setValue('bankCode', val.code)
                    setValue('bankName', val.name)
                    setValue('bankShortName', val.shortName)
                  }}
                />
              </Col>

              <Col md={12} xs={12}>
                <TextInput
                  control={control}
                  name='bankBranch'
                  label={t('BankBranch')}
                  required={true}
                  labelSize='label-small'
                  inLine={false}
                  errors={errors.bankBranch}
                />
              </Col>

              <Col md={12} xs={12}>
                <TextInput
                  control={control}
                  name='accountName'
                  label={t('owner')}
                  required={true}
                  labelSize='label-small'
                  inLine={false}
                  errors={errors.accountName}
                />
              </Col>

              <Col md={12} xs={12}>
                <TextInput
                  control={control}
                  name='accountNumber'
                  label={t('AccountNumber')}
                  required={true}
                  labelSize='label-small'
                  inLine={false}
                  errors={errors.accountNumber}
                />
              </Col>

              <Col md={12} xs={12}>
                <div className='d-flex form-row-inline label-small'>
                  <div className='form-input-content'>
                    <Controller
                      name='isDefault'
                      control={control}
                      render={({ field: { onChange, value } }) => (
                        <Input
                          type='checkbox'
                          checked={value}
                          onChange={(e: any) => onChange(e.target.checked)}
                        />
                      )}
                    />
                    <span className='ms-1'>
                      {t('Default')}
                    </span>
                  </div>
                </div>
              </Col>
              <Col md={12} xs={12}>
                <SelectBox
                  control={control}
                  name="status"
                  label={t("Status")}
                  inLine={false}
                  options={optionStatus}
                  placeholder={t("Select")}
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

export default SidebarBank
