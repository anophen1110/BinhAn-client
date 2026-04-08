import { Controller } from "react-hook-form"
import { Input, FormFeedback } from "reactstrap"
import classnames from "classnames"
import React, { Fragment } from "react"
import { isNullOrUndefined } from "../../utils"
import { renderLabel } from ".."
import { IFFormInput_InputText } from '../../type'

// type InputType = 'text' | 'textarea' | 'email' | 'number'


const TextInput = (props: IFFormInput_InputText) => {
  const { control, id, name, min, max, type, label, labelSize, required, errors, height, disabled, row, isLabel, placeholder, autoFocus, inLine, callback, readOnly, classes, ...rest } = props

  const renderInput = () => {
    return (
      <Fragment>
        <Controller
          name={name}
          control={control}
          render={({ field: { value, onChange } }) => (
            <Input
              id={id}
              value={!isNullOrUndefined(value) ? value : ''}
              onChange={(val: any) => {
                if (min || max) {
                  if (min && Number(val.target.value) >= min) {
                    onChange(val.target.value)
                    if (callback) {
                      callback(val)
                    }
                  }
                  if (max && Number(val.target.value) <= max) {
                    onChange(val.target.value)
                    if (callback) {
                      callback(val)
                    }
                  }
                } else {
                  onChange(val.target.value)
                  if (callback) {
                    callback(val)
                  }
                }
              }}
              style={{ height: `${height}px` }}
              autoFocus={autoFocus}
              disabled={disabled}
              placeholder={placeholder}
              type={type ? type : 'text'}
              invalid={errors && true}
              className={"h-100"}
              rows={row}
              min={min}
              max={max}
              readOnly={readOnly}
              {...rest}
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
        {renderLabel({ isLabel, name, label, required })}
        <div className={classnames('form-input-content', { 'hidden-label': isLabel === false })}>
          {renderInput()}
        </div>
      </div>
    </Fragment>
  )
}

export default TextInput