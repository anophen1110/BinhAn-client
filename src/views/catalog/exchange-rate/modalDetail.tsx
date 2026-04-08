// ** React Imports
import { Fragment, useContext } from "react"
import { Modal, ModalBody, Button, Label, Row, Col } from "reactstrap"

import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from "react-i18next"
//import moment from 'moment'
import { ExchangeRateContext } from "./useContext"
import RowView from "@src/utility/component/RowView"
import ModalHeader from "@components/modal-header"
import { convertDateString, statusTemplate } from "@src/utility/Common"
import { numericFormatted } from "@src/utility/Utils"

const ModalDetail = () => {
  // ** Props
  const { t } = useTranslation()
  const {
    openModalDetail,
    handleModalDetail,
    windowSize,
    dataItem,
    setDataItem
  } = useContext(ExchangeRateContext)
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
        title="Exchange rate"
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
                <RowView label={t('Original currency')} labelSize='label-medium' data={dataItem?.fromCurrency} />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('Currency exchange')} labelSize='label-medium' data={dataItem?.toCurrency} />
              </Col>
              <Col lg={12} md={12} xs={12}>                
                <div className='d-flex form-row-inline label-medium'>
                  <Label className='form-label'>{t('calculation')}</Label>
                  <div className='form-input-content'>
                    <p>{dataItem.calculation}</p>
                    <strong>
                      {`(1 ${dataItem.fromCurrency || t("Original currency")} = 1 ${dataItem.calculation} ${numericFormatted({value: dataItem.rate, type: 'rate'})} ${dataItem.toCurrency || t("Original currency")})`}
                    </strong>
                  </div>
                </div>
              </Col>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('Exchange rate')} labelSize='label-medium' data={numericFormatted({value: dataItem.rate, type: 'rate'})} />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('Exchange rate')} labelSize='label-medium' data={convertDateString(dataItem.activeDate)} />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <div className='d-flex form-row-inline label-medium'>
                  <Label className='form-label'>{t('Status')}</Label>
                  <div className='form-input-content'>
                    {statusTemplate(dataItem)}
                  </div>
                </div>  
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
