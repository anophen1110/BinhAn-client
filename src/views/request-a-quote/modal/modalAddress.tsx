// ** React Imports
import { Fragment, useContext, useEffect } from 'react'
// ** Third Party Components
import { useForm } from 'react-hook-form'
import {
  Button,
  Card, CardBody,
  Col,
  Input,
  Label,
  Modal,
  ModalBody,
  Row
} from 'reactstrap'
// ** Styles Imports
// import { isObjEmpty } from '@src/utility/Utils'
import ModalHeader from '@components/modal-header'
import * as Icon from 'becoxy-icons'
import { useTranslation } from 'react-i18next'
import { IContext, RequestAQuoteContext } from '../useContext'
import Scrollbars from 'react-custom-scrollbars-2'
import { setAddress } from '@src/utility/Common'

const ModalAddress = (props: any) => {
  // ** Props
  const { listAddress, customerName, setDataDeliveryAddress, dataAddress, setData, ...rest } = props
  const { t } = useTranslation()
  // ** Props
  const {
    openModal,
    handleModal,
    windowSize,
    typeSubModal
  } = useContext<IContext>(RequestAQuoteContext)

  // const [idAddress, setIdAddress] = useState('')

  const {
    // control,
    reset,
    clearErrors,
    formState: { errors }
  } = useForm<any>({
    mode: 'onChange'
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

  }
  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    clearErrors()
    reset()
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModal('openSubModal')
  }
  const Confirm = () => {
    setDataDeliveryAddress(dataAddress)
    handleModal('openSubModal')

  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color="primary" onClick={Confirm} className="update-btn update-todo-item me-1">
          {t("Confirm")}
        </Button>
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const handleCheck = (item: any) => {
    setData(item)
  }

  return (
    <Fragment>
      <Modal
        isOpen={openModal.openSubModal && typeSubModal === 'Address'}
        toggle={() => handleModal('openSubModal')}
        className='modal-dialog-centered modal-lg-1'
        contentClassName='p-0'
        onOpened={handleModalOpened}
        onClosed={handleModalClosed}
        key={'a'}
      >
        <ModalHeader
          handleModal={() => handleModal('openSubModal')}
          title={`Địa chỉ của ${customerName}`}
        />
        <Scrollbars
          autoHide
          universal
          autoHeight
          autoHeightMin={180}
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            {listAddress.map((x: any, index: number) => (
              <Row key={index} className={`align-items-start`} >
                <Col md={12} xs={12} onClick={() => handleCheck(x)} >
                  <Card className={`mb-1 border ${dataAddress?.address === x.address ? 'item-active' : ''}`} key={index} style={{ borderRadius: 5 }}>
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
                            {setAddress({
                              address:x.address,
                              ward:x.ward,
                              district:x.district,
                              province:x.province,
                              country:x.country
                            })}
                          </div>
                        </Col>

                        <Col md={4} xs={12} className='mt-1'>
                          <div className='d-flex form-row-inline'>
                            <Label>
                              <Input
                                {...rest}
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
                                {...rest}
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
            }
          </ModalBody>
        </Scrollbars>
        <div
          className='d-flex justify-content-end p-1'
          style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
        >
          {renderFooterButtons()}
        </div>
      </Modal>
    </Fragment>
  )
}

export default ModalAddress