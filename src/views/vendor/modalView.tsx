// ** React Imports
import { Fragment, useContext, useState } from 'react'

import { Modal, ModalBody, Input, Label, Row, Col, TabContent, TabPane } from 'reactstrap'

// ** Styles Imports
// import { isObjEmpty } from '@src/utility/Utils'
import { isObjEmpty } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { IContext, VendorContext } from './useContext'
import { X, Info } from "becoxy-icons"

import { ISelectDefault } from '@src/domain/models'
import TabAddressInfo from './components/tabAddressInfo'
import TabContact from './components/tabContact'
import RowView from '@src/utility/component/RowView'
import ModalFooterView from '@components/modal-footer-view'
import AvatarViewComponent from '@components/avatar-commponent-view'
import TabBank from './components/tabBank'
import { Link } from 'react-router-dom'
import { TabComponent, TabItemDirective, TabItemsDirective } from '@syncfusion/ej2-react-navigations'
import { getOption } from '@src/utility/stores/getOption'

const ModalViewComponent = () => {
  const { t } = useTranslation()
  // ** Props
  const {
    openModal, handleModal, dataSet, setDataSet, windowSize, typeCustomer, setTypeCustomer
  } = useContext<IContext>(VendorContext)
  const listGender = getOption({ name: 'GIOI_TINH' })
  const optionStatusActive = getOption({ name: 'STATUS_USE' })
  const optionTypeScope = getOption({ name: 'LOAI_PHAM_VI' })

  // ** Function to run when modal open
  const handleModalOpened = () => {
    if (!isObjEmpty(dataSet.modalView)) {
      // Object.entries(dataSet.modalView).forEach(
      //   ([name, value]: any) => {
      //     if (name === 'listAddress') {
      //       setDataModal((old: any) => ({ ...old, tableAddress: value }))
      //     } else if (name === 'listContact') {
      //       setDataModal((old: any) => ({ ...old, tableContact: value }))
      //     } else if (name === 'listBank') {
      //       setDataModal((old: any) => ({ ...old, tableBank: value }))
      //     }
      //   }
      // )
      const _street = dataSet.modalView.address ? `${dataSet.modalView.address}` : ''
      const wardName = dataSet.modalView.ward ? _street !== '' ? `${_street}, ${dataSet.modalView.ward}` : `${dataSet.modalView.ward}` : _street
      const districtName = dataSet.modalView.district ? wardName !== '' ? `${wardName}, ${dataSet.modalView.district}` : `${dataSet.modalView.district}` : wardName
      const provinceName = dataSet.modalView.province ? districtName !== '' ? `${districtName}, ${dataSet.modalView.district}` : `${dataSet.modalView.province}` : districtName
      const countryName = dataSet.modalView.country ? provinceName !== '' ? `${provinceName}, ${dataSet.modalView.country}` : `${dataSet.modalView.country}` : provinceName
      dataSet.modalView.addressFull = countryName !== '' ? countryName : provinceName !== '' ? provinceName : districtName !== '' ? districtName : wardName !== '' ? wardName : _street
      dataSet.modalView.birthday = new Date(dataSet.modalView.year, dataSet.modalView.month - 1, dataSet.modalView.day)
      setTypeCustomer(dataSet.modalView?.type)
    }
  }
  // ** Function to run when modal closes
  const handleModalClosed = () => {
    setDataSet((old: any) => ({ ...old, modalView: {} }))
    setTypeCustomer(0)
    setActiveTab(0)
  }

  const renderhearder = () => {
    return (
      <Fragment>
        <div className='modal-header d-flex align-items-center justify-content-between mb-1'>
          <div className='d-flex align-items-center'>
            <h5 className='modal-title'>
              <Info fontSize={17} className='me-1' /> {t('Vendor')}</h5>
            <div className='d-flex ms-1'>
              <div className='form-check me-1'>
                <Input
                  value={0}
                  defaultChecked={typeCustomer === 0}
                  id='personal'
                  type='radio'
                  disabled={true}
                />
                <Label className='form-check-label' for='personal'>
                  {t('individual')}
                </Label>
              </div>

              <div className='form-check me-1'>
                <Input
                  value={1}
                  defaultChecked={typeCustomer === 1}
                  id='business'
                  type='radio'
                  disabled={true}
                />
                <Label className='form-check-label' for='business'>
                  {t('enterprise')}
                </Label>
              </div>

              <div className='form-check'>
                <Input type='checkbox' id='isCustomer' checked={dataSet.modalView?.isCustomer} disabled={true} />
                <Label className='form-check-label' for='isCustomer'>
                  {t('isCustomer')}
                </Label>
              </div>
            </div>
          </div>
          <div className='todo-item-action d-flex align-items-center'>
            <X
              className='fw-normal mt-25 cursor-pointer'
              fontSize={20}
              onClick={handleCancel}
            />
          </div>
        </div>
      </Fragment>
    )
  }
  // ** Function to click close button
  const handleCancel = () => {
    handleModal('modalView')
  }
  const [activeTab, setActiveTab] = useState<number>(0)

  return (
    <Modal
      isOpen={openModal.modalView}
      toggle={handleCancel}
      className='modal-dialog-centered modal-xl modal-detail'
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
    >

      {renderhearder()}
      {/* <ModalHeader typeModal={'View'} handleModal={handleCancel} title='Vendor' /> */}
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMax={windowSize.innerHeight - 180}>
        <ModalBody>

          <section className='mb-1'>
            <Col lg={6} md={12} xs={12}>

            </Col>
          </section>

          <div className='box form-box__border mb-2'>
            <h5 className="m-0 form-box__border--title">{t('vendorInformation')}</h5>
            <Row className='gy-1 mb-1'>
              <Col lg={4} md={4} xs={12}>
                <div className='d-flex'>
                  <AvatarViewComponent
                    // name='image'
                    height={100}
                    width={100}
                    labelSize='label-medium'
                    image={dataSet.modalView?.image}
                  />
                </div>
              </Col>
              <Col lg={8} md={8} xs={12}>
                <Row className='gy-1'>
                  <Col xs={6}>
                    <RowView label={t('vendorCode')} labelSize='label-medium' data={dataSet.modalView?.code} />
                  </Col>
                  <Col xs={6}>
                    <RowView label={t('Short name')} labelSize='label-medium' data={dataSet.modalView?.shortName} />
                  </Col>
                  <Col xs={12}>
                    <RowView label={t('vendorName')} labelSize='label-medium' data={dataSet.modalView?.name} />
                  </Col>
                </Row>
              </Col>
              <Col lg={6} xs={12}>
                <Row className='gy-50'>
                  <Col xs={12}>
                    <RowView label={t('Scope')} labelSize='label-medium' data={optionTypeScope.find((a: any) => a.value === dataSet.modalView?.scope)?.label ?? ''} />
                  </Col>
                  <Col xs={12}>
                    <RowView label={t('Address')} labelSize='label-medium' data={dataSet.modalView?.addressFull} />
                  </Col>
                  <Col xs={12}>
                    <RowView label={t('Phone number')} labelSize='label-medium' data={dataSet.modalView?.phone} />
                  </Col>

                  <Col xs={12}>
                    <RowView label={t('Email')} labelSize='label-medium' data={dataSet.modalView?.email} />
                  </Col>
                  <Col lg={12}>
                    <RowView label={t('zipCode')} labelSize='label-medium' data={dataSet.modalView?.zipCode} />
                  </Col>
                  {typeCustomer === 0 && <Col lg={12}>
                    <RowView label={t('taxCode')} labelSize='label-medium' data={dataSet.modalView?.taxCode} />
                  </Col>}
                  <Col xs={12}>
                    <RowView label={t('fax')} labelSize='label-medium' data={dataSet.modalView?.fax} />
                  </Col>
                  <Col lg={12} md={12} xs={12}>
                    <div
                      className='form-row-inline d-flex label-medium align-items-center'>
                      <Label className="form-label" style={{ marginTop: 0 }} >{t('Website')}</Label>
                      <div className='text-primary form-input-content text-break' style={{ textOverflow: 'ellipsis', overflow: 'hidden' }}>
                        <Link style={{ textDecoration: 'underline' }} to={dataSet.modalView?.website} target='_blank'>{dataSet.modalView?.website}</Link>
                      </div>
                    </div>
                  </Col>
                </Row>
              </Col>

              <Col lg={6} xs={12}>
                <Row className='gy-50'>

                  {typeCustomer === 1 && <Col lg={12}>
                    <RowView label={t('taxCode')} labelSize='label-medium' data={dataSet.modalView?.taxCode} />
                  </Col>}
                  {typeCustomer === 0 ? <Fragment>
                    <Col xs={12}>
                      <RowView label={t('Gender')} labelSize='label-medium' data={listGender.find((a: any) => a.value === dataSet.modalView?.gender)?.label} />
                    </Col>
                    <Col xs={12}>
                      <RowView type='date' label={t('birthday')} labelSize='label-medium' data={dataSet.modalView?.birthday} />
                    </Col>
                    <Col xs={12}>
                      <RowView label={t('idNumber')} labelSize='label-medium' data={dataSet.modalView?.idNumber} />
                    </Col>
                    <Col lg={12}>
                      <RowView type='date' label={t('issuanceDate')} labelSize='label-medium' data={dataSet.modalView?.dateOfIssuanceId} />
                    </Col>

                    <Col xs={12}>
                      <RowView label={t('issuancePlace')} labelSize='label-medium' data={dataSet.modalView?.placeOfIssuanceId} />
                    </Col>
                  </Fragment> : <Fragment>
                    <Col lg={12}>
                      <Col xs={12}>
                        <RowView type='date' label={t('establishedDate')} labelSize='label-medium' data={dataSet.modalView?.establishedDate} />
                      </Col>
                    </Col>

                    <Col xs={12}>
                      <RowView label={t('businessSector')} labelSize='label-medium' data={dataSet.modalView?.businessSector} />
                    </Col>

                    <Col lg={12}>
                      <RowView type='number' label={t('employeeSize')} labelSize='label-medium' data={dataSet.modalView?.companySize} />
                    </Col>

                    <Col xs={12}>
                      <RowView type='number' label={t('capitalSize')} labelSize='label-medium' data={dataSet.modalView?.capital} />
                    </Col>
                  </Fragment>}
                </Row>
              </Col>
            </Row>
          </div>
          <section>
            <TabComponent
              overflowMode='Popup'
              heightAdjustMode='Auto'
              className="mb-1"
              animation={{ next: { effect: 'None' }, previous: { effect: 'None' } }}
              selected={(e) => {
                setActiveTab(e.selectedIndex)
              }}>
              <TabItemsDirective>
                <TabItemDirective headerText={t('Address')} />
                <TabItemDirective headerText={t('contactInfo')} />
                <TabItemDirective headerText={t('AccountBank')} />
              </TabItemsDirective>
            </TabComponent>
            <div className="box form-box__border d-flex flex-column h-100" style={{ border: '0' }}>
              <TabContent activeTab={activeTab}>
                <TabPane tabId={0}>
                  <div className='mb-1'>
                    <div className='box form-box__border mb-2' style={{ padding: '15px' }}>
                      <h6 className="m-0 form-box__border--title">{t('Address')}</h6>
                      <TabAddressInfo />
                    </div>
                  </div>
                </TabPane>
                <TabPane tabId={1}>
                  <div className='mb-1'>
                    <div className='box form-box__border mb-2' style={{ padding: '15px' }}>
                      <h6 className="m-0 form-box__border--title">{t('contactInfo')}</h6>
                      <TabContact />
                    </div>
                  </div>
                </TabPane>
                <TabPane tabId={2}>
                  <div className='mb-1'>
                    <div className='box form-box__border mb-2' style={{ padding: '15px' }}>
                      <h6 className="m-0 form-box__border--title">{t('AccountBank')}</h6>
                      <TabBank />
                    </div>
                  </div>
                </TabPane>
              </TabContent>
            </div>
          </section>

          <div className='box form-box__border mb-2'>
            <h5 className="m-0 form-box__border--title">{t('manageInformation')}</h5>
            <Row className='gy-1 mb-1'>
              <Col lg={6} md={12}>
                <RowView label={t('groupVendor')} labelSize='label-medium' data={dataSet.modalView?.groupVendorName} />
              </Col>
              {/* <Col lg={6} md={12}>
                <RowView label={t('Currency')} labelSize='label-medium' data={dataSet.modalView?.currencyName} />
              </Col> */}
              <Col lg={6} md={12}>
                <RowView label={t('Status')} labelSize='label-medium' data={optionStatusActive.find((a: any) => a.value === dataSet.modalView?.status)?.label} />
              </Col>
              <Col lg={6} md={12}>
                <RowView label={t('GroupPurchase')} labelSize='label-medium' data={dataSet.modalView?.groupEmployeeName} />
              </Col>
              <Col lg={6} md={12}>
                <RowView label={t('paymentTerm')} labelSize='label-medium' data={dataSet.modalView?.paymentTermName} />
              </Col>
              {/* <Col xs={12}>
                <RowView label={t('keyword')} labelSize='label-medium' data={dataSet.modalView?.tags} />
              </Col> */}
              <Col xs={12}>
                <RowView label={t('Note')} labelSize='label-medium' data={dataSet.modalView?.note} />
              </Col>
            </Row>
          </div>

        </ModalBody>
      </Scrollbars>
      <div
        className='d-flex justify-content-end p-1'
        style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
      >
        <ModalFooterView
          createdDate={dataSet.modalView?.createdDate}
          updatedDate={dataSet.modalView?.updatedDate}
          createdByName={dataSet.modalView?.createdByName}
          updatedByName={dataSet.modalView?.updatedByName}
          handleModal={handleCancel}
        />
      </div>
    </Modal>
  )
}

export default ModalViewComponent