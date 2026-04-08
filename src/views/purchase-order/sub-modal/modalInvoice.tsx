import { Fragment, useContext, useState } from 'react'
import { Modal, ModalBody, Button, Row, Col } from 'reactstrap'
import { convertToLocalDate, isObjEmpty } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { notificationSuccess, notificationError } from '@components/notifications'
import ModalHeader from '@components/modal-header'

import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { usePurchaseOrder } from '../hooks'
import { IFDataPOInvoice } from '@src/domain/models/IPOInvoice'
import { IContext, PurchaseOrderContext } from '../useContext'
import TabInvoice from '../components/tabInvoiceInfo'
import RowView from '@src/utility/component/RowView'
import { userSubject } from '@src/configs/acl/ability'

const ModalInvoice = () => {
  const { t } = useTranslation()
  const { editRangeInvoiceApi, checkInit } = usePurchaseOrder()
  // const navigate = useNavigate()

  const { openModalPO, dataSetPO, windowSize, setDataSetPO, handleModalPO
  } = useContext<IContext>(PurchaseOrderContext)
  const [dataInvoice, setDataInvoice] = useState<IFDataPOInvoice[]>([])

  const handleModalOpened = () => {
    if (!isObjEmpty(dataSetPO.modalInvoice)) {
      setDataInvoice(dataSetPO.modalInvoice.invoices?.map((a: any) => ({ ...a, fieldId: a.id, rowId: a.id })))
    }
  }

  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    setDataSetPO((old: any) => ({ ...old, modalInvoice: {} }))
    setDataInvoice([])
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModalPO('modalInvoice')
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color='primary' disabled={checkInit === 1} onClick={onSubmit} className='update-btn update-todo-item me-1'>
          {t('Update')}
        </Button>
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const onSubmit = () => {
    const obj = {
      id: dataSetPO?.modalInvoice?.id,
      code: dataSetPO?.modalInvoice?.code,
      ListOrderInvoice: dataInvoice?.map((a: any) => ({
        ...a,
        date: convertToLocalDate(a.date)
      }))
    }
    editRangeInvoiceApi(obj)
      .unwrap()
      .then((rs: any) => {
        if (isNullOrUndefined(rs.error) || rs.errors.length === 0) {
          handleCancel()
          notificationSuccess(t('editSuccess'))
        } else {
          notificationError(t('editFailure'))
        }
        // }
      })
  }

  return (
    <div>
      <Modal
        isOpen={openModalPO.modalInvoice}
        toggle={handleCancel}
        className='modal-dialog-centered modal-xl modal-tabs modal-detail'
        contentClassName='p-0'
        onOpened={handleModalOpened}
        onClosed={handleModalClosed}
        backdrop='static'
        keyboard={false}
      >
        <ModalHeader typeModal={'Edit'} handleModal={handleCancel} title='UpdateInvoice' stageId={`${userSubject.PurchaseOrder}_${"UpdateInvoice"}`} />
        <Scrollbars
          autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody className='p-1'>
            <div className="box form-box__border d-flex flex-column p-1 pt-0 b-0 h-100">
              <Row className='m-0'>
                <Col lg={6} md={6} xs={12}>
                  <RowView label={t('Purchase order')} labelSize='label-medium' data={dataSetPO.modalInvoice?.code} />
                </Col>
                <Col lg={6} md={6} xs={12}>
                  <RowView label={t('Vendor')} labelSize='label-medium' data={dataSetPO.modalInvoice?.vendorName} />
                </Col>
                <Col xs={12} className='pe-0 ps-0 mt-1'>
                  <TabInvoice
                    data={dataInvoice}
                    setData={setDataInvoice}
                  />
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

export default ModalInvoice