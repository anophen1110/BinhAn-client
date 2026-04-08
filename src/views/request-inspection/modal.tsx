// ** React Imports
import { Fragment, useContext } from 'react'
import { Modal, ModalBody, Button, Row, Col } from 'reactstrap'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { IContext, RequestInspectionContext } from './useContext'
import ModalHeader from '@components/modal-header'
import classNames from 'classnames'
import * as yup from "yup"
import SelectTableBox from '@components/select/select-table'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { TextInput } from '@components/input'
import { getOption } from '@src/utility/stores/getOption'

const ModalComponent = () => {
  const { t } = useTranslation()
  const {
    openModal, handleModal, typeModal, windowSize, setDataItem, setDataTableModal
  } = useContext<IContext>(RequestInspectionContext)
  const heightModal = windowSize.innerHeight - 180

  const optionStatus = getOption({ name: 'TRANG_THAI_YCKT' })

  const defaultValues: any = {
    status: 3
  }

  const formSchema = yup.object().shape({

  })

  const {
    control,
    formState: {  }
  } = useForm<any>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })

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
    
  }

  return (
    <Modal
      isOpen={openModal}
      toggle={handleModal}
      className={classNames('modal-dialog-centered modal-lg')} 
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop={'static'}
      keyboard={false}
    >
      <ModalHeader typeModal={typeModal?.value} handleModal={handleCancel} title='UpdateStatus' />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMax={heightModal}>
        <ModalBody>
          <div className='box form-box__border mb-2'>
            <Row className='gy-1'>
              <Col lg={12} md={12} xs={12}>
                <SelectTableBox
                  control={control}
                  name='status'
                  label={t('Status')}
                  labelSize='label-small'
                  options={optionStatus}
                  disabled
                />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <TextInput
                  control={control}
                  name='note'
                  type='textarea'
                  label={t('Note')}
                  row={2}
                  labelSize='label-small'
                />
              </Col>
            </Row>
          </div>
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