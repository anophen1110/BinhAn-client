// ** React Imports
import {Fragment, useContext, useEffect, useState} from 'react'

// ** Third Party Components
import { X } from 'becoxy-icons'
import { Controller } from 'react-hook-form'
import Select from 'react-select'
import { DatePickerComponent } from '@syncfusion/ej2-react-calendars'
import {
  Modal,
  ModalBody,
  Button,
  Form,
  Label,
  Row,
  Col, Nav, NavItem, NavLink, TabContent, TabPane
} from 'reactstrap'

// ** Styles Imports
// import { isObjEmpty } from '@src/utility/Utils'
import { isObjEmpty } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import {TextInput} from '@components/input'
import { IContext, InboundShipmentContext } from './useContext'
import { ISelectDefault } from '@src/domain/models'
import { getOption } from '@src/utility/stores/getOption'

// ** Modal Header
const ModalHeader = (props: any) => {
  // ** Props
  const { children, handleModal } = props

  return (
    <div className='modal-header d-flex align-items-center justify-content-between mb-1'>
      <h5 className='modal-title'>{children}</h5>
      <div className='todo-item-action d-flex align-items-center'>
        <X
          className='fw-normal mt-25 cursor-pointer'
          fontSize={16}
          onClick={handleModal}
        />
      </div>
    </div>
  )
}

const ModalComponent = ({children}: any) => {
  const { t } = useTranslation()
  // ** Props
  const { openModal, handleModal, dataItem, typeModal, windowSize, control,
    setValue,
    handleSubmit,
    clearErrors, errors } = useContext<IContext>(InboundShipmentContext)

  const [tabIndex, setTabIndex] = useState('1')
  const optionStatusActive = getOption({name: 'TRANG_THAI_SU_DUNG'})

  const toggleTabs = (tab: any) => {
    if (tabIndex !== tab) {
      setTabIndex(tab)
    }
  }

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
    if (!isObjEmpty(dataItem)) {
      setValue('documentNumber', dataItem.documentNumber)
      setValue('customsClearanceDate', dataItem.customsClearanceDate)
      setValue('customsClearanceNo', dataItem.customsClearanceNo)
      setValue('expectedDeliveryDate', dataItem.expectedDeliveryDate)
      setValue('actualDeliveryDate', dataItem.actualDeliveryDate)
      setValue('externalDocumentNumber', dataItem.externalDocumentNumber)
      setValue('status', dataItem.status)
      setValue('vesselNumber', dataItem.vesselNumber)
      setValue('billOfLading', dataItem.billOfLading)
      setValue('bLDate', dataItem.bLDate)
      setValue('totalQty', dataItem.totalQty)
      setValue('note', dataItem.note)
    }
  }
  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    clearErrors()
  }

  // ** Returns sidebar title
  const handleModalTitle = () => {
    if (typeModal === 'Edit') {
      return t('Update')
    } else {
      return t('Add new')
    }
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModal()
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    if (typeModal === 'Edit') {
      return (
        <Fragment>
          <Button color='primary' className='update-btn update-todo-item me-1'>
            {t('Update')}
          </Button>
          <Button color='secondary' onClick={handleCancel} outline>
            {t('Close')}
          </Button>
        </Fragment>
      )
    } else {
      return (
        <Fragment>
          <Button color='primary' className='add-todo-item me-1'>
            {t('Add')}
          </Button>
          <Button color='secondary' onClick={handleModal} outline>
            {t('Close')}
          </Button>
        </Fragment>
      )
    }
  }

  const onSubmit = () => {
    if (typeModal === 'Edit') {

    }
    if (typeModal === 'Add') {

    }
  }

  return (
    <Modal
      isOpen={openModal}
      toggle={handleModal}
      className='modal-dialog-centered modal-xl'
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
    >
      <Form
        id='form-modal-tenants'
        className='todo-modal'
        onSubmit={handleSubmit(onSubmit)}
      >
        <ModalHeader handleModal={handleModal}>
          {handleModalTitle()}
        </ModalHeader>
        <Scrollbars
          autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>

            <section>
              <h5>Thông tin chung</h5>
              <hr/>
              <Row className='gy-1 mb-1'>

                <Col lg={6} md={12} xs={12}>
                  <TextInput
                    control={control}
                    name='documentNumber'
                    label={t('documentNumber')}
                    required={true}
                    labelSize='label-medium'
                    errors={errors.documentNumber}
                  />
                </Col>

                <Col lg={6} md={12} xs={12}>
                  <div className='d-flex form-row-inline label-medium'>
                    <Label className='form-label'>{t('date')}</Label>
                    <div className='form-input-content'>
                      <Controller
                        name='date'
                        control={control}
                        render={({field: {value, onChange}}) => (
                          <DatePickerComponent
                            openOnFocus={true}
                            cssClass='sync-datepicker'
                            value={value}
                            name='date'
                            placeholder={t('Pick the date')}
                            onChange={(e: any) => onChange(e.target.value)}
                          />
                        )}
                      />
                    </div>
                  </div>
                </Col>

              </Row>
            </section>

            <section>
              <h5>Thông tin tờ khai</h5>
              <hr/>
              <Row className='gy-1 mb-1'>

                <Col lg={6} md={12} xs={12}>
                  <div className='d-flex form-row-inline label-medium'>
                    <Label className='form-label'>{t('customs Clearance Date')}</Label>
                    <div className='form-input-content'>
                      <Controller
                        name='customsClearanceDate'
                        control={control}
                        render={({field: {value, onChange}}) => (
                          <DatePickerComponent
                            openOnFocus={true}
                            cssClass='sync-datepicker'
                            value={value}
                            name='customsClearanceDate'
                            placeholder={t('Pick the date')}
                            onChange={(e: any) => onChange(e.target.value)}
                          />
                        )}
                      />
                    </div>
                  </div>
                </Col>

                <Col lg={6} md={12} xs={12}>
                  <TextInput
                    control={control}
                    name='customsClearanceNo'
                    label={t('customs Clearance No')}
                    required={false}
                    labelSize='label-medium'
                  />
                </Col>

                <Col lg={6} md={12} xs={12}>
                  <TextInput
                    control={control}
                    name='vesselNumber'
                    label={t('vessel Number')}
                    required={false}
                    labelSize='label-medium'
                  />
                </Col>

                <Col lg={6} md={12} xs={12}>
                  <TextInput
                    control={control}
                    name='billOfLading'
                    label={t('bill Of Lading')}
                    required={false}
                    labelSize='label-medium'
                  />
                </Col>

                <Col lg={6} md={12} xs={12}>
                  <div className='d-flex form-row-inline label-medium'>
                    <Label className='form-label'>{t('expected Delivery Date')}</Label>
                    <div className='form-input-content'>
                      <Controller
                        name='expectedDeliveryDate'
                        control={control}
                        render={({field: {value, onChange}}) => (
                          <DatePickerComponent
                            openOnFocus={true}
                            cssClass='sync-datepicker'
                            value={value}
                            name='expectedDeliveryDate'
                            placeholder={t('Pick the date')}
                            onChange={(e: any) => onChange(e.target.value)}
                          />
                        )}
                      />
                    </div>
                  </div>
                </Col>

                <Col lg={6} md={12} xs={12}>
                  <div className='d-flex form-row-inline label-medium'>
                    <Label className='form-label'>{t('actual Delivery Date')}</Label>
                    <div className='form-input-content'>
                      <Controller
                        name='actualDeliveryDate'
                        control={control}
                        render={({field: {value, onChange}}) => (
                          <DatePickerComponent
                            openOnFocus={true}
                            cssClass='sync-datepicker'
                            value={value}
                            name='actualDeliveryDate'
                            placeholder={t('Pick the date')}
                            onChange={(e: any) => onChange(e.target.value)}
                          />
                        )}
                      />
                    </div>
                  </div>
                </Col>

                <Col lg={6} md={12} xs={12}>
                  <div className='d-flex form-row-inline label-medium'>
                    <Label className='form-label'>{t('bLDate')}</Label>
                    <div className='form-input-content'>
                      <Controller
                        name='bLDate'
                        control={control}
                        render={({field: {value, onChange}}) => (
                          <DatePickerComponent
                            openOnFocus={true}
                            cssClass='sync-datepicker'
                            value={value}
                            name='bLDate'
                            placeholder={t('Pick the date')}
                            onChange={(e: any) => onChange(e.target.value)}
                          />
                        )}
                      />
                    </div>
                  </div>
                </Col>

                <Col lg={6} md={12} xs={12}>
                  <TextInput
                    control={control}
                    name='externalDocumentNumber'
                    label={t('external Document Number')}
                    required={false}
                    labelSize='label-medium'
                  />
                </Col>

                <Col lg={6} md={12} xs={12}>
                  <TextInput
                    control={control}
                    name='totalQty'
                    label={t('totalQty')}
                    required={false}
                    labelSize='label-medium'
                  />
                </Col>

                <Col lg={6} md={12} xs={12}>
                  <div className='d-flex form-row-inline label-medium'>
                    <Label className='form-label'>{t('status')}</Label>
                    <div className='form-input-content'>
                      <Controller
                        name='status'
                        control={control}
                        render={({ field: { value, onChange } }) => (
                          <Select
                            form='status'
                            value={optionStatusActive.find((val: ISelectDefault) => val.value === value)}
                            onChange={(val: any) => onChange(val.value)}
                            placeholder={t('Select vendorID')}
                            classNamePrefix='select'
                            className='react-select'
                            options={optionStatusActive}
                            menuPosition='fixed'
                            isClearable={true}
                          />
                        )}
                      />
                    </div>
                  </div>
                </Col>

                <Col xs={12}>
                  <TextInput
                    control={control}
                    type='textarea'
                    name='note'
                    label={t('note')}
                    required={false}
                    labelSize='label-medium'
                  />
                </Col>


              </Row>
            </section>

            <section>
              <Nav tabs className='px-1'>
                <NavItem>
                  <NavLink
                    active={tabIndex === '1'}
                    onClick={() => {
                      toggleTabs('1')
                    }}
                  >
                    {t("Chi tiết chứng từ")}
                  </NavLink>
                </NavItem>

                <NavItem>
                  <NavLink
                    active={tabIndex === '2'}
                    onClick={() => {
                      toggleTabs('2')
                    }}
                  >
                    {t("Phiếu nhập kho")}
                  </NavLink>
                </NavItem>

              </Nav>
              <TabContent className="" activeTab={tabIndex}>
                {children.map((child: any, index: number) => {
                  return (
                    <TabPane key={index} tabId={(index + 1).toString()}>
                      {child}
                    </TabPane>
                  )
                })}
              </TabContent>
            </section>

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

export default ModalComponent