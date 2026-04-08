// ** React Imports
import { Dispatch, Fragment, SetStateAction, useEffect } from 'react'
import {
  Modal,
  ModalBody,
  Button,
  Row,
  Col,
  Label
} from 'reactstrap'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import ModalHeader from "@components/modal-header"
import RowView from '@src/utility/component/RowView'
import {  notificationSuccess } from '@components/notifications'
import {  numericFormatted } from '@src/utility/Utils'
import { removeDuplicateArray } from '@src/utility/hooks/removeDuplicateArray'
import { sumValue } from '@src/utility/hooks/sumValue'
import DatePickerInput from '@components/datepicker'
import { IFAdvanceRequest } from '@src/domain/models/IAdvanceRequest'
import { useForm } from 'react-hook-form'
import { NumberInput, NumberInputCustom } from '@components/input'
import { useAdvanceRequest } from '@src/views/advance-request/hooks'
import { messageBoxError, notificationError } from 'react-table-edit'
import { connectString } from '@src/utility/context/map-object'


interface IProp {
  openModal: boolean,
  handleModal: () => void,
  dataItem: any,
  setDataItem: Dispatch<SetStateAction<any>>
  windowSize: any
  optionCurrency: any
  totalAmountName: string
}
const ModalPayment = (prop: IProp) => {
  const { openModal, handleModal, dataItem, setDataItem, windowSize, totalAmountName } = prop
  const { t } = useTranslation()
  
  
  const { updateAmountPaymentAdvanceRequestApi } = useAdvanceRequest()

  const {
    control,
    setValue,
    handleSubmit,
    formState: { errors }
  } = useForm<IFAdvanceRequest>({
    mode: 'onChange'
  })

  useEffect(() => {
    if (openModal && dataItem.vendorId) {
      const amountRequest = sumValue(dataItem?.details, totalAmountName, 0)
      const amountPaid = dataItem?.amountPaid ?? 0
      console.log(dataItem)
      
      const amountRemaining = amountRequest - amountPaid
      const paymentDate = dataItem?.paymentDate ? dataItem.paymentDate : new Date()
      const newData = {
        ...dataItem,
        amountRequest,
        amountPaid,
        amountRemaining,
        paymentDate
      }

      setDataItem(newData)

      Object.entries(newData).forEach(([name, value]: any) => {
        if (name !== null) {
          setValue(name, value)
        }
      })
    }
  }, [openModal])

  const handleModalOpened = () => {
  }
  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    setDataItem({})
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModal()
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color='primary' onClick={handleSubmit(submit)} className='update-btn update-todo-item me-1'>
          {t('Save')}
        </Button>
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const submit = (data: any) => {
    const totalAmount = data.amountPaid 
    if (totalAmount <= 0) {
      messageBoxError(t, connectString(t, ['PaymentAmount', 'must>', '0']))
      return
    }

    if (totalAmount > dataItem.amountRequest) {
      messageBoxError(t, connectString(t, ['PaymentAmount', 'must<=', 'requestAmount']))
      return
    }
    const obj = {...data, amountPaidQd: data.amountPaid * data.exchangeRate, paymentStatus: totalAmount === dataItem.amountRequest ? 2 : 1}
    
    updateAmountPaymentAdvanceRequestApi(obj)
      .unwrap()
      .then((rs: any) => {
        if (rs.errors.length === 0) {
          handleCancel()
          notificationSuccess(t('Successful'))
        } else {
          notificationError(t('getDataError'))
        }
        // }
      }).catch((err: any) => {
        console.log(err)
        notificationError(t('getDataError'))
      })
  }

  const isPurchaseDiscount = window.location.pathname === '/purchase-discount'
  const isReturnOrder = window.location.pathname === '/return-order'
  const listTotal = {
    list: [
      // { value: 'amountTotal', label: 'totalAmount' },
      { value: 'amountRequest', label: isReturnOrder ? 'ReturnAmount' : isPurchaseDiscount ? 'DiscountAmount' : 'requestAmount' },
      { value: 'amountPaid', label: 'totalAmountPaid' },
      { value: 'amountRemaining', label: 'Remaining' }
    ],
    indexBorder: [2]
  }

  return (
    <Modal
      isOpen={openModal}
      toggle={handleCancel}
      contentClassName='p-0'
      className='modal-dialog-centered modal-xl modal-detail'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop={'static'}
      keyboard={false}
    >
      <ModalHeader typeModal={'Edit'} handleModal={handleCancel} title='Payment updates' />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMax={windowSize.innerHeight - 180}>
        <ModalBody>
          <div className="box form-box__border d-flex flex-column p-1 pt-0 b-0 h-100">
            <Row className='m-0'>
              <Col lg={6} md={6} xs={12} className='ps-0 ps-0 mt-1'>
                <div className="box form-box__border d-flex flex-column p-0 h-100 pb-1 ms-1">
                  <Row className="m-0 gy-1">
                    <Col xs={12}>
                      <RowView label={t('prNumber')} labelSize='label-medium' data={dataItem?.code} />
                    </Col>
                    <Col xs={12}>
                      <RowView label={t('Vendor')} labelSize='label-medium' data={dataItem?.vendorName} />
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <div
                        className='form-row-inline d-flex label-medium align-items-center'>
                        <Label className="form-label" style={{ marginTop: 0 }} >{t('Reference')}</Label>
                        <div className='text-primary form-input-content'>
                          {
                            removeDuplicateArray((dataItem?.details ?? []).map((a:any) => ({purchaseOrderCode: a.purchaseOrderCode, purchaseOrderId: a.purchaseOrderId})))?.map((a: any, i: number) => {
                              return (
                                <span key={i} className='cursor-pointer me-50'>
                                  <u onClick={() => window.open('/purchase-order', a.purchaseOrderId)}>
                                    {a.purchaseOrderCode}
                                  </u>
                                </span>
                              )
                            })
                          }
                        </div>
                      </div>
                    </Col>
                    <Col lg={6} md={12} xs={12}>
                      <DatePickerInput
                        control={control}
                        name='paymentDate'
                        label={t('datePayment')}
                        labelSize='label-medium'
                        required={true}
                        errors={errors.paymentDate}
                      />
                    </Col>
                    <Col lg={6} md={12} xs={12}>
                      <NumberInput
                        control={control}
                        name='amountPaid'
                        label={t('PaymentAmount')}
                        required={true}
                        labelSize="label-medium"
                      />
                    </Col>
                  </Row>
                </div>
              </Col>
              <Col lg={6} md={6} xs={12} className='pe-0 ps-0 mt-1'>
                <div className="box form-box__border d-flex flex-column p-0 h-100 pb-1 ms-1">
                  <Row className="m-0">
                    {
                      listTotal.list?.map((a: any, i: number) => {
                        const is = listTotal.indexBorder.includes(i + 1)
                        return <Col key={i} lg={12} md={12} xs={12} className={`p-0`}>
                          <div style={{
                            borderBottomWidth: is ? '2px' : '1px',
                            borderBottomStyle: is ? 'solid' : 'dotted'
                          }} className={`bb-1 pt-75 pb-75 d-flex justify-content-between align-items-center ${is ? 'ps-1 pe-1' : 'ms-1 me-1'}`}>
                            <span className='text-primary fw-bold' style={{ fontSize: 13 }}>{t(a.label)}</span>
                            <span>{numericFormatted({ value: dataItem?.[a.value], currency: dataItem?.currencyCode, type: 'overseaMoney' })}</span>
                          </div>
                        </Col>
                      })
                    }
                  </Row>
                </div>
              </Col>
            </Row>
          </div>
        </ModalBody>
      </Scrollbars>
      <div
        className='d-flex justify-content-end p-1'
        style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
      >
        {renderFooterButtons()}
      </div>
    </Modal>
  )
}

export default ModalPayment