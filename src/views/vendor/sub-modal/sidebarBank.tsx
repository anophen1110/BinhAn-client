import { Fragment, useContext, useEffect, useState } from 'react'
import { X } from 'becoxy-icons'
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { Button, Form, Row, Col, Input } from 'reactstrap'
import { generateUUID, isObjEmpty } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { TextInput } from '@components/input'
import { VendorContext, IContext } from '../useContext'
import { ISelectDefault } from "@src/domain/models"
import classNames from 'classnames'
import { checkNull } from '@src/utility/hooks/checkNull'
import { SelectBox } from '@components/select'
import { connectString } from '@src/utility/context/map-object'
import { notificationError, notificationSuccess } from '@components/notifications'
import { IFDataVendorBank } from '@src/domain/models/IVendorBank'
import { useBanks } from '@src/views/catalog/bank/hook'
import { useObject } from '@src/views/object/hook'
import { getOption } from "@src/utility/stores/getOption"

const SidebarBank = () => {
  const { t } = useTranslation()
  const { addBankApi, editBankApi } = useObject()
  const { getListBoxBanksApi } = useBanks()
  // ** Props
  const {
    openModal, handleModal, dataSet, windowSize, setDataSet, typeModal, setTypeModal
  } = useContext<IContext>(VendorContext)
  const [optionBanks, setOptionBanks] = useState<ISelectDefault[]>([])
  const [dataModal, setDataModal] = useState<any>({})
  const defaultValues: IFDataVendorBank = {
    status: 1,
    isDefault: false
  }
  const optionStatusActive = getOption({name: 'TRANG_THAI_SU_DUNG'})

  const formSchema = yup.object().shape({
    bankId: yup.string().required(connectString(t, ['requestChoose', 'bank']))
      .typeError(connectString(t, ['requestChoose', 'bank'])),
    bankBranch: yup.string().required(connectString(t, ['requestEnter', 'BankBranch']))
      .typeError(connectString(t, ['requestEnter', 'BankBranch'])),
    accountName: yup.string().required(connectString(t, ['requestEnter', 'AccountName']))
      .typeError(connectString(t, ['requestEnter', 'AccountName'])),
    accountNumber: yup.string().required(connectString(t, ['requestEnter', 'AccountNumber']))
      .typeError(connectString(t, ['requestEnter', 'AccountNumber'])) 
  })

  const {
    control,
    setValue,
    reset,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors }
  } = useForm<IFDataVendorBank>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })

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
    if (openModal.sbBank === false) {
      reset()
      clearErrors()
      setDataSet((old: any) => ({ ...old, sbBank: {} }))
    } else {
      if (!isObjEmpty(dataSet.sbBank)) {
        setTimeout(() => {
          Object.entries(dataSet.sbBank).forEach(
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
      getListBoxBanksApi({ $status: 1 }).unwrap()
        .then((rs: any) => {
          setTimeout(() => {
            const newOptionBanks = rs.map((bank:any) => {
              return {
                ...bank,
                name: bank.label,
                code: bank.key,
                id: bank.value,
                label: bank.shortName !== null ? `${bank.shortName} - ${bank.label}` : `${bank.label}`
              }
            })                        
            setOptionBanks(newOptionBanks)
          }, 100)
        })
        .catch(() => notificationError(t(t('getDataError'))))
    }
  }, [openModal.sbBank])

  useEffect(() => {
    if (openModal.sbBank === false) {
      reset()
      clearErrors()
    } else {
      if (!isObjEmpty(dataSet.sbBank)) {
        setTimeout(() => {
          Object.entries(dataSet.sbBank).forEach(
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
  }, [dataSet.sbBank])

  const handleCancel = () => {
    handleModal('sbBank')
    clearErrors()
    reset()
    setDataSet((old: any) => ({ ...old, sbBank: {} }))
  }

  const onSubmit = (data: any) => {
    if (data.isDefault) {
      const isDefault = dataModal.tableBank.find((x: any) => x.isDefault && x.fieldId !== data?.fieldId)
      if (isDefault) {
        return notificationError(t('Default bank account already exists'))
      }
    }

    const check = dataModal.tableBank.find((x: any) => x.accountNumber === data?.accountNumber && x.name === data?.name && x.fieldId !== data.fieldId)

    if (check) {
      return notificationError('Số tài khoản đã tồn tại')
    }
    if (openModal.modalBank === true) {
      const obj = data
      obj.objectId = dataSet.modal?.id
      if (typeModal.sbBank === 'Add') {
        addBankApi(obj).unwrap()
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
        editBankApi(obj).unwrap()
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
      if (typeModal.sbBank === 'Add') {
        obj.fieldId = generateUUID()
        setDataModal((old: any) => ({ ...old, tableBank: [...old.tableBank, obj] }))
      } else {
        const item = dataModal.tableBank
        setDataModal((old: any) => ({
          ...old,
          tableBank: item.map((a: any) => {
            if (a.fieldId !== obj.fieldId) {
              return a
            } else if (a.fieldId === obj.fieldId) {
              return obj
            }
          })
        }))
      }
    }

    setDataSet((old: any) => ({ ...old, sbBank: {} }))
    setTypeModal((old: any) => ({ ...old, sbBank: 'Add' }))
    clearErrors()
    reset()
  }

  const render = () => {
    if (typeModal.sbBank === 'Add' || typeModal.sbBank === 'Edit') {
      return <div
        className={classNames('customizer customizer-500 po-cus po-sidebar d-none d-md-block', {
          open: openModal.sbBank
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
              {typeModal?.sbBank === 'Add' && <h5 className='mb-0 ms-50'>{t('Add')} </h5>}
              {typeModal?.sbBank === 'Edit' && <h5 className='mb-0 ms-50'>{t('Edit')} </h5>}
              <h5 className='mb-0 ms-50'>{t('accountBank')}</h5>
            </div>
            <div className='modal-body pb-sm-0 pb-3'>
              <Row className='mb-1'>
                <Col lg={12}>
                  <SelectBox
                    control={control}
                    name='bankId'
                    required={true}
                    label={t('Bank')}
                    classes='mb-50'
                    labelSize='label-medium'
                    errors={errors.bankId}
                    options={optionBanks}
                    placeholder={t('')}
                    inLine={false}
                    callback={(val: any) => {
                      if (val.value !== null) {
                        setValue('bankCode', val.code)
                        setValue('bankName', val.name)
                        setValue('bankShortName', val.shortName)
                      }
                    }}
                  />
                </Col>
                <Col lg={12}>
                  <TextInput
                    control={control}
                    name='bankBranch'
                    classes='mb-50'
                    inLine={false}
                    label={t('BankBranch')}
                    required={true}
                    errors={errors.bankBranch}
                    labelSize='label-small'
                  />
                </Col>
                <Col lg={12}>
                  <TextInput
                    control={control}
                    name='accountName'
                    classes='mb-50'
                    inLine={false}
                    label={t('AccountName')}
                    required={true}
                    errors={errors.accountName}
                    labelSize='label-small'
                  />
                </Col>
                <Col lg={12}>
                  <TextInput
                    control={control}
                    name='accountNumber'
                    classes='mb-50'
                    inLine={false}
                    label={t('AccountNumber')}
                    required={true}
                    errors={errors.accountNumber}
                    labelSize='label-small'
                  />
                </Col>
                <Col xs={12}>
                  <div className='d-flex form-row-inline label-small mb-50'>
                    <div className='form-input-content'>
                      <Controller
                        name='isDefault'
                        control={control}
                        render={({ field: { onChange, value, ...props } }) => (
                          <Input
                            {...props}
                            id='isDefault'
                            type='checkbox'
                            checked={value}
                            onChange={(e: any) => onChange(e.target.checked)}
                          />
                        )}
                      />
                      <label className='ms-1 cursor-pointer' htmlFor='isDefault'>
                        {t('Default')}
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

export default SidebarBank