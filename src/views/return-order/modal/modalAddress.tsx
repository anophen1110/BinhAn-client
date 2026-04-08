// ** React Imports
import { Fragment } from 'react'
import {
  Modal,
  ModalBody,
  Button,
  Input,
  Label,
  Row,
  Col,
  Card, CardBody
} from 'reactstrap'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import * as Icon from 'becoxy-icons'
import ModalHeader from '@components/modal-header'
import { renderAddress } from '@src/utility/Utils'

const ModalAddress = (props: any) => {
  // ** Props
  const {
    watch,
    getValues,
    setValue,
    openModal, 
    handleModal,
    windowSize,
    listVendorAddress
  } = props
  const { t } = useTranslation()

  const handleClose = () => {
    handleModal('modalAddress')
  }
  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color="secondary" onClick={handleClose} outline className="me-1">
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const handleCheck = (item: any) => {
    setValue("vendorAddressId", item.id)
    setValue("vendorAddress",  renderAddress([item.address, item.ward, item.district, item.province, item.country]))
  }

  return (
    <Fragment>
      <Modal
        isOpen={openModal?.modalAddress}
        toggle={handleClose}
        className='modal-dialog-centered modal-lg-1'
        contentClassName='p-0'
        key={'a'}
      >
        <ModalHeader
          handleModal={handleClose}
          title={`${t('The address of')} ${getValues('vendorName')}`}
        />
        <Scrollbars
          autoHide
          universal
          autoHeight
          autoHeightMin={180}
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            {listVendorAddress?.length === 0 ? <>
              <p>{t('EmptyRecord')}</p>
            </> : <>
              {listVendorAddress?.map((x: any, index: number) => (
                <Row key={index} className={`align-items-start`} >
                  <Col md={12} xs={12} onClick={() => handleCheck(x)} >
                    <Card className={`mb-1 border ${watch('vendorAddressId') === x.id ? 'item-active' : ''}`} key={index} style={{ borderRadius: 5 }}>
                      <CardBody className='p-1 cursor-pointer'>
                        <Row className="">
                          <Col md={4} xs={12} className=''>
                            <Icon.User fontSize={16} className='me-50' />{x.name}
                          </Col>
                          <Col md={4} xs={12} className=''>
                            <Icon.Phone fontSize={16} className='me-50' />{x.phone}
                          </Col>
                          <Col md={4} xs={12} className=''>
                            <Icon.Mail fontSize={16} className='me-50' />{x.email}
                          </Col>
                          <Col md={12} xs={12}>
                            <div className="mt-1">
                              <Icon.Navigation fontSize={16} className='me-50' />
                              {renderAddress([x.address])}
                            </div>
                          </Col>
                          <Col md={4} xs={12} className='mt-1'>
                            <div className='d-flex form-row-inline'>
                              <Label>
                                <Input
                                  type='checkbox'
                                  checked={x.shippingDefault}
                                  disabled
                                />
                              </Label>
                              <div>
                                <span>{t('IsAddressShip')}</span>
                              </div>
                            </div>
                          </Col>
                          <Col md={4} xs={12} className='mt-1'>
                            <div className='d-flex form-row-inline'>
                              <Label>
                                <Input
                                  type='checkbox'
                                  checked={x.billingDefault}
                                  disabled
                                />
                              </Label>
                              <div>
                                <span>{t('IsAddressInvoice')}</span>
                              </div>
                            </div>
                          </Col>
                        </Row>
                      </CardBody>
                    </Card>
                  </Col>
                </Row>
              ))
              }</>}          
          </ModalBody>
        </Scrollbars>
        <div
          className='d-flex justify-content-end p-1'
          style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
        >
          {renderFooterButtons()}
        </div>
      </Modal  >
    </Fragment>

  )
}

export default ModalAddress