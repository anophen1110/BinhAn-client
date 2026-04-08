// ** Third Party Components
// import { X } from 'becoxy-icons'
import { Scrollbars } from 'react-custom-scrollbars-2'
import ModalHeader from "@components/modal-header"
import { 
  Button, 
  ModalBody, 
  Row, 
  Col, 
  Input
} from 'reactstrap'
import { useTranslation } from 'react-i18next'
import { Fragment, useEffect, useState, useContext } from 'react'
import { convertToLocalDate, isObjEmpty } from '@src/utility/Utils'
import Sidebar from '@components/sidebar'
import TabReceiptDetail from '../components/tabReceiptDetail'
import { TextInput } from '@components/input'
import DatePickerInput from '@components/datepicker'
import { SelectBox } from '@components/select'
import { IFDataImportWarehouseReceipt } from '@src/domain/models/IImportWarehouseReceipt'
import { useForm } from "react-hook-form"
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { MODULECODE } from '@src/domain/constants'
import { checkNull } from '@src/utility/hooks/checkNull'
import { notificationError, notificationSuccess } from '@components/notifications'
import { connectString, mapObjectError } from '@src/utility/context/map-object'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { useImportWarehouseReceipt } from '@src/views/import-warehouse-receipt/hooks'
import { IContext, ImportWarehouseContext } from '../useContext'
import { useCodeSyntax } from  '@src/views/system/codesyntax/hooks' 
import { useObject } from '@src/views/object/hook'
import { loadOptionsEmployee } from '@src/views/shared-modal/function/loadOption'
import { getOptionsEmployee } from '@src/views/shared-modal/function/getData'
import { defaultColumnsEmployee } from '@src/utility/columns-listbox'
import SelectTableBox from '@components/select/select-table'
import { getOption } from '@src/utility/stores/getOption'


const SidebarReceipt = () => {
  const { t } = useTranslation()
  const {
    openModalIW,
    typeModalIW,
    handleModalIW,
    dataSetIW,
    setDataSetIW,
    windowSize,
    optionUnit
  } = useContext<IContext>(ImportWarehouseContext)

  const { addImportWarehouseReceiptApi, editImportWarehouseReceiptApi, checkInit } = useImportWarehouseReceipt()
  
  const { getCodeSyntaxPagingApi } = useCodeSyntax()
  const { getObjectPagingApi } = useObject()

  const optionImportReceipt = getOption({ name: 'TRANG_THAI_DUYET' })
  const [tableReceiptDetail, setTableReceiptDetail] = useState<any[]>([])
  const [deleteReceiptDetail, setDeleteReceiptDetail] = useState<any[]>([])
  const [optionEmployee, setOptionEmployee] = useState<any[]>([])

  const defaultValues: IFDataImportWarehouseReceipt = {
    isAuto: true,
    importDate: new Date(),
    moduleCode: MODULECODE.PIWR,
    totalQuantityImport: 0,
    status: 0,
    listPurchaseProductId: ''
  }

  const formSchema = yup.object().shape({
    code: yup.string().when([], {
      is: () => getValues('isAuto') === false,
      then: yup.string().required(connectString(t, ['NumberOfVotes', 'isRequired']))
        .matches(/^(?!.*[\u00C0-\u1FFF\u2C00-\uD7FF])\S+$/, t("notContainSpecialCharacters"))
        .max(50, connectString(t, ["NumberOfVotes", "must less than 50 characters"]))
        .min(2, connectString(t, ["NumberOfVotes", "must greater than 2 characters"]))
    }),
    importDate: yup.string().when([], {
      is: () => isNullOrUndefined(getValues('importDate')), then: yup.string().required(connectString(t, ['Import date', 'isRequired']))
    })
    // employeeId: yup.string().required(connectString(t, ['Return employee', 'isRequired'])),
    // importDate: yup.date().required(connectString(t, ['Import date', 'isRequired']))
  })
  
  const {
    control,
    setValue,
    watch,
    getValues,
    // handleSubmit,
    reset,
    setError,
    clearErrors,
    formState: { errors }
  } = useForm<IFDataImportWarehouseReceipt>({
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


  const handleSidebar = () => {
    handleModalIW('sidebarReceipt')
  }

  useEffect(() => {
    if (!isObjEmpty(dataSetIW.sidebarReceipt)) {  
      if (typeModalIW.sidebarReceipt.value === 'Edit' || typeModalIW.sidebarReceipt.value === 'View')    {
        Object.entries(dataSetIW.sidebarReceipt).forEach(
          ([name, value]: any) => {
            if (name === 'details') {
              setTableReceiptDetail(value?.map((a:any) => ({...a, rowId: a.id})))
            }
            if (name !== null) {
              setValue(name, value)
              if (name.includes("Date") || name.includes("date")) {
                setValue(name, checkNull(value) ? new Date(value) : undefined)
              }
            } 
          }
        )
      }
    }

    if (openModalIW.sidebarReceipt === true) {
      if (typeModalIW.sidebarReceipt.value === 'Add') {
        const data = dataSetIW.modal?.listDetail.map((a: any) => {
          return {
            ...a,
            id: null,
            importWarehouseProductId: a.id,
            quantityImport: a.quantityRequest - a.quantityImportRequest,
            note: null
          }
        })
        setTableReceiptDetail(data.filter((a: any) => a.quantityImport !== 0))
      }

      if (optionEmployee.length === 0 && typeModalIW.sidebarReceipt.value !== 'View') {
        getOptionsEmployee(getObjectPagingApi, setOptionEmployee, t)
      }
    } else {
      setDataSetIW((old: any) => ({ ...old, sidebarReceipt: {}}))
      setTableReceiptDetail([])
      setDeleteReceiptDetail([])
      clearErrors()
      reset()
    }
  }, [openModalIW.sidebarReceipt])
  
  useEffect(() => {
    if (typeModalIW.sidebarReceipt.value === 'Add') {      
      getCodeSyntaxPagingApi({
        $syntaxCode: defaultValues.moduleCode,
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
  }, [watch("isAuto"), openModalIW.sidebarReceipt])

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        {typeModalIW.sidebarReceipt.value !== 'View' && dataSetIW.modal.status === 2 &&
          <Button 
            color='primary' 
            disabled={!checkInit}
            onClick={handleSubmit} 
            className='update-btn update-todo-item me-1'>
            {t('Save')}
          </Button>
        }
        <Button color='secondary' onClick={handleSidebar} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )  
  }

  const handleSubmit = async () => {
    let errorLineNumber = 0
    if (isNullOrUndefined(getValues('importDate')) || isNullOrUndefined(getValues('code'))) {
      return
    } else if (tableReceiptDetail?.length === 0) {
      return notificationError(t('RequestEnterDetail'))
    } else if (tableReceiptDetail?.some((item: any, index: number) => {
      errorLineNumber = index + 1
      return item.quantityRequest === 0
    })) {
      return notificationError(connectString(t, ['Product', 'line', `${errorLineNumber}`, 'isRequired']))
    } else if (tableReceiptDetail?.some((item: any, index: number) => {
      errorLineNumber = index + 1
      return item.quantityImport <= 0
    })) {
      return notificationError(connectString(t, ['importQuantity', 'line', `${errorLineNumber}`, 'mustGreaterThan', '0']))
    }

    const obj = {
      ...getValues(),
      importWarehouseId: dataSetIW.modal.id,
      importDate: convertToLocalDate(getValues('importDate')),
      ListDetail: tableReceiptDetail.map((a: any, i: number) => ({ ...a, displayOrder: i + 1 })),
      ListDeleteDetail: deleteReceiptDetail
    }
    if (typeModalIW.sidebarReceipt.value === 'Edit') {
      editImportWarehouseReceiptApi(obj)
        .unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            handleSidebar()
            notificationSuccess(t('editSuccess'))
          } else {
            mapObjectError(rs, setError, t)
          }
        }).catch(() => notificationError(t('editFailed')))
    }
    if (typeModalIW.sidebarReceipt.value === 'Add') {
      addImportWarehouseReceiptApi(obj)
        .unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            handleSidebar()
            notificationSuccess(t('addSuccess'))
          } else {
            mapObjectError(rs, setError, t)
          }
        }).catch(() => notificationError(t('addFailed')))
    }
  }

  return (
    <Sidebar
      open={openModalIW.sidebarReceipt}
      toggleSidebar={handleSidebar}
      width={1000}>

      <ModalHeader typeModal={typeModalIW.sidebarReceipt.value} handleModal={handleSidebar} title='WarehouseReceipt' style={{ backgroundColor: '#f8f8f8 !important' }} />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMin={windowSize.innerHeight - 120}
        autoHeightMax={windowSize.innerHeight - 120}
      >
        <ModalBody>
          <section>
            <div className="box form-box__border d-flex flex-column h-100 mb-1">
              <h5 className="m-0 form-box__border--title">{t('generalInformation')}</h5>
              <Row className='gy-1 m-0'>  
                {typeModalIW.sidebarReceipt.value === 'Add' ? <Col lg={6} md={12} xs={12}>
                  <div className="d-flex">
                    <TextInput
                      control={control}
                      name='code'
                      label={t('NumberOfVotes')}
                      required={!watch("isAuto")}
                      labelSize='flex-grow-1 form-row-inline label-small me-25'
                      errors={errors.code}
                      readOnly={watch("isAuto")}
                      // placeholder={watch("isAuto") ? t("AutomaticGeneration") : t('')}
                      disabled={watch("isAuto") || typeModalIW.sidebarReceipt.value === 'Edit'}
                    />
                    <Input
                      className={`ms-50 ${typeModalIW.sidebarReceipt.value === 'Edit' ? 'd-none' : ''}`}
                      defaultChecked={watch('isAuto')}
                      onChange={(e:any) => {
                        setValue('isAuto', e.target.checked)
                      }}
                      type='checkbox'
                    />
                  </div>
                </Col> : <Col lg={6} md={12} xs={12}>
                  <TextInput
                    control={control}
                    name='code'
                    label={t('NumberOfVotes')}
                    required={true}
                    labelSize='label-small'
                    errors={errors.code}
                    placeholder={watch("isAuto") ? t("AutomaticGeneration") : t('')}
                    disabled={watch("isAuto") || typeModalIW.sidebarReceipt.value === 'Edit'}
                  />
                </Col>}                  
                <Col lg={6} md={12} xs={12}>
                  <DatePickerInput
                    control={control}
                    name='importDate'
                    label={t('Import date')}
                    labelSize='label-small'
                    required={true}
                    errors={errors.importDate}
                    disabled={typeModalIW.sidebarReceipt.value === 'View'}
                  />
                </Col>
                {typeModalIW.sidebarReceipt.value === 'View' ? <>
                  <Col lg={6} md={12} xs={12}>
                    <TextInput
                      control={control}
                      name='employee'
                      label={t('personInCharge')}
                      labelSize='label-small'
                      disabled={typeModalIW.sidebarReceipt.value === 'View'}
                    />
                  </Col>
                </> : <>
                  <Col lg={6} md={12} xs={12}>
                    <SelectTableBox
                      control={control}
                      name={"employeeId"}
                      label={t("personInCharge")}
                      loadOptions={(a: any, b: any) => loadOptionsEmployee(a, b, getObjectPagingApi, t)}
                      // required={true}
                      disabled={typeModalIW.sidebarReceipt.value === 'View'}
                      labelSize='label-small'
                      options={optionEmployee}
                      placeholder={t('Select employee')}
                      columns={defaultColumnsEmployee}
                      // errors={errors.employeeId}
                      callback={(val: any) => {
                        setValue('employeeCode', val.code)
                        setValue('employeeName', val.name)
                      }}
                      
                      isClearable={true}
                    />
                  </Col> 
                </>}               
                <Col lg={6} md={12} xs={12}>
                  <SelectBox
                    control={control}
                    name='status'
                    label={t('Status')}
                    labelSize='label-small'
                    options={optionImportReceipt}
                    placeholder={t('selectStatus')}
                    disabled={typeModalIW.sidebarReceipt.value === 'View'}
                  />
                </Col>
                <Col lg={12} md={12} xs={12}>
                  <TextInput
                    control={control}
                    type='textarea'
                    name='note'
                    label={t('Note')}
                    labelSize='label-small'
                    disabled={typeModalIW.sidebarReceipt.value === 'View'}
                  />
                </Col>
              </Row>
            </div>
          </section>
          <section>
            <div className="box form-box__border d-flex flex-column h-100">
              <TabReceiptDetail
                windowSize={windowSize}
                dataSetIW={dataSetIW}
                typeModalIW={typeModalIW}             
                tableReceiptDetail={tableReceiptDetail}
                setTableReceiptDetail={setTableReceiptDetail}
                setDeleteReceiptDetail={setDeleteReceiptDetail}
                optionUnit={optionUnit}
                setValue={setValue}
              />
            </div>
          </section>
        </ModalBody>
      </Scrollbars>
      <div
        className="d-flex justify-content-end p-1 align-align-items-center"
        style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}
      >
        {renderFooterButtons()}
      </div>      
    </Sidebar>    
  )
}

export default SidebarReceipt
