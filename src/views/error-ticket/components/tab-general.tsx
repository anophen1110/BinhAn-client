import Avatar from '@components/avatar'
import DatePickerInput from '@components/datepicker'
import { TextInput } from '@components/input'
import RefDocumentComponent from '@components/reference-document'
import SelectTableBox from '@components/select/select-table'
import { IDefectReport } from '@src/domain/models/IDefectReport'
import { defaultColumnsCustomer, defaultColumnsEmployee } from '@src/utility/columns-listbox'
import { Fragment } from 'react'
import { Control, FieldErrors, UseFormClearErrors, UseFormSetValue, UseFormWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Col, Input, Label, Row } from 'reactstrap'
import { statusApprove } from '../columns'
import { loadOptionsObject } from '@src/views/shared-modal/function/loadOption'

interface IFPropsDetail {
  openModal: any
  control: Control<IDefectReport>
  errors: FieldErrors<IDefectReport>
  setValue: UseFormSetValue<IDefectReport>
  watch: UseFormWatch<IDefectReport>
  clearErrors: UseFormClearErrors<IDefectReport>
  typeModal: any
  optionCustomer: any[]
  listEmployee: any[]
  setTypeSubModal: any
  getCodeAuto: any
}

const TabGeneral = (props: IFPropsDetail) => {
  const {
    control,
    errors,
    setValue,
    watch,
    clearErrors,
    typeModal,
    optionCustomer,
    listEmployee,
    setTypeSubModal,
    getCodeAuto
  } = props
  const { t } = useTranslation()

  const disabledDetail: boolean = typeModal === 'Detail'

  return (
    <Fragment>
      <Col lg={12} md={12} xs={12} className='mb-2'>
        <Row className="h-100">
          <Col lg={12} md={12} xs={12} className="p-0">
            <div className="box form-box__border d-flex flex-column h-100">
              <h5 className="m-0 form-box__border--title">
                {t("General information")}
              </h5>
              <Row className="m-0">
                <Col lg={6} md={12} xs={12}>
                  <Row className="gy-1">
                    <Col lg={12} md={12} xs={12}>
                      <div className="d-flex">
                        <TextInput
                          control={control}
                          name="code"
                          label={("TicketNumber")}
                          labelSize='flex-grow-1 form-row-inline label-small me-25'
                          errors={errors.code}
                          required={!watch('isAuto')}
                          disabled={watch('isAuto')}
                          placeholder={watch('isAuto') ? t('Automatically generate code') : ''}
                        />
                        {typeModal === 'Add' && <Input
                          className={`mx-50`}
                          defaultChecked={watch('isAuto')}
                          onChange={(e) => {
                            if ((typeModal === 'Add') && e.target.checked) {
                              getCodeAuto()
                              clearErrors('code')
                            }
                            setValue('isAuto', e.target.checked)
                          }}
                          type='checkbox'
                        />}
                      </div>
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <SelectTableBox
                        options={optionCustomer}
                        columns={defaultColumnsCustomer}
                        control={control}
                        name="customerId"
                        required={true}
                        placeholder={t("Select")}
                        handleAddNew={() => setTypeSubModal('AddCustomer')}
                        loadOptions={(a: any, b: any) => loadOptionsObject(a, b, 2)}
                        defaultValue={typeModal !== 'Add' ? { key: watch('customerCode'), name: watch('customerName') } : undefined}
                        label={t('Customer')}
                        labelComponent={(props: any) => {
                          return (
                            <div className="d-flex align-items-center">
                              <Avatar img={props.image} initials content={props.name ?? ''} contentStyles={{ height: 23, width: 23 }} imgHeight='23' imgWidth='23' />
                              <span className='ms-50'>{props.key} - {props.name}</span>
                            </div>)
                        }}
                        callback={(prop: any) => {
                          setValue('customerCode', prop.key)
                          setValue('customerName', prop.name)
                        }}
                        labelSize="label-small"
                        errors={errors.customerId}
                        disabled={disabledDetail || typeModal === 'UpdateHandle'}

                      />
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <TextInput
                        control={control}
                        name="note"
                        type='textarea'
                        label={t("Note")}
                        labelSize='flex-grow-1 form-row-inline label-small me-25'
                        disabled={disabledDetail || typeModal === 'UpdateHandle'}
                      />
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <div
                        className='form-row-inline d-flex label-small align-items-center'>
                        <Label className="form-label" style={{ marginTop: 0 }} >{t('Reference')}</Label>
                        <RefDocumentComponent
                          data={watch('reference')}
                          currentDocument={watch('id')}
                        />
                      </div>
                    </Col>
                  </Row>
                </Col>
                <Col lg={6} md={12} xs={12}>
                  <Row className="gy-1">
                    <Col lg={12} md={12} xs={12}>
                      <DatePickerInput
                        control={control}
                        name="date"
                        label={t("Created Date")}
                        errors={errors.date}
                        labelSize="label-small"
                        disabled={disabledDetail || typeModal === 'UpdateHandle'}
                      />
                    </Col>

                    <Col lg={12} md={12} xs={12}>
                      <SelectTableBox
                        options={listEmployee}
                        columns={defaultColumnsEmployee}
                        control={control}
                        name="employeeId"
                        label={t("Created By")}
                        labelSize='flex-grow-1 form-row-inline label-small me-25'
                        callback={(val: any) => {
                          setValue('employeeName', val.name)
                          setValue('departmentId', val.departmentId)
                          setValue('departmentName', val.departmentName)
                        }}
                        disabled={disabledDetail || typeModal === 'UpdateHandle'}
                      />
                    </Col>

                    <Col lg={12} md={12} xs={12}>
                      <TextInput
                        control={control}
                        name='departmentName'
                        label={t('part')}
                        labelSize='label-small'
                        errors={errors.departmentName}
                        disabled //={disabledDetail}
                      />
                    </Col>

                    <Col lg={12} md={12} xs={12}>
                      <DatePickerInput
                        control={control}
                        name="reportDate"
                        label={t("Deadline report")}
                        errors={errors.reportDate}
                        labelSize="flex-grow-1 form-row-inline label-small me-25"
                        disabled={disabledDetail || typeModal === 'UpdateHandle'}
                      />
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <SelectTableBox
                        control={control}
                        name='status'
                        label={t('Status')}
                        labelSize='flex-grow-1 form-row-inline label-small me-25'
                        options={statusApprove}
                        placeholder={t('SelectStatus')}
                        disabled={disabledDetail}
                      />
                    </Col>
                  </Row>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </Col>
    </Fragment>
  )
}

export default TabGeneral