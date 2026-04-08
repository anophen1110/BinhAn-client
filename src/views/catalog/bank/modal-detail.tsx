import { useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { Col, Label, Modal, ModalBody, Row } from 'reactstrap'
import ModalHeader from '@components/modal-header'
import Scrollbars from 'react-custom-scrollbars-2'
import { IContext, BankContext } from './useContext'
import AvatarUpload from '@components/avatar-upload'
import ModalFooterView from '@components/modal-footer-view'
import { statusTemplate } from '@src/utility/Common'

const ModalDetail = () => {
  const { t } = useTranslation()
  const {
    handleModal,
    openModal,
    windowSize,
    dataItem,
    typeModal,
    setDataItem
  } = useContext<IContext>(BankContext)

  const handleFormOpened = async () => {}

  const handleModalClosed = () => {
    setDataItem({})
  }

  return (
    <Modal
      isOpen={openModal && typeModal === 'View'}
      backdrop='static'
      toggle={handleModal}
      className='modal-dialog-centered modal-lg-1 modal-detail'
      contentClassName='p-0'
      onOpened={handleFormOpened}
      onClosed={handleModalClosed}
    >
      <ModalHeader typeModal='View' handleModal={handleModal} title='Bank' />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMax={windowSize.innerHeight - 300}
      >
        <ModalBody>
          <div className='mb-1'>
            <AvatarUpload
              image={dataItem.image}
              isLabel={false}
              disabled={true}
              name='image'
              height={120}
              width={120}
              labelSize='label-small'
            />
          </div>
          <div className='box form-box__border mb-2'>
            <h5 className='m-0 form-box__border--title'>{t('General information')}</h5>
            <Row className="m-0">
              <Col lg={6} md={12} xs={12} className='p-0'>
                <div className='d-flex form-row-inline label-medium'>
                  <Label className='form-label'>{t('bankCode')}</Label>
                  <div className='form-input-content'>
                    <p>{dataItem.code}</p>
                  </div>
                </div>
              </Col>
              <Col lg={6} md={12} xs={12} className='p-0'>
                <div className='d-flex form-row-inline label-medium'>
                  <Label className='form-label'>{t('bankName')}</Label>
                  <div className='form-input-content'>
                    <p>{dataItem.name}</p>
                  </div>
                </div>
              </Col>
              <Col lg={12} md={12} xs={12} className='p-0'>
                <div className='d-flex form-row-inline label-medium'>
                  <Label className='form-label'>{t('Short name')}</Label>
                  <div className='form-input-content'>
                    <p>{dataItem.shortName}</p>
                  </div>
                </div>
              </Col>
              <Col lg={12} md={12} xs={12} className='p-0'>
                <div className='d-flex form-row-inline label-medium'>
                  <Label className='form-label'>{t('International name')}</Label>
                  <div className='form-input-content'>
                    <p>{dataItem.englishName}</p>
                  </div>
                </div>
              </Col>
              <Col lg={12} md={12} xs={12} className='p-0'>
                <div className='d-flex form-row-inline label-medium'>
                  <Label className='form-label'>{t('Head quarters')}</Label>
                  <div className='form-input-content'>
                    <p>{dataItem.address}</p>
                  </div>
                </div>
              </Col>
              <Col lg={6} md={12} xs={12} className='p-0'>
                <div className='d-flex form-row-inline label-medium'>
                  <Label className='form-label'>{t('Status')}</Label>
                  <div className='form-input-content'>
                    {statusTemplate(dataItem)}
                  </div>
                </div>
              </Col>
              <Col lg={6} md={12} xs={12} className='p-0'>
                <div className='d-flex form-row-inline label-medium'>
                  <Label className='form-label'>{t('Display order')}</Label>
                  <div className='form-input-content'>
                    <p>{dataItem.displayOrder}</p>
                  </div>
                </div>
              </Col>
              <Col lg={12} md={12} xs={12} className='p-0'>
                <div className='d-flex form-row-inline label-medium'>
                  <Label className='form-label'>{t('Note')}</Label>
                  <div className='form-input-content'>
                    <p>{dataItem.note}</p>
                  </div>
                </div>
              </Col>
            </Row>
          </div>
        </ModalBody>
      </Scrollbars>
      <div className="d-flex justify-content-between align-items-center p-1" style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}>
        <ModalFooterView
          createdDate={dataItem.createdDate}
          updatedDate={dataItem.updatedDate}
          createdByName={dataItem.createdByName}
          updatedByName={dataItem.updatedByName}
          handleModal={handleModal}
        /> 
      </div>
    </Modal>
  )
}

export default ModalDetail