import { Controller } from "react-hook-form"
import {Label, FormFeedback} from "reactstrap"
import classnames from "classnames"
import {
  Fragment,
  useRef
} from "react"
import { useTranslation } from "react-i18next"
import { NumericFormat } from "react-number-format"
import { isNullOrUndefined } from "@hooks/isNullOrUndefined"
import {checkDecimalSeparator, checkThousandSeparator, typeDecimal} from "@utils/Utils"
import {useSelector} from "react-redux"
import { currencies, defaultNumericConfig } from "@src/domain/constants/constantConfigNumeric"

interface IFormInput {
  control: any,
  name: string,
  label: string,
  labelSize?: any,
  required?: boolean,
  errors?: any,
  height?: number | string,
  disabled?: boolean,
  isLabel?: boolean,
  inLine?: boolean,
  placeholder?: string
  min?: number
  max?: number
  step?: number
  format?: string
  title?: string
  currency?: string
  callback?: any,
  showSpinButton?: boolean
  allowNegative?: boolean
  thousandSeparator?: any
  decimalSeparator?: any
  decimalScale?: number | undefined
  fixedDecimalScale?: boolean | undefined
  prefix?: string | undefined
  suffix?: string | undefined
}


const NumericInputCustom = (props: IFormInput) => {
  const { t } = useTranslation()
  const inputRef: any = useRef(null)

  const config = useSelector((state: any) => state.menu?.configNumber)
  const configNumber = config?.value ? JSON.parse(config.value) : defaultNumericConfig

  const {
    control,
    name,
    label,
    labelSize,
    required,
    errors,
    disabled,
    isLabel,
    placeholder,
    min,
    max,
    // step,
    inLine,
    callback,
    title,
    thousandSeparator,
    decimalSeparator,
    decimalScale,
    fixedDecimalScale,
    allowNegative,
    currency
  } = props

  const renderLabel = () => {
    return (
      <Fragment>
        {isLabel === false ? '' : <Label className="form-label" title={title} for={name}>{t(label)} {required ? <span className="text-danger">*</span> : ''} </Label>}
      </Fragment>
    )
  }

  const renderInput = () => {
    return (
      <Fragment>
        <div>
          <Controller

            name={name}
            control={control}
            render={({ field: { onChange, value } }) => {

              let floatValue = parseFloat(value)
              // let stringValue = value ? value.toString() : ''
              const thousandSeparators = thousandSeparator ? thousandSeparator : configNumber?.thousandSeparatorDisplay
              const decimalSeparators = decimalSeparator ? decimalSeparator : configNumber?.decimalSeparatorDisplay
              const numericFormatProps = {
                value: !isNullOrUndefined(value) ? value : '',
                thousandSeparator: checkThousandSeparator(thousandSeparators, decimalSeparators),
                decimalSeparator: checkDecimalSeparator(thousandSeparators, decimalSeparators),
                allowNegative: (allowNegative ? allowNegative : configNumber?.allowNegative) ?? false,
                prefix: currency && currency !== 'VND' ? currencies[currency].symbol : configNumber?.prefix, //symbol currency phía trước
                suffix: currency && currency === 'VND' ? ` ${currencies[currency].symbol}` : configNumber?.suffix, //symbol currency phía sau
                decimalScale: (decimalScale || decimalScale === 0) ? decimalScale : typeDecimal('quantity'),
                fixedDecimalScale: fixedDecimalScale ?? false
              }

              return (
                <NumericFormat

                  getInputRef={inputRef}
                  {...numericFormatProps}

                  className={classnames('form-control text-right', {
                    'is-invalid': errors
                  })}

                  onValueChange={(values: any) => {
                    floatValue = values?.floatValue
                    const textBeforeDot = values?.value.split('.')[1]
                    onChange(textBeforeDot ? parseFloat(values?.value).toFixed(textBeforeDot.length) : values?.floatValue)
                  }}

                  onFocus={(e) => {
                    e.target.setSelectionRange(0, e.target.innerText.length - 1)
                  }}

                  onChange={() => {
                    if (callback) {
                      callback(floatValue)
                    }
                  }}

                  onBlur={() => {
                    if (max && floatValue > max) {
                      onChange(max)
                    } else if (min && floatValue < min) {
                      onChange(min)
                    } else {
                      onChange(floatValue)
                    }

                  }}
                  placeholder={placeholder}
                  disabled={disabled}
                />
              )
            }}
          />
          {errors && <FormFeedback>{errors?.message}</FormFeedback>}
        </div>

      </Fragment>
    )

  }
  return (
    <Fragment>
      <div
        className={classnames(' align', {
          [labelSize ? labelSize : '']: labelSize,
          'form-row-inline-error': errors
        }, inLine === false ? 'form-group ' : 'form-row-inline d-flex'
        )}
      >
        {renderLabel()}
        <div className={classnames('form-input-content numericTextBox-edit',
          { 'hidden-label': isLabel === false })}
        style={{
          backgroundColor: disabled ? "#efefef" : "",
          borderRadius: disabled ? 5 : 0
        }}>

          {renderInput()}
        </div>
      </div>
    </Fragment>
  )
}

export default NumericInputCustom
