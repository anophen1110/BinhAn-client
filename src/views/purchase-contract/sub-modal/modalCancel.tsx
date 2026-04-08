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
import ModalHeader from "@components/modal-header"
import { usePurchaseContract } from '../hooks'
import { IContext, PurchaseContractContext } from '../useContext'
import * as yup from "yup"
import { yupResolver } from '@hookform/resolvers/yup'
import { connectString } from '@src/utility/context/map-object'
import { notificationSuccess } from '@components/notifications'
import { IProcessRequest } from '@src/domain/models/IPurchaseContract'
import { userSubject } from '@src/configs/acl/ability'


const ModalCancel = () => {
  const { t } = useTranslation()
  const { processPurchaseContractApi } = usePurchaseContract()
  // ** Props
  const {
    openModalHD, handleModalHD, dataSetHD, typeModalHD, windowSize, setDataSetHD
  } = useContext<IContext>(PurchaseContractContext)

  const defaultValues: IProcessRequest = {
    status:3,
    approveComment:''
  }

  const formSchema = yup.object().shape({
    approveComment: yup.string().nullable()
      .required(connectString(t, ['Reason for cancellation', 'isRequired']))
      .max(1000, connectString(t, ['Reason for cancellation', "must less than 1000 characters"]))
  })

  const {
    control,
    setValue,
    reset,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors }
  } = useForm<IProcessRequest>({
    mode: 'onChange',
    resolver: yupResolver(formSchema),
    defaultValues
  })

  const handleModalOpened = () => {
    if (!isObjEmpty(dataSetHD.cancel)) {
      setTimeout(() => {
        Object.entries(dataSetHD.cancel).forEach(
          ([name, value]: any) => {
            setValue(name, value)
          }
        )
      }, 100)
    }
  }
  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    clearErrors()
    reset()
    setDataSetHD((old: any) => ({ ...old, cancel: {} }))
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModalHD('cancel')
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color='primary' className='update-btn update-todo-item me-1'>
          {t('Approval')}
        </Button>
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const onSubmit = (data: IProcessRequest) => {
    processPurchaseContractApi({
      ...data
    }).unwrap()
      .then((rs: any) => {
        if (rs.errors.length === 0) {
          handleCancel()
          notificationSuccess(t('Canceled'))
        } else {
          for (let i = 0; i < rs.errors.length; i++) {
            setError(
              rs.errors[i].propertyName.toLowerCase(),
              { type: 'custom', message: rs.errors[i].errorMessage?.split(' ').reduce((accumulator: string, currentValue: any) => `${accumulator} ${t(currentValue)}`, '') }
            )
          }
        }
      })
  }

  return (
    <Modal
      isOpen={openModalHD.cancel}
      toggle={handleCancel}
      contentClassName='p-0'
      className='modal-dialog modal-lg'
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
        <ModalHeader typeModal={typeModalHD.cancel.value} handleModal={handleCancel} title='CancelContract' stageId={`${userSubject.PurchaseContract}_${"CancelContract"}`} />
        <Scrollbars
          autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            <div>
              <Row className='gy-1'>
                <Col xs={12}>
                  <TextInput
                    control={control}
                    name='approveComment'
                    type='textarea'
                    label={t('Reason for cancellation')}
                    required={true}
                    errors={errors.approveComment}
                    labelSize='label-medium'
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

export default ModalCancel