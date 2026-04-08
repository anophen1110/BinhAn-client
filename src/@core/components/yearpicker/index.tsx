import { Controller } from "react-hook-form"
import { Label, FormFeedback } from "reactstrap"
import classnames from "classnames"
import { DatePickerComponent } from "@syncfusion/ej2-react-calendars"
import { Fragment } from "react"
import { useTranslation } from "react-i18next"
interface IDatepicker {
  control: any,
  name: string,
  label: string,
  placeholder?: string,
  labelSize?: any,
  required?: boolean,
  errors?: any,
  isLabel?: boolean
  min?: any
  max?: any,
  inLine?: boolean
  callback?: any
}
const YearPickerInput = (props: IDatepicker) => {

  const { control, name, label, placeholder, labelSize, required, errors, isLabel, min, max, inLine, callback, ...rest } = props
  const { t } = useTranslation()

  const checkNull = (d: any) => {
    if (d === null || d === undefined) {
      return false
    }
    return true
  }

  const renderLabel = () => {
    return (
      <Fragment>
        {isLabel === false ? '' : <Label className="form-label" for={name}>{t(label)} {required ? <span className="text-danger">*</span> : ''} </Label>}
      </Fragment>
    )
  }

  return (
    <Fragment>
      <div
        className={classnames(' align', {
          [labelSize]: labelSize,
          'form-row-inline-error': errors
        }, inLine === false ? 'form-group ' : 'form-row-inline d-flex')}
      >
        {renderLabel()}
        <div className={classnames('form-input-content', { 'hidden-label': isLabel === false })}>
          <Controller
            name={name}
            control={control}
            render={({ field: { value, onChange } }) => (
              <DatePickerComponent
                openOnFocus={true}
                form={name}
                cssClass={classnames('sync-datepicker', errors ? 'is-invalid' : '')}
                value={new Date(value, 1)}
                serverTimezoneOffset={0}
                className='form-control'
                onChange={(date: any) => {
                  onChange(checkNull(date?.value) ? date.value.getFullYear() : undefined)
                  if (callback) {
                    callback(date.value.getFullYear())
                  }
                }}
                change={(date: any) => {
                  onChange(checkNull(date?.value) ? date.value.getFullYear() : undefined)
                  if (callback) {
                    callback(date.value.getFullYear())
                  }
                }}
                format={'yyyy'}
                start="Decade"
                placeholder={placeholder ? t(placeholder) : ''}
                depth="Decade"
                min={min}
                max={max}
                {...rest}
              />
            )}
          />
          {errors && <FormFeedback>{errors?.message}</FormFeedback>}
        </div>
      </div>
    </Fragment>
  )
}
export default YearPickerInput