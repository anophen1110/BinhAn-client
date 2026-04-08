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
import '@styles/react/libs/editor/editor.scss'
import { TabComponent, TabItemDirective, TabItemsDirective } from "@syncfusion/ej2-react-navigations"
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
//import moment from 'moment'
import ModalHeader from "@components/modal-header"
import {SalesStaffContext} from './useContext'
import ModalFooterView from '@components/modal-footer-view'
import RowView from '@src/utility/component/RowView'
import { statusTemplate } from "@src/utility/Common"
import AvatarUpload from '@components/avatar-upload'
import TabGroupEmployee from './modalGroup'
import { isObjEmpty, renderAddress } from '@src/utility/Utils'
import TabBank from './component/tabBank'
import TabContact from './component/tabContact'
import TabAddress from './component/tabAddress'

const ModalDetail = () => {
  // ** Props
  const { t } = useTranslation()
  const {
    typeModal,
    openModalDetail,
    handleModalDetail,
    windowSize,
    dataItem,
    setDataItem,
    dataTableDetail,
    setDataTableDetail
  } = useContext(SalesStaffContext)
  
  const [listAddress, setListAddress] = useState<any[]>([])
  const [listContact, setListContact] = useState<any[]>([])
  const [listBank, setListBank] = useState<any[]>([])

  const optionGender: any[] = [
    {
      value: 1,
      label: t("Male")
    },
    {
      value: 2,
      label: t("Female")
    }
  ]
  const [activeTab, setActiveTab] = useState<number>(0)

  const handleFormOpened = () => {
    if (!isObjEmpty(dataItem)) {
      setListAddress(dataItem.listAddress ?? [])
      setListContact(dataItem.listContact ?? [])
      setListBank(dataItem.listBank ?? [])
    }
  }

  const handleModalDetailClosed = () => {
    setDataItem([])
    setDataTableDetail([])
    setListAddress([])
    setListContact([])
    setListBank([])
    setActiveTab(0)
  }

  return (
    <Modal
      isOpen={openModalDetail}
      backdrop='static'
      toggle={handleModalDetail}
      className='modal-dialog-centered modal-lg-1 modal-detail'
      contentClassName='p-0'
      onOpened={handleFormOpened}
      onClosed={handleModalDetailClosed}
    >
      <ModalHeader handleModal={handleModalDetail} typeModal='View' title='EmployeePurchase' />
      <Scrollbars
        autoHide
        universal
        autoHeight
        // autoHeightMin={180}
        autoHeightMax={windowSize.innerHeight - 180}>
        <ModalBody>
          <div className='mb-1'>
            <AvatarUpload
              image={dataItem.image}
              isLabel={false}
              disabled={true}
              name='image'
              height={120}
              width={120}
              labelSize='label-medium'
            />
          </div>
          <section>
            <div className='box form-box__border mb-1'>
              <h5 className="m-0 form-box__border--title">{t('General information')}</h5>
              <Row className='gy-1 mb-1'>
                <Col lg={6} md={12} xs={12}>
                  <RowView label={t('Account')} labelSize='label-medium' data={dataItem?.accountName} />
                </Col>
                <Col lg={6} md={12} xs={12}>
                  <RowView label={t('Employee code')} labelSize='label-medium' data={dataItem?.code} />
                </Col>
                <Col lg={6} md={12} xs={12}>
                  <RowView label={t('Employee name')} labelSize='label-medium' data={dataItem?.name} />
                </Col>
                <Col lg={6} md={12} xs={12}>
                  <RowView label={t('Email')} labelSize='label-medium' data={dataItem?.email} />
                </Col>
                <Col lg={6} md={12} xs={12}>
                  <div className="d-flex form-row-inline label-medium">
                    <Label className="form-label">{t("birthday")}</Label>
                    <div className="form-input-content">
                      {`${dataItem?.day ? `${dataItem.day}/` : ''}${dataItem?.month ? `${dataItem.month}/` : ''}${dataItem?.year ?? ''}`}
                    </div>
                  </div>
                </Col>
                      
                <Col lg={6} md={12} xs={12}>
                  <RowView label={t('taxCode')} labelSize='label-medium' data={dataItem?.taxCode} />
                </Col>
                <Col lg={6} md={12} xs={12}>
                  <RowView label={t('Phone number')} labelSize='label-medium' data={dataItem?.phone} />
                </Col>
                <Col lg={6} md={12} xs={12}>
                  <div className='d-flex form-row-inline label-medium'>
                    <Label className='form-label'>{t('Gender')}</Label>
                    <div className='form-input-content'>
                      {optionGender.find((a:any) => a.value === dataItem?.gender)?.label ?? ''}
                    </div>
                  </div>
                </Col>                    
                <Col lg={12} md={12} xs={12}>
                  <div className="d-flex form-row-inline label-medium">
                    <Label className="form-label">{t("Address")}</Label>
                    <div className="form-input-content">
                      {renderAddress([dataItem.address, dataItem.ward, dataItem.district, dataItem.province, dataItem.country])}
                    </div>
                  </div>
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
                  <RowView label={t('Description')} labelSize='label-medium' data={dataItem?.description} />
                </Col>
              </Row>
            </div>

          </section>
          <TabComponent
            overflowMode='Scrollable'
            heightAdjustMode='Auto'
            className="m-0"
            animation={{ next: { effect: 'None' }, previous: { effect: 'None' } }}
            selected={(e) => {
              setActiveTab(e.selectedIndex)
            }}>
            <TabItemsDirective>
              <TabItemDirective headerText={t("addressInformation")} />
              <TabItemDirective headerText={t("contactInfo")} />
              <TabItemDirective headerText={t("AccountBank")} />
              <TabItemDirective headerText={t("groupPurchase")} />
            </TabItemsDirective>
          </TabComponent>   
          <div className="box form-box__border d-flex flex-column h-100">
            <TabContent activeTab={activeTab}>
              <TabPane tabId={0}>
                <TabAddress
                  windowSize={windowSize}
                  typeModal={typeModal}
                  listAddress={listAddress}
                  watch={undefined}
                  getValues={undefined}
                  setValue={undefined}
                  setDataSidebar={undefined}
                  setTypeSidebar={undefined}
                />
              </TabPane>
              <TabPane tabId={1}>
                <TabContact
                  windowSize={windowSize}
                  typeModal={typeModal}
                  listContact={listContact}
                  watch={undefined}
                  getValues={undefined}
                  setValue={undefined}
                  setDataSidebar={undefined}
                  setTypeSidebar={undefined}
                />                   
              </TabPane>
              <TabPane tabId={2}>
                <TabBank
                  windowSize={windowSize}
                  typeModal={typeModal}
                  listBank={listBank}
                  watch={undefined}
                  getValues={undefined}
                  setValue={undefined}
                  setDataSidebar={undefined}
                  setTypeSidebar={undefined}
                />
              </TabPane>
              <TabPane tabId={3}>
                <TabGroupEmployee
                  windowSize={windowSize}
                  typeModal={typeModal}
                  dataTableDetail={dataTableDetail}
                />
              </TabPane>
            </TabContent>
          </div>  
        </ModalBody>
      </Scrollbars>
      <div
        className="d-flex justify-content-end p-1"
        style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}
      >
        <ModalFooterView
          createdDate={dataItem.createdDate}
          updatedDate={dataItem.updatedDate}
          createdByName={dataItem.createdByName}
          updatedByName={dataItem.updatedByName}
          handleModal={handleModalDetail}
        />       
      </div>
    </Modal>
  )
}

export default ModalDetail
