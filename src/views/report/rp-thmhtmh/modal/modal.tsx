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
import { IContext, RpThmhtmhContext } from '../useContext'
import DatePickerInput from '@components/datepicker'
import { IReport } from '@src/domain/models/IReport'
import { AsyncSelectBox } from '@components/select'
import { useReport } from '../../hooks'
import { TextInput } from '@components/input'
import RowView from '@src/utility/component/RowView'
import ModalFooterView from '@components/modal-footer-view'
import { useProduct } from '@src/redux/pim/hook/product'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { connectString } from '@src/utility/context/map-object'
import { getProductData } from '../../component/getData'
import { loadOptionProduct } from '../../component/loadOptionData'
import { handleModalOpened, onSubmit } from '../../component'

import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'

const ModalComponent = () => {
  const { t } = useTranslation()
  const { getProductPagingApi } = useProduct()
  const { addReportApi, editReportApi } = useReport()

  const [optionProduct, setOptionProduct] = useState<any[]>([])

  // ** Props
  const {
    openModal, handleOpenModal, dataItem, setDataItem, typeModal, windowSize, defaultValues
  } = useContext<IContext>(RpThmhtmhContext)

  const formSchema = yup.object().shape({
    name: yup.string().required(connectString(t, ['requestEnter', 'ReportName']))
  })

  const {
    control,
    setValue,
    watch,
    reset,
    handleSubmit,
    clearErrors,
    setError,
    formState: { errors }
  } = useForm<IReport>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })

  useEffect(() => {
    if (openModal && typeModal !== 'View') {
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
        setValue('name', `Báo cáo tổng hợp mua hàng theo mặt hàng ${formattedDateStringFrom} - ${formattedDateStringTo}`)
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
                  required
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