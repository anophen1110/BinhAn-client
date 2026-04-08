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
import { convertToLocalDate, isObjEmpty, typeDecimal } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { TextInput } from '@components/input'
import ModalHeader from "@components/modal-header"
import { usePurchaseContract } from '../hooks'
import { IContext, PurchaseContractContext } from '../useContext'
import { ILiquidationContract } from '@src/domain/models/ILiquidationContract'
import { checkNull } from '@src/utility/hooks/checkNull'
import * as yup from "yup"
import { yupResolver } from '@hookform/resolvers/yup'
import { connectString } from '@src/utility/context/map-object'
import DateTimePickerInput from '@components/datetimepicker'
import { notificationSuccess } from '@components/notifications'
import NumericInputCustom from '@components/input/numeric-input'
import { userSubject } from '@src/configs/acl/ability'


const ModalLiquidation = () => {
  const { t } = useTranslation()
  const { liquidationContractApi } = usePurchaseContract()
  // ** Props
  const {
    openModalHD, handleModalHD, dataSetHD, typeModalHD, windowSize, setDataSetHD
  } = useContext<IContext>(PurchaseContractContext)

  const defaultValues: ILiquidationContract = {
    valueLiquidation:0,
    liquidationDate: new Date()
  }

  const formSchema = yup.object().shape({
    valueLiquidation: yup.number().nullable().required(connectString(t, ['requestEnter', 'valueLiquidationDes'])),
    liquidationDate: yup.date().nullable().required(connectString(t, ['requestEnter', 'liquidationDate'])),
    liquidationReason: yup.string().nullable().required(connectString(t, ['requestEnter', 'liquidationReason']))
  })

  const {
    control,
    setValue,
    reset,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors }
  } = useForm<ILiquidationContract>({
    mode: 'onChange',
    resolver: yupResolver(formSchema),
    defaultValues
  })

  const handleModalOpened = () => {
    if (!isObjEmpty(dataSetHD.liquidation)) {
      setTimeout(() => {
        Object.entries(dataSetHD.liquidation).forEach(
          ([name, value]: any) => {
            setValue(name, value)
            if (name.includes("Date") || name.includes("date")) {
              setValue(name, checkNull(value) ? new Date(value) : undefined)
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
    setDataSetHD((old: any) => ({ ...old, process: {} }))
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModalHD('liquidation')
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

  const onSubmit = (data: ILiquidationContract) => {
    liquidationContractApi({
      ...data,
      liquidationDate: convertToLocalDate(data.liquidationDate)
    }).unwrap()
      .then((rs: any) => {
        if (rs.errors.length === 0) {
          handleCancel()
          notificationSuccess(t('LiquidationSuccess'))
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
      isOpen={openModalHD.liquidation}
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
        <ModalHeader typeModal={typeModalHD.liquidation?.value} handleModal={handleCancel} title='LiquidationContract' stageId={`${userSubject.PurchaseContract}_${"LiquidationContract"}`} />
        <Scrollbars
          autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            <div>
              <Row className='gy-1'>
                <Col xs={12}>
                  <NumericInputCustom
                    control={control}
                    name='valueLiquidation'
                    label={t('valueLiquidationDes')}
                    placeholder=''
                    required={true}
                    labelSize='label-medium'
                    errors={errors.valueLiquidation}
                    decimalScale={typeDecimal('overseaMoney')}
                  />
                </Col>
                <Col xs={12}>
                  <DateTimePickerInput
                    control={control}
                    name='liquidationDate'
                    label={t('liquidationDate')}
                    labelSize='label-medium'
                    required={true}
                    errors={errors.liquidationDate}
                  />
                </Col>
                <Col xs={12}>
                  <TextInput
                    control={control}
                    name='liquidationReason'
                    type='textarea'
                    label={t('liquidationReason')}
                    required={true}
                    errors={errors.liquidationReason}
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

export default ModalLiquidation