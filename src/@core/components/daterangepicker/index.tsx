import { Controller } from "react-hook-form"
import { Label, FormFeedback } from "reactstrap"
import classnames from "classnames"
import { DateRangePickerComponent } from "@syncfusion/ej2-react-calendars"
import {Fragment, useRef} from "react"
import { useTranslation } from "react-i18next"
import themeConfig from "@configs/themeConfig"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
interface IDatepicker {
  control: any,
  name: string,
  typeInput?: 'date' | 'datetime',
  label: string,
  labelSize?: any,
  required?: boolean,
  disabled?: boolean,
  errors?: any,
  isLabel?: boolean
  min?: any
  max?: any
  callback?: any,
  inLine?: boolean,
}
const DateRangePickerInput = (props: IDatepicker) => {

  const { control, name, label, labelSize, required, disabled, errors, isLabel, min, max, callback, inLine, typeInput, ...rest } = props
  const { t } = useTranslation()
  const dateRef: any = useRef(null)
  const renderLabel = () => {
    return (
      <Fragment>
        {isLabel === false ? '' : <Label className="form-label" for={name}>{t(label)} {required ? <span className="text-danger">*</span> : ''} </Label>}
      </Fragment>
    )
  }

  const onClick = () => {
    if (dateRef) {
      dateRef.current.show()
    }
  }

  return (
    <Fragment>
      <div
        className={classnames(inLine === false ? 'form-group ' : 'form-row-inline d-flex', {
          [labelSize]: labelSize,
          'form-row-inline-error': errors
        })}
      >
        {renderLabel()}
        <div className='form-input-content'>
          <Controller
            name={name}
            control={control}
            render={({ field: { value, onChange } }) => {
              return  <DateRangePickerComponent
                // placeholder={t('NeedDate')}
                ref={dateRef}
                onClick={onClick}
                startDate={value?.length > 0 ? value[0] : undefined}
                endDate={value?.length > 0 ? value[1] : undefined}
                onChange={(val: any) => {
                  if (callback) {
                    callback(val)
                  }
                  if (!isNullOrUndefined(val.target?.value)) {
                    onChange(val.target?.value)
                  } else {
                    onChange(undefined)
                  }
                }}
                disabled={disabled}
                serverTimezoneOffset={(new Date().getTimezoneOffset()) / (-60)}
                className='form-control'
                cssClass={classnames('sync-datepicker', errors ? 'is-invalid' : '')}
                format={typeInput === 'datetime' ? themeConfig.system.dateTimeFormat : themeConfig.system.dateFormat}
                min={min}
                max={max}
                openOnFocus={true}
                {...rest}
              />
            }}
          />
          {errors && <FormFeedback>{errors?.message}</FormFeedback>}
        </div>
      </div>
    </Fragment>
  )
}
export default DateRangePickerInput
