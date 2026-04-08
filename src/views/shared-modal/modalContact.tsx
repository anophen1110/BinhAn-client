// ** React Imports
import { Fragment } from 'react'
import {
  Modal,
  ModalBody,
  Button,
  Row,
  Col,
  Card, CardBody
} from 'reactstrap'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import * as Icon from 'becoxy-icons'
import ModalHeader from '@components/modal-header'

interface IProps {
  watch: any
  getValues: any
  openModal: boolean
  windowSize: any
  list: any[]
  handleCheck: any
  handleClose: any
}

const ModalContact = (props: IProps) => {
  // ** Props
  const {
    watch,
    getValues,
    openModal,
    windowSize,
    list,
    handleCheck,
    handleClose
  } = props
  const { t } = useTranslation()

  const handle_Close = () => {
    handleClose()
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color="secondary" onClick={handle_Close} outline className="me-1">
          {t('Close')}
        </Button>
      </Fragment>
    )
  }


  return (
    <Fragment>
      <Modal
        isOpen={openModal}
        toggle={handle_Close}
        className='modal-dialog-centered modal-lg-1'
        contentClassName='p-0'
        key={'a'}
      >
        <ModalHeader
          handleModal={handle_Close}
          title={`${t('The address of')} ${getValues('vendorName')}`}
        />
        <Scrollbars
          autoHide
          universal
          autoHeight
          autoHeightMin={180}
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            {list?.length === 0 ? <>
              <p>{t('EmptyRecord')}</p>
            </> : <>
              {list?.map((x: any, index: number) => (
                <Row key={index} className={`align-items-start`} >
                  <Col md={12} xs={12} onClick={() => handleCheck(x)} >
                    <Card className={`mb-1 border ${watch('vendorContactId') === x.id ? 'item-active' : ''}`} key={index} style={{ borderRadius: 5 }}>
                      <CardBody className='p-1 cursor-pointer'>
                        <Row className="align-items-start gy-50">
                          <Col md={10} xs={12}>
                            <Icon.User fontSize={16} className='me-50' />
                            {x.gender === 1 ? t('Mr.') : x.gender === 2 ? t('Mrs.') : ''} {x.name}
                          </Col>
                          <Col md={12} xs={12} className='mt-0'>
                            <Icon.Navigation fontSize={16} className='me-50' />{x.address}
                          </Col>
                          <Col md={3} xs={12} className=''>
                            <Icon.Phone fontSize={16} className='me-50' />{x.phone}
                          </Col>
                          <Col md={3} xs={12} className=''>
                            <Icon.Mail fontSize={16} className='me-50' />{x.email}
                          </Col>
                          <Col md={3} xs={12} className=''>
                            <Icon.Facebook fontSize={16} className='me-50' />{x.facebook}
                          </Col>
                          <Col md={3} xs={12}>
                            <span className='me-50'>{t('Status')}:</span>{x.status === 0 ? t('Inactive') : t('Active')}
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

export default ModalContact