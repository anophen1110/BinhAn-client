import { Fragment, useContext, useState } from 'react'
import { Button, Card, CardBody, Col, Row } from "reactstrap"
import { IContext, VendorContext } from "../useContext"
import { useTranslation } from 'react-i18next'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import * as Icon from 'becoxy-icons'
import withReactContent from 'sweetalert2-react-content'
import Swal from 'sweetalert2'
import { notificationError, notificationSuccess } from '@components/notifications'
import { useObject } from '@src/views/object/hook'
const MySwal = withReactContent(Swal)

const TabContact = () => {
  const { t } = useTranslation()
  const { deleteContactApi } = useObject()

  const {
    handleModal, setTypeModal, setDataSet, openModal
  } = useContext<IContext>(VendorContext)
  const [dataModal, setDataModal] = useState<any>({})
  const handleAddContact = () => {
    if (setTypeModal) {
      setTypeModal((old: any) => ({ ...old, sbContact: 'Add' }))
    }
    handleModal('sbContact')
  }
  const handleEditContact = (a: any) => {
    if (setTypeModal) {
      setTypeModal((old: any) => ({ ...old, sbContact: 'Edit' }))
    }
    setDataSet((old: any) => ({ ...old, sbContact: a }))
    handleModal('sbContact')
  }
  const handleDeleteContact = (item: any) => {
    MySwal.fire({
      title: t('Confirm'),
      text: t('confirmDeleteContactText'),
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
        if (openModal.modalContact === true) {
          deleteContactApi(item.id).unwrap()
            .then((rs: any) => {
              if (rs.errors.length === 0) {
                notificationSuccess(t('deleteSuccess'))
              } else {
                for (let i = 0; i < rs.errors.length; i++) {
                  notificationError(t(rs.errors[i].errorMessage))
                }
              }
            })
            .catch(() => { })
        } else {
          if (!isNullOrUndefined(item?.fieldId) && item?.fieldId !== '') {
            const news = dataModal.tableContact.filter((a: any) => a.fieldId !== item?.fieldId)
            setDataModal((old: any) => ({ ...old, tableContact: news, deleteContact: [...(old.deleteContact ?? []), { id: item?.fieldId }] }))
          }
        }

      } else if (result.dismiss === MySwal.DismissReason.cancel) {
      }
    })
  }

  return (
    <Fragment>
      {openModal.modalView !== true && <div className="">
        <Button className='w-100' outline color='primary' onClick={() => { handleAddContact() }}>
          <Icon.Plus fontSize={24} className='me-50' />
          {t('AddContact')}
        </Button>
      </div>}
      {
        dataModal.tableContact?.length > 0 ? dataModal.tableContact?.map((x: any, index: number) => (
          <Card key={index} className='mb-1 border border-1' style={{ borderRadius: 0 }}>
            <CardBody className='p-1'>
              <Row className="align-items-start gy-50">
                <Col md={10} xs={12}>
                  <Icon.User fontSize={16} className='me-50' />
                  {x.gender === 0 ? t('Mr.') : x.gender === 1 ? t('Mrs.') : ''} {x.name}
                </Col>
                {openModal.modalView !== true && <Col md={2} xs={12} className='d-flex justify-content-end'>
                  <Button color="primary" className='me-1 d-flex' onClick={() => { handleEditContact(x) }}>
                    {t('Edit')}
                  </Button>
                  <Button color="primary" className='d-flex' onClick={() => { handleDeleteContact(x) }}>
                    {t('Delete')}
                  </Button>
                </Col>}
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
        )) : <></>
      }
    </Fragment>
  )
}

export default TabContact