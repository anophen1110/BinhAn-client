import React, { Fragment, useContext } from 'react'
import { Col, Row } from "reactstrap"
import { PurchaseContractContext, IContext } from "@src/views/purchase-contract/useContext"
import { useTranslation } from "react-i18next"
import RickEditorInput from "@components/input/editor-input"
import { useContractTerm } from '@src/views/catalog/contract-term/hooks'
import { SelectBox } from '@components/select'

interface IProps {
  control:any,
  setValue:any,
  errors:any
}
const TabTerms = (props: IProps) => {
  const { t } = useTranslation()
  const { getContractTermByIdApi } = useContractTerm()
  const { 
    control,
    setValue,
    errors
  } = props
  const {optionContractTerm, typeModalHD } = useContext<IContext>(PurchaseContractContext)
  const disabled = typeModalHD.modal.value === 'View'
  const onchangeterm = (val: any) => {
    setValue('contractTermName', val?.name)
    if (!!val?.value) {
      getContractTermByIdApi(val.value)
        .unwrap()
        .then((rs: any) => {
          if (rs) {
            setValue('contractTermContent', rs?.description ?? '')
          }
        })
    }
  }
  return (
    <Fragment>
      <div className='p-1'>
        <section>
          <Row className='gy-1 mb-1'>
            <Col xs={12}>
              <SelectBox
                control={control}
                name='contractTermId'
                label={t('contractTerm')}
                required={false}
                labelSize='label-medium'
                classes='w-100'
                options={optionContractTerm}
                placeholder={t('')}
                callback={onchangeterm}
                disabled={disabled}
                errors={errors.contractTermId}
              />
            </Col>
            <Col xs={12}>
              <div className='rick_in_tabs'>
                <RickEditorInput
                  control={control}
                  name='contractTermContent'
                  label={t('Content')}
                  labelSize='label-medium'
                  disable={false}
                  errors={errors.contractTermContent}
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