// ** React Imports
import { Fragment, useContext, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { Modal, ModalBody, Button, Form, Label, Row, Col, TabContent, TabPane } from 'reactstrap'
import { convertToLocalDate, generateUUID, getCurrentOrganizationId, isObjEmpty, renderAddress, typeDecimal } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { CheckboxInput, RadioInput, TextInput } from '@components/input'
import { IContext, VendorContext } from './useContext'
import { ISelectDefault } from '@src/domain/models'
import { messageBox, notificationError, notificationSuccess } from '@components/notifications'
import { useCountry } from '../catalog/countries/hooks'
import { useStateProvince } from '../catalog/state-province/hooks'
import { useDistrict } from '../catalog/district/hooks'
import DatePickerInput from '@components/datepicker'
import * as Icon from 'becoxy-icons'
import { IFDataObject } from '@src/domain/models/IObject'
import { checkNull } from '@src/utility/hooks/checkNull'
import { connectString } from '@src/utility/context/map-object'
import { MODULECODE } from '@src/domain/constants'
import TextInputGroup from '@components/input/input-group'
import AvatarUpload from "@components/avatar-upload"
import { isNullOrUndefined, isStringNullOrEmpty } from '@src/utility/hooks/isNullOrUndefined'
import { usePaymentTerm } from '../catalog/terms-payment/hook'
import { TabComponent, TabItemDirective, TabItemsDirective } from '@syncfusion/ej2-react-navigations'
import { useObject } from '../object/hook'
import TabAddress from './components/tab-address'
import TabContact from './components/tab-contact'
import TabBank from './components/tab-bank'
import { IFDataObjectBank } from '@src/domain/models/IObjectBank'
import { useBanks } from '../catalog/bank/hook'
import { messageBoxError } from 'react-table-edit'
import { IFDataObjectAddress } from '@src/domain/models/IObjectAddress'
import { IFDataObjectContact, IFDataObjectWorkProcess } from '@src/domain/models/IObjectContact'
import TabWorkProcess from './components/tab-work-process'
import ModalFooterView from '@components/modal-footer-view'
import { getOption } from '@src/utility/stores/getOption'
import { emailRegExp, phoneRegNormal } from '@src/utility/Common'
import SelectTableBox from '@components/select/select-table'
import { getBusinessindustryPagingData, getDataPositionHr } from '../shared-modal/function/getData'
import { useBusinessindustry } from '../catalog/port/hook'
import TabAttachFile from '../shared-modal/component/tabAttachFile'
import { userSubject } from '@src/configs/acl/ability'
// import { columnsSelectTable_Key_Label } from '@src/utility/selectTable'
import { HelpEventOpen } from '@esvndev/es-template-help'
import NumericInputCustom from '@components/input/numeric-input'
// import { useCategoryRoot } from '@src/redux/pim/hook/categoryRoot'
import SelectTableTreeBox from '@components/select/select-table-tree'
import { DynamicExtensionColumn } from '@esvndev/es-react-dynamic-column'
import RickEditorInput from '@components/input/editor-input'
import { useCodeSyntax } from '../system/codesyntax/hooks'

const ModalComponent = () => {
  const { t } = useTranslation()
  const { getListCountryApi } = useCountry()
  const { getListStateProvinceApi } = useStateProvince()
  const { getListDistrictApi } = useDistrict()
  const { getListBoxBanksApi } = useBanks()
  const { checkInit, addObjectApi, editObjectApi } = useObject()
  const { getCodeSyntaxPagingApi } = useCodeSyntax()
  const { getListPaymentTermApi } = usePaymentTerm()
  const { getBusinessindustryPagingApi } = useBusinessindustry()
  // const { getProductCategoryPagingByTreeApi } = useCategoryRoot()

  // const optionTypeScope = getOption({ name: 'ASG_TYPE_PROFESSION' })
  const optionStatusActive = getOption({ name: 'TRANG_THAI_SU_DUNG' })
  const optionTypeVendor = getOption({ name: 'LOAI_NCC' })
  const listGender = getOption({ name: 'GIOI_TINH' })
  // ** Props
  const {
    openModal, handleModal, dataSet, typeModal, setTypeModal, setDataSet, windowSize, setTypeCustomer
  } = useContext<IContext>(VendorContext)

  const [formDataDynamic, setFormDataDynamic] = useState<any>({})

  const handleDynamicChange = (data: any) => {
    setFormDataDynamic(data)
  }


  const defaultValues: IFDataObject = {
    status: 1,
    type: 1,
    scope: 1,
    id: "",
    taxCode: "",
    country: "Việt Nam",
    isCustomer: false,
    isEmployee: false,
    isVendor: true,
    isAuto: false,
    moduleCode: MODULECODE.NCC,
    isChangeAvatar: false,
    currencyCode: 'VND',
    listAddress: [],
    listBank: [],
    listContact: [],
    listWorkProcess: [],
    organizationId: getCurrentOrganizationId()
  }

  const formSchema = yup.object().shape({
    code: yup.string().nullable().when([], {
      is: () => !getValues('isAuto'), then: yup.string().required(connectString(t, ['requestEnter', 'code']))
    }),
    taxCode: yup.string().nullable().notRequired().when(['type', 'scope', 'country'], {
      is: (type: number, scope: number, country: string) => country === 'Việt Nam' && type === 1 && scope === 1,
      then: yup.string()
        .nullable() // ← thêm dòng này để Yup chấp nhận null nếu có
        .required(connectString(t, ['requestEnter', 'taxCode']))
    }),
    country: yup
      .string()
      .required(connectString(t, ['requestEnter', 'Country'])),
    province: yup.string().nullable().notRequired().when(['country'], {
      is: (country: string) => country === 'Việt Nam',
      then: yup.string()
        .required(connectString(t, ['requestEnter', 'Province']))
    }),
    ward: yup.string().nullable().notRequired().when(['country'], {
      is: (country: string) => country === 'Việt Nam',
      then: yup.string()
        .required(connectString(t, ['requestEnter', 'Ward']))
    }),
    address: yup.string().nullable().notRequired().when(['country'], {
      is: (country: string) => country === 'Việt Nam',
      then: yup.string()
        .required(connectString(t, ['requestEnter', 'Address']))
    }),
    name: yup
      .string()
      .required(connectString(t, ['requestEnter', 'name']))
      .required(connectString(t, ['requestEnter', 'name'])),
    // shortName: yup
    //   .string()
    //   .required(connectString(t, ['requestEnter', 'Short name']))
    //   .test('len', connectString(t, ['Short name', 'must be exactly 3 characters']), val => val?.length === 3)
    //   .typeError(connectString(t, ['requestEnter', 'Short name'])),
    fax: yup.string().nullable(),
    phone: yup.string().matches(phoneRegNormal, connectString(t, ['Phone', 'malformed'])).required(connectString(t, ['requestEnter', 'Phone'])),
    email: yup.string().nullable().email(connectString(t, ['Email', 'malformed']))

  })


  const {
    control,
    setValue,
    reset,
    watch,
    getValues,
    handleSubmit,
    clearErrors,
    formState: { errors }
  } = useForm<IFDataObject>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })
  
  const typeCustomer = Number(watch("type"))
  const [defaultAddress, setDefaultAddress] = useState<any>({})
  const [optionCompanySize, setOptionCompanySize] = useState<any[]>([])
  const [optionJobTitle, setOptionJobTitle] = useState<any[]>([])
  const [optionCountry, setOptionCountry] = useState<any[]>([])
  const [optionProvince, setOptionProvince] = useState<any[]>([])
  const [optionDistrict, setOptionDistrict] = useState<any[]>([])
  const [optionPaymentTerm, setOptionPaymentTerm] = useState<any[]>([])
  const [optionBanks, setOptionBanks] = useState<ISelectDefault[]>([])
  // const [optionEmployee, setOptionEmployee] = useState<any[]>([])
  const [activeTab, setActiveTab] = useState<number>(0)
  const [optionDeliveryCondition, setOptionDeliveryCondition] = useState<any[]>([])
  // const [optionProfession, setOptionProfession] = useState<any[]>([])
  const [listFile, setListFile] = useState<any[]>([])
  const stageId = `${userSubject.Vendor}_${"Vendor"}`

  const optionCalculateDebtLimit = getOption({ name: 'Cach_tinh_han_no' })

  useEffect(() => {
    setDefaultAddress({
      shippingDefault: false,
      billingDefault: false,
      status: 1,
      name: watch('name'),
      country: watch('country'),
      optionProvince
    })
  }, [optionProvince, watch('country'), watch('name')])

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
    if (openModal.modal && typeModal.modal === 'Add' && getValues("isAuto")) {
      getCodeSyntaxPagingApi({
        $syntaxCode: MODULECODE.NCC,
        $status: 0
      }).unwrap()
        .then((rs: any) => {
          setValue("code", rs?.code)
          clearErrors('code')
        })
        .catch(() => {
          notificationError(t('getDataError'))
        })
    }
  }, [watch("isAuto"), openModal.modal])

  useEffect(() => {
    //get currency option
    if (openModal.modal === true) {
      //get Country option
      getListCountryApi({ $status: 1 }).unwrap()
        .then((rs: any) => {
          if (rs) {
            const newrs = rs.map((a: any) => ({ ...a, code: a?.key, id: a?.value }))
            setTimeout(() => {
              if (typeModal.modal === 'Add') {
                setValue('country', newrs.find((n: any) => n.code === 'VN').label)
              }
              setOptionCountry(newrs)
            }, 100)
          }
        })

      if (optionPaymentTerm.length === 0) {
        getListPaymentTermApi({ $status: 1, $organizationId: getCurrentOrganizationId() })
          .unwrap()
          .then((rs: any) => {
            if (rs) {
              setTimeout(() => {
                setOptionPaymentTerm(rs)
              }, 100)
            }
          })
          .catch(() => notificationError(t('getDataError')))
      }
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
            setOptionBanks(newOptionBanks)
          }, 100)
        })
        .catch(() => notificationError(t(t('getDataError'))))
    }
  }, [openModal.modal])

  useEffect(() => {
    const country = getValues('country')
    if (!isNullOrUndefined(country) && country !== '' && optionCountry.length > 0) {
      const x = optionCountry.find((a: any) => a.label === country)?.id
      if (x) {
        getListStateProvinceApi({
          $country: x,
          $status: 1
        }).unwrap()
          .then((rsP: any) => {
            if (rsP) {
              const newrsP = rsP.map((a: any) => ({ ...a, code: a?.key, id: a?.value }))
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
      const y = optionProvince.find((a: any) => a.label === province)?.id
      if (y) {
        getListDistrictApi({
          $stateProvince: y,
          $status: 1
        }).unwrap()
          .then((rsD: any) => {
            if (rsD) {
              const newrsD = rsD.map((a: any) => ({ ...a, code: a?.key, id: a?.value }))
              setTimeout(() => {
                setOptionDistrict(newrsD)
              }, 100)
            }
          })
      }
    }
  }, [watch('province'), optionProvince])

  // ** Function to run when modal open
  const handleModalOpened = () => {
    if (!isObjEmpty(dataSet.modal) && (typeModal.modal === 'Edit' || typeModal.modal === 'View')) {
      Object.entries(dataSet.modal).forEach(
        ([name, value]: any) => {
          if (name === 'tags') {
            setValue('tags', value?.split(","))
          } else if (name === 'groupVendorName') {
            setValue('groupVendorName', value?.split(","))
          } else if (name === 'companySize') {
            const _ = JSON.parse(value ?? "[]") ?? []
            setValue('companySize', _.map((a: any) => a?.id))
            setValue('companySizeArr', _)
          } else if (name !== 'tags' && name !== 'groupVendorName' && name !== 'listAddress' && name !== null) {
            setValue(name, value)
            if ((name.includes("Date") || name.includes("date")) && name !== 'deliveryDateText') {
              setValue(name, checkNull(value) ? new Date(value) : undefined)
            }
          }
        }
      )
      setListFile(dataSet.modal?.file ?? [])
      if (dataSet.modal.year !== null && dataSet.modal.month !== null && dataSet.modal.day !== null) {
        const birthdayDate = new Date(dataSet.modal.year, dataSet.modal.month - 1, dataSet.modal.day)
        setValue('birthday', birthdayDate)
      }

      setTypeCustomer(dataSet.modal?.type)
    } else if (typeModal.modal === 'Add' || typeModal.modal === 'Duplicate') {
      // setValue('listWorkProcess', [
      //   { title: 'Báo giá', status: 1 },
      //   { title: 'PO', status: 1 },
      //   { title: 'Giao nhận hàng', status: 1 },
      //   { title: 'Xuất hóa đơn', status: 1 }
      // ])
      setValue('id', generateUUID())
    }

    getBusinessindustryPagingData(getBusinessindustryPagingApi, t, setOptionDeliveryCondition, 1, 1)
    getBusinessindustryPagingData(getBusinessindustryPagingApi, t, setOptionCompanySize, 11, 1)
    // api.productTypeApi.getListBoxApi({ $status: 1 })
    //   .then((rs: any) => {
    //     setTimeout(() => {
    //       setOptionProfession(rs)
    //     }, 10)
    //   })
    //   .catch((ex: any) => {
    //     console.log(ex)
    //   })

    // getProductCategoryPagingByTreeApi({
    //   Filter: `organizationId==${getCurrentOrganizationId()};and`,
    //   PageNumber: 1,
    //   PageSize: 1000,
    //   Order: 'createdDate;desc',
    //   Status: 1
    // }).unwrap().then((rs: any) => {
    //   setOptionProfession(mapAndExpandTree(rs.items ?? []))
    // }).catch(() => { })

    getDataPositionHr({ setOption: setOptionJobTitle })
    // getOptionsEmployeeHrm({ getEmployeePagingApi, setOption: setOptionEmployee, t })
  }
  // ** Function to run when modal closes
  const handleModalClosed = () => {
    clearErrors()
    reset()
    setDataSet((old: any) => ({ ...old, modal: {}, modalView: {}, sbAddress: {}, sbContact: {}, sbBank: {}, modalAddress: {}, modalContact: {}, modalBank: {} }))
    setOptionCountry([])
    setListFile([])
    setOptionProvince([])
    setOptionDistrict([])
    setOptionPaymentTerm([])
    setOptionBanks([])
    setOptionDeliveryCondition([])
    // setOptionProfession([])
    setTypeCustomer(1)
    setActiveTab(0)
    if (setTypeModal) {
      setTypeModal((old: any) => ({ ...old, modal: 'Add' }))
    }
    setFormDataDynamic({})
  }

  // ** Function to click close button
  const handleCancel = () => {
    handleModal('modal')
    handleModalClosed()
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return <Fragment>
      <Button
        disabled={checkInit === 1}
        color='primary'
        className='update-btn update-todo-item me-1'>
        <div onClick={() => {
          setValue('typeSubmit', 1)
        }}>
          {t('Save and Close')}
        </div>
      </Button>
      <Button
        disabled={checkInit === 1}
        color='primary'
        className='update-btn update-todo-item me-1'>
        <div onClick={() => {
          setValue('typeSubmit', 2)
        }}>
          {t('Save and Add new')}
        </div>
      </Button>
      <Button color='secondary' onClick={handleCancel} outline>
        {t('Close')}
      </Button>
    </Fragment>
  }
  //#region Submit form
  const onSubmit = () => {
    const data: IFDataObject = getValues()
    Object.keys(data).forEach((name: string, value: any) => {
      if (value === null) {
        delete data[name as keyof IFDataObject]
      }
    })
    data.bonusName = renderAddress([data.address, data.ward, data.district, data.province, data.country])

    for (let i: number = 0; i < (data.listAddress ?? []).length; i++) {
      const rowIndex = (i + 1).toString()
      const row: IFDataObjectAddress = (data.listAddress ?? [])[i]
      if (isStringNullOrEmpty(row?.name)) {
        setActiveTab(0)
        messageBoxError(t, connectString(t, ['ListAddress', 'Row', rowIndex, 'requestEnter', 'Name']))
        return
      } else {
        if (isStringNullOrEmpty(row?.country)) {
          setActiveTab(0)
          messageBoxError(t, connectString(t, ['ListAddress', 'Row', rowIndex, 'requestEnter', 'Country']))
          return
        } else {
          if (row?.country === 'Việt Nam' && (isStringNullOrEmpty(row?.province) || isStringNullOrEmpty(row?.ward) || isStringNullOrEmpty(row?.address))) {
            setActiveTab(0)
            messageBoxError(t, connectString(t, ['ListAddress', 'Row', rowIndex, 'requestEnter', 'full address']))
            return
          }
        }

        if (!isStringNullOrEmpty(row?.email) && !emailRegExp.test(row?.email ?? '')) {
          setActiveTab(0)
          messageBoxError(t, connectString(t, ['ListAddress', 'Row', rowIndex, 'Email', 'malformed']))
          return
        }
        if (!isStringNullOrEmpty(row?.phone) && !phoneRegNormal.test(row?.phone ?? '')) {
          setActiveTab(0)
          messageBoxError(t, connectString(t, ['ListAddress', 'Row', rowIndex, 'Phone', 'malformed']))
          return
        }
      }
    }
    for (let i: number = 0; i < (data.listContact ?? []).length; i++) {
      const rowIndex = (i + 1).toString()
      const row: IFDataObjectContact = (data.listContact ?? [])[i]
      if (isStringNullOrEmpty(row?.name)) {
        messageBoxError(t, connectString(t, ['ListContact', 'Row', rowIndex, 'requestEnter', 'Name']))
        setActiveTab(1)
        return
      }
      if (!isStringNullOrEmpty(row?.email) && !emailRegExp.test(row?.email ?? '')) {
        setActiveTab(1)
        messageBoxError(t, connectString(t, ['ListContact', 'Row', rowIndex, 'Email', 'malformed']))
        return
      }
      if (!isStringNullOrEmpty(row?.phone) && !phoneRegNormal.test(row?.phone ?? '')) {
        setActiveTab(1)
        messageBoxError(t, connectString(t, ['ListContact', 'Row', rowIndex, 'Phone', 'malformed']))
        return
      }
    }
    for (let i: number = 0; i < (data.listBank ?? []).length; i++) {
      const rowIndex = (i + 1).toString()
      const row: IFDataObjectBank = (data.listBank ?? [])[i]
      if (isStringNullOrEmpty(row?.bankCode)) {
        messageBoxError(t, connectString(t, ['ListBank', 'Row', rowIndex, 'requestEnter', 'Bank']))
        setActiveTab(2)
        return
      }
      if (isStringNullOrEmpty(row?.accountName)) {
        setActiveTab(2)
        messageBoxError(t, connectString(t, ['ListBank', 'Row', rowIndex, 'requestEnter', 'owner']))
        return
      }
      if (isStringNullOrEmpty(row?.accountNumber)) {
        setActiveTab(2)
        messageBoxError(t, connectString(t, ['ListBank', 'Row', rowIndex, 'requestEnter', 'AccountNumber']))
        return
      }
    }
    for (let i: number = 0; i < (data.listWorkProcess ?? []).length; i++) {
      const rowIndex = (i + 1).toString()
      const row: IFDataObjectWorkProcess = (data.listWorkProcess ?? [])[i]
      if (isStringNullOrEmpty(row?.title)) {
        setActiveTab(3)
        messageBoxError(t, connectString(t, ['ListWorkProcess', 'Row', rowIndex, 'requestEnter', 'Title']))
        return
      }
    }
    // const groupProductName = optionProfession
    //   .filter(item => data?.groupVendorName?.includes(item.value))
    //   .map(item => item.label)
    const groupVendorName = data.groupVendorName?.toString() ?? ''
    const MAX_LENGTH = 250
    if (groupVendorName.length > MAX_LENGTH) {
      notificationError(
        `${t('groupProduct')} không được vượt quá ${MAX_LENGTH} ký tự (hiện tại: ${groupVendorName.length})`
      )
      return
    }
    const obj: IFDataObject = {
      ...data,
      ...(formDataDynamic ?? {}),
      listAddress: data.listAddress.map((a: any, index: number) => ({ ...a, sortOrder: index + 1 })),
      listContact: data.listContact.map((a: any, index: number) => ({ ...a, sortOrder: index + 1 })),
      listBank: data.listBank.map((a: any, index: number) => ({ ...a, sortOrder: index + 1 })),
      fax: data?.fax !== "" ? data?.fax : null,
      businessSector: data?.businessSector ? [data.businessSector] : [],
      buyingPotential: [],
      taxCode: data?.taxCode !== "" ? data?.taxCode : null,
      companySize: data.companySizeArr ? JSON.stringify(data.companySizeArr) : null,
      tags: data.tags?.toString(),
      establishedDate: convertToLocalDate(data.establishedDate),
      dateOfIssuanceId: convertToLocalDate(data.dateOfIssuanceId),
      deliveryDate: convertToLocalDate(data.deliveryDate),
      groupVendorName: data.groupVendorName?.toString(),
      customerAreaName: data.groupVendorName?.toString(),
      fileString: JSON.stringify(listFile)
    }
    if (typeModal.modal === 'Edit') {
      editObjectApi(obj)
        .unwrap()
        .then((rs: any) => {
          if (isStringNullOrEmpty(rs.errors)) {
            if (data.typeSubmit === 1) {
              handleCancel()
            } else if (data.typeSubmit === 2) {
              handleModalClosed()
            }
            notificationSuccess(t('editSuccess'))
          } else {
            messageBox({
              t,
              message: rs?.errors,
              icon: 'error',
              showConfirm: false,
              textCancel: t('Close')
            })
          }
        })
        .catch((ex) => {
          messageBox({
            t,
            message: ex,
            icon: 'error',
            showConfirm: false,
            textCancel: t('Close')
          })
        })
    }

    if (typeModal.modal === 'Add') {
      addObjectApi(obj)
        .unwrap()
        .then((rs: any) => {
          if (isStringNullOrEmpty(rs.errors)) {
            if (data.typeSubmit === 1) {
              handleCancel()
            } else if (data.typeSubmit === 2) {
              handleModalClosed()
              setValue('isAuto', false)
            } else if (data.typeSubmit === 3) {
              if (setTypeModal) {
                setTypeModal((old: any) => ({ ...old, modal: 'Edit' }))
              }
            }
            notificationSuccess(t('addSuccess'))
          } else {
            messageBox({
              t,
              message: t(rs?.errors),
              icon: 'error',
              showConfirm: false,
              textCancel: t('Close')
            })
          }
        })
        .catch((ex) => {
          messageBox({
            t,
            message: ex,
            icon: 'error',
            showConfirm: false,
            textCancel: t('Close')
          })
        })
    }
  }
  //#endregion

  const handleHelp = () => {
    const newStateId = `${stageId}_${typeModal}`
    HelpEventOpen(newStateId)
  }

  return (
    <Modal
      isOpen={openModal.modal}
      toggle={handleCancel}
      className='modal-dialog-centered modal-xl'
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop='static'
      keyboard={false}
    >
      <Form
        id='form-modal-tenants'
        className='todo-modal'
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className='modal-header d-flex align-items-center justify-content-between mb-2'>
          <div className='d-flex align-items-center'>
            <h5 className='modal-title'>
              {typeModal.modal === 'Edit' && <Icon.Edit fontSize={17} className='me-1' />}
              {typeModal.modal === 'Add' && <Icon.Plus fontSize={17} className='me-1' />}
              {typeModal.modal === 'View' && <Icon.Info fontSize={17} className='me-1' />}
              {t('Vendor')}
            </h5>
            <RadioInput
              control={control}
              name='type'
              label=''
              marginElement={20}
              isLabel={false}
              labelSize='ms-3 me-3'
              callback={() => {
                setValue('year', undefined)
                setValue('month', undefined)
                setValue('day', undefined)
                setValue('gender', undefined)
              }}
              radioOptions={optionTypeVendor}
              disabled={typeModal.modal === 'View'}
            />
            <CheckboxInput
              control={control}
              name='isCustomer'
              reverse={true}
              label={t('isCustomer')}
              disabled={typeModal.modal === 'View'}
            />
            <CheckboxInput
              control={control}
              name='isSubcontractor'
              reverse={true}
              label={t('IsSubcontractor')}
              disabled={typeModal.modal === 'View'}
            />
          </div>
          <div className='todo-item-action d-flex align-items-center'>
            <div className="me-1 d-flex align-items-center">
              <Icon.HelpCircle fontSize={16} className="me-50" onClick={handleHelp} />
            </div>
            <Icon.X
              className='fw-normal mt-25 cursor-pointer'
              fontSize={20}
              onClick={handleCancel}
            />
          </div>
        </div>
        <Scrollbars
          autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            <Row className='mb-1'>
              <Col xs={12}>
                <AvatarUpload
                  // control={control}
                  image={dataSet.modal.image}
                  name='image'
                  height={100}
                  width={100}
                  labelSize='label-medium'
                  callback={(val: any) => {
                    setValue('image', val)
                  }}
                  disabled={typeModal.modal === 'View'}
                />
              </Col>
            </Row>
            <div className='box form-box__border mb-2'>
              <h5 className="m-0 form-box__border--title">{t("vendorInformation")}</h5>
              <Row className='gy-1'>
                {/* <Col lg={8} md={8} xs={12}>
                  <Row className='gy-1'>
                    <Col lg={6} md={6} xs={12}>
                      <div className="d-flex">
                        <TextInput
                          control={control}
                          name='code'
                          label={t('vendorCodeDes')}
                          required={true}
                          labelSize='label-medium w-100'
                          errors={errors.code}
                          disabled={watch("isAuto") || typeModal.modal === 'Edit' || typeModal.modal === 'View'}
                        />
                        {
                          typeModal.modal === 'Add' && <CheckboxInput
                            control={control}
                            name='isAuto'
                            label={t('Auto')}
                            classname='text-nowrap ms-50'
                            reverse={true}
                          />
                        }
                      </div>
                    </Col>
                    <Col lg={6} md={6} xs={12}>
                      <TextInput
                        control={control}
                        errors={errors.oldCustomerCode}
                        name='oldCustomerCode'
                        isUppercaseAll
                        label={t('Old  code')}
                        labelSize='label-medium'
                        disabled={typeModal.modal === 'View'}
                      />
                    </Col>

                    <Col xs={12}>
                      <TextInput
                        control={control}
                        name='name'
                        label={t('vendorNameDes')}
                        required={true}
                        labelSize='label-medium'
                        errors={errors.name}
                        disabled={typeModal.modal === 'View'}
                      />
                    </Col>
                  </Row>
                </Col> */}
                {
                  //#region Cá nhân
                }
                {typeCustomer === 0 && <Fragment>
                  <Col lg={6} xs={12}>
                    <Row className='gy-1'>
                      <Col xs={12}>
                        <TextInput
                          control={control}
                          name='code'
                          label={t('vendorCodeDes')}
                          required={true}
                          labelSize='label-medium w-100'
                          errors={errors.code}
                          disabled={watch("isAuto") || typeModal.modal === 'Edit' || typeModal.modal === 'View'}
                        />
                      </Col>
                      <Col xs={12}>
                        <TextInput
                          control={control}
                          name='name'
                          label={t('vendorNameDes')}
                          required={true}
                          labelSize='label-medium'
                          errors={errors.name}
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col>
                      <Col xs={12}>
                        <SelectTableBox
                          control={control}
                          name='gender'
                          label={t('Gender')}
                          required={false}
                          labelSize='label-medium'
                          errors={null}
                          options={listGender}
                          placeholder={t('')}
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col>
                      <Col lg={12}>
                        <DatePickerInput
                          control={control}
                          name='birthday'
                          label={t('birthday')}
                          labelSize='label-medium'
                          required={false}
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col>
                      <Col xs={12}>
                        <TextInput
                          control={control}
                          name='phone'
                          label={t('Phone number')}
                          required={true}
                          labelSize='label-medium'
                          errors={errors.phone}
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col>
                      <Col xs={12}>
                        <TextInput
                          control={control}
                          name='idNumber'
                          type='number'
                          label={t('idNumber')}
                          required={false}
                          labelSize='label-medium'
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col>
                      <Col xs={12}>
                        <TextInput
                          control={control}
                          name='placeOfIssuanceId'
                          label={t('issuancePlace')}
                          required={false}
                          labelSize='label-medium'
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col>
                    </Row>
                  </Col>

                  <Col lg={6} xs={12}>
                    <Row className='gy-1'>

                      <Col lg={12}>
                        <TextInput
                          control={control}
                          name='shortName'
                          label={t('Short name')}
                          required={false}
                          labelSize='label-medium'
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col>
                      {/* <Col xs={12}>
                        <SelectTableTreeBox
                          control={control}
                          name='groupVendorName'
                          label={t('groupProduct')}
                          labelSize='label-medium'
                          fieldValue='label'
                          isMulti={true}
                          columns={columnsSelectTable_Key_Label}
                          errors={null}
                          options={optionProfession}
                          placeholder={t('')}
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col> */}
                      {/* <Col xs={12}>
                        <SelectTableBox
                          control={control}
                          name='businessSector'
                          label={t('businessSector')}
                          labelSize='label-medium'
                          errors={null}
                          options={optionTypeScope}
                          placeholder={t('')}
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col> */}
                      <Col xs={12}>
                        <SelectTableBox
                          control={control}
                          name='companySize'
                          label={t('productservice')}
                          labelSize='label-medium'
                          // columns={columnsSelectTable_Key_Label}
                          fieldValue='id'
                          fieldLabel='name'
                          isMulti={true}
                          errors={null}
                          options={optionCompanySize}
                          callback={(val: any) => {
                            setValue('companySizeArr', val?.map((a: any) => ({ id: a?.id, name: a?.name, code: a?.code })) ?? [])
                          }}
                          placeholder={t('')}
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col>
                      <Col xs={12}>
                        <TextInput
                          control={control}
                          name='email'
                          label={t('Email')}
                          required={false}
                          labelSize='label-medium'
                          errors={errors.email}
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col>
                      <Col lg={12}>
                        <DatePickerInput
                          control={control}
                          name='dateOfIssuanceId'
                          label={t('issuanceDate')}
                          labelSize='label-medium'
                          required={false}
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col>
                    </Row>
                  </Col>
                </Fragment>}
                {
                  //#endregion
                }
                {
                  //#region Doanh nghiệp
                }
                {typeCustomer === 1 && <Fragment>
                  <Col lg={6} xs={12}>
                    <Row className='gy-1'>
                      <Col xs={12}>
                        <TextInput
                          control={control}
                          name='code'
                          label={t('vendorCodeDes')}
                          required={true}
                          labelSize='label-medium w-100'
                          errors={errors.code}
                          disabled={watch("isAuto") || typeModal.modal === 'Edit' || typeModal.modal === 'View'}
                        />
                      </Col>
                      <Col xs={12}>
                        <TextInput
                          control={control}
                          name='name'
                          label={t('vendorNameDes')}
                          required={true}
                          labelSize='label-medium'
                          errors={errors.name}
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col>
                      <Col lg={12}>
                        <TextInput
                          control={control}
                          name='taxCode'
                          label={t('Tax code')}
                          required={typeCustomer === 1}
                          labelSize='label-medium'
                          errors={errors.taxCode}
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col>
                      <Col xs={12}>
                        <TextInput
                          control={control}
                          name='phone'
                          label={t('Phone number')}
                          required={true}
                          labelSize='label-medium'
                          errors={errors.phone}
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col>
                      <Col xs={12}>
                        <TextInput
                          control={control}
                          name='fax'
                          label={t('Fax')}
                          required={false}
                          labelSize='label-medium'
                          errors={errors.fax}
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col>

                      <Col xs={12}>
                        <DatePickerInput
                          control={control}
                          name='establishedDate'
                          label={t('establishedDate')}
                          labelSize='label-medium'
                          required={false}
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col>
                      {/* <Col xs={6}>
                        <CheckboxInput
                          control={control}
                          name='isManufacture'
                          labelSize='label-medium'
                          reverse={false}
                          label={t('Manufacture')}
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col>
                      <Col xs={6}>
                        <CheckboxInput
                          control={control}
                          name='isCustomsAgency'
                          reverse={false}
                          labelSize='label-medium'
                          label={t('CustomsAgency')}
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col> */}
                    </Row>
                  </Col>

                  <Col lg={6} xs={12}>
                    <Row className='gy-1'>
                      <Col lg={12}>
                        <TextInput
                          control={control}
                          name='shortName'
                          label={t('Short name')}
                          required={false}
                          labelSize='label-medium'
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col>
                      <Col lg={12}>
                        <TextInput
                          control={control}
                          name='representative'
                          label={t('Legal representative')}
                          required={false}
                          labelSize='label-medium'
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col>
                      <Col xs={12}>
                        <SelectTableBox
                          control={control}
                          name='jobTitleId'
                          label={t('JobTitle')}
                          labelSize='label-medium'
                          // columns={columnsSelectTable_Key_Label}
                          fieldValue='id'
                          fieldLabel='name'
                          // isMulti={true}
                          errors={null}
                          options={optionJobTitle}
                          callback={(val: any) => {
                            setValue('jobTitleCode', val?.code)
                            setValue('jobTitleName', val?.name)
                          }}
                          placeholder={t('')}
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col>
                      <Col xs={12}>
                        <SelectTableBox
                          control={control}
                          name='companySize'
                          label={t('productservice')}
                          labelSize='label-medium'
                          // columns={columnsSelectTable_Key_Label}
                          fieldValue='id'
                          fieldLabel='name'
                          isMulti={true}
                          errors={null}
                          options={optionCompanySize}
                          callback={(val: any) => {
                            setValue('companySizeArr', val?.map((a: any) => ({ id: a?.id, name: a?.name, code: a?.code })) ?? [])
                          }}
                          placeholder={t('')}
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col>
                      {/* <Col xs={12}>
                        <SelectTableTreeBox
                          control={control}
                          name='groupVendorName'
                          label={t('groupProduct')}
                          labelSize='label-medium'
                          columns={columnsSelectTable_Key_Label}
                          fieldValue='label'
                          isMulti={true}
                          errors={null}
                          options={optionProfession}
                          placeholder={t('')}
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col>
                      <Col xs={12}>
                        <SelectTableBox
                          control={control}
                          name='businessSector'
                          label={t('businessSector')}
                          labelSize='label-medium'
                          errors={null}
                          options={optionTypeScope}
                          placeholder={t('')}
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col> */}
                      {/* <Col xs={12}>
                        <NumericInputCustom
                          control={control}
                          name='capital'
                          label={t('capitalSize')}
                          required={false}
                          labelSize='label-medium'
                          decimalScale={typeDecimal('overseaMoney')}
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col> */}
                      <Col xs={12}>
                        <TextInput
                          control={control}
                          name='email'
                          label={t('Email')}
                          required={false}
                          labelSize='label-medium'
                          errors={errors.email}
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col>
                      <Col xs={12}>
                        <TextInput
                          control={control}
                          name='website'
                          label={t('Website')}
                          required={false}
                          labelSize='label-medium'
                          disabled={typeModal.modal === 'View'}
                        />
                      </Col>
                      {/* <Col xs={12}>
                        <SelectTableBox
                          control={control}
                          name='purchaseEmployeeId'
                          label={t('EmployeePurchase')}
                          labelSize='label-medium'
                          columns={columnsSelectTable_Code_Name}
                          options={optionEmployee}
                          disabled={typeModal.modal === 'View'}
                          callback={(val: any) => {
                            setValue('purchaseEmployeeName', val?.name)
                            setValue('purchaseEmployeeCode', val?.name)
                          }}
                        />
                      </Col> */}
                    </Row>
                  </Col>
                </Fragment>}
                {
                  //#endregion
                }
                <Col xs={12}>
                  <div className={'form-row-inline d-flex label-medium'}>
                    <Label className="form-label">{t('Address')} <span className="text-danger">*</span></Label>
                    <div className='form-input-content'>
                      <Row className='gy-1'>
                        <Col lg={4} md={4} xs={12}>
                          {optionCountry.length > 0 ? <SelectTableBox
                            control={control}
                            name='country'
                            fieldValue='label'
                            required={false}
                            isLabel={false}
                            labelSize='label-medium'
                            options={optionCountry}
                            isClearable={true}
                            placeholder={t('Country')}
                            errors={errors.country}
                            callback={(val: any) => {
                              clearErrors(['province', 'ward', 'address'])
                              setOptionProvince([])
                              setOptionDistrict([])
                              setValue('province', '')
                              setValue('ward', '')
                              if (val?.id) {
                                // getListStateProvinceApi({
                                //   $country: val.id,
                                //   $status: 1
                                // }).unwrap()
                                //   .then((rs: any) => {
                                //     if (rs) {
                                //       const newrs = rs.map((a: any) => ({ ...a, code: a?.key, id: a?.value }))
                                //       setTimeout(() => {
                                //         setOptionProvince(newrs)
                                //       }, 100)
                                //     }
                                //   })
                              }
                            }}
                            disabled={typeModal.modal === 'View'}
                          /> : <TextInput
                            control={control}
                            name='country'
                            label=''
                            placeholder={t('Country')}
                            required={false}
                            isLabel={false}
                            labelSize='label-medium'
                            disabled={typeModal.modal === 'View'}
                          />}
                        </Col>
                        <Col lg={4} md={4} xs={12}>
                          {optionProvince.length > 0 ? <SelectTableBox
                            control={control}
                            name='province'
                            fieldValue='label'
                            required={false}
                            isLabel={false}
                            labelSize='label-medium'
                            errors={errors.province}
                            options={optionProvince}
                            isClearable={true}
                            placeholder={t('Province')}
                            callback={(val: any) => {
                              setOptionDistrict([])
                              setValue('ward', '')
                              if (val?.id) {
                                // getListDistrictApi({
                                //   $stateProvince: val.id,
                                //   $status: 1
                                // }).unwrap()
                                //   .then((rs: any) => {
                                //     if (rs) {
                                //       const newrs = rs.map((a: any) => ({ ...a, code: a?.key, id: a?.value }))
                                //       setTimeout(() => {
                                //         setOptionDistrict(newrs)
                                //       }, 100)
                                //     }
                                //   })
                              }
                            }}
                            disabled={typeModal.modal === 'View'}
                          /> : <TextInput
                            control={control}
                            name='province'
                            label=''
                            errors={errors.province}
                            placeholder={t('Province')}
                            disabled={typeModal.modal === 'View'}
                            required={false}
                            isLabel={false}
                            labelSize='label-medium'
                          />}
                        </Col>
                        <Col lg={4} md={4} xs={12}>
                          {optionDistrict.length > 0 ? <SelectTableBox
                            control={control}
                            name='ward'
                            fieldValue='label'
                            required={false}
                            isLabel={false}
                            labelSize='label-medium'
                            errors={errors.ward}
                            options={optionDistrict}
                            placeholder={t('Ward')}
                            isClearable={true}
                            callback={null}
                            disabled={typeModal.modal === 'View'}
                          /> : <TextInput
                            control={control}
                            name='ward'
                            label=''
                            errors={errors.ward}
                            placeholder={t('Ward')}
                            disabled={typeModal.modal === 'View'}
                            required={false}
                            isLabel={false}
                            labelSize='label-medium'
                          />}
                        </Col>
                        <Col xs={12}>
                          <TextInputGroup
                            control={control}
                            name='address'
                            label=''
                            isLabel={false}
                            placeholder={t('addressDetailPlaceholder')}
                            disabled={typeModal.modal === 'View'}
                            required={false}
                            disabledIcon={typeModal.modal === 'View'}
                            iconGroup={<Icon.Plus fontSize={17} />}
                            labelSize='label-medium'
                            errors={errors.address}
                            handleGroupClick={() => {
                              const data: IFDataObjectAddress = {}
                              data.name = getValues('name')
                              data.country = getValues('country')
                              data.province = getValues('province')
                              data.ward = getValues('ward')
                              data.address = getValues('address')
                              data.phone = getValues('phone')
                              data.email = getValues('email')
                              data.status = 1
                              data.optionDistrict = optionDistrict
                              data.optionProvince = optionProvince
                              if (getValues('listAddress')?.length === 0) {
                                data.billingDefault = true
                                data.shippingDefault = true
                              }
                              setValue('listAddress', [...getValues('listAddress'), data])
                            }}
                          />
                        </Col>

                      </Row>
                    </div>
                  </div>
                </Col>

              </Row>
            </div>
            <DynamicExtensionColumn
              stateId={userSubject.Vendor}
              dataItem={dataSet.modal}
              onDataChange={handleDynamicChange}
              windowSize={windowSize}
            />
            <section>
              <TabComponent
                overflowMode='Scrollable'
                heightAdjustMode='Auto'
                className="m-0"
                animation={{ next: { effect: 'None' }, previous: { effect: 'None' } }}
                selectedItem={activeTab}
                selected={(e) => {
                  setActiveTab(e.selectedIndex)
                }}
              >
                <TabItemsDirective>
                  <TabItemDirective headerText={`${t('Address')} (${watch('listAddress')?.length ?? 0})`} />
                  <TabItemDirective headerText={`${t('Contact')} (${watch('listContact')?.length ?? 0})`} />
                  <TabItemDirective headerText={`${t('AccountBank')} (${watch('listBank')?.length ?? 0})`} />
                  {/* <TabItemDirective headerText={`${t('WorkProcess')} (${watch('listWorkProcess')?.length ?? 0})`} />  */}
                  <TabItemDirective headerText={`${t('File attached')} (${listFile?.length ?? 0})`} />
                </TabItemsDirective>
              </TabComponent>
              <div className="box form-box__border d-flex flex-column mb-3">
                <TabContent activeTab={activeTab}>
                  <TabPane tabId={0}>
                    <TabAddress
                      watch={watch}
                      setValue={setValue}
                      optionCountry={optionCountry}
                      defaultValue={defaultAddress}
                      typeModal={typeModal.modal}
                      openModal={openModal.modal}
                      dataItem={dataSet.modal}
                    />
                  </TabPane>
                  <TabPane tabId={1}>
                    <TabContact
                      watch={watch}
                      setValue={setValue}
                      defaultValue={{
                        default: false,
                        status: 1
                      }}
                      typeModal={typeModal.modal}
                    />
                  </TabPane>
                  <TabPane tabId={2}>
                    <TabBank
                      watch={watch}
                      setValue={setValue}
                      defaultValue={{
                        default: false,
                        status: 1
                      }}
                      optionBank={optionBanks}
                      typeModal={typeModal.modal}
                    />
                  </TabPane>
                  <TabPane tabId={4}>
                    <TabWorkProcess
                      watch={watch}
                      setValue={setValue}
                      defaultValue={{ status: 1 }}
                      typeModal={typeModal.modal}
                    />
                  </TabPane>
                  <TabPane key={3} tabId={3}>
                    <TabAttachFile
                      typeModal={typeModal.modal}
                      listFile={listFile}
                      setListFile={setListFile}
                      editApi={editObjectApi}
                      id=''
                      userSubject={userSubject.Vendor}
                    />
                  </TabPane>
                </TabContent>
              </div>
            </section>

            <div className='box form-box__border mb-2' style={{ padding: '15px' }}>
              <h6 className="m-0 form-box__border--title">{t('manageInformation')}</h6>
              <Row className='gy-1'>
                {/* <Col lg={6} md={12}>
                  <TextInput
                    control={control}
                    name='deliveryDateText'
                    label={t('Delivery time')}
                    labelSize='label-medium'
                    required={false}
                    disabled={typeModal.modal === 'View'}
                  />
                </Col> */}
                <Col lg={6} md={6} xs={12}>
                  <SelectTableBox
                    control={control}
                    name='paymentTermId'
                    label={t('paymentTerm')}
                    required={false}
                    labelSize='label-medium'
                    errors={null}
                    options={optionPaymentTerm}
                    isClearable={true}
                    placeholder={t('')}
                    callback={(val: any) => {
                      setValue('paymentTermName', val?.label)
                      setValue('paymentTermContent', val?.description)
                    }}
                    disabled={typeModal.modal === 'View'}
                  />
                </Col>
                <Col lg={6} md={12}>
                  <SelectTableBox
                    control={control}
                    name='status'
                    label={t('Status')}
                    required={true}
                    labelSize='label-medium'
                    errors={null}
                    options={optionStatusActive}
                    placeholder={t('')}
                    disabled={typeModal.modal === 'View'}
                  />
                </Col>
                <Col xs={12}>
                  <div className='rick_in_tabs'>
                    <RickEditorInput
                      control={control}
                      name='paymentTermContent'
                      label={t('Content')}
                      labelSize='label-medium'
                      disable={false}
                    />
                  </div>
                </Col>
                {/* <Col lg={6} md={12}>
                  <TextInput
                    control={control}
                    name='mainService'
                    label={t('Main item service')}
                    required={false}
                    labelSize='label-medium'
                    disabled={typeModal.modal === 'View'} />
                </Col> */}
                <Col lg={6} md={6} xs={12}>
                  <SelectTableBox
                    control={control}
                    name='deliveryConditionId'
                    label={t('Delivery conditions')}
                    labelSize='label-medium'
                    options={optionDeliveryCondition}
                    disabled={typeModal.modal === 'View'}
                  />
                </Col>
                <Col lg={3} md={6} xs={12}>
                  <NumericInputCustom
                    control={control}
                    name='debtDay'
                    label={t('DebtDay')}
                    labelSize='label-medium'
                    disabled={typeModal.modal === 'View'}
                    decimalScale={typeDecimal('quantity')}
                  />
                </Col>
                <Col lg={3} md={6} xs={12}>
                  <SelectTableBox
                    control={control}
                    name='calculatePayment'
                    label={t('CalculateDebtLimit')}
                    labelSize='label-medium'
                    options={optionCalculateDebtLimit}
                    disabled={typeModal.modal === 'View'}
                  />
                </Col>
                <Col lg={12} md={12} xs={12}>
                  <TextInput
                    control={control}
                    type='textarea'
                    name='note'
                    label={t('Note')}
                    required={false}
                    labelSize='label-medium'
                    disabled={typeModal.modal === 'View'} />
                </Col>
              </Row>
            </div>
          </ModalBody>
        </Scrollbars>
        <div
          className='d-flex justify-content-end p-1'
          style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
        >
          {typeModal.modal === 'View' ? <ModalFooterView
            createdDate={dataSet.modal?.createdDate}
            updatedDate={dataSet.modal?.updatedDate}
            createdByName={dataSet.modal?.createdByName}
            updatedByName={dataSet.modal?.updatedByName}
            handleModal={handleCancel}
          /> : renderFooterButtons()}
        </div>
      </Form>
    </Modal>
  )
}

export default ModalComponent