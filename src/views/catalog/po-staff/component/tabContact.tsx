import { Fragment } from "react"
import { Button, Card, CardBody, Col, Row } from "reactstrap"
import * as Icon from 'becoxy-icons'
import { useTranslation } from "react-i18next"

const TabContact = (props:any) => {
  const { t } = useTranslation()
  const {
    windowSize,
    typeModal,
    listContact,
    watch,
    getValues,
    setValue,
    setDataSidebar,
    setTypeSidebar
  } = props

  //Liên hệ
  const handleAddContact = () => {
    setDataSidebar({})
    setTypeSidebar('AddContact')
  }

  const handleEditContact = (data: any, index: number) => {
    setDataSidebar({ ...data, index })
    setTypeSidebar('EditContact')
  }

  const handleDeleteContact = (index: number) => {
    const deleteData = getValues('listContact').find((x: any, i: number) => i === index)
    setValue('ListDeleteContactInfo', [...getValues('ListDeleteContactInfo'), deleteData])
    const newData = getValues('listContact').filter((x: any, i: number) => i !== index)
    setValue('listContact', newData)
  }

  const contracts = typeModal !== 'View' ? watch('listContact') : listContact

  return (
    <Fragment> 
      <div style={{ maxHeight: `${windowSize.innerHeight - 250}px`, overflow: 'auto' }}>
        {typeModal !== 'View' && 
      <div className="mt-1 mb-1">
        <Button className='w-100' outline color='primary' onClick={() => { handleAddContact() }}>
          <Icon.Plus fontSize={24} className='me-50' />
          {t('AddContact')}
        </Button>
      </div>
        }
        {
          contracts.length > 0 ? contracts.map((x: any, index: number) => (
            <Card key={index} className='mb-1 border border-1' style={{ borderRadius: 0 }}>
              <CardBody className='p-1'>
                <Row className="align-items-start gy-1">
                  <Col md={10} xs={12}>
                    <Icon.User fontSize={16} className='me-50' /> {x.name}
                  </Col>
                  {typeModal !== 'View' ? <Col md={2} xs={12} className='d-flex justify-content-end'>
                    <Button color="primary" className='me-1 d-flex' onClick={() => { handleEditContact(x, index) }}>
                      {t('Edit')}
                    </Button>
                    <Button color="primary" className='d-flex' onClick={() => { handleDeleteContact(index) }}>
                      {t('Delete')}
                    </Button>
                  </Col> : <Col md={2} xs={12} className='d-flex justify-content-end'></Col>
                  }
                  <Col md={12} xs={12} className='mt-1'>
                    <Icon.MapPin fontSize={16} className='me-50' />{x.address}
                  </Col>
                  <Col md={4} xs={12} className='mt-1'>
                    <Icon.Phone fontSize={16} className='me-50' />{x.phone}
                  </Col>
                  <Col md={4} xs={12} className='mt-1'>
                    <Icon.Mail fontSize={16} className='me-50' />{x.email}
                  </Col>
                  <Col md={4} xs={12} className='mt-1'>
                    <Icon.Facebook fontSize={16} className='me-50' />{x.facebook}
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

export default TabContact