// ** React Imports
import { Fragment } from 'react'
import {
  Modal,
  ModalBody,
  Button,
  Input,
  Row,
  Col,
  Card, CardBody
} from 'reactstrap'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import * as Icon from 'becoxy-icons'
import ModalHeader from '@components/modal-header'

const ModalBank = (props: any) => {
  // ** Props
  const {
    watch,
    getValues,
    setValue,
    openModal, 
    handleModal,
    windowSize,
    listVendorBank
  } = props
  const { t } = useTranslation()

  const handleClose = () => {
    handleModal('modalBank')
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
    setValue("vendorBankId", item.id)
    setValue("vendorBankName", item.name)
    setValue("vendorBankNumber", item.accountNumber)
    setValue("vendorBankOwner",  item.accountName)
  }

  return (
    <Fragment>
      <Modal
        isOpen={openModal?.modalBank}
        toggle={handleClose}
        className='modal-dialog-centered modal-lg-1'
        contentClassName='p-0'
        key={'a'}
      >
        <ModalHeader
          handleModal={handleClose}
          title={`${t('Bank of')} ${getValues('vendorName')}`}
        />
        <Scrollbars
          autoHide
          universal
          autoHeight
          autoHeightMin={180}
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            {listVendorBank.length === 0 ? <>
              <p>{t('EmptyRecord')}</p>
            </> : <>
              {listVendorBank?.map((x: any, index: number) => (
                <Row key={index} className={`align-items-start`} >
                  <Col md={12} xs={12} onClick={() => handleCheck(x)} >
                    <Card className={`mb-1 border ${watch('vendorBankId') === x.id ? 'item-active' : ''}`} key={index} style={{ borderRadius: 5 }}>
                      <CardBody className='p-1 cursor-pointer'>
                        <Row className="">
                          <Col md={6} xs={12}>
                            <Icon.BecoxyBank fontSize={16} className='me-50' />{x.bankName}
                          </Col>
                          <Col md={6} xs={12}>
                            <span className='me-50'>{t('Branch')}:</span>{x.bankBranch}
                          </Col>
                          <Col md={6} xs={12} className='mt-0'>
                            <span className='me-50'>{t('AccountName')}:</span>{x.accountName}
                          </Col>
                          <Col md={6} xs={12} className='mt-0'>
                            <span className='me-50'>{t('AccountNumber')}:</span>{x.accountNumber}
                          </Col>
                          <Col md={6} xs={12}>
                            <span className='me-50'>{t('Default')}:</span><Input
                              id='isDefault'
                              type='checkbox'
                              checked={x.isDefault}
                              disabled={true}
                            />
                          </Col>
                          <Col md={6} xs={12}>
                            <span className='me-50'>{t('Status')}:</span>{x.status === 0 ? t('Inactive') : t('Active')}
                          </Col>
                        </Row>
                      </CardBody>
                    </Card>
                  </Col>
                </Row>
              ))
              }
            </>}          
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

export default ModalBank