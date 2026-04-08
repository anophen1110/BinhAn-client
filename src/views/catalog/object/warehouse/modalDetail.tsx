// ** React Imports
import { useContext } from 'react'
import {
  Col,
  Modal,
  ModalBody,
  Row
} from 'reactstrap'
import '@styles/react/libs/editor/editor.scss'

import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
//import moment from 'moment'
import { WarehouseContext } from './useContext'
import ModalHeader from "@components/modal-header"
import ModalFooterView from '@components/modal-footer-view'
import { renderAddress } from '@src/utility/Utils'
import RowView from "@src/utility/component/RowView"

const ModalDetail = () => {
  // ** Props
  const { t } = useTranslation()
  const {
    openModalDetail,
    handleModalDetail,
    windowSize,
    dataItem,
    setDataItem
  } = useContext(WarehouseContext)

  // ** Function to run when sidebar opens
  const handleFormOpened = () => {
  }

  // ** Function to run when sidebar closes
  const handleModalDetailClosed = () => {
    setDataItem({})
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
      <ModalHeader handleModal={handleModalDetail} typeModal='View' title='Warehouse' />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMax={windowSize.innerHeight - 180}>
        <ModalBody>
          <div className='box form-box__border mb-1'>
            <Row className='gy-1 mb-1'>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('Warehouse code')} labelSize='label-medium' data={dataItem?.code} />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('Warehouse name')} labelSize='label-medium' data={dataItem?.name} />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('Company')} labelSize='label-medium' data={dataItem?.company} />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('Location')} labelSize='label-medium' data={`${dataItem.latitude}, ${dataItem.longitude}`} />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('Address')} labelSize='label-medium' data={renderAddress([dataItem.address, dataItem.ward, dataItem.district, dataItem.province, dataItem.country])} />
              </Col>             
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('Postal code')} labelSize='label-medium' data={dataItem?.postalCode} />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('Phone number')} labelSize='label-medium' data={dataItem?.phoneNumber} />
              </Col>
            </Row>   
          </div>               

          {/* <Row className='m-0 h-100'>
            <section>
              <Row className='m-0'>
                <Col md={12} xs={12}>
                  <div className='d-flex form-row-inline label-small'>
                    <Label className='form-label'>{t('Warehouse code')}</Label>
                    <div className='form-input-content'>
                      <p>{dataItem.code}</p>
                    </div>
                  </div>
                </Col>
                <Col md={12} xs={12}>
                  <div className='d-flex form-row-inline label-small'>
                    <Label className='form-label'>{t('Warehouse name')}</Label>
                    <div className='form-input-content'>
                      <p>{dataItem.name}</p>
                    </div>
                  </div>
                </Col>
                <Col md={12} xs={12}>
                  <div className='d-flex form-row-inline label-small'>
                    <Label className='form-label'>{t('Company')}</Label>
                    <div className='form-input-content'>
                      <p>{dataItem.company}</p>
                    </div>
                  </div>
                </Col>
                <Col md={12} xs={12}>
                  <div className='d-flex form-row-inline label-small'>
                    <Label className='form-label'>{t('Latitude')},{t('Longitude')}</Label>
                    <div className='form-input-content'>
                      <p>{dataItem.latitude}, {dataItem.longitude}</p>
                    </div>
                  </div>
                </Col>

                <Col xs={12}>
                  <div className='d-flex form-row-inline label-small'>
                    <Label className='form-label'>{t('Address')}</Label>
                    <div className='form-input-content'>
                      <p> {dataItem.address}{setDataNull(dataItem.ward)}{setDataNull(dataItem.district)}{setDataNull(dataItem.province)}{setDataNull(dataItem.country)}</p>
                    </div>
                  </div>
                </Col>
                <Col md={6} xs={12}>
                  <div className='d-flex form-row-inline label-small'>
                    <Label className='form-label'>{t('PostalCode')}</Label>
                    <div className='form-input-content'>
                      <p>{dataItem.postalCode}</p>
                    </div>
                  </div>
                </Col>
                <Col md={6} xs={12}>
                  <div className='d-flex form-row-inline label-small'>
                    <Label className='form-label'>{t('Phone number')}</Label>
                    <div className='form-input-content'>
                      <p>{dataItem.phoneNumber}</p>
                    </div>
                  </div>
                </Col>
                <Col md={12} xs={12}>
                  <div className='d-flex form-row-inline label-small'>
                    <Label className='form-label'>{t('Api')}</Label>
                    <div className='form-input-content'>
                      <p>{dataItem.api}</p>
                    </div>
                  </div>
                </Col>
                <Col md={12} xs={12}>
                  <div className='d-flex form-row-inline label-small'>
                    <Label className='form-label'>{t('Token')}</Label>
                    <div className='form-input-content'>
                      <p>{dataItem.token}</p>
                    </div>
                  </div>
                </Col>
                <Col md={12} xs={12}>
                  <div className='d-flex form-row-inline label-small'>
                    <Label className='form-label'>{t('Display order')}</Label>
                    <div className='form-input-content'>
                      <p>{dataItem.displayOrder}</p>
                    </div>
                  </div>
                </Col>
              </Row>
            </section>
          </Row> */}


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
