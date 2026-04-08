import { DatePickerComponent } from "@syncfusion/ej2-react-calendars"
import classnames from "classnames"
import { Fragment, useRef } from "react"
import { Controller } from "react-hook-form"
import { useTranslation } from "react-i18next"
import { FormFeedback, Label } from "reactstrap"
import { L10n, loadCldr, setCulture } from '@syncfusion/ej2-base'
import themeConfig from "@src/configs/themeConfig"

interface IDatepicker {
  control: any,
  name: string,
  label: string,
  labelSize?: any,
  required?: boolean,
  errors?: any,
  isLabel?: boolean
  min?: any
  max?: any,
  callback?: any,
  inLine?: boolean
  disabled?: boolean
  dateFormat?: string
  // enableMask?: boolean
  
  readOnly?: boolean
}
const DatePickerInput = (props: IDatepicker) => {
  const lag = window.localStorage.getItem('i18nextLng')
  const lang = lag ? lag : 'vi'
  const { control, name, label, labelSize, required, errors, isLabel, disabled, readOnly, min, max, inLine, dateFormat, callback, ...rest } = props
  const { t } = useTranslation()
  const dateRef: any = useRef(null)


  loadCldr()
  L10n.load(require(`@public/assets/data/locales/${lang}.json`)) // load corresponding culture text

  loadCldr(
    require(`@src/assets/cldr-data/main/${lang}/ca-gregorian.json`),
    require(`@src/assets/cldr-data/main/${lang}/numbers.json`),
    require(`@src/assets/cldr-data/main/${lang}/timeZoneNames.json`),
    require("@src/assets/supplemental/numberingSystems.json")
  )
 
  setCulture(lang) // Change the Grid culture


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

  const onClick = () => {
    if (dateRef) {
      dateRef.current.show()
    }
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
        <div
          className='form-input-content'
        >
          <Controller
            name={name}
            control={control}
            render={({ field: { value, onChange } }) => {

              return (
                <DatePickerComponent
                  {...rest}

                  locale= {lang}
                  ref={dateRef}
                  onClick={onClick}
                  openOnFocus={true}
                  form={name}
                  enableMask={true}
                  // enableMask={enableMask}
                  maskPlaceholder={{day: 'dd', month: 'mm', year: 'yyyy'}}
                  cssClass={classnames('sync-datepicker', errors ? 'is-invalid' : '')}
                  value={value}
                  // value={lang ? new Date(2026, 0, 22) : undefined}
                  serverTimezoneOffset={(new Date().getTimezoneOffset()) / (-60)}
                  enabled={!disabled}
                  className= 'form-control'
                  change={(date: any) => {
                    const newValue = checkNull(date?.value) ? date.value : null
                    onChange(newValue)
                    if (callback) {
                      callback(newValue)
                    }
                  }}
                  onChange={(date: any) => {
                    if (callback) {
                      callback(date?.value)
                    }
                  }}
                  format= {dateFormat ?? themeConfig.system.dateFormat}
                  min={min}
                  max={max}
                  disabled={disabled}
                  readonly={readOnly}
                />
              )
            }}
          />
          {errors && <FormFeedback>{errors?.message}</FormFeedback>}
        </div>
      </div>
    </Fragment>
  )
}
export default DatePickerInput