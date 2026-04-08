// ** React Imports
import { Fragment, useContext, useEffect, useState } from 'react'
import {
  Modal,
  ModalBody,
  Button,
  Form,
  Row,
  Col,
  TabContent,
  TabPane
} from 'reactstrap'
// ** Styles Imports
import { getLineNumber, isObjEmpty } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { TextInput } from '@components/input'
import { useForm } from "react-hook-form"
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { checkNull } from '@src/utility/hooks/checkNull'
import ModalHeader from '@components/modal-header'
import { messageBoxError, notificationError, notificationSuccess } from '@components/notifications'
import { TabComponent, TabItemDirective, TabItemsDirective } from "@syncfusion/ej2-react-navigations"
import { connectString, mapObjectError } from '@src/utility/context/map-object'
import DatePickerInput from '@components/datepicker'
import SelectTableBox from '@components/select/select-table'
import { getOption } from '@src/utility/stores/getOption'
import TabReturnOrderDetail from '../components/tabReturnOrderDetail'
import { IContext, PurchaseOrderContext } from '../useContext'
import { IFDataPurchaseOrder } from '@src/domain/models/IPurchaseOrder'
import { useDashboard } from '@src/views/dashboard/hook'
import { userSubject } from '@src/configs/acl/ability'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'

const ModalReturnOrder = () => {
  const { t } = useTranslation()
  const { updateActionApi, checkInit } = useDashboard()
  const { openModalPO, dataSetPO, typeModalPO, windowSize, setDataSetPO, handleModalPO } = useContext<IContext>(PurchaseOrderContext)

  const [activeTab, setActiveTab] = useState<number>(0)
  const optionHinhThucMua = getOption({ name: 'HINH_THUC_MUA' })

  const formSchema = yup.object().shape({
    
  })
 
  const formSchemaDetail = yup.object().shape({
    quantityNg: yup.number(),
    // decimalField8: yup.number().max(yup.ref('quantityNg'), connectString(t, ['QuantityReturnThisTime', 'must<=', 'QuantityNG'])),
    decimalField7: yup
      .number().nullable()
      .required(connectString(t, ['requestEnter', 'QuantityReturnThisTime']))
      .min(1, connectString(t, ['QuantityReturnThisTime', 'must>=', '1']))
      .max(yup.ref('quantityNg'), connectString(t, ['QuantityReturnThisTime', 'must<=', 'QuantityNG']))
  })

  const {
    control,
    setValue,
    watch,
    getValues,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    formState: { errors }
  } = useForm<IFDataPurchaseOrder>({
    mode: 'onChange',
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
    if (!isObjEmpty(dataSetPO.returnOrder)) {
      Object.entries(dataSetPO.returnOrder).forEach(
        ([name, value]: any) => {
          if (name !== 'details') {
            setValue(name, value)
            if (name.includes("Date") || name.includes("date")) {
              setValue(name, checkNull(value) ? new Date(value) : undefined)
            }
          } else if (name === 'details') {
            const details = dataSetPO.returnOrder.details.filter((item: any) => item.quantityNg > 0)
            setValue('details', details)
          }
        }
      )
    }
  }

  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    clearErrors()
    setDataSetPO((old: any) => ({ ...old, modal: {} }))
    setActiveTab(0)
    reset()
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModalPO('returnOrder')
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button
          color='primary'
          disabled={checkInit === 1}
          className='update-btn update-todo-item me-1'>
          {t('Save')}
        </Button>
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const onSubmit = async(data: IFDataPurchaseOrder) => {
    Object.keys(data).forEach((name: string, value: any) => {
      if (value === null) {
        delete data[name as keyof IFDataPurchaseOrder]
      }
    })

    try {
      await yup.array().of(formSchemaDetail).validate(watch('details'), { abortEarly: false })
    } catch (validationErrors: any) {
      const errors = validationErrors.inner?.map((err: any) => {
        const line = getLineNumber(err.path)
        return connectString(t, [`${t('Line')} ${line}: ${err.message}`])
      })
      notificationError(errors.join('\n'))
      return
    }
    const invalidDetail = data.details.find((item) => {
      const decimalField8 = Number(item.decimalField8 ?? 0)
      const decimalField7 = Number(item.decimalField7 ?? 0)
      const quantityNg = Number(item.quantityNg ?? 0)

      return decimalField8 + decimalField7 > quantityNg
    })

    if (invalidDetail) {
      const line = data.details.indexOf(invalidDetail) + 1
      messageBoxError(
        t,
        connectString(t, [
          `${t('Line')} ${line}:`,
          t('TotalQuantityReturned'),
          t('isEnough') // hoặc text bạn muốn: "đã đủ"
        ])
      )
      return
    }

    if (data.details?.length === 0) {
      messageBoxError(t, connectString(t, ['OrderDetail', 'blank']))
      return
    }

    updateActionApi({
      Action: 'UpdateQuantityReturn',
      Screen: 'PurchaseOrder',
      JData: JSON.stringify({
        id: data.id,
        noteThisTime: data.textField2 ?? '',
        details: data.details.map((item: any) => ({
          id: item.id,
          quantity: item.decimalField7, // số lượng trả
          reason: item.reason           // lý do trả lại
        }))
      })
    })
      .unwrap()
      .then((rs: any) => {
        if (isNullOrUndefined(rs.errors) || rs.errors.length === 0) {
          handleCancel()
          notificationSuccess(t('editSuccess'))
        } else {
          mapObjectError(rs, setError, t)
          notificationError(t('editFailed'))
        }
      })
  }

  return (
    <Modal
      isOpen={openModalPO.returnOrder}
      toggle={handleCancel}
      className='modal-dialog-centered modal-xl'
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop='static'
      keyboard={false}
    >
      <Form
        id='form-modal-returnOrder'
        className='todo-modal'
        onSubmit={handleSubmit(onSubmit)}
      >
        <ModalHeader typeModal={typeModalPO.reuturnOrder?.value} handleModal={handleCancel} title='UpdateQuantityReturn' stageId={`${userSubject.PurchaseOrder}_${"UpdateQuantityReturn"}`} />
        <Scrollbars
          autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            <Row className="m-0 gy-50">
              <Col lg={12} md={12} xs={12} className="mb-1 p-0">
                <div className="box form-box__border d-flex flex-column h-100">
                  <h5 className="m-0 form-box__border--title">{t('generalInformation')}</h5>
                  <Row className='gy-1 m-0'>
                    <Col lg={6} md={12} xs={12}>
                      <TextInput
                        control={control}
                        name={"vendorName"}
                        label={t("Vendor")}
                        disabled={true}
                        labelSize='label-small'
                      />
                    </Col>
                    <Col lg={6} md={12} xs={12}>
                      <TextInput
                        control={control}
                        name={"code"}
                        label={t("ponumber")}
                        disabled={true}
                        labelSize='label-small'
                      />
                    </Col>
                    <Col lg={6} md={12} xs={12}>
                      <TextInput
                        control={control}
                        name="employeeContactName"
                        label={t("Contactname")}
                        disabled={true}
                        labelSize="label-small"
                      />
                    </Col>
                    <Col lg={6} md={12} xs={12}>
                      <DatePickerInput
                        control={control}
                        name='purchaseDate'
                        label={t('orderDate')}
                        labelSize='label-small'
                        disabled={true}
                      />
                    </Col>
                    <Col lg={6} md={12} xs={12}>
                      <TextInput
                        control={control}
                        name='purchaseType'
                        label={t('PurchaseType')}
                        disabled={true}
                        labelSize='label-small'
                      />
                    </Col>
                    <Col lg={6} md={12} xs={12}>
                      <TextInput
                        control={control}
                        name='purchaseEmployeeName'
                        label={t('EmployeePurchase')}
                        disabled={true}
                        labelSize='label-small'
                      />
                    </Col>
                    <Col lg={6} md={12} xs={12}>
                      <SelectTableBox
                        control={control}
                        name='purchaseForm'
                        label={t('Form of purchase')}
                        options={optionHinhThucMua}
                        disabled={true}
                        labelSize='label-small'
                      />
                    </Col>
                    <Col lg={6} md={12} xs={12}>
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <TextInput
                        control={control}
                        name='textField2'
                        type='textarea'
                        label={t('Note')}
                        row={2}
                        labelSize='label-small'
                      />
                    </Col>
                  </Row>
                </div>
              </Col>
            </Row>
            <TabComponent
              overflowMode='Popup'
              heightAdjustMode='Auto'
              className="m-0"
              animation={{ next: { effect: 'None' }, previous: { effect: 'None' } }}
              selected={(e) => {
                setActiveTab(e.selectedIndex)
              }}>
              <TabItemsDirective>
                <TabItemDirective headerText={`${t('Detail')} (${watch('details')?.length})`} />
              </TabItemsDirective>
            </TabComponent>
            <div className="box form-box__border d-flex flex-column h-100">
              <TabContent activeTab={activeTab}>
                <TabPane tabId={0}>
                  <TabReturnOrderDetail
                    control={control}
                    errors={errors}
                    watch={watch}
                    getValues={getValues}
                    setValue={setValue}
                    openModalPO={openModalPO}
                    windowSize={windowSize}
                    typeModal={typeModalPO}
                    validate = {formSchemaDetail}
                  />
                </TabPane>
              </TabContent>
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

export default ModalReturnOrder