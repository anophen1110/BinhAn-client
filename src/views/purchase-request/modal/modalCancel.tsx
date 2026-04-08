// ** React Imports
import { Fragment, useState} from 'react'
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
// import { notificationError, notificationSuccess } from '@components/notifications'
import ModalHeader from "@components/modal-header"
import { connectString } from '@src/utility/context/map-object'
import { IFUpdateCancelRequest } from '@src/domain/models/IPurchaseRequest'
import * as yup from "yup"
import { yupResolver } from '@hookform/resolvers/yup'
import { getOption } from '@src/utility/stores/getOption'
import SelectTableBox from '@components/select/select-table'
import { userSubject } from '@src/configs/acl/ability'
import { useDashboard } from '@src/views/dashboard/hook'
import { notificationError, notificationSuccess } from '@components/es-external-interface/src/component/export/component/notifications'
import { useWorkflow } from '@src/views/workflow/hooks'
import { isStringNullOrEmpty } from '@src/utility/hooks/isNullOrUndefined'

const ModalCancel = ({
  openModal, handleModal, dataItem, typeModal, windowSize, setDataItem
}: {
  openModal: any
  handleModal: any
  dataItem: any
  typeModal: any
  windowSize: any
  setDataItem: any
}) => {
  const { t } = useTranslation()
  const { updateActionApi, checkInit } = useDashboard()
  const {
    initProcessApi,
    addCommentApi
  } = useWorkflow()

  const [userData, setUserData] = useState<any>({})
  const optionReason = getOption({ name: 'LY_DO_SUA_HUY' })
  // ** States
  const formSchema = yup.object().shape({
    contentCancel: yup.string()
      .nullable()
      .required(connectString(t, ['Content', 'isRequired']))
  })
  const defaultValues: IFUpdateCancelRequest = {
    isStatusCancel: 0,
    contentCancel: ''
  }

  const {
    control,
    handleSubmit,
    clearErrors,
    setValue,
    reset,
    formState: { errors }
  } = useForm<IFUpdateCancelRequest>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })

  const handleModalOpened = () => {
    if (!isObjEmpty(dataItem)) {
      setValue('id', dataItem?.id)
    }
    const ud = JSON.parse(localStorage.getItem('userData') ?? '{}')?.profile
    setUserData(ud)
  }


  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    clearErrors()
    reset()
    setDataItem({})
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModal()
    handleModalClosed()
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return <Fragment>
      <Button
        color='success'
        disabled={checkInit === 1}
        onClick={() => {
          setValue('type', 0)
          handleSubmit(onSubmit)()
        }}
        className='update-btn update-todo-item me-1'>
        {t('RequestEdit')}
      </Button>
      <Button
        color='primary'
        disabled={checkInit === 1}
        onClick={() => {
          setValue('type', 1)
          handleSubmit(onSubmit)()
        }}
        className='update-btn update-todo-item me-1'>
        {t('RequestCancel')}
      </Button>
      <Button color='secondary' onClick={handleCancel} outline>
        {t('Close')}
      </Button>
    </Fragment>
  }

  const onSubmit = async (data: any) => {

    updateActionApi({
      Action: 'RequestEditCancel',
      Screen: 'PurchaseRequest',
      JData: JSON.stringify({
        status: data.type === 0 ? 0 : 3,
        id: data.id
      })
    }).unwrap().then((rs: any) => {
      if (rs?.isValid) {
        if (data.type === 0) {
          initProcessApi({
            organizationId: dataItem?.organizationId,
            ticketId: dataItem?.id,
            workflowDefinitionCode: userSubject.PurchaseRequest,
            ticketInfo: JSON.stringify({id: dataItem?.id}),
            isResetProcess: true,
            createdBy: userData?.sub,
            createdByName: userData?.name,
            comment: `${t('RequestEdit')}: ${[data.reason, data.contentCancel].filter(a => !isStringNullOrEmpty(a)).join(" - ")}`
          })
          addCommentApi({
            comment: `${t('RequestEdit')}: ${[data.reason, data.contentCancel].filter(a => !isStringNullOrEmpty(a)).join(" - ")}`,
            ticketId: dataItem?.id,
            tagUser: "",
            product: "PO",
            resourceCode: "PurchaseRequest"
          })
        } else {
          addCommentApi({
            comment: `${t('RequestCancel')}: ${[data.reason, data.contentCancel].filter(a => !isStringNullOrEmpty(a)).join(" - ")}`,
            ticketId: dataItem?.id,
            tagUser: "",
            product: "PO",
            resourceCode: "PurchaseRequest"
          })
        }
        handleCancel()
        notificationSuccess(t('Process Successful'))
      } else {
        notificationError(rs?.errors)
      }
    }).catch((s) => notificationError(s))

    // cancelPurchaseRequestApi(data)
    //   .then((rs: any) => {
    //     if (rs?.payload?.errors.length === 0) {
    //       handleCancel()
    //       notificationSuccess(t('Cancel Successful'))
    //     } else {
    //       notificationError(t('Cancel Fails'))
    //     }
    //   })
    //   .catch(() => notificationError(t('Process Fails')))
  }

  return (
    <Modal
      isOpen={openModal}
      toggle={handleModal}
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
        <ModalHeader typeModal={typeModal} handleModal={handleCancel} title={'RequestEditCancel'} stageId={`${userSubject.PurchaseRequest}_${"EditCancel"}`} />
        <Scrollbars
          autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            <Row className='gy-50'>
              <Col lg={12} md={12} xs={12}>
                <SelectTableBox
                  control={control}
                  name='reason'
                  label={t('Reason')}
                  labelSize="label-small"
                  options={optionReason}
                  required={false}
                  errors={errors.reason}
                />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <TextInput
                  control={control}
                  type='textarea'
                  name='contentCancel'
                  label={t('Content')}
                  required={true}
                  labelSize='label-small'
                  errors={errors.contentCancel}
                  autoFocus={true}
                />
              </Col>
            </Row>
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