// ** React Imports
import { Fragment, useContext } from 'react'
import { useForm } from 'react-hook-form'
import {
  Modal,
  ModalBody,
  Button,
  Form,
  Row,
  Col
} from 'reactstrap'
import { isObjEmpty } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { TextInput } from '@components/input'
import { IContext, PurchaseDiscountContext, IItem } from '../useContext'
import { notificationError, notificationSuccess } from '@components/notifications'
import { usePurchaseDiscount } from '../hooks'
import ModalHeader from "@components/modal-header"
import { mapObjectError } from '@src/utility/context/map-object'

const ModalProcess = () => {
  const { t } = useTranslation()
  const { processPurchaseDiscountApi, checkInit } = usePurchaseDiscount()

  // ** Props
  const {
    openModalPS, handleModalPS, dataSet, typeModal, windowSize, setDataSet
  } = useContext<IContext>(PurchaseDiscountContext)

  const {
    control,
    setValue,
    reset,
    setError,
    handleSubmit,
    clearErrors,
    // formState: { errors },
    getValues
  } = useForm<IItem>({
    mode: 'onChange'
  })

  const handleModalOpened = () => {
    if (!isObjEmpty(dataSet.modal) && typeModal.modal.value === 'Process') {
      setTimeout(() => {
        setValue('status', dataSet.modal.status)
        setValue('approveComment', dataSet.modal.approveComment)
      }, 200)
    }
  }
  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    clearErrors()
    reset()
    setDataSet((o: any) => ({ ...o, modal: {} }))
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModalPS()
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        {(dataSet.modal?.status === 0 || dataSet.modal?.status === 1 || dataSet.modal?.status === 3) && (
          <Button 
            color='success' 
            disabled={!checkInit}
            onClick={() => { handleProcess('approve') }} 
            className='update-btn update-todo-item me-1'>
            {t('approval')}
          </Button>
        )}
        {(dataSet.modal?.status === 0 || dataSet.modal?.status === 1) && (
          <Button 
            color='danger' 
            disabled={!checkInit}
            onClick={() => { handleProcess('refuse') }} 
            className='update-btn update-todo-item me-1'>
            {t('refuse')}
          </Button>
        )}
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const onSubmit = () => {
  }
  const handleProcess = (status: string) => {
    const data: any = getValues()
    if (status === 'approve') {
      data.status = (+data.status !== 3) ? +data.status + 1 : 1
    } else {
      data.status = 3
    }

    const obj = {
      Id: dataSet.modal?.id,
      ApproveComment: data.approveComment,
      Status: data.status
    }
    processPurchaseDiscountApi(obj)
      .unwrap()
      .then((rs: any) => {
        if (rs.errors.length === 0) {
          if (rs.errors.length === 0) {
            handleCancel()
            notificationSuccess(t('Process Successful'))
          } else {
            mapObjectError(rs, setError, t)
            notificationError(t('Process failure'))
          }
        } else {
          notificationError(t('Process failure'))
        }
      })
      .catch(() => notificationError(t('Process Fails')))
  }

  return (
    <Modal
      isOpen={openModalPS}
      toggle={handleModalPS}
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop={'static'}
      keyboard={false}
    >
      <Form
        id='form-modal-tenants'
        className='todo-modal'
        onSubmit={handleSubmit(onSubmit)}
      >
        <ModalHeader typeModal={typeModal.modal?.value} handleModal={handleModalPS} title='purchaseDiscount' />
        <Scrollbars
          autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            <div>
              <Row>
                <Col xs={12}>
                  <TextInput
                    control={control}
                    type='textarea'
                    name='approveComment'
                    label={t('approveComment')}
                    required={false}
                    labelSize='label-small'
                    // errors={errors.proposal}
                    autoFocus={true}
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
      </Form>
    </Modal>
  )
}

export default ModalProcess