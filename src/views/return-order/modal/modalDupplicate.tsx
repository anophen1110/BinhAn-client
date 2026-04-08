// ** React Imports
import { Fragment, useContext, useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Modal, ModalBody, Button, Form, Row, Col, Label, Input } from 'reactstrap'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { IContext, ReturnContext } from '../useContext'
import { IFDataReturnOrder } from '@src/domain/models/IReturnOrder'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import ModalHeader from "@components/modal-header"
import { MODULECODE } from '@src/domain/constants'
import { TextInput } from '@components/input'
import { useReturnOrder } from '../hooks'
import { notificationError, notificationSuccess } from '@components/notifications'
import { useCodeSyntax } from '@src/views/system/codesyntax/hooks' 
import { connectString, mapObjectError } from '@src/utility/context/map-object'

const ModalDupplicate = () => {
  const { t } = useTranslation()
  const { duplicateApi, checkInit } = useReturnOrder()
  const { getCodeSyntaxPagingApi } = useCodeSyntax()
  
  // ** Props
  const {
    openModalDup, handleModalDup, dataSet, typeModal, windowSize, setDataSet
  } = useContext<IContext>(ReturnContext)

  const defaultValues: IFDataReturnOrder = {
    isAuto: true,
    totalAmountNoTax: 0,
    totalAmountTax: 0,
    orderCode: '',
    warehouseId: undefined,
    listPurchaseProductId: '',
    moduleCode: MODULECODE.PRO
  }

  const formSchema = yup.object().shape({
    code: yup.string().when([], {
      is: () => getValues('isAuto') === false, then: yup.string().required(connectString(t, ['returnOrderCode', 'isRequired']))
    })
  })

  const {
    control,
    watch,
    setValue,
    reset,
    getValues,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors }
  } = useForm<IFDataReturnOrder>({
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

  
  useEffect(() => {
    if (typeModal.modal?.value === 'Add') {
      const isAuto = watch("isAuto")
      if (isAuto === true) {
        setValue("code", undefined)
        clearErrors('code')
      } else {
        getCodeSyntaxPagingApi({
          $syntaxCode: defaultValues.moduleCode,
          $status: 0
        }).unwrap()
          .then((rs: any) => {
            setValue("code", rs?.code)
          })
          .catch(() => {
            notificationError(t('getDataError'))
          })
      }
    }
  }, [watch("isAuto")])


  const handleModalOpened = () => {

  }
  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    clearErrors()
    reset()
    setDataSet((o: any) => ({ ...o, modal: {}}))
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModalDup()
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button 
          color='primary' 
          disabled={!checkInit}
          className='update-btn update-todo-item me-1'>
          {t('Duplicate')}
        </Button>
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const onSubmit = (data: any) => {
    const obj = data
    obj.returnOrderId = dataSet.modal?.id
    duplicateApi(obj).unwrap()
      .then((rs: any) => {
        if (rs.errors.length === 0) {
          handleCancel()
          notificationSuccess(t('duplicateSuccess'))
        } else {
          mapObjectError(rs, setError, t)
          notificationError(t('duplicateFailed'))
        }
      })
      .catch()
  }

  return (
    <Modal
      isOpen={openModalDup}
      toggle={handleModalDup}
      contentClassName='p-0'
      className='modal-lg'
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
        <ModalHeader typeModal={typeModal.modal?.value} handleModal={handleCancel} title={connectString(t, ['Duplicate return order', ': ', dataSet.modal?.code])} />
        <Scrollbars
          autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            <div>
              <Row className='gy-1 mb-1'>
                <Col lg={typeModal.modal?.value === 'Edit' ? 12 : 8} md={typeModal.modal?.value === 'Edit' ? 12 : 8} xs={typeModal.modal?.value === 'Edit' ? 12 : 8}>
                  <TextInput
                    control={control}
                    name='code'
                    label={t('returnOrderCode')}
                    required={!watch("isAuto")}
                    labelSize='label-medium'
                    errors={errors.code}
                    placeholder={watch("isAuto") ? t("AutomaticGeneration") : t('')}
                    disabled={watch("isAuto") || typeModal.modal?.value === 'Edit'}
                  />
                </Col>
                <Col className='justify-content-start  align-items-center' lg={4} md={4} xs={4}>
                  <div className="d-flex label-medium " >
                    <Label className="form-label">
                    </Label>
                    <div className='form-input-content'>
                      <Controller
                        name="isAuto"
                        control={control}
                        render={({ field: { value, onChange } }) => (
                          <>
                            <Input
                              style={{ marginLeft: "10px" }}
                              className="me-1"
                              type='checkbox'
                              checked={value === true}
                              onChange={(val: any) => {
                                onChange(val.target.checked)
                              }}
                              disabled={typeModal.modal?.value === "Edit"}
                            />
                            {t("Auto")}
                          </>
                        )}
                      />
                    </div>
                  </div>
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

export default ModalDupplicate