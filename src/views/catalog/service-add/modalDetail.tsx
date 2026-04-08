// ** React Imports
import { useContext } from "react"
import { Modal, ModalBody, Row, Col, Label } from "reactstrap"
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from "react-i18next"
import { ServiceAddContext } from "./useContext"
import ModalHeader from "@components/modal-header"
import { statusTemplate } from "@src/utility/Common"
import RowView from "@src/utility/component/RowView"
import ModalFooterView from '@components/modal-footer-view'
import { numericFormatted } from "@src/utility/Utils"

const ModalDetail = () => {
  // ** Props
  const { t } = useTranslation()
  const {
    openModalDetail,
    handleModalDetail,
    windowSize,
    dataItem
    // dataItem
  } = useContext(ServiceAddContext)
  // ** States

  // ** Function to run when sidebar opens
  const handleFormOpened = () => {}

  // ** Function to run when sidebar closes
  const handleModalDetailClosed = () => {}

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
        title="ServiceAdd"
      />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMax={windowSize.innerHeight - 180}>
        <ModalBody>
          <div className='box form-box__border mb-1'>
            <Row className='gy-1 mb-1'>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('ServiceCode')} labelSize='label-medium' data={dataItem?.code} />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('ServiceName')} labelSize='label-medium' data={dataItem?.name} />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <div className='d-flex form-row-inline label-medium'>
                  <Label className='form-label'>{t('CalculationMethod')}</Label>
                  <div className='form-input-content'>
                    {dataItem.calculationMethod === 0 ? t("Fixed") : dataItem.calculationMethod === 1 ? t("Dynamic") : ""}
                  </div>
                </div>  
              </Col>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('Currency')} labelSize='label-medium' data={dataItem?.currencyCode} />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('FixPrice')} labelSize='label-medium' data={numericFormatted({value: dataItem?.price, type: 'unitPriceExchange', currency: dataItem?.currencyCode})} />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('MinPrice')} labelSize='label-medium' data={numericFormatted({value: dataItem?.minPrice, type: 'unitPriceExchange', currency: dataItem?.currencyCode})} />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('MaxPrice')} labelSize='label-medium' data={numericFormatted({value: dataItem?.maxPrice, type: 'unitPriceExchange', currency: dataItem?.currencyCode})} />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('PriceSyntax')} labelSize='label-medium' data={dataItem?.priceSyntax} />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('groupCode')} labelSize='label-medium' data={dataItem?.code} />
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
