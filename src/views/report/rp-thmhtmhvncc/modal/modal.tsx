// ** React Imports
import { Fragment, useContext, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import {
  Modal,
  ModalBody,
  Button,
  Form,
  Row,
  Col
} from 'reactstrap'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import ModalHeader from "@components/modal-header"
import { IContext, RpThmhtmhvnccContext } from '../useContext'
import DatePickerInput from '@components/datepicker'
import { IReport } from '@src/domain/models/IReport'
import { AsyncSelectBox } from '@components/select'
import { useReport } from '../../hooks'
import { TextInput } from '@components/input'
import RowView from '@src/utility/component/RowView'
import ModalFooterView from '@components/modal-footer-view'
import { useProduct } from '@src/redux/pim/hook/product'
import { getEmployeeData, getProductData, getVendorData } from '../../component/getData'
import { handleModalOpened, onSubmit } from '../../component'
import { loadOptionProduct, loadOptionsUser, loadOptionsVendor } from '../../component/loadOptionData'

import { useObject } from '@src/views/object/hook'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { connectString } from '@src/utility/context/map-object'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

const ModalComponent = () => {
  const { t } = useTranslation()
  const { getProductPagingApi } = useProduct()
  const { getObjectPagingApi} = useObject()
  
  const { addReportApi, editReportApi } = useReport()

  const [optionVendor, setOptionVendor] = useState<any[]>([])
  const [optionEmployee, setOptionEmployee] = useState<any[]>([])
  const [optionProduct, setOptionProduct] = useState<any[]>([])
  

  // ** Props
  const {
    openModal, handleOpenModal, dataItem, setDataItem, typeModal, windowSize, defaultValues
  } = useContext<IContext>(RpThmhtmhvnccContext)

  const formSchema = yup.object().shape({
    name: yup.string().required(connectString(t, ['requestEnter', 'ReportName']))
  })

  const {
    control,
    setValue,
    reset,
    watch,
    formState: { errors },
    setError,
    handleSubmit,
    clearErrors
  } = useForm<IReport>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })


  useEffect(() => {
    if (openModal && typeModal !== 'View') {
      if (optionVendor?.length === 0) {
        getVendorData(dataItem, setOptionVendor, t, getObjectPagingApi)
      }
      if (optionEmployee?.length === 0) {
        getEmployeeData(dataItem, setOptionEmployee, t, getObjectPagingApi)
      }
      if (optionProduct.length === 0) {
        getProductData(dataItem, setOptionProduct, t, getProductPagingApi)
      }
    }
  }, [openModal])

  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    clearErrors()
    reset()
    setDataItem({})
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleOpenModal()
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color='primary' className='update-btn update-todo-item me-1'>
          {t('Save')}
        </Button>
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const submit = (data:any) => {
    onSubmit(data, typeModal, addReportApi, editReportApi, handleCancel, t, setError)
  }
  useEffect(() => {
    const fromDate = watch('fromDate')
    const toDate = watch('toDate')
    if (fromDate && toDate) {
      if (fromDate <= toDate && !isNullOrUndefined(errors.fromDate || errors.toDate)) {
        clearErrors('fromDate')
        clearErrors('toDate')
      }
      const dateFrom = new Date(fromDate)
      const dateTo = new Date(toDate)
      if (!isNaN(dateFrom.getTime()) && !isNaN(dateTo.getTime())) {
        const dayFrom = dateFrom.getDate()
        const monthFrom = dateFrom.getMonth() + 1
        const yearFrom = dateFrom.getFullYear()
        const formattedDateStringFrom = `${dayFrom}/${monthFrom}/${yearFrom}`
        const dayto = dateTo.getDate()
        const monthTo = dateTo.getMonth() + 1
        const yearto = dateTo.getFullYear()
        const formattedDateStringTo = `${dayto}/${monthTo}/${yearto}`
        setValue('name', `Tổng hợp mua hàng theo mặt hàng và nhà cung cấp ${formattedDateStringFrom} - ${formattedDateStringTo}`)
      }
    }
  }, [watch('fromDate'), [watch('toDate')]])


  return (
    <Modal
      isOpen={openModal}
      toggle={handleCancel}
      contentClassName='p-0'
      className={`modal-dialog-centered modal-lg ${typeModal === 'View' ? 'modal-detail' : ''}`}
      onOpened={() => handleModalOpened(dataItem, setValue)}
      onClosed={handleModalClosed}
      backdrop={'static'}
      keyboard={false}
    >
      <Form
        id='form-modal-tenants'
        className='todo-modal'
        onSubmit={handleSubmit(submit)}
      >
        <ModalHeader typeModal={typeModal} handleModal={handleCancel} title={`${typeModal === 'View' ? 'Parameter' : 'Select parameter'}`} />
        <Scrollbars
          autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            {typeModal !== 'View' ? <Row className='gy-1'>
              <Col xs={12} md={12}>
                <TextInput
                  control={control}
                  name='name'
                  label={t('ReportName')}
                  labelSize='label-medium'
                  errors={errors.name}
                />
              </Col>
              <Col xs={12} md={6}>
                <DatePickerInput
                  control={control}
                  name='fromDate'
                  label={t('Start date')}
                  labelSize='label-medium'
                  errors={errors.fromDate}
                />
              </Col>
              <Col xs={12} md={6}>
                <DatePickerInput
                  control={control}
                  name='toDate'
                  label={t('End date')}
                  labelSize='label-medium'
                  errors={errors.toDate}
                />
              </Col>
              <Col xs={12} md={12}>
                <AsyncSelectBox
                  control={control}
                  name='vendorId'
                  label={t('Vendor')}
                  labelSize={'label-medium'}
                  defaultOptions={optionVendor}
                  loadOptions={(a:any, cb:any) => loadOptionsVendor(a, cb, dataItem, t, getObjectPagingApi)}
                  placeholder=''
                  isMulti
                  isClearable
                  callback={(val: any) => {
                    setValue('vendorCode', val?.map((v: any) => v.code))
                    setValue('vendorName', val?.map((v: any) => v.name))
                  }}
                  
                />
              </Col>
              <Col xs={12} md={12}>
                <AsyncSelectBox
                  control={control}
                  name='employeePurchaseId'
                  label={t('EmployeePurchase')}
                  labelSize={'label-medium'}
                  defaultOptions={optionEmployee}
                  loadOptions={(a:any, cb:any) => loadOptionsUser(a, cb, dataItem, t, getObjectPagingApi)}
                  placeholder=''
                  isMulti
                  isClearable
                  callback={(val: any) => {
                    setValue('employeePurchaseName', val?.map((v: any) => v.name))
                  }}
                  
                />
              </Col>
              <Col xs={12} md={12}>
                <AsyncSelectBox
                  control={control}
                  name='productId'
                  label={t('Product')}
                  labelSize={'label-medium'}
                  defaultOptions={optionProduct}
                  loadOptions={(a:any, cb:any) => loadOptionProduct(a, cb, dataItem, t, getProductPagingApi)}
                  placeholder=''
                  isMulti
                  isClearable
                  callback={(val: any) => {
                    setValue('productName', val?.map((v: any) => v.name))
                    setValue('productCode', val?.map((v: any) => v.code))
                  }}
                  
                />
              </Col>
            </Row> : <div className='box form-box__border mb-2'>
              <Row className='gy-1'>
                <Col xs={12} md={12}>
                  <RowView label={t('ReportName')} labelSize='label-medium' data={dataItem?.name} />
                </Col>
                <Col xs={12} md={6}>
                  <RowView label={t('Start date')} labelSize='label-medium' type='date' data={dataItem?.fromDate} />
                </Col>
                <Col xs={12} md={6}>
                  <RowView label={t('End date')} labelSize='label-medium' type='date' data={dataItem?.toDate} />
                </Col>
                <Col xs={12} md={12}>
                  <RowView label={t('Vendor')} labelSize='label-medium' type='string-multi' stringSplit=';' data={dataItem?.vendorName} />
                </Col>
                <Col xs={12} md={12}>
                  <RowView label={t('EmployeePurchase')} labelSize='label-medium' type='string-multi' stringSplit=';' data={dataItem?.categoryRootName} />
                </Col>
                <Col xs={12} md={12}>
                  <RowView label={t('CategoryProduct')} labelSize='label-medium' type='string-multi' stringSplit=';' data={dataItem?.employeePurchaseName} />
                </Col>
                <Col xs={12} md={12}>
                  <RowView label={t('Product')} labelSize='label-medium' type='string-multi' stringSplit=';' data={dataItem?.productName} />
                </Col>
              </Row>
            </div>}
          </ModalBody>
        </Scrollbars>
        <div
          className='d-flex justify-content-end p-1'
          style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
        >
          {typeModal !== 'View' ? renderFooterButtons() : <ModalFooterView
            createdDate={dataItem?.createdDate}
            updatedDate={dataItem?.updatedDate}
            createdByName={dataItem?.createdByName}
            updatedByName={dataItem?.updatedByName}
            handleModal={handleCancel}
          />}
        </div>
      </Form>
    </Modal>
  )
}

export default ModalComponent