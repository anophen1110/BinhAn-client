/* eslint-disable no-unused-vars */
import { FieldErrors, UseFormClearErrors, UseFormGetValues, UseFormSetValue, UseFormWatch } from 'react-hook-form'
import { Col, Input, Label, Row } from 'reactstrap'
import { Fragment, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import DatePickerInput from '@components/datepicker'
import { IFAdvanceRequest } from '@src/domain/models/IAdvanceRequest'
import { TextInput } from '@components/input'
import { calculateExchange, numericFormatted, typeDecimal } from '@src/utility/Utils'
import RefDocumentComponent from '@components/reference-document-2'
import { getOption } from '@src/utility/stores/getOption'
import SelectTableBox from '@components/select/select-table'
import { defaultColumnsAccountNumber2 } from '@src/utility/columns-listbox'
import classNames from 'classnames'
import NumericInputCustom from '@components/input/numeric-input'
import { columnsSelectTable_Code_Name } from '@src/utility/selectTable'
import { userSubject } from '@src/configs/acl/ability'
import { loadOptionsVendor } from '@src/views/shared-modal/function/loadOption'
import RateInputGroup from '@components/input/rate-input-group'
import SelectTableCustom from '@components/select/select-table-createable'
import Avatar from '@components/avatar'

interface IFPropsDetail {
  control: any
  errors: FieldErrors<IFAdvanceRequest>
  watch: UseFormWatch<IFAdvanceRequest>
  getValues: UseFormGetValues<IFAdvanceRequest>
  setValue: UseFormSetValue<IFAdvanceRequest>
  clearErrors: UseFormClearErrors<IFAdvanceRequest>
  typeModal: string,
  optionPaymentMethod: any[]
  optionBank: any[]
  optionAccountNumber: any[]
  setOptionAccountNumber: any
  optionVendor: any[]
  optionCurrency: any
  optionEmployee: any[]
}

const TabGeneral = (props: IFPropsDetail) => {
  const {
    setValue,
    getValues,
    watch,
    control,
    errors,
    typeModal,
    optionPaymentMethod,
    optionAccountNumber,
    setOptionAccountNumber,
    optionVendor,
    optionCurrency,
    optionEmployee
  } = props

  const { t } = useTranslation()
  const optionStatus = getOption({ name: 'STATUS_ADVANCE' })
  const optionHinhThucMua = getOption({ name: 'HINH_THUC_MUA' })
  const optionPriorityLevel = getOption({ name: 'MUC_DO_UU_TIEN' })
  const getExchange = (value?: any) => {
    return calculateExchange(value, watch('calculation'), watch('exchangeRate'))
  }
  
  const isPaymentRequestTax = getValues('type') === 3
  const isPaymentRequestPurchase = getValues('type') === 4
  
  useEffect(() => {
    const bankName = watch('vendorBankName')
    const bankOwner = watch('vendorBankOwner')
    const bankNumber = watch('vendorBankNumber')

    if (bankNumber && bankNumber !== '' && !optionAccountNumber.some((opt: any) => opt.value === bankNumber)) {
      setOptionAccountNumber((prev: any) => {
        // Nếu chưa tồn tại thì thêm mới
        return [
          {
            value: bankNumber,
            name: bankName ?? '',
            accountName: bankOwner ?? '',
            accountNumber: bankNumber ?? '',
            key: bankNumber ?? '',
            label: bankNumber ?? ''
          },
          ...prev
        ]
      })
    }
  }, [watch('vendorBankName'), watch('vendorBankOwner'), watch('vendorBankNumber'), optionAccountNumber])

  return (
    <Fragment>
      <Col md={9} xs={12} className="mb-1 p-0">
        <div className="box form-box__border d-flex flex-column h-100 p-0 pb-1">
          <h5 className="m-0 form-box__border--title">{t('generalInformation')}</h5>
          <Row className='gy-1 m-0'>
            {!isPaymentRequestPurchase ? (<SelectTableBox
              control={control}
              name='vendorId'
              label={t('Vendor')}
              columns={columnsSelectTable_Code_Name}
              required={true}
              labelSize='label-medium'
              errors={errors.vendorId}
              options={optionVendor}
              showFooter
              userSubject={userSubject.Vendor}
              loadOptions={(a: any, b: any) => loadOptionsVendor(a, b)}
              placeholder={t('')}
              callback={(val: any) => {
                setValue('vendorName', val?.name)
                setValue('vendorCode', val?.code)
              }}
              nameView='vendorName'
              isView={typeModal === 'View'}
            />
            ) : (
              <Col lg={8} md={12} xs={12}>
                <TextInput
                  control={control}
                  name='vendorName'
                  label={t('ReceivingUnit')}
                  labelSize="label-medium"
                  disabled={getValues('purchaseForm') !== 1}
                />
              </Col>
            )}

            <Col lg={4} md={12} xs={12}>
              <div className="d-flex">
                <TextInput
                  control={control}
                  name='code'
                  label={t('requestNumber')}
                  labelSize='flex-grow-1 form-row-inline label-medium me-25'
                  required={!watch("isAuto")}
                  disabled={watch("isAuto")}
                  errors={errors.code}
                />
                <Input
                  className={`ms-50`}
                  defaultChecked={watch('isAuto')}
                  onChange={(e: any) => {
                    setValue('isAuto', e.target.checked)
                  }}
                  type='checkbox'
                  disabled={typeModal === 'View' || typeModal === 'Edit'}
                />
              </div>
            </Col>

            <Col lg={4} md={4} xs={12}>
              <div className='form-row-inline d-flex label-medium'>
                <Label className="form-label">{t("Currency")}<span className="text-danger">*</span></Label>
                <div className='form-input-content'>
                  <Row className='gx-50'>
                    <Col lg={7} md={7} xs={7}>
                      <SelectTableBox
                        options={optionCurrency}
                        control={control}
                        name='currencyCode'
                        columns={columnsSelectTable_Code_Name}
                        fieldValue={'key'}
                        label=''
                        disabled
                        isLabel={false}
                        labelSize="label-small"
                        callback={(e: any) => {
                          if (e.key === 'VND') {
                            setValue('exchangeRate', 1)
                            setValue('calculation', '*')
                          } else {
                            setValue('exchangeRate', e?.rate)
                            setValue('calculation', e?.calculation)
                          }
                        }}
                      />
                    </Col>
                    <Col lg={5} md={5} xs={5}>
                      <RateInputGroup
                        control={control}
                        isLabel={false}
                        name="exchangeRate"
                        label={t("exchangeRate")}
                        placeholder={t('exchangeRate')}
                        required={false}
                        labelSize="label-small "
                        operator={watch('calculation')}
                        originCurrency={'VND'}
                        decimalScale={typeDecimal('rate')}
                        exchangeCurrency={watch('currencyCode')}
                        disabled={watch('currencyCode') === 'VND'}
                      />
                    </Col>
                  </Row>
                </div>
              </div>
            </Col>

            {!isPaymentRequestTax && (
              <Col lg={4} md={12} xs={12}>
                <SelectTableBox
                  control={control}
                  name='purchaseForm'
                  label={t('purchaseForm')}
                  labelSize="label-medium"
                  options={optionHinhThucMua}
                  required={false}
                  disabled={true}
                  errors={errors.purchaseForm}
                />
              </Col>
            )}

            <Col lg={4} md={12} xs={12}>
              <DatePickerInput
                control={control}
                name='requestDate'
                label={t('requestDate')}
                labelSize='label-medium'
                required={true}
                disabled={typeModal === 'View'}
                errors={errors.requestDate}
              />
            </Col>

            <Col lg={4} md={12} xs={12}>
              <SelectTableBox
                control={control}
                name='paymentMethodId'
                label={t('paymentMethod')}
                labelSize='label-medium'
                placeholder={t('Select')}
                options={optionPaymentMethod}
                callback={(val: any) => {
                  setValue('paymentMethodCode', val.key)
                  setValue('paymentMethodName', val.label)
                }}
                required={false}
                disabled={typeModal === 'View'}
                errors={errors.paymentMethodId}
              />
            </Col>

            <Col lg={4} md={12} xs={12}>
              <SelectTableCustom
                options={optionAccountNumber}
                columns={defaultColumnsAccountNumber2}
                control={control}
                name='vendorBankNumber'
                label={t('AccountNumber')}
                labelSize="label-medium"
                menuWidth={1000}
                disabled={typeModal === 'View'}
                callback={(val: any) => {
                  setValue('vendorBankNumber', val?.value ?? '')
                  setValue('vendorBankId', val?.id ?? undefined)
                  setValue('vendorBankName', val?.name ?? '')
                  setValue('vendorBankOwner', val?.accountName ?? '')
                }}
                isClearable
                searchTextAsValue={true}
              />
            </Col>
            <Col lg={4} md={12} xs={12}>
        
              <SelectTableBox
                control={control}
                name='employeeId'
                options={optionEmployee}
                label={t('EmpPurchase')}
                labelSize='label-medium'
                labelComponent={(props: any) => {
                  return (
                    <div className="d-flex align-items-center">
                      <Avatar img={props.image} initials content={props.name ?? ''} imgHeight='23' imgWidth='23' />
                      <span className='ms-50'>{props.name}</span>
                    </div>)
                }}
                required
                disabled
                errors={errors.employeeId}
              />
            </Col>

            {/* <Col lg={8} md={12} xs={12}>
                  <SelectTableBox
                    options={optionBank}
                    columns={defaultColumnsBank}
                    control={control}
                    name={"vendorBankId"}
                    label={t("Bank")}
                    labelSize='label-medium'
                    required={false}
                    disabled={typeModal === 'View'}
                    placeholder={t('Select')}
                    callback={(val: any) => {
                      setValue('vendorBankName', val?.label ?? '')
                    }}
                    errors={errors.vendorBankId}
                  />
                </Col> */}

            <Col lg={8} md={12} xs={12}>
              <TextInput
                control={control}
                name='vendorBankName'
                label={t('Bank')}
                labelSize="label-medium"
                disabled={typeModal === 'View'}
                callback={(val: any) => {
                  console.log("optionAccountNumber: ", optionAccountNumber)
                }}
              />
            </Col>
            <Col lg={4} md={12} xs={12}>
              <TextInput
                control={control}
                name='vendorBankOwner'
                label={t('AccountName')}
                labelSize="label-medium"
                disabled={typeModal === 'View'}
              />
            </Col>

            <Col lg={4} md={12} xs={12}>
              <DatePickerInput
                control={control}
                name='advanceDate'
                label={t('ExpectedPaymentDate')}
                labelSize='label-medium'
                required={true}
                disabled={typeModal === 'View'}
                errors={errors.advanceDate}
              />
            </Col>

            {/* <Col lg={4} md={12} xs={12}>
              <TextInput
                control={control}
                name='objectDeclareTaxName'
                label={t('ObjectDeclareTax')}
                labelSize='label-medium'
                required={false}
                errors={errors.objectDeclareTax}
                disabled={true}
              />
            </Col> */}
            <Col lg={4} md={12} xs={12}>
              <SelectTableBox
                control={control}
                name='intField1'
                label={t('priorityLevel')}
                labelSize='label-medium'
                options={optionPriorityLevel}
                isClearable={true}
                disabled={typeModal === 'View'}
              />
            </Col>
            <Col lg={4} md={12} xs={12}>
              <SelectTableBox
                control={control}
                name='status'
                label={t('Status')}
                labelSize='label-medium'
                options={optionStatus}
                disabled={true}
              />
            </Col>
            {isPaymentRequestTax && (
              <Col lg={4} md={4} xs={12}>
                <NumericInputCustom
                  control={control}
                  name='decimalField1'
                  label={t('DeclarationCost')}
                  labelSize='label-medium'
                  decimalScale={typeDecimal('exchangeMoney')}
                  disabled={typeModal === 'View'}
                />
              </Col>
            )}
            <Col lg={12} md={12} xs={12}>
              <div className='form-row-inline d-flex label-medium align-items-center'>
                <div className='text-primary form-input-content text-nowrap' style={{ textOverflow: 'ellipsis', overflow: 'hidden' }}>
                  <RefDocumentComponent data={watch('refDocument') ?? []} currentDocument={watch('id')} labelSize='label-medium' t={t} />
                </div>
              </div>
            </Col>

            <Col lg={12} md={12} xs={12}>
              <TextInput
                control={control}
                name='reason'
                label={t('paymentReason')}
                required={false}
                disabled={typeModal === 'View'}
                labelSize='label-medium'
              />
            </Col>

            <Col lg={12} md={12} xs={12}>
              <TextInput
                control={control}
                name='note'
                type='textarea'
                label={t('Note')}
                required={false}
                disabled={typeModal === 'View'}
                labelSize='label-medium'
              />
            </Col>
          </Row>
        </div>
      </Col>
      <Col lg={3} md={12} xs={12} className="mb-1 p-0">
        <div className="box form-box__border d-flex flex-column h-100 ms-1">
          <Row className="m-0 me-1">
            <Col lg={12} md={12} xs={12} style={{ height: 30 }} className="p-0 d-flex justify-content-between">
              <span className='text-primary fw-bold' style={{ fontSize: 13 }}>{t('totalAmountRequest')}</span>
              <span>{numericFormatted({ value: (watch('totalAmountRequest') ?? 0) + (watch('decimalField1') ?? 0), type: 'overseaMoney', currency: watch('currencyCode') })}</span>
            </Col>
            <Col lg={12} md={12} xs={12} style={{ height: 30 }} className={classNames('p-0 d-flex justify-content-between', { 'd-none': watch('currencyCode') === 'VND' })}>
              <span className='text-primary fw-bold' style={{ fontSize: 13 }}>{t('totalAmountRequestExchange')}</span>
              <span>{numericFormatted({ value: getExchange(watch('totalAmountRequest')) + (watch('decimalField1') ?? 0), type: 'exchangeMoney', currency: 'VND' })}</span>
            </Col>
            <Col lg={12} md={12} xs={12} style={{ height: 30 }} className="p-0 d-flex justify-content-between">
              <span className='text-primary fw-bold' style={{ fontSize: 13 }}>{watch('type') === 0 ? t('totalAdvanceAmount') : t('totalAmountPaid')}</span>
              <span>{numericFormatted({ value: (watch('amountPaid') ?? 0), type: 'overseaMoney', currency: watch('currencyCode') })}</span>
            </Col>
            <Col lg={12} md={12} xs={12} style={{ height: 30 }} className={classNames('p-0 d-flex justify-content-between', { 'd-none': watch('currencyCode') === 'VND' })}>
              <span className='text-primary fw-bold' style={{ fontSize: 13 }}>{watch('type') === 0 ? t('totalAdvanceAmountExchange') : t('totalAmountPaidExchange')}</span>
              <span>{numericFormatted({ value: watch('amountPaidQd'), type: 'exchangeMoney', currency: 'VND' })}</span>
            </Col>
          </Row>
        </div>
      </Col>
    </Fragment>
  )
}

export default TabGeneral