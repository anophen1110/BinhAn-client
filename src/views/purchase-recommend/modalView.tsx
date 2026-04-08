// ** React Imports
import { useContext, useState } from 'react'
import {
  Modal, ModalBody, Row, Col, TabContent, TabPane, Label 
} from 'reactstrap'
import { TabComponent, TabItemDirective, TabItemsDirective } from "@syncfusion/ej2-react-navigations"
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { IContext, PurchaserecommendContext } from './useContext'
import ModalHeader from "@components/modal-header"
import RowView from '@src/utility/component/RowView'
import TabOrderDetailView from './components/tabOrderDetailView'
import ModalFooterView from '@components/modal-footer-view'
import { IFileResponse } from '@src/domain/models/IFileResponse'
import { isObjEmpty } from '@src/utility/Utils'
import { statusTemplate } from '@src/utility/Common'
import TabAttachFile from '@src/views/shared-modal/component/tabAttachFile'
import { userSubject } from '@src/configs/acl/ability'
import { usePurchaserecommend } from './hooks'
const ModalView = () => {
  const { t } = useTranslation()
  const { editPurchaserecommendApi } = usePurchaserecommend()
  // ** Props
  const {
    openModalView,
    handleModalView,
    dataItem,
    windowSize,
    setDataItem,
    optionCurrency } = useContext<IContext>(PurchaserecommendContext)

  const [activeTab, setActiveTab] = useState<number>(0)
  const [listFile, setListFile] = useState<IFileResponse[]>([])
    
  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    setDataItem({})
    setActiveTab(0)
    setListFile([])
  }

  const handleModalOpened = () => {
    if (!isObjEmpty(dataItem)) {
      setListFile(dataItem.files)
    }
  }

  return (
    <Modal
      isOpen={openModalView}
      toggle={handleModalView}
      className='modal-xl modal-detail'
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop={'static'}
      keyboard={false}
    >
      <ModalHeader typeModal={'View'} handleModal={handleModalView} title='Price list' />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMax={windowSize.innerHeight - 180}>
        <ModalBody>
          <section>
            <Row className="m-0">
              <Col lg={6} md={12} xs={12} className="mb-1 p-0">
                <div className='box form-box__border d-flex flex-column h-100'>
                  <h5 className="m-0 form-box__border--title">{t('generalInformation')}</h5>
                  <Row className='gy-1 mb-2 m-0'>
                    <Col lg={12} md={12} xs={12}>
                      <RowView
                        label={t('priceListCode')}
                        labelSize='label-medium'
                        data={dataItem.code}
                      />
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <RowView
                        label={t('Vendor')}
                        labelSize='label-medium'
                        data={dataItem.vendorName}
                      />
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <div className='d-flex form-row-inline label-medium'>
                        <Label className='form-label'>{t('Status')}</Label>
                        <div className='form-input-content'>
                          {statusTemplate(dataItem)}
                        </div>
                      </div> 
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <RowView
                        label={t('Note')}
                        labelSize='label-medium'
                        data={dataItem.note}
                      />
                    </Col>
                  </Row>
                </div>
              </Col>
              <Col lg={6} md={12} xs={12} className="mb-1 p-0">
                <div className="box form-box__border border-start-0 d-flex flex-column h-100">
                  <Row className='m-0 gy-1'>
                    <Col lg={12} md={12} xs={12}>
                      <RowView
                        label={t('priceListName')}
                        labelSize='label-medium'
                        data={dataItem.name}
                      />
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <RowView
                        label={t('Currency')}
                        labelSize='label-medium'
                        data={optionCurrency.find((a: any) => a.value === dataItem.currencyCode)?.label ?? ''}
                      />
                    </Col>
                  </Row>
                </div>
              </Col>
            </Row>
          </section>
          <section>
            <Row className="m-0">
              <Col lg={6} md={12} xs={12} className="mb-1 p-0">
                <div className='box form-box__border d-flex flex-column h-100'>
                  <h5 className="m-0 form-box__border--title">{t('effect')}</h5>
                  <Row className='gy-1 mb-1'>
                    <Col lg={6} md={12} xs={12}>
                      <RowView
                        label={t('startDate')}
                        type='datetime'
                        labelSize='label-medium'
                        data={dataItem.startDate}
                      />
                    </Col>
                  </Row>
                </div>
              </Col>
              <Col lg={6} md={12} xs={12} className="mb-1 p-0">
                <div className="box form-box__border border-start-0 d-flex flex-column h-100">
                  <Row className='m-0'>
                    <Col lg={6} md={12} xs={12}>
                      <RowView
                        label={t('endDate')}
                        type='datetime'
                        labelSize='label-medium'
                        data={dataItem.endDate}
                      />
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
                  <TabOrderDetailView />
                </TabPane>
                <TabPane tabId={1}>
                  <TabAttachFile
                    id={dataItem?.id}
                    typeModal={'View'}
                    listFile={listFile}
                    setListFile={setListFile}
                    editApi={editPurchaserecommendApi}
                    userSubject={userSubject.PurchaseRecommend}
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
          createdDate={dataItem.createdDate}
          updatedDate={dataItem.updatedDate}
          createdByName={dataItem.createdByName}
          updatedByName={dataItem.updatedByName}
          handleModal={handleModalView}
        />
      </div>
    </Modal>
  )
}

export default ModalView