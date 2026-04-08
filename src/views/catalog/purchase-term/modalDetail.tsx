// ** React Imports
import {  useContext } from "react"
import { Modal, ModalBody, Label, Row, Col } from "reactstrap"
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from "react-i18next"
import ModalHeader from "@components/modal-header"
import RowView from "@src/utility/component/RowView"
import { PurchaseTermContext } from "./useContext"
import ModalFooterView from '@components/modal-footer-view'
import { statusTemplate } from "@src/utility/Common"
import RickEditor from "@components/editor"
import {editorBeforeView} from "@utils/Utils"

const ModalDetail = () => {
  // ** Props
  const { t } = useTranslation()
  const {
    openModalDetail,
    handleModalDetail,
    windowSize,
    dataItem,
    setDataItem
  } = useContext(PurchaseTermContext)
  // ** States

  // ** Function to run when sidebar opens
  const handleFormOpened = () => { }

  // ** Function to run when sidebar closes
  const handleModalDetailClosed = () => {
    setDataItem([]) 
  } 

  return (
    <Modal
      isOpen={openModalDetail}
      backdrop="static"
      toggle={handleModalDetail}
      className="modal-dialog-centered modal-xl modal-detail"
      contentClassName="p-0"
      onOpened={handleFormOpened}
      onClosed={handleModalDetailClosed}
    >
      <ModalHeader
        handleModal={handleModalDetail}
        typeModal="View"
        title="purchaseTerm"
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
                <RowView label={t('termCode')} labelSize='label-medium' data={dataItem?.code} />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <RowView label={t('termName')} labelSize='label-medium' data={dataItem?.name} />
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
                <RickEditor
                  showToolbar={false}
                  label={t('Description')}
                  value={editorBeforeView(dataItem?.description)}
                  labelSize={'label-medium'}
                  readonly={true}
                />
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