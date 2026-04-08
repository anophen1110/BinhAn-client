// ** React Imports
import { useContext } from 'react'
import { Modal, ModalBody } from 'reactstrap'

import { Scrollbars } from 'react-custom-scrollbars-2'
import { IContext, RequestAQuoteContext } from './useContext'
import ModalHeader from '@components/modal-header'
import ModalFooterView from '@components/modal-footer-view'

const ModalComponentView = () => {
  const {openModal, windowSize} = useContext<IContext>(RequestAQuoteContext)
  const handleModalOpened = () => {
    
  }

  // ** Function to run when sidebar closes
  const handleModalClosed = () => {

  }

  const hanleCancel = () => {
  }

  return (
    <Modal
      isOpen={openModal.modalView}
      toggle={hanleCancel}
      className='modal-dialog-centered modal-xl modal-detail'
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop='static'
    >
      <ModalHeader typeModal={'View'} handleModal={hanleCancel} title='RequestAQuote' />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMax={windowSize.innerHeight - 180}>
        <ModalBody>

        </ModalBody>
      </Scrollbars>
      <div
        className='d-flex justify-content-end p-1'
        style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
      >
        <ModalFooterView
          createdDate={undefined}
          updatedDate={undefined}
          createdByName={undefined}
          updatedByName={undefined}
          handleModal={hanleCancel}
        />
      </div>
    </Modal>
  )
}

export default ModalComponentView