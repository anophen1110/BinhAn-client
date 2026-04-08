/* eslint-disable no-unused-vars */
import { FieldErrors, UseFormClearErrors, UseFormGetValues, UseFormSetValue, UseFormWatch } from 'react-hook-form'
import { Col, Input, Row } from 'reactstrap'
import { Fragment } from 'react'
import { useTranslation } from 'react-i18next'
import DatePickerInput from '@components/datepicker'
import { IFAdvanceRequest } from '@src/domain/models/IAdvanceRequest'
import { TextInput } from '@components/input'
import { calculateExchange, numericFormatted } from '@src/utility/Utils'
import classNames from 'classnames'
import { getOption } from '@src/utility/stores/getOption'
import SelectTableBox from '@components/select/select-table'
import RefDocumentComponent from '@components/reference-document-2'

interface IFPropsDetail {
  control: any
  errors: FieldErrors<IFAdvanceRequest>
  watch: UseFormWatch<IFAdvanceRequest>
  getValues: UseFormGetValues<IFAdvanceRequest>
  setValue: UseFormSetValue<IFAdvanceRequest>
  clearErrors: UseFormClearErrors<IFAdvanceRequest>
  typeModal: string
}

const TabGeneral = (props: IFPropsDetail) => {
  const {
    setValue,
    getValues,
    watch,
    control,
    errors,
    clearErrors,
    typeModal
  } = props
  const { t } = useTranslation()
  const optionStatus = getOption({ name: 'ASG_TRANG_THAI_DUYET_PURCHASEORDER' })
  const getExchange = (value?: any) => {
    return calculateExchange(value, watch('calculation'), watch('exchangeRate'))
  }
  return (
    <Fragment >
      <Col lg={8} md={12} xs={12} className="mb-1 p-0">
        <div className="box form-box__border d-flex flex-column h-100 p-0 pb-1">
          <h5 className="m-0 form-box__border--title">{t('generalInformation')}</h5>
          <Row className='gy-1 m-0'>
            <Col lg={6} md={12} xs={12}>
              <div className="d-flex">
                <TextInput
                  control={control}
                  name='code'
                  label={t('requestNumber')}
                  required={!watch("isAuto")}
                  labelSize='flex-grow-1 form-row-inline label-medium me-25'
                  errors={errors.code}
                  disabled={watch("isAuto") || typeModal === 'View'}
                />
                <Input
                  className={`ms-50`}
                  defaultChecked={watch('isAuto')}
                  onChange={(e: any) => {
                    setValue('isAuto', e.target.checked)
                  }}
                  type='checkbox'
                  disabled={typeModal !== 'Add'}
                />
              </div>
            </Col>

            <Col lg={6} md={12} xs={12}>
              <DatePickerInput
                control={control}
                name='requestDate'
                label={t('requestDate')}
                labelSize='label-medium'
                required={true}
                errors={errors.requestDate}
                disabled={typeModal === 'View'}
              />
            </Col>

            <Col lg={6} md={12} xs={12}>
              <TextInput
                control={control}
                name='currencyCode'
                label={t('Currency')}
                labelSize="label-medium"
                required={false}
                errors={errors.currencyCode}
                disabled={true}
              />
            </Col>

            <Col lg={6} md={12} xs={12}>
              <TextInput
                control={control}
                name='employeeName'
                label={t('requestEmployee')}
                labelSize="label-medium"
                required={false}
                errors={errors.employeeName}
                disabled={true}
              />
            </Col>

            <Col lg={6} md={12} xs={12}>
              <DatePickerInput
                control={control}
                name='advanceDate'
                label={t('ExpectedPaymentDateDes')}
                labelSize='label-medium'
                required={true}
                errors={errors.requestDate}
                disabled={typeModal === 'View'}
              />
            </Col>

            <Col lg={6} md={12} xs={12}>
              <TextInput
                control={control}
                name='objectDeclareTaxName'
                label={t('ObjectDeclareTax')}
                labelSize='label-medium'
                required={false}
                errors={errors.objectDeclareTax}
                disabled={true}
              />
            </Col>

            <Col lg={6} md={12} xs={12}>
              <div className='form-row-inline d-flex label-medium align-items-center'>
                <div className='text-primary form-input-content text-nowrap' style={{ textOverflow: 'ellipsis', overflow: 'hidden' }}>
                  <RefDocumentComponent data={watch('refDocument') ?? []} currentDocument={watch('id')} labelSize='label-medium' t={t} />
                </div>
              </div>
            </Col>

            <Col lg={6} md={12} xs={12}>
              <SelectTableBox
                control={control}
                name='status'
                label={t('Status')}
                labelSize='label-medium'
                options={optionStatus}
                required={false}
                errors={errors.status}
                disabled={true}
              />
            </Col>

            <Col lg={12} md={12} xs={12}>
              <TextInput
                control={control}
                name='reason'
                label={t('AdvanceReason')}
                required={false}
                labelSize='label-medium'
                errors={errors.reason}
                disabled={typeModal === 'View'}
              />
            </Col>
    
            <Col lg={12} md={12} xs={12}>
              <TextInput
                control={control}
                name='note'
                type='textarea'
                label={t('Note')}
                labelSize='label-medium'
                required={false}
                errors={errors.note}
                disabled={typeModal === 'View'}
              />
            </Col>
          </Row>
        </div>
      </Col>
      <Col lg={4} md={12} xs={12} className="mb-1 p-0">
        <div className="box form-box__border d-flex flex-column h-100 ms-1">
          <Row className="m-0 me-1">
            <Col lg={12} md={12} xs={12} style={{ height: 30 }} className="p-0 d-flex justify-content-between">
              <span className='text-primary fw-bold' style={{ fontSize: 13 }}>{t('totalAmountRequest')}</span>
              <span>{numericFormatted({ value: (watch('totalAmountRequest') ?? 0), type: 'overseaMoney', currency: watch('currencyCode') })}</span>
            </Col>
            <Col lg={12} md={12} xs={12} style={{ height: 30 }} className={classNames('p-0 d-flex justify-content-between', { 'd-none': watch('currencyCode') === 'VND' })}>
              <span className='text-primary fw-bold' style={{ fontSize: 13 }}>{t('totalAmountRequestExchange')}</span>
              <span>{numericFormatted({ value: getExchange(watch('totalAmountRequest')), type: 'exchangeMoney', currency: 'VND' })}</span>
            </Col>
            <Col lg={12} md={12} xs={12} style={{ height: 30 }} className="p-0 d-flex justify-content-between">
              <span className='text-primary fw-bold' style={{ fontSize: 13 }}>{ watch('type') === 0 ? t('totalAdvanceAmount') : t('totalAmountPaid')}</span>
              <span>{numericFormatted({ value: (watch('totalAmountAdvance') ?? 0), type: 'overseaMoney', currency: watch('currencyCode') })}</span>
            </Col>
            <Col lg={12} md={12} xs={12} style={{ height: 30 }} className={classNames('p-0 d-flex justify-content-between', { 'd-none': watch('currencyCode') === 'VND' })}>
              <span className='text-primary fw-bold' style={{ fontSize: 13 }}>{ watch('type') === 0 ? t('totalAdvanceAmountExchange') : t('totalAmountPaidExchange')}</span>
              <span>{numericFormatted({ value: getExchange(watch('totalAmountAdvance')), type: 'exchangeMoney', currency: 'VND' })}</span>
            </Col>
          </Row>
        </div>
      </Col>
    </Fragment>
  )
}

export default TabGeneral
