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
import { notificationError, notificationSuccess } from '@components/notifications'
import ModalHeader from "@components/modal-header"
import { IContext, ImportWarehouseContext } from '../useContext'
import { useImportWarehouse } from '../hooks'
import { IFDataImportWarehouse } from '@src/domain/models/IImportWarehouse'

const ModalProcess = () => {
  const { t } = useTranslation()
  const { processApi, checkInit } = useImportWarehouse()
  // ** Props
  const {
    openModalIW, handleModalIW, dataSetIW, typeModalIW, windowSize, setDataSetIW
  } = useContext<IContext>(ImportWarehouseContext)

  const {
    control,
    setValue,
    reset,
    setError,
    handleSubmit,
    clearErrors,
    getValues
  } = useForm<IFDataImportWarehouse>({
    mode: 'onChange'
  })

  const handleModalOpened = () => {
    if (!isObjEmpty(dataSetIW.process)) {
      setTimeout(() => {
        setValue('status', dataSetIW.process?.status)
        setValue('approveComment', dataSetIW.process?.approveComment)
      }, 200)
    }
  }
  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    clearErrors()
    reset()
    setDataSetIW((old:any) => ({...old, modal: {}}))
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModalIW('process')
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        {(dataSetIW.process?.status === 0 || dataSetIW.process?.status === 1 || dataSetIW.process?.status === 3) && (
          <Button 
            color='success' 
            disabled={!checkInit}
            onClick={() => { handleProcess('approve') }} 
            className='update-btn update-todo-item me-1'>
            {t('approval')}
          </Button>
        )}
        {(dataSetIW.process?.status === 0 || dataSetIW.process?.status === 1) && (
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
      Id: dataSetIW.process?.id,
      ApproveComment: data.approveComment,
      Status: data.status
    }
    processApi(obj)
      .unwrap()
      .then((rs: any) => {
        if (rs.errors.length === 0) {
          if (rs.errors.length === 0) {
            handleCancel()
            notificationSuccess(t('Process Successful'))
          } else {
            for (let i = 0; i < rs.errors.length; i++) {
              setError(
                rs.errors[i].propertyName.toLowerCase(),
                { type: 'custom', message: rs.errors[i].errorMessage }
              )
            }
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
      isOpen={openModalIW.process}
      toggle={handleCancel}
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
        <ModalHeader typeModal={typeModalIW.process?.value} handleModal={handleCancel} title='ImportWarehouseRequest' />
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