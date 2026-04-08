import { Controller } from "react-hook-form"
import { Label, FormFeedback, InputGroup, InputGroupText } from "reactstrap"
import classnames from "classnames"
import { Fragment } from "react"
import { useTranslation } from "react-i18next"
import { InputType } from "reactstrap/types/lib/Input"
import { isNullOrUndefined } from "@hooks/isNullOrUndefined"
import {NumericFormat} from "react-number-format"
import {checkDecimalSeparator, checkThousandSeparator, numericFormatted} from "@utils/Utils"
import {useSelector} from "react-redux"
import { InfoText } from "becoxy-icons"
import { TooltipComponent } from '@syncfusion/ej2-react-popups'
import { defaultNumericConfig } from "@src/domain/constants/constantConfigNumeric"
// type InputType = 'text' | 'textarea' | 'email' | 'number'

interface IFFormInput {
  control: any,
  name: string,
  type?: InputType,
  label: string,
  labelSize?: string,
  required?: boolean,
  errors?: any,
  height?: number | string,
  disabled?: boolean,
  row?: number,
  isLabel?: boolean,
  inLine?: boolean,
  autoFocus?: boolean,
  placeholder?: string,
  callback?: any
  readOnly?: boolean,
  handleGroupClick?: any,
  // iconGroup?: any
  max?: number
  min?: number
  allowNegative?: any
  prefix?: any
  suffix?: any
  thousandSeparator?: string
  decimalSeparator?: string
  decimalScale?: number | undefined
  fixedDecimalScale?: boolean
  operator?: string
  originCurrency?: string
  exchangeCurrency?: string
}
const RateInputGroup = (props: IFFormInput) => {
  const { t } = useTranslation()

  const config = useSelector((state: any) => state.menu?.configNumber)
  const configNumber = config?.value ? JSON.parse(config.value) : defaultNumericConfig
  const {
    control,
    name,
    label,
    labelSize,
    required,
    errors,
    // height,
    disabled,
    // row,
    isLabel,
    placeholder,
    // autoFocus,
    inLine,
    callback,
    readOnly,
    handleGroupClick,
    // iconGroup,
    max,
    min,
    allowNegative,
    thousandSeparator,
    decimalSeparator,
    prefix,
    suffix,
    decimalScale,
    fixedDecimalScale,
    operator,
    originCurrency,
    exchangeCurrency
  } = props

  const renderLabel = () => {
    return (
      <Fragment>
        {isLabel === false ? '' : <Label className="form-label" for={name}>{t(label)} {required ? <span className="text-danger">*</span> : ''} </Label>}
      </Fragment>
    )
  }

  const renderInput = () => {
    return (
      <Fragment>
        <Controller
          name={name}
          control={control}
          render={({ field: { value, onChange } }) => {
            let floatValue = parseFloat(value)
            // let stringValue = value ? value.toString() : ''
            const thousandSeparators = thousandSeparator ? thousandSeparator : configNumber?.thousandSeparatorDisplay
            const decimalSeparators = decimalSeparator ? decimalSeparator : configNumber?.decimalSeparatorDisplay
            const val = !isNullOrUndefined(value) ? value : ''
            const numericFormatProps = {
              // value: !isNullOrUndefined(value) ? value : '',
              thousandSeparator: checkThousandSeparator(thousandSeparators, decimalSeparators),
              decimalSeparator: checkDecimalSeparator(thousandSeparators, decimalSeparators),
              allowNegative: (allowNegative ? allowNegative : configNumber?.allowNegative) ?? false,
              prefix:prefix ? prefix  : configNumber?.prefix,
              suffix: suffix ? suffix : configNumber?.suffix,
              // decimalScale: decimalScale ? decimalScale : configNumber?.decimalScale,
              // fixedDecimalScale: (fixedDecimalScale ? fixedDecimalScale : configNumber?.fixedDecimalScale) ?? false

              decimalScale: decimalScale ? decimalScale : undefined,
              fixedDecimalScale: fixedDecimalScale ?? false
            }

            const formated = numericFormatted({value, type: 'rate'})
            
            return (
              <InputGroup className=''>

                <NumericFormat
                  // getInputRef={inputRef}
                  value={val}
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
                  readOnly={readOnly}
                  disabled={disabled}
                />
                <TooltipComponent content={isNullOrUndefined(value) || isNaN(value) ? '' : operator ? `1 ${exchangeCurrency} = 1 ${operator} ${formated} ${originCurrency}` : `1 ${exchangeCurrency} = ${formated} ${originCurrency}`}>
                  <InputGroupText
                    className='cursor-pointer'
                    onClick={handleGroupClick}
                    style={{
                      paddingLeft: '0.4rem',
                      paddingRight: '0.4rem'
                    }}
                  >
                    <InfoText fontSize={16} style={{strokeWidth: 1.5}}/>
                  </InputGroupText>
                </TooltipComponent>


              </InputGroup>
            )
          }}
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

export default RateInputGroup
