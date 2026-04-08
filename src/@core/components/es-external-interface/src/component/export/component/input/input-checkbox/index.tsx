import { Controller } from "react-hook-form"
import { Input, Label } from "reactstrap"
import classnames from "classnames"
import React, { Fragment } from "react"
import { useTranslation } from "react-i18next"
import { renderLabel } from ".."

import { IFormInput } from '../../type'

const CheckboxInput = (props: IFormInput) => {
  const { t } = useTranslation()
  const { control, name, label, confirmHandle, labelSize, disabled, callback, isLabel, inLine, reverse, text, ...rest } = props

  const renderText = () => {
    return (
      <Fragment>
        {text ? <Label className="form-label ms-1 me-0" style={{ textAlign: 'left' }} for={name}>{t(text)} </Label> : ''}
      </Fragment>
    )
  }
  const handChange = ({ onChange, val }: any) => {
    onChange(val)
    if (callback) {
      callback(val)
    }
  }

  const renderInput = () => {
    return (
      <Fragment>
        <Controller
          name={name}
          control={control}
          render={({ field: { onChange, value, ...props } }) => (
            <Input
              {...rest}
              {...props}
              type='checkbox'
              disabled={disabled}
              checked={value}
              onChange={(val: any) => {
                if (confirmHandle) {
                  confirmHandle(handChange, onChange, val.target.checked)
                } else {
                  onChange(val.target.checked)
                  if (callback) {
                    callback(val.target.checked)
                  }
                }
              }}
            />
          )}
        />
      </Fragment>
    )
  }
  return (
    <Fragment>
      <div
        className={classnames(inLine === false ? 'form-group ' : 'form-row-inline d-flex', {
          [labelSize ? labelSize : '']: labelSize,
          reverse
        }
        )}
      >
        {renderLabel({ isLabel, name, label: label ?? '' })}
        <div className={classnames('form-input-content', { 'hidden-label': isLabel === false })}>
          {renderInput()}
          {renderText()}
        </div>
      </div>
    </Fragment>
  )
}

export default CheckboxInput