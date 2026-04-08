import { Controller } from "react-hook-form"
import { Input, Label, FormFeedback } from "reactstrap"
import classnames from "classnames"
import { Fragment } from "react"
import { useTranslation } from "react-i18next"
import { isNullOrUndefined } from "@hooks/isNullOrUndefined"

interface IFFormInput {
  control: any,
  name: string,
  label: string,
  labelSize?: string,
  required?: boolean,
  errors?: any,
  classes?: string,
  height?: number | string,
  disabled?: boolean,
  row?: number,
  isLabel?: boolean,
  inLine?: boolean,
  autoFocus?: boolean,
  placeholder?: string,
  callback?: any
  readOnly?: boolean
}
const CurrencyInput = (props: IFFormInput) => {
  const { t } = useTranslation()
  const { control, name, label, labelSize, required, errors, height, disabled, row, isLabel, placeholder, autoFocus, inLine, callback, readOnly, classes, ...rest } = props

  const renderLabel = () => {
    return (
      <Fragment>
        {isLabel === false ? '' : <Label className="form-label" for={name}>{t(label ? label : '')} {required ? <span className="text-danger">*</span> : ''} </Label>}
      </Fragment>
    )
  }

  const renderInput = () => {
    return (
      <Fragment>
        <Controller
          name={name}
          control={control}
          render={({ field: { value, onChange } }) => (
            <Input
              value={!isNullOrUndefined(value) && value !== '' ? (typeof (value) !== 'number' && (value.endsWith(",") || (value.includes(",") && value.endsWith("0"))) ? value : new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 9 }).format(typeof (value) !== 'number' ? Number(value.replaceAll(/,/g, '.')) : value)) : ''}
              onChange={(val: any) => {
                let newVal = ''
                if (val.target?.value.endsWith(",")) {
                  if ((val.target?.value.match(/,/g) || []).length > 1) {
                    newVal = val.target?.value.slice(0, -1)
                  } else {
                    newVal = val.target?.value
                  }
                } else {
                  if ((val.target?.value.match(/,(0)/g) || []).length >= 1 && val.target?.value.endsWith("0")) {
                    newVal = val.target.value.replaceAll(/[^\d,]/g, '')
                  } else {
                    newVal = val.target.value.replaceAll(/[^\d,]/g, '').replaceAll(/,/g, '.')
                  }
                }
                onChange(newVal)
                if (callback) {
                  callback(newVal)
                }
              }}
              style={{ height: `${height}px` }}
              autoFocus={autoFocus}
              disabled={disabled}
              placeholder={placeholder}
              invalid={errors && true}
              rows={row}
              className={"h-100"}
              {...rest}
              readOnly={readOnly}
            />
          )}
        />
        {errors && <FormFeedback>{errors?.message}</FormFeedback>}
      </Fragment>
    )

  }
  return (
    <Fragment>
      <div
        className={classnames(' align', {
          [labelSize ? labelSize : '']: labelSize,
          [classes ? classes : '']: classes,
          'form-row-inline-error': errors
        }, inLine === false ? 'form-group ' : 'form-row-inline d-flex'
        )}
      >
        {renderLabel()}
        <div className={classnames('form-input-content', { 'hidden-label': isLabel === false })}>
          {renderInput()}
        </div>
      </div>
    </Fragment>
  )
}

export default CurrencyInput