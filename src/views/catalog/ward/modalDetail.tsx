// ** React Imports
import { Fragment, useContext } from "react"
import { Modal, ModalBody, Button, Label, Row, Col } from "reactstrap"

import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from "react-i18next"
//import moment from 'moment'
import { WardContext } from "./useContext"
import ModalHeader from "@components/modal-header"
import RowView from "@src/utility/component/RowView"
import { statusTemplate } from "@src/utility/Common"

const ModalDetail = () => {
  // ** Props
  const { t } = useTranslation()
  const {
    openModalDetail,
    handleModalDetail,
    windowSize,
    dataItem,
    setDataItem
  } = useContext(WardContext)
  // ** States

  // ** Function to run when sidebar opens
  const handleFormOpened = () => { }

  // ** Function to run when sidebar closes
  const handleModalDetailClosed = () => {
    setDataItem([])
  }

  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color="secondary" onClick={handleModalDetail} outline>
          {t("Close")}
        </Button>
      </Fragment>
    )
  }

  return (
    <Modal
      isOpen={openModalDetail}
      backdrop="static"
      toggle={handleModalDetail}
      className="modal-dialog-centered modal-lg-1 modal-detail"
      contentClassName="p-0"
      onOpened={handleFormOpened}
      onClosed={handleModalDetailClosed}
    >
      <ModalHeader
        handleModal={handleModalDetail}
        typeModal="View"
        title="Ward"
      />
      <Scrollbars
        autoHide
        universal
        autoHeight
        autoHeightMin={180}
        autoHeightMax={windowSize.innerHeight - 180}
      >
        <ModalBody>
          <div className='box form-box__border mb-1'>
            <Row className='gy-1 mb-1'>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('Ward code')} labelSize='label-medium' data={dataItem?.code} />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('Ward name')} labelSize='label-medium' data={dataItem?.name} />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('Short name')} labelSize='label-medium' data={dataItem?.shortName} />
              </Col>
              {/* <Col lg={12} md={12} xs={12}>
                <RowView label={t('Country')} labelSize='label-medium' data={dataItem?.countryId} />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('Province')} labelSize='label-medium' data={dataItem?.stateProvinceId} />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('District')} labelSize='label-medium' data={dataItem?.districtId} />
              </Col> */}
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('Note')} labelSize='label-medium' data={dataItem?.note} />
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
                <RowView label={t('Display Order')} labelSize='label-medium' data={dataItem?.displayOrder} />
              </Col>
            </Row>
          </div>
        </ModalBody>
      </Scrollbars>
      <div
        className="d-flex justify-content-end p-1"
        style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}
      >
        {renderFooterButtons()}
      </div>
    </Modal>
  )
}

export default ModalDetail
