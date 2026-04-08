import { Fragment, useContext, useState } from 'react'
import { Button, Card, CardBody, Col, Input, Row } from "reactstrap"
import { IContext, VendorContext } from "../useContext"
import { useTranslation } from 'react-i18next'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import * as Icon from 'becoxy-icons'
import withReactContent from 'sweetalert2-react-content'
import Swal from 'sweetalert2'
import { notificationError, notificationSuccess } from '@components/notifications'
import { useObject } from '@src/views/object/hook'
const MySwal = withReactContent(Swal)

const TabBank = () => {
  const { t } = useTranslation()
  const { deleteBankApi } = useObject()
  const {
    handleModal, setTypeModal, setDataSet, openModal
  } = useContext<IContext>(VendorContext)
  const [dataModal, setDataModal] = useState<any>({})
  const handleAddContact = () => {
    if (setTypeModal) {
      setTypeModal((old: any) => ({ ...old, sbBank: 'Add' }))
    }
    handleModal('sbBank')
  }
  const handleEditContact = (a: any) => {
    if (setTypeModal) {
      setTypeModal((old: any) => ({ ...old, sbBank: 'Edit' }))
    }
    setDataSet((old: any) => ({ ...old, sbBank: a }))
    handleModal('sbBank')
  }
  const handleDeleteContact = (item: any) => {
    MySwal.fire({
      title: t('Confirm'),
      text: t('confirmDeleteAccBankText'),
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
        if (openModal.modalBank === true) {
          deleteBankApi(item.id).unwrap()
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
            const news = dataModal.tableBank.filter((a: any) => a.fieldId !== item?.fieldId)
            setDataModal((old: any) => ({ ...old, tableBank: news, deleteBank: [...(old.deleteBank ?? []), { id: item?.fieldId }] }))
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
          {t('AddAccBank')}
        </Button>
      </div>}
      {

        dataModal.tableBank?.length > 0 ? dataModal.tableBank?.map((x: any, index: number) => (
          <Card key={index} className='mb-1 border border-1' style={{ borderRadius: 0 }}>
            <CardBody className='p-1'>
              <Row className="align-items-start gy-50">
                <Col md={4} xs={12}>
                  <Icon.BecoxyBank fontSize={16} className='me-50' />{x.bankName}
                </Col>
                <Col md={4} xs={12}>
                  <span className='me-50'>{t('Branch')}:</span>{x.bankBranch}
                </Col>
                {openModal.modalView !== true && <Col md={4} xs={12} className='d-flex justify-content-end'>
                  <Button color="primary" className='me-1 d-flex' onClick={() => { handleEditContact(x) }}>
                    {t('Edit')}
                  </Button>
                  <Button color="primary" className='d-flex' onClick={() => { handleDeleteContact(x) }}>
                    {t('Delete')}
                  </Button>
                </Col>}
                <Col md={4} xs={12} className='mt-0'>
                  <span className='me-50'>{t('AccountName')}:</span>{x.accountName}
                </Col>
                <Col md={4} xs={12} className='mt-0'>
                  <span className='me-50'>{t('AccountNumber')}:</span>{x.accountNumber}
                </Col>
                <Col md={4} xs={12} className='mt-0'>
                </Col>
                <Col md={4} xs={12}>
                  <span className='me-50'>{t('Default')}:</span><Input
                    id='isDefault'
                    type='checkbox'
                    checked={x.isDefault}
                    disabled={true}
                  />
                </Col>
                <Col md={4} xs={12}>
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

export default TabBank