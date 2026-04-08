import React, { Fragment, useEffect, useState } from 'react'
import { Col, Row } from "reactstrap"
import { useTranslation } from "react-i18next"
import RickEditorInput from "@components/input/editor-input"
import { useContractTerm } from '@src/views/catalog/contract-term/hooks'
import { connectString } from '@src/utility/context/map-object'
import { Control, UseFormSetValue } from 'react-hook-form'
import { IFDataPurchaseOrder } from '@src/domain/models/IPurchaseOrder'
import SelectTableBox from '@components/select/select-table'
import { getCurrentOrganizationId } from '@src/utility/Utils'

interface IProps {
  control: Control<IFDataPurchaseOrder, any>
  setValue: UseFormSetValue<IFDataPurchaseOrder>
  tabIndex: any
  typeModal: string
}
const TabTerms = ({ control, setValue, tabIndex, typeModal }: IProps) => {
  const { t } = useTranslation()
  const { getContractTermByIdApi } = useContractTerm()
  const { getContractTermPagingApi } = useContractTerm()
  const [optionPurchaseTerm, setOptionPurchaseTerm] = useState<any[]>([])
  const isView = !(typeModal === 'Add' || typeModal === 'Edit' || typeModal === 'Duplicate')
  
  useEffect(() => {
    if (optionPurchaseTerm.length === 0 && tabIndex === 2) {
      getContractTermPagingApi({
        Filter: `status==1;type==2;organizationId==${getCurrentOrganizationId()}`,
        Order: 'createdDate;desc',
        PageNumber: 1,
        PageSize: 200,
        Keyword: ''
      })
        .unwrap()
        .then((rs: any) => {
          if (rs?.items) {
            setTimeout(() => {
              setOptionPurchaseTerm(rs.items?.map((a: any) => ({ ...a, value: a.id, label: a.name })))
            }, 100)
          }
        })
        .catch(() => {
        })
    }
  }, [tabIndex])

  const onchangeterm = (val: any) => {
    setValue('purchaseTermsName', val?.name)
    if (val?.value) {
      getContractTermByIdApi(val.value)
        .unwrap()
        .then((rs: any) => {
          if (rs) {
            setValue('purchaseTermsContent', rs.description)
          }
        })
    } else {
      setValue('purchaseTermsContent', undefined)
    }
  }
  return (
    <Fragment>
      <div className='p-1'>
        <section>
          <Row className='gy-1 mb-1'>
            <Col xs={12}>
              <SelectTableBox
                control={control}
                name='purchaseTermsId'
                label={connectString(t, ['Terms', 'MH'])}
                required={false}
                isClearable
                labelSize='label-medium'
                options={optionPurchaseTerm}
                placeholder={t('')}
                callback={onchangeterm}
                disabled={isView}
              />
            </Col>
            <Col xs={12}>
              <div className='rick_in_tabs'>
                <RickEditorInput
                  control={control}
                  name='purchaseTermsContent'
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

export default TabTerms