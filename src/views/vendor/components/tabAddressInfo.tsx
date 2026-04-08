import { Fragment, useContext, useState } from 'react'
import { Button, Card, CardBody, Col, Input, Label, Row } from "reactstrap"
import { IContext, VendorContext } from "../useContext"
import { useTranslation } from 'react-i18next'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import * as Icon from 'becoxy-icons'
import withReactContent from 'sweetalert2-react-content'
import Swal from 'sweetalert2'
import { notificationError, notificationSuccess } from '@components/notifications'
import { useObject } from '@src/views/object/hook'
const MySwal = withReactContent(Swal)

const TabAddressInfo = () => {
  const { t } = useTranslation()
  const { deleteAddressApi } = useObject()
  const {
    handleModal, setTypeModal, setDataSet, openModal
  } = useContext<IContext>(VendorContext)

  const [dataModal, setDataModal] = useState<any>({})
  const handleAddress = () => {
    if (setTypeModal) {
      setTypeModal((old: any) => ({ ...old, sbAddress: 'Add' }))
    }
    handleModal('sbAddress')
  }

  const handleDeleteAddress = (item: any) => {
    MySwal.fire({
      title: t('Confirm'),
      text: t('confirmDeleteAddressText'),
      allowOutsideClick: false,
      showCancelButton: true,
      confirmButtonText: t('Delete'),
      cancelButtonText: t('Cancel'),
      customClass: {
        confirmButton: 'btn btn-primary',
        cancelButton: 'btn btn-danger ms-1'
      },
      buttonsStyling: false
    }).then(async (result) => {
      if (result.value) {
        if (openModal.modalAddress === true) {
          deleteAddressApi(item.id).unwrap()
            .then((rs: any) => {
              if (rs.errors.length === 0) {
                notificationSuccess(t('deleteSuccess'))
              } else {
                for (let i = 0; i < rs.errors.length; i++) {
                  notificationError(t(rs.errors[i].errorMessage))
                }
              }
              // handle result here
            })
            .catch(() => { })
        } else {
          if (!isNullOrUndefined(item?.fieldId) && item?.fieldId !== '') {
            const news = dataModal.tableAddress.filter((a: any) => a.fieldId !== item?.fieldId)
            setDataModal((old: any) => ({ ...old, tableAddress: news, deleteAddress: [...(old.deleteAddress ?? []), { id: item?.fieldId }] }))
          }
        }
      } else if (result.dismiss === MySwal.DismissReason.cancel) {
      }
    })
  }

  const handleEditAddress = (a: any) => {
    if (setTypeModal) {
      setTypeModal((old: any) => ({ ...old, sbAddress: 'Edit' }))
    }
    setDataSet((old: any) => ({ ...old, sbAddress: a }))
    handleModal('sbAddress')
  }

  const setDataNull = (data: any) => {
    return data ? `, ${data}` : ''
  }

  return (
    <Fragment>
      {openModal.modalView !== true && <div className="">
        <Button className='w-100' outline color='primary' onClick={handleAddress}>
          <Icon.Plus fontSize={24} className='me-50' />
          {t('AddAddress')}
        </Button>
      </div>}
      {
        dataModal.tableAddress?.length > 0 ? dataModal.tableAddress?.map((x: any, index: number) => (
          <Card key={index} className='mb-50 border border-1' style={{ borderRadius: 0 }}>
            <CardBody className='p-1'>
              <Row className="align-items-start">
                <Col md={3} xs={12} className=''>
                  <Icon.User fontSize={16} className='me-50' />{x.name}
                </Col>
                <Col md={3} xs={12} className=''>
                  <Icon.Phone fontSize={16} className='me-50' />{x.phone}
                </Col>

                <Col md={3} xs={12} className=''>
                  <Icon.Mail fontSize={16} className='me-50' />{x.email}
                </Col>

                {openModal.modalView !== true && <Col md={3} xs={12} className='d-flex justify-content-end'>
                  <Button color="primary" className='me-1 d-flex' onClick={() => { handleEditAddress(x) }}>
                    {t('Edit')}
                  </Button>
                  <Button color="primary" className='d-flex' onClick={() => { handleDeleteAddress(x) }}>
                    {t('Delete')}
                  </Button>
                </Col>}

                <Col md={12} xs={12}>
                  <div className="d-flex justify-content-start">
                    <Icon.Navigation fontSize={16} className='me-50' />
                    {x.address}{setDataNull(x.ward)}{setDataNull(x.district)}{setDataNull(x.province)}{setDataNull(x.country)}
                  </div>
                </Col>
                <Col md={3} xs={12} className='mt-50'>
                  <div className='d-flex form-row-inline' style={{ borderBottom: 0 }}>
                    <Label>
                      <Input
                        type='checkbox'
                        checked={isNullOrUndefined(x.shippingDefault) ? false : x.shippingDefault}
                        disabled
                      />
                    </Label>
                    <div>
                      <span>{t('ShippingDefault')}</span>
                    </div>
                  </div>
                </Col>
                <Col md={3} xs={12} className='mt-50'>
                  <div className='d-flex form-row-inline' style={{ borderBottom: 0 }}>
                    <Label>
                      <Input
                        type='checkbox'
                        checked={isNullOrUndefined(x.shippingDefault) ? false : x.billingDefault}
                        disabled
                      />
                    </Label>
                    <div>
                      <span>{t('BillingDefault')}</span>
                    </div>
                  </div>
                </Col>
                <Col md={3} xs={12} className='mt-50'>
                  <span className='me-50'>{t('Status')}:</span>{x.status === 0 ? t('Inactive') : t('Active')}
                </Col>
              </Row>
            </CardBody>
          </Card>
        )) : <></>
      }
    </Fragment>
  )
}

export default TabAddressInfo