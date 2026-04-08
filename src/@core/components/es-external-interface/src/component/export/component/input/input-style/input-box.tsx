import { Controller } from "react-hook-form"
import { FormFeedback } from "reactstrap"
import classnames from "classnames"
import React, { Fragment } from "react"
import { InputStyleComponent } from "."
import { renderLabel } from ".."
import { IFFormInput_Style } from '../../type'

const StyleInput = (props: IFFormInput_Style) => {
  const { control, name, label, labelSize, required, errors,
    height, disabled, isLabel, inLine, classes,
    disabledBackgroundColor,
    disabledFontFamily,
    disabledFontSize,
    disabledBold,
    disabledItalic,
    disabledUnderline } = props

  const renderInput = () => {
    return (
      <Fragment>
        <Controller
          name={name}
          control={control}
          render={({ field: { value, onChange } }) => {
            return (<InputStyleComponent
              disabledBackgroundColor={disabledBackgroundColor}
              disabledFontFamily={disabledFontFamily}
              disabledFontSize={disabledFontSize}
              disabledBold={disabledBold}
              disabledItalic={disabledItalic}
              disabledUnderline={disabledUnderline}
              disabled={disabled}
              value={value}
              onChange={onChange} />)
          }
          }
        />
        {errors && <FormFeedback>{errors?.message}</FormFeedback>}
      </Fragment >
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
        <div style={{ height: `${height}px` }} className={classnames('form-input-content', { 'hidden-label': isLabel === false })}>
          {renderInput()}
        </div>
      </div>
    </Fragment>
  )
}
export default StyleInput