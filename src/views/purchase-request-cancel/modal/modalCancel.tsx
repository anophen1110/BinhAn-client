// ** React Imports
import { Fragment, useContext } from 'react'
import {  useForm } from 'react-hook-form'
import { Modal, ModalBody, Button, Form, Row, Col } from 'reactstrap'

import * as yup from "yup"
import { yupResolver } from '@hookform/resolvers/yup'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { TextInput } from '@components/input'
import ModalHeader from '@components/modal-header'
import { IContext, PurchaseRequestCancelContext } from '../useContext'

import { usePurchaseRequest } from '@src/views/purchase-request/hooks'
import { IFUpdateCancelRequest } from '@src/domain/models/IPurchaseRequest'
import { notificationError, notificationSuccess } from 'react-table-edit'
import { useWorkflow } from '@src/views/workflow/hooks'
import { getCurrentOrganizationId, isObjEmpty } from '@src/utility/Utils'
import { userSubject } from '@src/configs/acl/ability'
import { connectString } from '@src/utility/context/map-object'

const ModalCancel = () => {
  // ** Props
  const { t } = useTranslation()
  const {
    initProcessApi
  } = useWorkflow()
  const { windowSize, typeModal, openModal, handleModal, setDataItem, dataItem } = useContext<IContext>(PurchaseRequestCancelContext)
  const { cancelPurchaseRequestApi, checkInit } = usePurchaseRequest()

  // ** States
  const formSchema = yup.object().shape({
    commentCancel: yup.string()
      .nullable()
      .required(connectString(t, ['approveComment', 'isRequired']))
  })

  const defaultValues : IFUpdateCancelRequest = {
    commentCancel:''
  }

  const {
    control,
    handleSubmit,
    clearErrors,
    reset,
    watch,
    setValue,
    formState: { errors }
  } = useForm<IFUpdateCancelRequest>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })

  // ** Function to run when sidebar opens
  const handleFormOpened = () => {
    if (!isObjEmpty(dataItem)) {
      setValue('id', dataItem?.id)
      setValue('statusCancel', dataItem.statusCancel)
      setValue('commentCancel', dataItem.commentCancel)
    }
  }
  
  // ** Function to run when sidebar closes
  const handleFormClosed = () => {
    clearErrors()
    reset()
    setDataItem({})
  }

  // ** Function to reset fileds

  const onSubmit = (data: any) => {
    data.isStatusCancel = watch('type')
    
    cancelPurchaseRequestApi(data)
      .unwrap()
      .then((rs:any) => {
        if (rs.errors.length === 0) {
          if (watch('type') === 1 && watch('statusCancel') === 1) {
            initProcessApi({
              ticketId: dataItem.id,
              organizationId: getCurrentOrganizationId(),
              workflowDefinitionCode: userSubject.PurchaseRequest,
              isResetProcess: true,
              createdBy: dataItem?.createdBy,
              createdByName: dataItem?.createdByName || dataItem?.createdName
            })
              .unwrap()
              .then((rs:any) => {
                if (rs.isValid) {
                  handleCancel()
                  notificationSuccess(t('Aprroval Successful'))
                } else {
                  notificationError(t('Aprroval Fails'))
                }
              })
              .catch(() => notificationError(t('Aprroval Fails')))
          } else {
            handleCancel()
            notificationSuccess(t('Cancel Successful'))
          }
        } else {
          notificationError(t(rs.errors[0].errorMessage))
        }
      })
      .catch(() => notificationError(t('Aprroval Fails')))
  }
  const handleCancel = () => {
    handleModal()
    handleFormClosed()
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button 
          disabled={!checkInit}
          onClick = {() => { 
            setValue('type', 1) 
            handleSubmit(onSubmit)()
          }}
          color="primary" 
          className="update-btn update-todo-item me-1" 
        >
          {t('Accept')}
        </Button>
        <Button 
          disabled={!checkInit}
          onClick = {() => { 
            setValue('type', 2) 
            handleSubmit(onSubmit)()
          }}
          color="primary" 
          className="update-btn update-todo-item me-1" 
        >
          {t('refuse')}
        </Button>
        <Button color="secondary" onClick={handleCancel} outline className="me-1">
          {t('Close')}
        </Button>
      </Fragment>
    )
  }
  return (
    <Modal
      isOpen={openModal}
      toggle={handleModal}
      className='modal-dialog-centered modal-lg'
      contentClassName='p-0'
      onOpened={handleFormOpened}
      onClosed={handleFormClosed}
    >
      <Form id='form-modal-globalzone' className='todo-modal' onSubmit={handleSubmit(onSubmit)}>
        <ModalHeader typeModal={typeModal} handleModal={handleModal} title='ProcessTicket' stageId={`${userSubject.PurchaseRequestCancel}_${"EditCancel"}`} />
        <Scrollbars 
          autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            <div>
              <Row className="m-0 gy-1 mb-0 me-0 p-0">
                <Col lg={12} md={12} xs={12}>
                  <div className="d-flex">
                    <TextInput
                      labelSize="flex-grow-1  form-row-inline label-medium me-25"
                      control={control}
                      type='textarea'
                      row={10}
                      name="commentCancel"
                      required={true}
                      label={t("approveComment")}
                      errors={errors.commentCancel}
                      autoFocus={true}
                    />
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
      </Form>
    </Modal>
  )
}

export default ModalCancel
