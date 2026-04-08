import { Fragment } from "react"
import { Button, Card, CardBody, Col, Input, Label, Row } from "reactstrap"
import * as Icon from 'becoxy-icons'
import { useTranslation } from "react-i18next"
import { renderAddress } from "@src/utility/Utils"

const TabAddress = (props:any) => {
  const { t } = useTranslation()
  const {
    windowSize,
    typeModal,
    listAddress,
    watch,
    getValues,
    setValue,
    setDataSidebar,
    setTypeSidebar
  } = props

  //Địa chỉ
  const handleAddAddress = () => {
    setDataSidebar({})
    setTypeSidebar('AddAddress')
  }

  const handleEditAddress = (data: any, index: number) => {
    setDataSidebar({ ...data, index })
    setTypeSidebar('EditAddress')
  }

  const handleDeleteAddress = (index: number) => {
    const deleteData = getValues('listAddress').find((x: any, i: number) => i === index)
    setValue('listDeleteAddress', [...getValues('listDeleteAddress'), deleteData])
    const newData = getValues('listAddress').filter((x: any, i: number) => i !== index)
    setValue('listAddress', newData)
  }  

  const addresses = typeModal !== 'View' ? watch('listAddress') : listAddress

  return (
    <Fragment>
      <div style={{ maxHeight: `${windowSize.innerHeight - 250}px`, overflow: 'auto' }}>
        {typeModal !== 'View' && 
      <div className="mt-1 mb-1">
        <Button className='w-100' outline color='primary' onClick={() => { handleAddAddress() }}>
          <Icon.Plus fontSize={24} className='me-50' />
          {t('AddAddress')}
        </Button>
      </div>
        }
        {
          addresses.length > 0 ? addresses?.map((x: any, index: number) => (
            <Card key={index} className='mb-1 border border-1' style={{ borderRadius: 0 }}>
              <CardBody className='p-1'>
                <Row className="align-items-start gy-1">
                  <Col md={3} xs={12} className=''>
                    <Icon.User fontSize={16} className='me-50' />{x.name}
                  </Col>

                  <Col md={3} xs={12} className=''>
                    <Icon.Phone fontSize={16} className='me-50' />{x.phone}
                  </Col>

                  <Col md={3} xs={12} className=''>
                    <Icon.Mail fontSize={16} className='me-50' />{x.email}
                  </Col>

                  {typeModal !== 'View' ? <Col md={3} xs={12} className='d-flex justify-content-end'>
                    <Button color="primary" className='me-1 d-flex' onClick={() => { handleEditAddress(x, index) }}>
                      {t('Edit')}
                    </Button>
                    <Button color="primary" className='d-flex' onClick={() => { handleDeleteAddress(index) }}>
                      {t('Delete')}
                    </Button>
                  </Col> : <Col md={3} xs={12} className='d-flex justify-content-end'></Col>  
                  }

                  <Col md={12} xs={12}>
                    <div className="d-flex justify-content-start">
                      <Icon.MapPin fontSize={16} className='me-50' />
                      {renderAddress([x.address, x.ward, x.district, x.province, x.country])}
                    </div>
                  </Col>

                  <Col md={3} xs={12} className='mt-1'>
                    <div className='d-flex form-row-inline'>
                      <Label>
                        <Input
                          type='checkbox'
                          checked={x.shippingDefault}
                          disabled
                        />
                      </Label>
                      <div>
                        <span>{t('ShippingDefault')}</span>
                      </div>
                    </div>
                  </Col>

                  <Col md={3} xs={12} className='mt-1'>
                    <div className='d-flex form-row-inline'>
                      <Label>
                        <Input
                          type='checkbox'
                          checked={x.billingDefault}
                          disabled
                        />
                      </Label>
                      <div>
                        <span>{t('BillingDefault')}</span>
                      </div>
                    </div>
                  </Col>
                </Row>
              </CardBody>
            </Card>
          )) : <>
            <p>{t('EmptyRecord')}</p>
          </>
        }
      </div>
    </Fragment>
  )
}

export default TabAddress