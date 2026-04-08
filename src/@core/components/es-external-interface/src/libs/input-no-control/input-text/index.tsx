import { Input } from "reactstrap"
import React, { Fragment, useEffect, useState } from "react"
import { InputType } from "reactstrap/types/lib/Input"
import * as Icon from 'becoxy-icons'
import classNames from "classnames"
import styled from "styled-components"

interface IFFormInput {
  name?: string,
  type?: InputType,
  height?: number | string,
  width?: number | string,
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
export const BoxInput = styled.div`
  display: flex;
  position: relative;
  align-items: center;
  .input__value{
    z-index: 1;
    &.is-clearable{
      padding-right: 25px !important;
    }
    
  }
  .input__clear-icon{
    position: absolute;
    right: 5px;
    z-index: 10;
  }
`
const TextInputNoCtrl = (props: IFFormInput) => {
  const {
    name, type, height, width, disabled, row,
    placeholder, autoFocus, callback, onBlur, value, setValue, isChangeValueOnEnter, ...rest
  } = props
  const id = `input-text-${name ?? ''}`
  const [v, sV] = useState<any>(value ?? '')
  
  useEffect(() => {
    sV(value)
  }, [value])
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
    if (val.key === 'Enter') {
      const _v = (val.target.value ?? '').trim()    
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
              const _v = (val.target.value ?? '')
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
            style={{ height: `${height}px`, width: `${width}px` }}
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