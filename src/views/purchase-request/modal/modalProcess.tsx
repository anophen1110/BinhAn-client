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
import { IContext, PurchaseRequestContext } from '../useContext'
import { notificationError, notificationSuccess } from '@components/notifications'
import { usePurchaseRequest } from '../hooks'
import ModalHeader from "@components/modal-header"
import SelectTableBox from '@components/select/select-table'
import { isStringNullOrEmpty } from '@src/utility/hooks/isNullOrUndefined'
import { connectString } from '@src/utility/context/map-object'
import { columnsSelectTable_Code_Name } from '@src/utility/selectTable'
import { userSubject } from '@src/configs/acl/ability'

interface IItem {
  id?: number
  statusProcess?: number
  actionType?: number
  actionStatus?:number
  actionBy?:string
  actionByName?:string
  actionComment?:string
  actionReason?:string
}
const ModalProcess = () => {
  const { t } = useTranslation()
  const { processPurchaseRequestApi, checkInit } = usePurchaseRequest()
  // ** Props
  const {
    openModalPS, handleModalPS, dataItemPR, typeModal, windowSize, setDataTableDetailPR, setDataItemPR, optionEmployee
  } = useContext<IContext>(PurchaseRequestContext)

  const {
    control,
    setValue,
    reset,
    setError,
    handleSubmit,
    clearErrors,
    formState: { errors },
    getValues
  } = useForm<IItem>({
    mode: 'onChange'
  })

  const handleModalOpened = () => {
    if (!isObjEmpty(dataItemPR)) {
      setValue('statusProcess', dataItemPR.statusProcess)
      setValue('id', dataItemPR.id)
      if (typeModal === 'RequestEditCancel') {
        setValue('actionBy', dataItemPR?.requestECBy)
        setValue('actionByName', dataItemPR?.requestECByName)
        setValue('actionType', dataItemPR?.requestECType)
        setValue('actionComment', dataItemPR?.requestECComment)
        setValue('actionReason', dataItemPR?.requestECReason)
        setValue('actionStatus', dataItemPR?.requestECStatus)
      }
    }
  }
  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    clearErrors()
    reset()
    setDataTableDetailPR([])
    setDataItemPR({})
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModalPS()
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return typeModal === 'Process' ? (
      <Fragment>
        {(dataItemPR?.status === 0 || dataItemPR?.status === 1 || dataItemPR?.status === 2) && (
          <Button
            color='success'
            disabled={!checkInit}
            onClick={() => { handleProcess('approve') }}
            className='update-btn update-todo-item me-1'>
            {t('approval')}
          </Button>
        )}
        {(dataItemPR?.status === 0 || dataItemPR?.status === 1) && (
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
    ) : (
      <Fragment>
        {dataItemPR?.requestECStatus === 1 && <Button
          color='success'
          disabled={!checkInit}
          onClick={() => { handleProcess('confirm') }}
          className='update-btn update-todo-item me-1'>
          {t('Xác nhận')}
        </Button>}
        <Button
          color='success'
          disabled={!checkInit}
          onClick={() => { handleProcess('requestEdit') }}
          className='update-btn update-todo-item me-1'>
          {t('RequestEdit')}
        </Button>
        <Button
          color='primary'
          disabled={!checkInit}
          onClick={() => { handleProcess('requestCancel') }}
          className='update-btn update-todo-item me-1'>
          {t('RequestCancel')}
        </Button>
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const onSubmit = () => {
  }
  const handleProcess = (type: string) => {
    const data: any = getValues()
    if (typeModal === 'Process' && isStringNullOrEmpty(data.actionBy)) {
      setError('actionBy', { type: 'custom', message: connectString(t, ['requestEnter', 'Approved by']) })
      return
    }
    if (typeModal === 'RequestEditCancel' && isStringNullOrEmpty(data.actionComment)) {
      setError('actionComment', { type: 'custom', message: connectString(t, ['requestEnter', 'Content']) })
      return
    }
    if (type === 'approve') {
      data.status = data.status
    } else if (type === 'refuse') {
      data.status = 0
    } else if (type === 'requestCancel') {
      data.actionType = 2
      data.actionStatus = 0
    } else if (type === 'requestEdit') {
      data.actionType = 1
      data.actionStatus = 0
    } else if (type === 'confirm') {
      data.actionStatus = 1
    }

    const obj = {
      ...data,
      Type: typeModal === 'RequestEditCancel' ? 2 : 1
    }
    processPurchaseRequestApi(obj)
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
        <ModalHeader typeModal={typeModal} handleModal={handleCancel} title={typeModal === 'RequestEditCancel' ? 'RequestEditCancel' : 'ProcessTicket'} stageId={`${userSubject.PurchaseRequest}_${"Process"}`} />
        <Scrollbars
          autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            {typeModal === 'Process' && <Row className='gy-50'>
              <Col xs={12}>
                <SelectTableBox
                  control={control}
                  name={'actionBy'}
                  label={t('Approved by')}
                  required={true}
                  errors={errors.actionBy}
                  labelSize='label-small'
                  options={optionEmployee ?? []}
                  columns={columnsSelectTable_Code_Name}
                  placeholder={t('')}
                  callback={(val: any) => {
                    setValue('actionByName', val?.label)
                  }}
                />
              </Col>
              <Col xs={12}>
                <TextInput
                  control={control}
                  type='textarea'
                  name={'actionComment'}
                  label={t('approveComment')}
                  required={false}
                  labelSize='label-small'
                />
              </Col>
            </Row>}
            {typeModal === 'RequestEditCancel' && <Row className='gy-50'>
              <Col xs={12}>
                <TextInput
                  control={control}
                  type='text'
                  name='actionReason'
                  label={t('Reason')}
                  required={false}
                  labelSize='label-small'
                  autoFocus={true}
                />
              </Col>
              <Col xs={12}>
                <TextInput
                  control={control}
                  type='textarea'
                  name='actionComment'
                  label={t('Content')}
                  required={true}
                  labelSize='label-small'
                  errors={errors.actionComment}
                  autoFocus={true}
                />
              </Col>
            </Row>}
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