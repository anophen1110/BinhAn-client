// ** React Imports
import { useContext, useState } from 'react'
import {
  Label,
  Modal,
  ModalBody,
  Row,
  Col,
  TabContent,
  TabPane
} from 'reactstrap'
import { TabComponent, TabItemDirective, TabItemsDirective } from "@syncfusion/ej2-react-navigations"
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { IContext, PurchaseRequestContext } from '../useContext'
import ModalHeader from "@components/modal-header"
import RowView from '@src/utility/component/RowView'
import moment from 'moment'
import TabDetailView from '../components/tabDetailView'
import ModalFooterView from "@components/modal-footer-view"
import { calculateExchange, isObjEmpty, numericFormatted } from '@src/utility/Utils'
import classNames from 'classnames'
import { IFileResponse } from '@src/domain/models/IFileResponse'
import { sumValue } from '@src/utility/hooks/sumValue'
import { usePurchaseRequest } from '../hooks'
import TabAttachFile from '@src/views/shared-modal/component/tabAttachFile'
import { userSubject } from '@src/configs/acl/ability'
import { getOption } from '@src/utility/stores/getOption'

const ModalView = () => {
  const { t } = useTranslation()
  const { editPurchaseRequestApi } = usePurchaseRequest()
  // ** Props
  const {
    openModalViewPR,
    handleModalViewPR,
    dataItemPR,
    windowSize,
    setDataTableDetailPR,
    setDataItemPR
  } = useContext<IContext>(PurchaseRequestContext)

  const optionApprovedStatus = getOption({name: 'TRANG_THAI_DUYET'})
  // const { getListExchangeRateToApi } = useExchangeRate()
  // const [calculation, setcalculation] = useState<any>(null)
  const [activeTab, setActiveTab] = useState<number>(0)
  const [listFile, setListFile] = useState<IFileResponse[]>([])

  const totalAmount = sumValue(dataItemPR.purchaseRequestDetail, 'amount', 0)

  const handleModalClosed = () => {
    setDataTableDetailPR([])
    setDataItemPR({})
    setActiveTab(0)
    setListFile([])
  }

  // ** Renders Footer Buttons
  const handleModalOpened = () => {
    if (!isObjEmpty(dataItemPR)) {
      setDataTableDetailPR([...dataItemPR.purchaseRequestDetail])
      setListFile(dataItemPR.files)
    }
  }

  const getExchange = (value?: any) => {
    return calculateExchange(value, dataItemPR?.calculation, dataItemPR?.exchangeRate)
  }

  return (
    <Modal
      isOpen={openModalViewPR}
      toggle={handleModalViewPR}
      className='modal-dialog-centered modal-xl modal-detail'
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop={'static'}
      keyboard={false}
    >
      <ModalHeader typeModal={'View'} handleModal={handleModalViewPR} title='Purchase request' />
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
                      <RowView
                        label={t('RequestPurpose')}
                        labelSize='label-medium'
                        data={dataItemPR.proposal}
                      />
                    </Col>
                    <Col lg={6} md={12} xs={12}>
                      <RowView
                        label={t('requestEmployee')}
                        labelSize='label-medium'
                        data={dataItemPR.requestByName}
                      />
                    </Col>
                    <Col lg={6} md={12} xs={12}>
                      <RowView
                        label={t('personInCharge')}
                        labelSize='label-medium'
                        data={dataItemPR.employee}
                      />
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <RowView
                        label={t('requestType')}
                        labelSize='label-medium'
                        data={dataItemPR.purchaseType}
                      />
                    </Col>
                    <Col lg={6} md={6} xs={12}>
                      <RowView
                        label={t('Currency')}
                        labelSize='label-medium'
                        data={dataItemPR?.currencyCode} />
                    </Col>
                    <Col lg={6} md={6} xs={12}>
                      <RowView
                        label={t('exchangeRate')}
                        type='exchangeRate'
                        labelSize='label-medium'
                        data={dataItemPR?.exchangeRate}
                        operator={dataItemPR?.calculation}
                        originCurrency={'VND'}
                        exchangeCurrency={dataItemPR?.currencyCode}
                      />
                    </Col>
                    {dataItemPR.status > 0 && <Col lg={12} md={12} xs={12}>
                      <RowView
                        label={t('approveComment')}
                        labelSize='label-medium'
                        data={dataItemPR.approveComment}
                      />
                    </Col>}
                    <Col lg={12} md={12} xs={12}>
                      <div
                        className='form-row-inline d-flex label-medium align-items-center'>
                        <Label className="form-label" style={{ marginTop: 0 }} >{t('Reference')}</Label>
                        <div className='text-primary form-input-content text-nowrap' style={{ textOverflow: 'ellipsis', overflow: 'hidden' }}>
                          {
                            dataItemPR?.purchaseRequestMappingOrder?.map((a: any, i: number) => {
                              return (
                                <span key={i} className='cursor-pointer'>
                                  <u onClick={() => window.open('/purchase-order', a.purchaseOrderId)}>
                                    {a.purchaseOrderCode}
                                  </u>
                                  {i < dataItemPR?.purchaseRequestMappingOrder?.length - 1 ? ', ' : ''}
                                </span>
                              )

                            })
                          }
                        </div>
                      </div>
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <RowView
                        label={t('Note')}
                        labelSize='label-medium'
                        data={dataItemPR.note}
                      />
                    </Col>
                  </Row>
                </div>
              </Col>
              <Col lg={3} md={12} xs={12} className="mb-1 p-0">
                <div className="box form-box__border border-start-0 d-flex flex-column h-100">
                  <Row className="m-0 gy-1">
                    <Col lg={12} md={12} xs={12}>
                      <RowView
                        label={t('requestNumber')}
                        labelSize='label-medium'
                        data={dataItemPR.code}
                      />
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <RowView
                        label={t('requestDate')}
                        labelSize='label-medium'
                        data={dataItemPR.requestDate ? moment(dataItemPR.requestDate).format('DD/MM/YYYY') : ""}
                      />
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <RowView
                        label={t('Status')}
                        labelSize='label-medium'
                        data={optionApprovedStatus.find((a: any) => a.value === dataItemPR.status)?.label}
                      />
                    </Col>
                  </Row>
                </div>
              </Col>

              <Col lg={3} md={12} xs={12} className="mb-1 p-0">
                <div className="box form-box__border d-flex flex-column h-100 ms-1">
                  <Row className="m-0 gy-1">
                    <Col lg={12} md={12} xs={12} style={{ height: 30 }}>
                      <div className='d-flex form-row-inline label-large justify-content-between'>
                        <Label className='form-label text-primary fw-bold' style={{ fontSize: 13 }}>{t('AmountExpected')}</Label>
                        <div className='me-2' style={{ height: 21 }}>
                          <span>{numericFormatted({value: totalAmount, type: 'overseaMoney', currency: dataItemPR?.currencyCode})}</span>
                        </div>
                      </div>
                    </Col>
                    <Col lg={12} md={12} xs={12} style={{ height: 30 }} className={classNames('', { 'd-none': dataItemPR?.currencyCode === 'VND' })}>
                      <div className='d-flex form-row-inline label-large justify-content-between'>
                        <Label className='form-label text-primary fw-bold' style={{ fontSize: 13 }}>{t('AmountExpectedExchange')}</Label>
                        <div className='me-2' style={{ height: 21 }}>
                          <span>{numericFormatted({value: getExchange(totalAmount), type: 'exchangeMoney', currency: 'VND'})}</span>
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
                  <TabDetailView />
                </TabPane>
                <TabPane tabId={1}>
                  <TabAttachFile
                    id={dataItemPR.id}
                    typeModal={'View'}
                    listFile={listFile}
                    setListFile={setListFile}
                    userSubject={userSubject.PurchaseRequest}
                    editApi={editPurchaseRequestApi}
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
          createdDate={dataItemPR.createdDate}
          updatedDate={dataItemPR.updatedDate}
          createdByName={dataItemPR.createdByName}
          updatedByName={dataItemPR.updatedByName}
          handleModal={handleModalViewPR}
          data={dataItemPR}
        />
      </div>
    </Modal>
  )
}

export default ModalView