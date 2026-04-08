// ** React Imports
import { Fragment, useContext } from 'react'
import {
  Modal,
  ModalBody,
  Button
} from 'reactstrap'

import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { IContext, PurchasedetailcommerceContext } from './useContext'
import { notificationError, notificationSuccess } from '@components/notifications'
import ModalHeader from '@components/modal-header'
import { usePurchaseRequestDetail } from './hooks'
import classNames from 'classnames'

const ModalComponent = ({children}: any) => {
  const { t } = useTranslation()
  const { editMultiApi } = usePurchaseRequestDetail()
  const {
    openModal, handleModal, typeModal, windowSize, setDataItem, dataTableModal, setDataTableModal, openSidebarCV, setOpenSidebarCV
  } = useContext<IContext>(PurchasedetailcommerceContext)
  const heightModal = windowSize.innerHeight - 180

  const handleModalOpened = () => {
  }
  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    setDataItem({})
    setDataTableModal([])
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModal()
    setDataTableModal([])
    setOpenSidebarCV(false)
  }


  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color='primary' onClick={onSubmit} className='update-btn update-todo-item me-1'>
          {t('Save')}
        </Button>
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const onSubmit = () => {
    const obj: any = dataTableModal.map((item: any, key: any) => {
      return ({ ...item, displayOrder: key})
    })
    editMultiApi({ listEditMulti: obj })
      .unwrap()
      .then((rs: any) => {
        if (rs.errors.length > 0) {
          notificationError(t('editFail'))
        } else {
          notificationSuccess(t('editSuccess'))
          handleCancel()
        }
      })
      .catch()
    // }
  }


  return (
    <Modal
      isOpen={openModal}
      toggle={handleModal}
      className={classNames('modal-dialog-centered modal-xl', {
        'pe-1000' : openSidebarCV
      })} 
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop={'static'}
      keyboard={false}
    >
      <ModalHeader typeModal={typeModal?.value} handleModal={handleCancel} title='chooseVendor' />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMax={heightModal}>
        <ModalBody>
          <section>
            {children}
          </section>
        </ModalBody>
      </Scrollbars>
      <div
        className='d-flex justify-content-end p-1'
        style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
      >
        {renderFooterButtons()}
      </div>
    </Modal>
  )
}

export default ModalComponent