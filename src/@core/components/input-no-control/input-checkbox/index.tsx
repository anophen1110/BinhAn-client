import { Input, Label } from "reactstrap"
import classnames from "classnames"
import { Fragment } from "react"
import { useTranslation } from "react-i18next"
import { generateUUID } from "@src/utility/Utils"

interface IFormInput {
  label: string,
  labelSize?: string,
  disabled?: boolean,
  callback?: any,
  isLabel?: boolean,
  inLine?: boolean
  reverse?: boolean
  text?: string
  classname?: string
  classnameInput?: string
  checked: boolean
}
const CheckboxInput = (props: IFormInput) => {
  const { t } = useTranslation()
  const { checked, label, labelSize, isLabel, inLine, reverse, text, classname, classnameInput, ...rest } = props
  const name = generateUUID()
  const id = `checkbox-${name}`
  const renderLabel = () => {
    return (
      <Fragment>
        {isLabel === false ? '' : <Label className="form-label" for={id}>{t(label)} </Label>}
      </Fragment>
    )
  }

  const renderInput = () => {
    return <Input
      id={id}
      {...rest}
      {...props}
      className={classnameInput}
      type='checkbox'
      disabled={true}
      checked={checked ?? false}
    />
  }
  return (
    <Fragment>
      <div
        className={classnames(inLine === false ? 'form-group ' : 'form-row-inline d-flex', {
          [labelSize ? labelSize : '']: labelSize,
          [classname ? classname : '']: classname,
          reverse
        }
        )}
      >
        {renderLabel()}
        <div className={classnames('form-input-content', { 'hidden-label': isLabel === false })}>
          {renderInput()}
          {text && <label htmlFor={name} className="ms-1">{t(text)}</label>}
        </div>
      </div>
    </Fragment>
  )
}

export default CheckboxInput