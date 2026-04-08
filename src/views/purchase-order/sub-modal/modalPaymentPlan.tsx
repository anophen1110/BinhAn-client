import { Fragment, useState } from 'react'
import { Modal, ModalBody, Button, Row, Col } from 'reactstrap'
import { convertToLocalDate, typeDecimal } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { notificationSuccess, notificationError } from '@components/notifications'
import ModalHeader from '@components/modal-header'

import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { usePurchaseOrder } from '../hooks'
import RowView from '@src/utility/component/RowView'
import TabPaymentPlan from '../components/tabPaymentPlan'
import { IPaymentPlan } from '@src/domain/models/IPaymentPlan'
import { useForm } from 'react-hook-form'
import { IFDataPurchaseOrder } from '@src/domain/models/IPurchaseOrder'
import { userSubject } from '@src/configs/acl/ability'

interface IP {
  openModalPO: any
  data: any
  windowSize: any
  setData: any
  handleModalPO: any
  type: 'Edit' | 'View'
}
const ModalPaymentPlan = ({ openModalPO, data, windowSize, setData, handleModalPO, type }: IP) => {
  const { t } = useTranslation()
  const { editPurchaseOrderApi, checkInit } = usePurchaseOrder()
  const [dataPaymentPlan, setdataPaymentPlan] = useState<IPaymentPlan[]>([])

  const handleModalOpened = () => {
    Object.entries(data).forEach(
      ([name, value]: any) => {
        if (name === 'paymentPlan') {
          setValue('listPaymentPlan', value?.map((a: any) => ({ ...a, fieldId: a.id, rowId: a.id })))
        }
      }
    )
  }

  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    setData()
    setdataPaymentPlan([])
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModalPO()
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        {type === 'Edit' && <Button color='primary' disabled={checkInit === 1} onClick={onSubmit} className='update-btn update-todo-item me-1'>
          {t('Update')}
        </Button>}
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const onSubmit = () => {
    const obj: any = {
      id: data?.id,
      code: data?.code,
      typeAction: 'UpdatePaymentPlan',
      listPaymentPlan: dataPaymentPlan?.map((a: any) => ({
        ...a,
        date: convertToLocalDate(a.date)
      }))
    }
    editPurchaseOrderApi(obj)
      .unwrap()
      .then((rs: any) => {
        if (isNullOrUndefined(rs.error) || rs.errors.length === 0) {
          handleCancel()
          notificationSuccess(t('editSuccess'))
        } else {
          notificationError(t('editFailed'))
        }
      })
  }
  const {
    setValue, watch, getValues
  } = useForm<IFDataPurchaseOrder>({ mode: 'onChange' })
  return (
    <div>
      <Modal
        isOpen={openModalPO}
        toggle={handleCancel}
        className='modal-dialog-centered modal-xl modal-tabs modal-detail'
        contentClassName='p-0'
        onOpened={handleModalOpened}
        onClosed={handleModalClosed}
        backdrop='static'
        keyboard={false}
      >
        <ModalHeader typeModal={type} handleModal={handleCancel} title='Payment plan' stageId={`${userSubject.PurchaseOrder}_${"PaymentPlan"}`} />
        <Scrollbars
          autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody className='p-1'>
            <div className="box form-box__border d-flex flex-column p-1 pt-0 b-0 h-100">
              <Row className='m-0 gy-50'>
                <Col lg={6} md={6} xs={12}>
                  <RowView label={t('Purchase order')} labelSize='label-medium' data={data?.code} />
                </Col>
                <Col lg={4} md={4} xs={12}>
                  <RowView label={t('Vendor')} labelSize='label-medium' data={data?.vendorName} />
                </Col>
                <Col lg={4} md={4} xs={12}>
                  <RowView label={t('OrderValue')} type='number' decimal={typeDecimal('overseaMoney')} labelSize='label-medium' data={data?.totalAmount} />
                </Col>
                <Col lg={4} md={4} xs={12}>
                  <RowView label={t('Paid')} type='number' decimal={typeDecimal('overseaMoney')} labelSize='label-medium' data={data?.totalAmountPaid} />
                </Col>
                <Col lg={4} md={4} xs={12}>
                  <RowView label={t('Remaining')} type='number' decimal={typeDecimal('overseaMoney')} labelSize='label-medium' data={data?.remainingAmount} />
                </Col>
                <Col xs={12} className='pe-0 ps-0 mt-1'>
                  <TabPaymentPlan getValues={getValues} setValue={setValue} typeModalPO={type} watch={watch} />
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
      </Modal >
    </div>
  )
}

export default ModalPaymentPlan