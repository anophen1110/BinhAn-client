import { Input } from "reactstrap"
import { Fragment, useState } from "react"
import { InputType } from "reactstrap/types/lib/Input"
import { BoxInput } from "@components/react-input"
import * as Icon from 'becoxy-icons'
import classNames from "classnames"

interface IFFormInput {
  name?: string,
  type?: InputType,
  height?: number | string,
  disabled?: boolean,
  row?: number,
  autoFocus?: boolean,
  placeholder?: string,
  callback?: any
  onBlur?: any
  value?: any
  setValue?: any
  isChangeValueOnEnter?: boolean
}
const TextInputNoCtrl = (props: IFFormInput) => {
  const {
    name, type, height, disabled, row,
    placeholder, autoFocus, callback, onBlur, value, setValue, isChangeValueOnEnter, ...rest
  } = props
  const id = `input-text-${name ?? ''}`
  const [v, sV] = useState<any>(value)
  const onChangeValue = (val: any) => {
    sV(val)
  }
  const onSetValue = (val: any) => {
    if (setValue) {
      setValue(val)
    }
    if (callback) {
      callback(val)
    }
  }
  const handelClear = () => {
    onChangeValue('')
    onSetValue('')
  }
  const onKeyPress = (val: any) => {
    const _v = (val.target.value ?? '').trim()    
    if (val.key === 'Enter') {
      onSetValue(_v)
    }
  }

  const renderInput = () => {
    return (
      <Fragment>
        <BoxInput>
          <Input
            id={id}
            value={v}
            onChange={(val: any) => {
              const _v = (val.target.value ?? '').trim()
              if (v !== _v) {
                onChangeValue(_v)
                if (isChangeValueOnEnter) {
                } else {
                  onSetValue(_v)
                }
              }
            }}
            onBlur={(val: any) => {
              if (onBlur) {
                onBlur(val)
              }
            }}
            className={classNames('input__value', {
              'is-clearable': v
            })}
            style={{ height: `${height}px` }}
            autoFocus={autoFocus}
            disabled={disabled}
            placeholder={placeholder}
            type={type ? type : 'text'}
            rows={row}
            onKeyDown={onKeyPress}
            {...rest}
          />
          {v ? <Icon.X className='input__clear-icon' onClick={handelClear} strokeWidth={3} fontSize={16} /> : ''}
        </BoxInput>
      </Fragment>
    )

  }
  return renderInput()
}

export default TextInputNoCtrl