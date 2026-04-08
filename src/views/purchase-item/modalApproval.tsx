// ** React Imports
import { Fragment, useContext, useEffect } from 'react'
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
import { IContext, PurchaseItemContext, IItem } from './useContext'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { notificationError, notificationSuccess } from '@components/notifications'
import { usePurchaseRequestDetail } from './hooks'
import { checkNull } from '@src/utility/hooks/checkNull'
import ModalHeader from "@components/modal-header"
import { SelectBox } from '@components/select'
import { userSubject } from '@src/configs/acl/ability'
import { getOption } from '@src/utility/stores/getOption'

const ModalApproval = () => {
  const { t } = useTranslation()
  const { approvalPurchaseRequestDetailApi } = usePurchaseRequestDetail()
  // ** Props
  const {
    openModalAP, handleModalAP, typeModal, windowSize, dataItemAP, setDataItemAP
  } = useContext<IContext>(PurchaseItemContext)

  const defaultValues: IItem = {
  }

  const formSchema = yup.object().shape({
  })

  const {
    control,
    setValue,
    reset,
    handleSubmit,
    clearErrors,
    formState: { errors },
    getValues
  } = useForm<IItem>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })
  // focus input file when errors
  useEffect(() => {
    // @ts-ignore
    const firstErrorKey = Object.keys(errors).find((key: any) => errors[key])
    if (firstErrorKey) {
      (document.querySelector(
        `input[name="${firstErrorKey}"]`
      ) as HTMLInputElement | null)?.focus();

      (document.querySelector(
        `input[form="${firstErrorKey}"]`
      ) as HTMLInputElement | null)?.focus()
    }
  }, [errors])

  const handleModalOpened = () => {
    if (!isObjEmpty(dataItemAP)) {
      setTimeout(() => {
        Object.entries(dataItemAP).forEach(
          ([name, value]: any) => {
            if (name !== null) {
              setValue(name, value)
              if (name.includes("Date") || name.includes("date")) {
                setValue(name, checkNull(value) ? new Date(value) : undefined)
              }
            }
          }
        )
      }, 200)
    }
  }
  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    clearErrors()
    reset()
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    setDataItemAP({})
    handleModalAP()
    clearErrors()
    reset()
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color='success' onClick={() => { handleAprroval() }} className='update-btn update-todo-item me-1'>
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
  const handleAprroval = () => {
    const data: any = getValues()
    Object.keys(data).forEach((name: string, value: any) => {
      if (value === null) {
        delete data[name as keyof IItem]
      }
    })
    if (data.quantityPurchase) {
      data.quantityPurchase = +data.quantityPurchase
    }
    if (data.quantityPurchased) {
      data.quantityPurchased = +data.quantityPurchased
    }
    const obj = {
      ...data
    }
    approvalPurchaseRequestDetailApi(obj)
      .unwrap()
      .then((rs: any) => {
        if (rs.errors.length === 0) {
          handleCancel()
          notificationSuccess(t('Aprroval Successful'))
        } else {
          notificationError(t(rs.errors[0].errorMessage))
        }
      })
      .catch(() => notificationError(t('Aprroval Fails')))
  }
  const optionPurchaseStatus = getOption({ name: 'PurchaseStatus' })
  return (
    <Modal
      isOpen={openModalAP}
      toggle={handleModalAP}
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
        <ModalHeader typeModal={typeModal} handleModal={handleModalAP} title='purchaseItem' stageId={`${userSubject.PurchaseItem}_${"Approval"}`} />
        <Scrollbars
          autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            <div>
              <Row className='gy-1 mb-1'>
                <Col xs={12}>
                  <TextInput
                    control={control}
                    name='quantityPurchase'
                    label={t('QuantityPurchase')}
                    inLine={true}
                    type='number'
                    labelSize='label-medium'
                    disabled={false}
                    placeholder='' />
                </Col>
                <Col xs={12}>
                  <TextInput
                    control={control}
                    name='quantityPurchased'
                    label={t('QuantityPurchased')}
                    inLine={true}
                    type='number'
                    labelSize='label-medium'
                    disabled={false}
                    placeholder='' />
                </Col>
                <Col lg={12} md={12} xs={12}>
                  <SelectBox
                    control={control}
                    name='statusPurchase'
                    label={t('PurchaseStatus')}
                    labelSize='label-medium'
                    options={optionPurchaseStatus}
                    placeholder={t('selectStatus')}
                    disabled={false}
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

export default ModalApproval