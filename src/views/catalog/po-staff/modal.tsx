// ** React Imports
import { Fragment, useContext, useEffect, useState } from 'react'

// ** Third Party Components
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import {
  Modal,
  ModalBody,
  Button,
  Form,
  Row,
  Col,
  Label,
  InputGroup,
  Input,
  InputGroupText,
  TabContent,
  TabPane
} from 'reactstrap'
import { TabComponent, TabItemDirective, TabItemsDirective } from "@syncfusion/ej2-react-navigations"
// ** Styles Imports
import '@styles/react/libs/editor/editor.scss'
// import { isObjEmpty } from '@src/utility/Utils'
import { getCurrentOrganizationId, isObjEmpty } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { CheckboxInput, RadioInput, TextInput } from '@components/input'
import { IContext, SalesStaffContext } from './useContext'
import { notificationError, notificationSuccess } from '@components/notifications'
import { AsyncSelectBox, CreatableSelectBox, SelectBox } from '@components/select'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import * as Icon from 'becoxy-icons'
import { MODULECODE } from '@src/domain/constants'
import { useCountry } from '../countries/hooks'
import { useStateProvince } from '../state-province/hooks'
import { useDistrict } from '../district/hooks'
import { useWard } from '../ward/hooks'
import YearPickerInput from '@components/yearpicker'
import MonthPickerInput from '@components/month-picker'
import AvatarUpload from '@components/avatar-upload'
import SidebarAddress from './sidebar/sidebar-address'
import SidebarBank from './sidebar/sidebar-bank'
import SidebarContact from './sidebar/sidebar-contact'
import { useCodeSyntax } from '@src/utility/hooks/useCodeSyntax'
import TabContact from './component/tabContact'
import TabBank from './component/tabBank'
import TabAddress from './component/tabAddress'
import TabGroupEmployee from './modalGroup'
import { mapObjectError, connectString } from '@src/utility/context/map-object'
import { useSystemUser } from '@src/views/system/view/system-user/hooks'
import api from '@src/infra/api'
import { IFDataObject } from '@src/domain/models/IObject'
import { useObject } from '@src/views/object/hook'
import { getOption } from '@src/utility/stores/getOption'


const ModalComponent = () => {
  const { t } = useTranslation()
  // ** Props
  const {
    openModal,
    handleModal,
    dataItem,
    typeModal,
    windowSize,
    setDataItem,
    dataTableDetail,
    setDataTableDetail,
    dataDeleteDetail,
    setDataDeleteDetail,
    setDataSidebar,
    setTypeSidebar,
    typeSidebar,
    dataSidebar,
    listEmployeeGroup
  } = useContext<IContext>(SalesStaffContext)

  const { addObjectApi, editObjectApi } = useObject()

  const { getProductUserPagingApi } = useSystemUser()
  const { getCodeSyntaxPagingApi } = useCodeSyntax()
  const listGender = getOption({ name: 'GIOI_TINH' })
  const optionStatusActive = getOption({ name: 'STATUS_USE' })
  const defaultValues: IFDataObject = {
    isAuto: true,
    moduleCode: MODULECODE.NV,
    organizationId: getCurrentOrganizationId(),
    id: crypto.randomUUID(),
    isCustomer: false,
    isEmployee: true,
    isVendor: false,
    code: '',
    accountId: undefined,
    email: '',
    name: '',
    image: undefined,
    phone: '',
    country: '',
    province: '',
    district: '',
    ward: '',
    address: '',
    taxCode: '',
    gender: undefined,
    year: undefined,
    month: undefined,
    day: undefined,
    description: '',
    status: 1,
    listAddress: [],
    listContact: [],
    listBank: [],
    listWorkProcess: []
  }

  const [listAccount, setlistAccount] = useState([])
  const { getListCountryApi } = useCountry()
  const [lstCountry, setlstCountry] = useState<any[]>([])
  const { getListStateProvinceApi } = useStateProvince()
  const [lstStateProvince, setlstStateProvince] = useState<any[]>([])
  const { getListDistrictApi } = useDistrict()
  const [lstDistrict, setlstDistrict] = useState<any[]>([])
  const { getListWardApi } = useWard()
  const [lstWard, setlstWard] = useState<any[]>([])
  const [optionDay, setOptionDay] = useState<any[]>([])

  const [activeTab, setActiveTab] = useState<number>(0)

  const formSchema = yup.object().shape({
    code: yup.string().when([], {
      is: () => getValues('isAuto') === false,
      then: yup.string()
        .required(connectString(t, ['Employee code', 'isRequired']))
        .matches(/^[A-Za-z0-9]+$/, t("notContainSpecialCharacters"))
        .max(50, connectString(t, ["Employee code", "must less than 50 characters"]))
        .min(2, connectString(t, ["Employee code", "must greater than 2 characters"]))
    }),
    accountId: yup
      .string()
      .required(connectString(t, ['Account', 'isRequired'])),
    name: yup
      .string()
      .required(connectString(t, ['Employee name', 'isRequired']))
      .max(255, connectString(t, ["Employee name", "must less than 255 characters"]))
      .min(2, connectString(t, ["Employee name", "must greater than 2 characters"])),
    email: yup
      .string()
      .email(`${t('Email')} ${t('malformed')}`)
      .nullable()
      .max(255, connectString(t, ["Email", "must less than 255 characters"])),
    phone: yup
      .string()
      .matches(/^0\d{10}$|^0\d{9}$|^$/, connectString(t, ['Phone', 'malformed']))
      .nullable()
      .max(10, connectString(t, ['Phone', 'malformed'])),
    address: yup
      .string()
      .nullable()
      .max(255, connectString(t, ["Address", "must less than 255 characters"])),
    description: yup
      .string()
      .nullable()
      .max(500, connectString(t, ["Description", "must less than 500 characters"]))
  })

  const {
    control,
    setValue,
    watch,
    handleSubmit,
    getValues,
    setError,
    reset,
    clearErrors,
    formState: { errors }
  } = useForm<IFDataObject>({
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
    if (openModal) {
      if (listAccount.length === 0) {
        getProductUserPagingApi({
          $keyword: "",
          $skip: 0,
          $top: 100
        }).unwrap()
          .then((rs: any) => {
            setlistAccount(rs.items.map((a: any) => ({ ...a, value: a.loginId, label: `${a.userName} - ${a.name}`, key: a.userName })))
          })
          .catch(() => notificationError(t('getDataError')))
      }
    }
  }, [openModal])

  let timeOut: any
  const loadOptionsAccount = (a: any, callback: any) => {
    clearTimeout(timeOut)
    timeOut = setTimeout(() => {
      getProductUserPagingApi({
        $keyword: a,
        $skip: 0,
        $top: 100
      }).unwrap()
        .then((rs: any) => {
          const data = rs.items.map((a: any) => ({ ...a, value: a.loginId, label: `${a.userName} - ${a.name}`, key: a.userName }))
          callback(data)
        })
        .catch(() => {
          notificationError(t('getDataError'))
        })
    }, 500)
  }

  useEffect(() => {
    if (lstCountry.length > 0 && typeModal === 'Add' && openModal === true) {
      const country = lstCountry.find((x: any) => x.key === 'VN').label ?? null
      setValue('country', country)
      changeCountry({ value: country })
    }
  }, [lstCountry, openModal])

  useEffect(() => {
    let countDay = 0
    if (
      getValues('month') === 4 ||
      getValues('month') === 6 ||
      getValues('month') === 9 ||
      getValues('month') === 11
    ) {
      countDay = 30
    } else if (getValues('month') === 2) {
      if ((getValues('year') ?? 1) % 4 === 0) {
        countDay = 29
      } else {
        countDay = 28
      }
    } else {
      countDay = 31
    }
    const arr = []
    for (let i = 1; i <= countDay; i++) {
      arr.push({ value: i, label: i, key: i })
    }
    setOptionDay(arr)
  }, [watch('year'), watch('month')])

  useEffect(() => {
    if (openModal && typeModal === 'Add') {
      getCodeSyntaxPagingApi({
        $syntaxCode: MODULECODE.NV,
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
  }, [watch("isAuto"), openModal])

  const handleModalOpened = () => {
    if (!isObjEmpty(dataItem) && typeModal === 'Edit') {
      Object.entries(dataItem).forEach(
        ([name, value]: any) => {
          setValue(name, value)
        }
      )
      changeCountry({ value: dataItem?.country })
      changeProvince({ value: dataItem?.province })
      changeDistrict({ value: dataItem?.district })
    }
  }

  useEffect(() => {
    getListCountryApi({ $status: 1 })
      .unwrap()
      .then((rs: any) => {
        setTimeout(() => {
          if (rs.length > 0) {
            const newData = rs.map((a: any) => ({ value: a.label, label: a.label, key: a?.key, id: a.value }))
            if (typeModal === 'Edit' && !rs.find((c: any) => c.label === dataItem?.country) && dataItem?.country) {
              newData.unshift({ value: dataItem?.country, label: dataItem?.country })
            }
            setlstCountry(newData)
          }
        }, 100)
      })
      .catch(() => {
        notificationError(t('getDataError'))
      })
  }, [typeModal])


  // const getCountry = () => {
  //   getListCountryApi({ $status: 1 })
  //     .unwrap()
  //     .then((rs: any) => {
  //       setTimeout(() => {
  //         if (rs.length > 0) {
  //           const newData = rs.map((a: any) => ({ value: a.label, label: a.label, id: a.value }))
  //           if (typeModal === "Edit" && !rs.find((c: any) => c.label === dataItem?.country)) {
  //             newData.unshift({ value: dataItem?.country, label: dataItem?.country })
  //           }
  //           setlstCountry(newData)
  //         }
  //       }, 100)
  //     })
  //     .catch(() => {
  //       notificationError(t('getDataError'))     
  //     })
  // }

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
                if (typeModal === 'Edit' && !rs.find((c: any) => c.label === dataItem?.province)) {
                  newData.unshift({ value: dataItem?.province, label: dataItem?.province })
                }
                setlstStateProvince(newData)
              }
            }, 100)
          })
          .catch(() => {
            notificationError(t('getDataError'))
          })
      }
    } else {
      setValue('province', undefined)
      setValue('district', undefined)
      setValue('ward', undefined)
    }
    if (typeModal === 'Edit' && dataItem?.province) {
      setlstStateProvince([{ value: dataItem?.province, label: dataItem?.province }])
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
                if (typeModal === 'Edit' && !rs.find((c: any) => c.label === dataItem?.district)) {
                  newData.unshift({ value: dataItem?.district, label: dataItem?.district })
                }
                setlstDistrict(newData)
              }
            }, 100)
          })
          .catch(() => {
            notificationError(t('getDataError'))
          })
      }
    }
    if (typeModal === 'Edit' && dataItem?.district) {
      setlstDistrict([{ value: dataItem?.district, label: dataItem?.district }])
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
                if (typeModal === 'Edit' && !rs.find((c: any) => c.label === dataItem?.ward)) {
                  newData.unshift({ value: dataItem?.ward, label: dataItem?.ward })
                }
                setlstWard(newData)
              }
            }, 100)
          })
          .catch(() => {
            notificationError(t('getDataError'))
          })
      }
    }
    if (typeModal === 'Edit' && dataItem?.ward) {
      setlstWard([{ value: dataItem?.ward, label: dataItem?.ward }])
    }
  }

  const changeAccountId = (data: any) => {
    if (data?.value) {
      setValue('accountName', data.key)
      setValue('name', data.name)
      setValue('email', data.email)
      clearErrors('name')
    }
  }

  const handleDefaultAddress = () => {
    if (watch('country') || watch('province') || watch('district') || watch('ward') || watch('address')) {
      const obj: any = {
        phone: watch('phone'),
        email: watch('email'),
        country: watch('country'),
        province: watch('province'),
        district: watch('district'),
        ward: watch('ward'),
        address: watch('address'),
        shippingDefault: !(getValues('listAddress')?.some((x: any) => x.shippingDefault)),
        billingDefault: !(getValues('listAddress')?.some((x: any) => x.billingDefault)),
        index: getValues('listAddress')?.length
      }
      setValue('listAddress', [...getValues('listAddress') ?? [], obj])
    }
  }

  const handleModalClosed = () => {
    clearErrors()
    reset()
    setDataItem({})
    setDataTableDetail([])
    setDataDeleteDetail([])
    setActiveTab(0)
  }

  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button
          // disabled={!checkInit}
          color='primary'
          className='update-btn update-todo-item me-1'>
          {t('Save')}
        </Button>
        <Button color='secondary' onClick={handleModal} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const validateLeaderGroup = async () => {
    try {
      const rs = await api.employeeGroupApi.postByListIdApi({
        listId: dataTableDetail.map((x: any) => x.groupEmployeeId)
      })

      const listLeaderGrEmp = rs?.map((x: any) => {
        const listLeaderGrEmpDetail = dataTableDetail.find((y: any) => x.id === y.groupEmployeeId && y.isLeader === true && x.leader === y.isLeader)
        return listLeaderGrEmpDetail?.groupEmployeeName ? listLeaderGrEmpDetail?.groupEmployeeName : null
      })

      const result = listLeaderGrEmp?.filter((item: any) => item !== null)
        .map((item: any) => item)

      const leaderGroup = result?.filter((item: any) => !dataItem?.groupEmployee?.split(", ").includes(item))
        .map((item: any) => item)

      if (isNullOrUndefined(leaderGroup?.length === 0 || result?.length === 0 ? null : typeModal === 'Edit' ? leaderGroup : result)) {
        return null // Không có lỗi
      } else {
        return connectString(t, [leaderGroup?.length === 0 || result?.length === 0 ? '' : typeModal === 'Edit' ? leaderGroup?.join(', ') : result?.join(', '), 'already has a leader'])
      }
    } catch (error) {
      return t('getDataError')
    }
  }

  const onSubmit = async (data: IFDataObject) => {
    let validationError = null
    if (dataTableDetail.some((x: any) => x.isLeader === true)) {
      validationError = await validateLeaderGroup()
    }
    if (validationError === null) {
      const obj = {
        ...data,
        groupEmployee: dataTableDetail.map((x: any) => x.groupEmployeeName).join(', '),
        Groups: dataTableDetail,
        Deletes: dataDeleteDetail
      }

      if (typeModal === 'Edit') {
        const rs = await editObjectApi(obj).unwrap()
        if (rs.errors.length === 0) {
          handleModal()
          notificationSuccess(t('editSuccess'))
        } else {
          mapObjectError(rs, setError, t)
          notificationError(t('editFailed'))
        }
      }

      if (typeModal === 'Add') {
        const rs = await addObjectApi(obj).unwrap()
        if (rs.errors.length === 0) {
          handleModal()
          notificationSuccess(t('addSuccess'))
        } else {
          mapObjectError(rs, setError, t)
          notificationError(t('addFailed'))
        }
      }
    } else {
      notificationError(validationError)
    }
  }

  return (
    <Fragment>
      <SidebarAddress
        dataSidebar={dataSidebar}
        setDataSidebar={setDataSidebar}
        setTypeSidebar={setTypeSidebar}
        typeSidebar={typeSidebar}
        windowSize={windowSize}
        getValueObject={getValues}
        setValueObject={setValue}
        watchObject={watch} />

      <SidebarContact
        dataSidebar={dataSidebar}
        setDataSidebar={setDataSidebar}
        setTypeSidebar={setTypeSidebar}
        typeSidebar={typeSidebar}
        windowSize={windowSize}
        getValueObject={getValues}
        setValueObject={setValue}
        watchObject={watch} />

      <SidebarBank
        dataSidebar={dataSidebar}
        setDataSidebar={setDataSidebar}
        setTypeSidebar={setTypeSidebar}
        typeSidebar={typeSidebar}
        windowSize={windowSize}
        getValueObject={getValues}
        setValueObject={setValue}
        watchObject={watch} />

      <Modal
        isOpen={openModal}
        toggle={handleModal}
        className='modal-dialog-centered modal-lg-1'
        contentClassName='p-0'
        onOpened={handleModalOpened}
        onClosed={handleModalClosed}
        backdrop='static'
        keyboard={false}
      >
        <Form
          id='form-modal-employee'
          className='todo-modal'
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className='modal-header d-flex align-items-center justify-content-between mb-1'>
            <div className='d-flex align-items-center'>
              <h5 className='modal-title'>
                {typeModal === 'Edit' ? <>
                  <Icon.Edit fontSize={17} className='me-1' />
                </> : <>
                  <Icon.Plus fontSize={17} className='me-1' />
                </>}
                {t('EmployeePurchase')}
              </h5>
              <CheckboxInput
                control={control}
                name='isVendor'
                reverse={true}
                labelSize='ms-2'
                label={t('isVendor')}
                callback={null}
              // callback={() => {
              //   setValue('year', undefined)
              //   setValue('month', undefined)
              //   setValue('day', undefined)
              //   setValue('gender', undefined)
              // }}
              />
            </div>
            <div className='todo-item-action d-flex align-items-center'>
              <Icon.X
                className='fw-normal mt-25 cursor-pointer'
                fontSize={20}
                onClick={handleModal}
              />
            </div>
          </div>
          <Scrollbars
            autoHide
            // universal
            autoHeight
            // autoHeightMin={180}
            autoHeightMax={windowSize.innerHeight - 180}
          >
            <ModalBody>
              <section>
                <AvatarUpload
                  image={dataItem.image}
                  name='image'
                  isLabel={false}
                  height={100}
                  width={100}
                  labelSize='label-small'
                  callback={(val: any) => setValue('image', val)}
                />
                <div className="box form-box__border d-flex flex-column h-100 mt-1 mb-1">
                  <h6 className="m-0 form-box__border--title">
                    {t("General information")}
                  </h6>
                  <Row className="gy-1 mb-1">
                    {/* <Col lg={typeModal === 'Add' ? 10 : 12} md={10} xs={10}>
                      <TextInput
                        control={control}
                        name='code'
                        label={t('Employee code')}
                        required={true}
                        labelSize='label-small'
                        placeholder={watch("isAuto") ? t("AutomaticGeneration") : t('Employee code')}
                        disabled={watch("isAuto") || typeModal === 'Edit'}
                        errors={errors.code} 
                      />
                    </Col>
                    
                    {typeModal === 'Add' && <Col lg={2} md={2} xs={2}>
                      <CheckboxInput
                        control={control}
                        name='isAuto'
                        label={t('Auto')}
                        labelSize=''
                        reverse={true}
                      />
                    </Col>} */}
                    <Col lg={10} md={12} xs={12}>
                      <div className="d-flex">
                        <TextInput
                          control={control}
                          name='code'
                          label={t('Employee code')}
                          required={true}
                          labelSize='label-small'
                          errors={errors.code}
                          disabled={watch("isAuto") || typeModal === 'Edit' || typeModal === 'View'}
                        />
                        {
                          typeModal === 'Add' && <CheckboxInput
                            control={control}
                            name='isAuto'
                            label={t('Auto')}
                            classname='text-nowrap ms-50'
                            reverse={true}
                          />
                        }
                      </div>
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <AsyncSelectBox
                        control={control}
                        name="accountId"
                        label={t("Account")}
                        defaultOptions={listAccount}
                        loadOptions={loadOptionsAccount}
                        callback={(val: any) => changeAccountId(val)}
                        labelSize="label-small"
                        required={true}
                        placeholder={t("Select account")}
                        errors={errors.accountId}
                        isClearable={false}

                      />
                    </Col>
                    <Col lg={6} md={12} xs={12}>
                      <TextInput
                        control={control}
                        name="name"
                        label={t("Employee name")}
                        required={true}
                        labelSize="label-small"
                        errors={errors.name}
                      />
                    </Col>
                    <Col lg={6} md={12} xs={12}>
                      <TextInput
                        control={control}
                        name='email'
                        label={t('Email')}
                        // required={true}
                        labelSize='label-small'
                        errors={errors.email}
                      />
                    </Col><Col lg={6} md={12} xs={12}>
                      <div className="d-flex form-row-inline label-small">
                        <Label className="form-label">{t("birthday")}</Label>
                        <div className="form-input-content">
                          <Row className="gy-50 gx-50">
                            <Col lg={4} md={4} xs={12}>
                              <YearPickerInput
                                control={control}
                                name="year"
                                isLabel={false}
                                label=''
                                placeholder="Year"
                              />
                            </Col>
                            <Col lg={4} md={4} xs={12}>
                              <MonthPickerInput
                                control={control}
                                name="month"
                                isLabel={false}
                                label=''
                                placeholder="Month"
                              />
                            </Col>
                            <Col lg={4} md={4} xs={12}>
                              <SelectBox
                                control={control}
                                name="day"
                                isLabel={false}
                                options={optionDay}
                                isClearable={true}
                                placeholder={t("Day")}
                              />
                            </Col>
                          </Row>
                        </div>
                      </div>
                    </Col>

                    <Col lg={6} md={12} xs={12}>
                      <TextInput
                        control={control}
                        name="taxCode"
                        label={t("taxCode")}
                        required={false}
                        labelSize="label-small"
                        errors={errors.taxCode}
                      />
                    </Col>
                    <Col lg={6} md={12} xs={12}>
                      <TextInput
                        control={control}
                        name="phone"
                        label={t("Phone")}
                        required={false}
                        labelSize="label-small"
                        errors={errors.phone}
                      />
                    </Col>
                    <Col lg={6} md={12} xs={12}>
                      <RadioInput
                        control={control}
                        name="gender"
                        radioOptions={listGender}
                        label={t('Gender')}
                        labelSize="label-small"
                      />
                    </Col>

                    <Col md={12} xs={12}>
                      <div className="d-flex form-row-inline label-small">
                        <Label className="form-label">{t("Address")}</Label>
                        <div className="form-input-content">
                          <Row className="gy-50">
                            <Col lg={3}>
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
                            <Col lg={3}>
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
                            <Col lg={3}>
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
                            <Col lg={3}>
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
                                  <InputGroup className=''>
                                    <Input
                                      {...field}
                                    />
                                    {typeModal === 'Add' && <InputGroupText className='cursor-pointer' onClick={() => handleDefaultAddress()}>
                                      <Icon.Plus fontSize={14} />
                                    </InputGroupText>}
                                  </InputGroup>
                                )}
                              />
                            </Col>
                          </Row>
                        </div>
                      </div>
                    </Col>

                    <Col lg={6} md={12} xs={12}>
                      <SelectBox
                        control={control}
                        name="status"
                        label={t("Status")}
                        labelSize="label-small"
                        options={optionStatusActive}
                        placeholder={t("Select")}
                      />
                    </Col>

                    <Col md={12} xs={12}>
                      <TextInput
                        control={control}
                        name='description'
                        type='textarea'
                        label={t('Description')}
                        required={false}
                        labelSize='label-small' />
                    </Col>
                  </Row>
                </div>
              </section>
              <section>
                <TabComponent
                  overflowMode='Scrollable'
                  heightAdjustMode='Auto'
                  className="m-0"
                  animation={{ next: { effect: 'None' }, previous: { effect: 'None' } }}
                  selected={(e) => {
                    setActiveTab(e.selectedIndex)
                  }}>
                  <TabItemsDirective>
                    <TabItemDirective headerText={t("addressInformation")} />
                    <TabItemDirective headerText={t("contactInfo")} />
                    <TabItemDirective headerText={t("AccountBank")} />
                    <TabItemDirective headerText={t("groupPurchase")} />
                  </TabItemsDirective>
                </TabComponent>
                <div className="box form-box__border d-flex flex-column h-100">
                  <TabContent activeTab={activeTab}>
                    <TabPane tabId={0}>
                      <TabAddress
                        windowSize={windowSize}
                        typeModal={typeModal}
                        watch={watch}
                        getValues={getValues}
                        setValue={setValue}
                        setDataSidebar={setDataSidebar}
                        setTypeSidebar={setTypeSidebar}
                      />
                    </TabPane>
                    <TabPane tabId={1}>
                      <TabContact
                        windowSize={windowSize}
                        typeModal={typeModal}
                        watch={watch}
                        getValues={getValues}
                        setValue={setValue}
                        setDataSidebar={setDataSidebar}
                        setTypeSidebar={setTypeSidebar}
                      />
                    </TabPane>
                    <TabPane tabId={2}>
                      <TabBank
                        windowSize={windowSize}
                        typeModal={typeModal}
                        watch={watch}
                        getValues={getValues}
                        setValue={setValue}
                        setDataSidebar={setDataSidebar}
                        setTypeSidebar={setTypeSidebar}
                      />
                    </TabPane>
                    <TabPane tabId={3}>
                      <div className="mt-1 mb-1">
                        <TabGroupEmployee
                          windowSize={windowSize}
                          typeModal={typeModal}
                          dataTableDetail={dataTableDetail}
                          setDataTableDetail={setDataTableDetail}
                          dataDeleteDetail={dataDeleteDetail}
                          setDataDeleteDetail={setDataDeleteDetail}
                          listEmployeeGroup={listEmployeeGroup}
                        />
                      </div>
                    </TabPane>
                  </TabContent>
                </div>
              </section>
            </ModalBody>
          </Scrollbars>
          <div
            className='d-flex justify-content-end p-1'
            style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
          >
            {renderFooterButtons()}
          </div>
        </Form>
      </Modal>
    </Fragment>
  )
}

export default ModalComponent