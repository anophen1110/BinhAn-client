import { Controller } from "react-hook-form"
import { FormFeedback } from "reactstrap"
import classnames from "classnames"
import React, { Fragment } from "react"
import { isNullOrUndefined } from "../../utils"
import { renderLabel } from ".."
import { IFFormInput_InputNumber } from "../../type"
import InputNumber from "rc-input-number"
import { Minus, Plus } from "becoxy-icons"

const NumberInput = (props: IFFormInput_InputNumber) => {
  const {
    control,
    name, min, max,
    label, labelSize,
    required, errors,
    disabled, isLabel,
    placeholder,
    inLine, callback,
    classes, width, 
    ...rest } = props

  const renderInput = () => {
    return (
      <Fragment>
        <Controller
          name={name}
          control={control}
          render={({ field: { value, onChange } }) => {

            return (
              <InputNumber
                {...rest}
                value={!isNullOrUndefined(value) ? value : 0}
                onChange={(val: any) => {
                  onChange(val)
                  if (callback) {
                    callback(val)
                  }
                }}
                upHandler={<Plus />}
                downHandler={<Minus />}
                min={min}
                max={max}
                placeholder={placeholder}
                disabled={disabled}
              />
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
          [classes ? classes : '']: classes,
          'form-row-inline-error': errors
        }, inLine === false ? 'form-group ' : 'form-row-inline d-flex'
        )}
      >
        {renderLabel({ isLabel, name, label, required })}
        <div style={{ width: width ? width : undefined }} className={classnames('form-input-content', { 'hidden-label': isLabel === false })}>
          {renderInput()}
        </div>
      </div>
    </Fragment >
  )
}

export default NumberInput