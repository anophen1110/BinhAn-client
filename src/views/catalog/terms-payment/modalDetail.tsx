// ** React Imports
import { useContext } from "react"
import { Modal, ModalBody, Label, Row, Col } from "reactstrap"

import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from "react-i18next"
//import moment from 'moment'
import ModalHeader from "@components/modal-header"
import RowView from "@src/utility/component/RowView"
import { TermPaymentContext } from "./useContext"
import ModalFooterView from '@components/modal-footer-view'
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
  } = useContext(TermPaymentContext)
  // ** States
  // function formatDescription(description:any) {
  //   return description?.replace(/\t+/g, ' ').replace(/\n/g, '<br>')
  // }
  const handleFormOpened = () => {
    // if (!isObjEmpty(dataItem)) {
    //   Object.entries(dataItem).forEach(
    //     ([name, value]: any) => {
    //       if (name === 'description') {
    //         dataItem.description = formatDescription(value)
    //       }
    //     }
    //   )
    // }
  }
  // ** Function to run when sidebar closes
  const handleModalDetailClosed = () => {
    setDataItem([])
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
        title="TermsPayment"
      />
      <Scrollbars
        autoHide
        universal
        autoHeight
        autoHeightMin={180}
        autoHeightMax={windowSize.innerHeight - 180}
      >
        <ModalBody>
          
          <section>
            <div className="box form-box__border mb-3">
              <h6 className="m-0 form-box__border--title">
                {t("generalInformation")}
              </h6>
              <Row className='gy-1 mb-1'>
                <Col xs={12}>
                  <RowView label={t('termCode')} labelSize='label-large' data={dataItem?.code} />
                </Col>
                <Col xs={12}>
                  <RowView label={t('termName')} labelSize='label-large' data={dataItem?.name} />
                </Col>
                <Col xs={12}>
                  <div className='d-flex form-row-inline label-large'>
                    <Label className='form-label'>{t('Status')}</Label>
                    <div className='form-input-content'>
                      {statusTemplate(dataItem)}
                    </div>
                  </div>
                </Col>
                <Col lg={12} md={12} xs={12}>
                  <RowView label={t('Description')} labelSize='label-large'type="string" data={dataItem?.description} />
                </Col>
              </Row>
            </div >
          </section>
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
