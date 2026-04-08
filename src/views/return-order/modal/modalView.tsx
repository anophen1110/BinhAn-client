// ** React Imports
import { useContext, useState } from 'react'

import {
  Modal,
  ModalBody,
  Label,
  Row,
  Col,
  TabContent,
  TabPane
} from 'reactstrap'
import { TabComponent, TabItemDirective, TabItemsDirective } from "@syncfusion/ej2-react-navigations"
import { calculateExchange, formatDate, isObjEmpty, numericFormatted } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { IContext, ReturnContext } from '../useContext'
import ModalHeader from '@components/modal-header'
import RowView from '@src/utility/component/RowView'
import ModalFooterView from '@components/modal-footer-view'
import TabDetailView from '../components/tabDetailView'
import { IFDataReturnOrderProduct } from '@src/domain/models/IReturnOrderProduct'
import classNames from 'classnames'
import { IFileResponse } from '@src/domain/models/IFileResponse'
import { sumValue } from '@src/utility/hooks/sumValue'
import { approvedStatusTemplate } from '@src/utility/Common'
import { useReturnOrder } from '../hooks'
import TabAttachFile from '@src/views/shared-modal/component/tabAttachFile'
import { userSubject } from '@src/configs/acl/ability'

const ModalViewComponent = () => {
  const { t } = useTranslation()
  const { editReturnOrderApi } = useReturnOrder()
  const {
    openModal,
    handleModal,
    dataSet,
    windowSize,
    setDataSet,
    typeModal
  } = useContext<IContext>(ReturnContext)
  const [activeTab, setActiveTab] = useState<number>(0)
  const [listFile, setListFile] = useState<IFileResponse[]>([])

  const dataItem = dataSet.modalView
  const totalAmountNoTax = sumValue(dataItem?.details, 'amountNoTax', 0)
  const totalAmountTax = sumValue(dataItem?.details, 'amountTax', 0)

  //Tham chiếu (không lặp lại)
  const referenceData = dataSet.modalView?.details?.reduce((acc: any[], curr: IFDataReturnOrderProduct) => {
    if (!acc.find((item: any) => item.purchaseOrderId === curr.purchaseOrderId)) {
      acc.push(curr)
    }
    return acc
  }, [])

  const getExchange = (value?: any) => {
    return calculateExchange(value, dataItem?.calculation, dataItem?.exchangeRate)
  }
  
  const handleModalOpened = () => {
    if (!isObjEmpty(dataItem) && typeModal.modal.value === 'View') {
      setListFile(dataSet.modalView.files)
    }
  }
  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    setDataSet((o: any) => ({ ...o, modalView: {} }))
    setActiveTab(0)
    setListFile([])
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModal('modalView')
  }

  return (
    <Modal
      isOpen={openModal.modalView}
      toggle={handleCancel}
      className='modal-dialog-centered modal-xl modal-detail'
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop='static'
      keyboard={false}
    >
      <ModalHeader typeModal={'View'} handleModal={handleCancel} title='Return Order' />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMax={windowSize.innerHeight - 180}>
        <ModalBody>
          <section>
            <Row className="m-0">
              <Col lg={6} md={12} xs={12} className="mb-1 p-0">
                <div className="box form-box__border d-flex flex-column h-100">
                  <h5 className="m-0 form-box__border--title">{t('generalInformation')}</h5>
                  <Row className='m-0 gy-1 mb-2'>
                    <Col lg={12} md={12} xs={12}>
                      <RowView label={t('Vendor')} labelSize='label-medium' data={dataItem?.vendorName} />
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <RowView label={t('Address')} labelSize='label-medium' data={dataItem?.vendorAddress} />
                    </Col>
                    <Col lg={6} md={6} xs={12}>
                      <RowView label={t('Currency')} labelSize='label-medium' data={dataItem?.currencyCode} />
                    </Col>
                    <Col lg={6} md={6} xs={12}>
                      <RowView
                        label={t('exchangeRate')}
                        type='exchangeRate'
                        labelSize='label-medium'
                        data={dataItem?.exchangeRate}
                        operator={dataItem?.calculation}
                        originCurrency={'VND'}
                        exchangeCurrency={dataItem?.currencyCode}
                      />
                    </Col>
                    <Col lg={6} md={6} xs={12}>
                      <RowView label={t('warehouse')} labelSize='label-medium' data={dataItem?.warehouseName} />
                    </Col>
                    <Col lg={6} md={6} xs={12}>
                      <RowView label={t('Return employee')} labelSize='label-medium' data={dataItem?.employee} />
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <div
                        className='form-row-inline d-flex label-medium align-items-center'>
                        <Label className="form-label" style={{ marginTop: 0 }} >{t('Reference')}</Label>
                        <div className='text-primary form-input-content'>
                          {
                            referenceData?.map((a: any, i: number) => {
                              return (
                                <span key={i} className='cursor-pointer'>
                                  <u onClick={() => window.open('/purchase-order', a.purchaseOrderId)}>
                                    {a.purchaseOrderCode}
                                  </u>
                                  {i < referenceData?.length - 1 && ', '}
                                </span>
                              )
                            })
                          }
                        </div>
                      </div>
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <RowView label={t('Note')} labelSize='label-medium' data={dataItem?.note} />
                    </Col>
                  </Row>
                </div>
              </Col>
              <Col lg={3} md={12} xs={12} className="mb-1 p-0">
                <div className="box form-box__border border-start-0 d-flex flex-column h-100">
                  <Row className='m-0 gy-1'>
                    <Col lg={12} md={6} xs={12}>
                      <RowView label={t('returnOrderCode')} labelSize='label-medium' data={dataItem?.code} />
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <RowView label={t('ReturnDate')} labelSize='label-medium' data={formatDate(dataItem?.returnDate)} />
                    </Col>
                    <Col lg={12} md={12} xs={6}>
                      <div className='d-flex form-row-inline label-medium'>
                        <Label className='form-label'>{t('Status')}</Label>
                        <div className='form-input-content'>
                          {approvedStatusTemplate(dataItem)}
                        </div>
                      </div>
                    </Col>
                  </Row>
                </div>
              </Col>
              <Col lg={3} md={12} xs={12} className="mb-1 p-0">
                <div className="box form-box__border d-flex flex-column h-100 ms-1">
                  <Row className="m-0 gy-1">
                    <Col lg={12} md={12} xs={12} style={{ height: 30 }} className="">
                      <div className='d-flex form-row-inline label-large justify-content-between'>
                        <Label className='form-label text-primary fw-bold' style={{ fontSize: 13 }}>{t('amountNoTaxDes')}</Label>
                        <div className='me-2' style={{ height: 21 }}>
                          <span>{numericFormatted({value: totalAmountNoTax, type: 'overseaMoney', currency: dataItem?.currencyCode})}</span>
                        </div>
                      </div>
                    </Col>
                    <Col lg={12} md={12} xs={12} style={{ height: 30 }} className={classNames('', { 'd-none': dataSet.modalView?.currencyCode === 'VND' })}>
                      <div className='d-flex form-row-inline label-large justify-content-between'>
                        <Label className='form-label text-primary fw-bold' style={{ fontSize: 13 }}>{t('totalAmountNoTaxExchange')}</Label>
                        <div className='me-2' style={{ height: 21 }}>
                          <span>{numericFormatted({value: getExchange(totalAmountNoTax), type: 'exchangeMoney', currency: 'VND'})}</span>
                        </div>
                      </div>
                    </Col>
                    <Col lg={12} md={12} xs={12} style={{ height: 30 }} className="">
                      <div className='d-flex form-row-inline label-large justify-content-between'>
                        <Label className='form-label text-primary fw-bold' style={{ fontSize: 13 }}>{t('Total tax')}</Label>
                        <div className='me-2' style={{ height: 21 }}>
                          <span>{numericFormatted({value: totalAmountTax, type: 'overseaMoney', currency: dataItem?.currencyCode})}</span>
                        </div>
                      </div>
                    </Col>
                    <Col lg={12} md={12} xs={12} style={{ height: 30 }} className={classNames('', { 'd-none': dataSet.modalView?.currencyCode === 'VND' })}>
                      <div className='d-flex form-row-inline label-large justify-content-between'>
                        <Label className='form-label text-primary fw-bold' style={{ fontSize: 13 }}>{t('Total tax exchange')}</Label>
                        <div className='me-2' style={{ height: 21 }}>
                          <span>{numericFormatted({value: getExchange(totalAmountTax), type: 'exchangeMoney', currency: 'VND'})}</span>
                        </div>
                      </div>
                    </Col>
                    <hr style={{ borderTop: '1px dotted #CCC', margin: 0 }}></hr>
                    <Col lg={12} md={12} xs={12} style={{ height: 30 }} className="">
                      <div className='d-flex form-row-inline label-large justify-content-between'>
                        <Label className='form-label text-primary fw-bold' style={{ fontSize: 13 }}>{t('totalAmountTaxDes')}</Label>
                        <div className='me-2' style={{ height: 21 }}>
                          <span>{numericFormatted({value: totalAmountNoTax + totalAmountTax, type: 'overseaMoney', currency: dataItem?.currencyCode})}</span>
                        </div>
                      </div>
                    </Col>
                    <Col lg={12} md={12} xs={12} style={{ height: 30 }} className={classNames('', { 'd-none': dataSet.modalView?.currencyCode === 'VND' })}>
                      <div className='d-flex form-row-inline label-large justify-content-between'>
                        <Label className='form-label text-primary fw-bold' style={{ fontSize: 13 }}>{t('totalAmountTaxExchange')}</Label>
                        <div className='me-2' style={{ height: 21 }}>
                          <span>{numericFormatted({value: getExchange((totalAmountNoTax + totalAmountTax)), type: 'exchangeMoney', currency: 'VND'})}</span>
                        </div>
                      </div>
                    </Col>
                  </Row>
                </div>
              </Col>
            </Row>
          </section>
          <section>
            <TabComponent
              overflowMode='Popup'
              heightAdjustMode='Auto'
              className="m-0"
              animation={{ next: { effect: 'None' }, previous: { effect: 'None' } }}
              selected={(e) => {
                setActiveTab(e.selectedIndex)
              }}>
              <TabItemsDirective>
                <TabItemDirective headerText={t('Detail')} />
                <TabItemDirective headerText={t('File attached')} />
              </TabItemsDirective>
            </TabComponent>
            <div className="box form-box__border d-flex flex-column h-100">
              <TabContent activeTab={activeTab}>
                <TabPane tabId={0}>
                  <TabDetailView
                    windowSize={windowSize}
                    typeModal={typeModal}
                    dataItem={dataItem}
                  />
                </TabPane>
                <TabPane tabId={1}>
                  <TabAttachFile
                    id={dataSet.modalView.id}
                    typeModal={'View'}
                    listFile={listFile}
                    setListFile={setListFile}
                    userSubject={userSubject.VendorReturn}
                    editApi={editReturnOrderApi}
                  />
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
        <ModalFooterView
          createdDate={dataItem?.createdDate}
          updatedDate={dataItem?.updatedDate}
          createdByName={dataItem?.createdByName}
          updatedByName={dataItem?.updatedByName}
          handleModal={handleCancel}
        />
      </div>
    </Modal>
  )
}

export default ModalViewComponent