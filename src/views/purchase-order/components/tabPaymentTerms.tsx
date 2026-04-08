import React, { Fragment, useEffect, useState } from 'react'
import { Col, Row } from "reactstrap"
import { useTranslation } from "react-i18next"
import RickEditorInput from "@components/input/editor-input"
import { Control, UseFormSetValue } from 'react-hook-form'
import { IFDataPurchaseOrder } from '@src/domain/models/IPurchaseOrder'
import SelectTableBox from '@components/select/select-table'
import { getCurrentOrganizationId } from '@src/utility/Utils'
import { usePaymentTerm } from '@src/views/catalog/terms-payment/hook'
import { notificationError } from '@components/notifications'

interface IProps {
  control: Control<IFDataPurchaseOrder, any>
  setValue: UseFormSetValue<IFDataPurchaseOrder>
  tabIndex: any
  typeModal: string
}
const TabPaymentTerms = ({ control, setValue, tabIndex, typeModal }: IProps) => {
  const { t } = useTranslation()
  const { getListPaymentTermApi } = usePaymentTerm()
  const [optionPaymentTerm, setOptionPaymentTerm] = useState<any[]>([])
  const isView = !(typeModal === 'Add' || typeModal === 'Edit' || typeModal === 'Duplicate')

  useEffect(() => {
    if (optionPaymentTerm.length === 0 && tabIndex === 1) {
      getListPaymentTermApi({ $status: 1, $organizationId: getCurrentOrganizationId() })
        .unwrap()
        .then((rs: any) => {
          if (rs) {
            setTimeout(() => {
              setOptionPaymentTerm(rs)
            }, 100)
          }
        })
        .catch(() => notificationError(t('getDataError')))
    }
  }, [tabIndex])

  return (
    <Fragment>
      <div className='p-1'>
        <section>
          <Row className='gy-1 mb-1'>
            <Col xs={12}>
              <SelectTableBox
                control={control}
                name='paymentTermId'
                label={'paymentTerm'}
                required={false}
                isClearable
                labelSize='label-medium'
                options={optionPaymentTerm}
                placeholder={t('')}
                callback={(val: any) => {
                  setValue('paymentTermName', val?.label)
                  setValue('paymentTermContent', val?.description)
                }}
                disabled={isView}
              />
            </Col>
            <Col xs={12}>
              <div className='rick_in_tabs'>
                <RickEditorInput
                  control={control}
                  name='paymentTermContent'
                  label={t('Content')}
                  labelSize='label-medium'
                  disable={isView}
                />
              </div>
            </Col>
          </Row>
        </section>

      </div>
    </Fragment>
  )
}

export default TabPaymentTerms