// ** React Imports
import { useContext, useState } from 'react'

// ** Third Party Components
import {
  Modal,
  ModalBody,
  Label, Row, Col,
  TabContent,
  TabPane
} from 'reactstrap'
import { TabComponent, TabItemDirective, TabItemsDirective } from "@syncfusion/ej2-react-navigations"

// ** Styles Imports
// import { isObjEmpty } from '@src/utility/Utils'
import { formatDateTime, isObjEmpty, numericFormatted } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { IContext, ImportWarehouseContext } from './useContext'
import ModalHeader from '@components/modal-header'
import RowView from '@src/utility/component/RowView'
import ModalFooterView from '@components/modal-footer-view'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import TabOrderDetailView from './components/tabDetailView'
import { IImportWarehouseDetail } from '@src/domain/models/IImportWarehouse'
import TabImportReceipt from './components/tabImportReceipt'
import { IFileResponse } from '@src/domain/models/IFileResponse'
import { receiptStatusTemplate } from './columns'
import { sumValue } from '@src/utility/hooks/sumValue'
import { approvedStatusTemplate } from '@src/utility/Common'
import TabAttachFile from '../shared-modal/component/tabAttachFile'
import { userSubject } from '@src/configs/acl/ability'
import { useImportWarehouse } from './hooks'
import { DynamicExtensionColumn } from '@esvndev/es-react-dynamic-column'

const ModalComponentView = () => {
  const { t } = useTranslation()
  const { editImportWarehouseApi } = useImportWarehouse()

  // ** Props
  const {
    openModalIW,
    handleModalIW,
    dataSetIW,
    typeModalIW,
    windowSize,
    setDataModalIW,
    setIsExistOrder,
    setDataSetIW
  } = useContext<IContext>(ImportWarehouseContext)

  const [activeTab, setActiveTab] = useState<number>(0)
  const [listFile, setListFile] = useState<IFileResponse[]>([])

  const totalOrderQuantity = sumValue(dataSetIW.modalView?.listDetail, 'quantityOrder', 0)
  const totalRequestQuantity = sumValue(dataSetIW.modalView?.listDetail, 'quantityRequest', 0)
  const totalImportedQuantity = sumValue(dataSetIW.modalView?.listDetail, 'quantityImported', 0)

  //Tham chiếu (không lặp lại)
  const referenceData = dataSetIW.modalView?.listDetail?.reduce((acc: any[], curr: IImportWarehouseDetail) => {
    if (!acc.find((item: any) => item.purchaseOrderId === curr.purchaseOrderId)) {
      acc.push(curr)
    }
    return acc
  }, [])

  const handleModalOpened = () => {
    const data = dataSetIW.modalView
    if (!isObjEmpty(data) && (typeModalIW.modal.value === 'View')) {
      const a = !(isNullOrUndefined(data.orderId) || data.orderId === '')
      setIsExistOrder(a)

      setTimeout(() => {
        if (data?.listDetail) {
          setDataModalIW((old: any) => ({ ...old, tableDetail: data?.listDetail }))
        }
      }, 200)
      setListFile(dataSetIW.modalView.files)
    }
  }

  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    setDataModalIW((old: any) => ({ ...old, tableDetail: [], delTableDetail: [], tableRelated: [], delTableRelated: [], tableInvoice: [], delTableInvoice: [], tablePayment: [], delTablePayment: [], tableAtt: [], delTableAtt: [] }))
    setDataSetIW((old: any) => ({ ...old, modalView: {} }))
    setActiveTab(0)
    setListFile([])
  }

  const handleCancel = () => {
    handleModalIW('modalView')
  }

  return (
    <Modal
      isOpen={openModalIW.modalView}
      toggle={handleCancel}
      className='modal-dialog-centered modal-xl modal-detail'
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop='static'
      keyboard={false}
    >
      <ModalHeader typeModal={typeModalIW.modal.value} handleModal={handleCancel} title='ImportWarehouseRequest' />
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
                        label={t('Vendor')}
                        labelSize='label-medium'
                        data={dataSetIW.modalView?.vendorName}
                      />
                    </Col>
                    <Col lg={6} md={12} xs={12}>
                      <RowView
                        label={t('requestEmployee')}
                        labelSize='label-medium'
                        data={dataSetIW.modalView?.employee}
                      />
                    </Col>

                    <Col lg={6} md={12} xs={12}>
                      <RowView
                        label={t('warehouse')}
                        labelSize='label-medium'
                        data={dataSetIW.modalView?.warehouseName}
                      />
                    </Col>
                    <Col lg={6} md={12} xs={12}>
                      <RowView
                        label={t('shippingMethod')}
                        labelSize='label-medium'
                        data={dataSetIW.modalView?.shippingMethodName}
                      />
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <div
                        className='form-row-inline d-flex label-medium align-items-center'>
                        <Label className="form-label" style={{ marginTop: 0 }} >{t('Reference')}</Label>
                        {/* <div className='text-primary form-input-content text-nowrap' style={{ textOverflow: 'ellipsis', overflow: 'hidden' }}> */}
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
                      <RowView
                        label={t('Reason import')}
                        labelSize='label-medium'
                        data={dataSetIW.modalView?.reason}
                      />
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <RowView
                        label={t('Note')}
                        labelSize='label-medium'
                        data={dataSetIW.modalView?.note}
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
                        data={dataSetIW.modalView?.code}
                      />
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <RowView
                        label={t('requestDate')}
                        labelSize='label-medium'
                        data={formatDateTime(dataSetIW.modalView?.requestDate)}
                      />
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <div className='d-flex form-row-inline label-medium'>
                        <Label className='form-label'>{t('Status')}</Label>
                        <div className='form-input-content'>
                          {approvedStatusTemplate(dataSetIW.modalView)}
                        </div>
                      </div>
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <div className='d-flex form-row-inline label-medium'>
                        <Label className='form-label'>{t('importWarehouseStatus')}</Label>
                        <div className='form-input-content'>
                          {receiptStatusTemplate(dataSetIW.modalView)}
                        </div>
                      </div>
                    </Col>
                  </Row>
                </div>
              </Col>

              <Col lg={3} md={12} xs={12} className="mb-1 p-0">
                <div className="box form-box__border d-flex flex-column h-100 ms-1">
                  <Row className="m-0 me-1 gy-1">
                    <Col lg={12} md={12} xs={12} style={{ height: 30 }} className="">
                      <div className='d-flex form-row-inline label-large justify-content-between'>
                        <Label className='form-label text-primary fw-bold' style={{ fontSize: 13 }}>{t('totalOrderQuantity')}</Label>
                        <div className='me-2' style={{ height: 21 }}>
                          <p>{numericFormatted({ value: totalOrderQuantity, type: 'overseaMoney' })}</p>
                        </div>
                      </div>
                    </Col>
                    <Col lg={12} md={12} xs={12} style={{ height: 30 }} className="">
                      <div className='d-flex form-row-inline label-large justify-content-between'>
                        <Label className='form-label text-primary fw-bold' style={{ fontSize: 13 }}>{t('totalRequestQuantity')}</Label>
                        <div className='me-2' style={{ height: 21 }}>
                          <p>{numericFormatted({ value: totalRequestQuantity, type: 'overseaMoney' })}</p>
                        </div>
                      </div>
                    </Col>
                    <Col lg={12} md={12} xs={12} style={{ height: 30 }} className="">
                      <div className='d-flex form-row-inline label-large justify-content-between'>
                        <Label className='form-label text-primary fw-bold' style={{ fontSize: 13 }}>{t('totalImportedQuantity')}</Label>
                        <div className='me-2' style={{ height: 21 }}>
                          <p>{numericFormatted({ value: totalImportedQuantity, type: 'overseaMoney' })}</p>
                        </div>
                      </div>
                    </Col>
                  </Row>
                </div>
              </Col>
            </Row>
          </section>
          <DynamicExtensionColumn
            stateId={userSubject.ImportWarehouse}
            dataItem={dataSetIW.modalView}
            // onDataChange={handleDynamicChange}
            windowSize={windowSize}
          />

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
                <TabItemDirective headerText={t('WarehouseReceipt')} />
                <TabItemDirective headerText={t('File attached')} />
              </TabItemsDirective>
            </TabComponent>
            <div className="box form-box__border d-flex flex-column h-100">
              <TabContent activeTab={activeTab}>
                <TabPane tabId={0}>
                  <TabOrderDetailView />
                </TabPane>
                <TabPane tabId={1}>
                  <TabImportReceipt />
                </TabPane>
                <TabPane tabId={2}>
                  <TabAttachFile
                    id={dataSetIW.modalView.id}
                    typeModal={'View'}
                    listFile={listFile}
                    setListFile={setListFile}
                    editApi={editImportWarehouseApi}
                    userSubject={userSubject.ImportWarehouse}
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
          createdDate={dataSetIW.modalView?.createdDate}
          updatedDate={dataSetIW.modalView?.updatedDate}
          createdByName={dataSetIW.modalView?.createdByName}
          updatedByName={dataSetIW.modalView?.updatedByName}
          handleModal={handleCancel}
        />
      </div>
    </Modal>
  )
}

export default ModalComponentView