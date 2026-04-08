import { Fragment } from "react"
import { Badge, Button, Card, CardBody, Col, Input, Label, Row } from "reactstrap"
import * as Icon from 'becoxy-icons'
import { useTranslation } from "react-i18next"

const TabBank = (props:any) => {
  const { t } = useTranslation()
  const {
    windowSize,
    typeModal,
    listBank,
    watch,
    getValues,
    setValue,
    setDataSidebar,
    setTypeSidebar
  } = props

  //Ngân hàng
  const handleAddBank = () => {
    setDataSidebar({})
    setTypeSidebar('AddBank')
  }

  const handleEditBank = (data: any, index: number) => {
    setDataSidebar({ ...data, index })
    setTypeSidebar('EditBank')
  }

  const handleDeleteBank = (index: number) => {
    const deleteData = getValues('listBank').find((x: any, i: number) => i === index)
    setValue('ListDeleteBank', [...getValues('ListDeleteBank'), deleteData])
    const newData = getValues('listBank').filter((x: any, i: number) => i !== index)
    setValue('listBank', newData)
  }

  const banks = typeModal !== 'View' ? watch('listBank') : listBank

  return (
    <Fragment>
      <div style={{ maxHeight: `${windowSize.innerHeight - 250}px`, overflow: 'auto' }}>
        {typeModal !== 'View' && 
      <div className="mt-1 mb-1">
        <Button className='w-100' outline color='primary' onClick={() => { handleAddBank() }}>
          <Icon.Plus fontSize={24} className='me-50' />
          {t('AddBank')}
        </Button>
      </div>}
        {
          banks.length > 0 ? banks.map((x: any, index: number) => (
            <Card key={index} className='mb-1 border border-1' style={{ borderRadius: 0 }}>
              <CardBody className='p-1'>
                <Row className="align-items-start gy-1">
                  <Col md={8} xs={12} className=''>
                    <Icon.BecoxyBank fontSize={16} className='me-50' />{x.bankName}
                  </Col>

                  {typeModal !== 'View' ? <Col md={4} xs={12} className='d-flex justify-content-end'>
                    <Button color="primary" className='me-1 d-flex' onClick={() => { handleEditBank(x, index) }}>
                      {t('Edit')}
                    </Button>
                    <Button color="primary" className='d-flex' onClick={() => { handleDeleteBank(index) }}>
                      {t('Delete')}
                    </Button>
                  </Col> : <Col md={4} xs={12} className='d-flex justify-content-end'></Col>
                  }
                  <Col md={4} xs={12}>
                    <div className="d-flex justify-content-start">
                      {`${t('owner')}: ${x.accountName}`}
                    </div>
                  </Col>

                  <Col md={4} xs={12}>
                    <div className="d-flex justify-content-start">
                      {`${t('AccountNumber')}: ${x.accountNumber}`}
                    </div>
                  </Col>

                  <Col md={4} xs={12}>
                  </Col>

                  <Col md={4} xs={12} className='mt-1'>
                    <div className='d-flex form-row-inline'>
                      <Label>
                        <Input
                          type='checkbox'
                          checked={x.isDefault}
                          disabled
                        />
                      </Label>
                      <div>
                        <span>{t('Default')}</span>
                      </div>
                    </div>
                  </Col>

                  <Col md={4} xs={12} className='mt-1'>
                    <Badge className='text-capitalize' color={x.status === 0 ? 'light-secondary' : 'light-success'} pill>
                      {x.status === 1 ? t('Active') : t('Inactive')}
                    </Badge>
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

export default TabBank