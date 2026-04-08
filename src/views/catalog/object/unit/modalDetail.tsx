// ** React Imports
import { useContext } from 'react'
import * as Icon from 'becoxy-icons'
import {
  Badge,
  Col,
  Label,
  Modal,
  ModalBody,
  Row
} from 'reactstrap'
import '@styles/react/libs/editor/editor.scss'

import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { UnitContext } from './useContext'
import ModalHeader from "@components/modal-header"
import { statusTemplate } from '@src/utility/Common'
import RowView from "@src/utility/component/RowView"
import ModalFooterView from '@components/modal-footer-view'
import { numericFormatted } from '@src/utility/Utils'

const ModalDetail = () => {
  // ** Props
  const { t } = useTranslation()
  const {
    openModalDetail,
    handleModalDetail,
    windowSize,
    dataItem,
    setDataItem
  } = useContext(UnitContext)
  // ** States

  // ** Function to run when sidebar opens
  const handleFormOpened = () => {
  }

  // ** Function to run when sidebar closes
  const handleModalDetailClosed = () => {
    setDataItem({})
  }

  const checkObj: any = {
    false: 'danger',
    true: 'success'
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
      <ModalHeader handleModal={handleModalDetail} typeModal='View' title='Unit' />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMax={windowSize.innerHeight - 180}>
        <ModalBody>
          <div className='box form-box__border mb-1'>
            <Row className='gy-1 mb-1'>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('Unit code')} labelSize='label-medium' data={dataItem?.code} />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('Unit name')} labelSize='label-medium' data={dataItem?.name} />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('Group unit')} labelSize='label-medium' data={dataItem?.groupUnitName} />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('Name plural')} labelSize='label-medium' data={dataItem?.namePlural} />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <div className='d-flex form-row-inline label-medium'>
                  <Label className='form-label'>{t('Is main unit')}</Label>
                  <div className='form-input-content'>
                    <Badge className='icon-capitalize p-25' color={checkObj[dataItem.isDefault]} pill>
                      {dataItem.isDefault ? <Icon.Check fontSize={12} /> : <Icon.X fontSize={12} />}
                    </Badge>
                  </div>
                </div>  
              </Col>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('Rate to main unit')} labelSize='label-medium' data={numericFormatted({value: dataItem?.rate, type: 'rate'})} />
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
