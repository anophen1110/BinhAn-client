import { Controller } from "react-hook-form"
import { Input, Label } from "reactstrap"
import classnames from "classnames"
import { Fragment } from "react"
import { useTranslation } from "react-i18next"

interface IRadioOptions {
  value: any,
  label: string
}

interface IFFormInput {
  control: any,
  name: string,
  label: string,
  labelSize: string,
  height?: number | string,
  disabled?: boolean,
  isLabel?: boolean,
  inLine?: boolean,
  callback?: any,
  marginElement?: number,
  radioOptions: IRadioOptions[]
}
const RadioInput = (props: IFFormInput) => {
  const { t } = useTranslation()
  const { control, name, label, labelSize, isLabel, marginElement, radioOptions, disabled, inLine, callback } = props

  const renderLabel = () => {
    return (
      <Fragment>
        {isLabel === false ? '' : <Label className="form-label" for={name}>{t(label)}</Label>}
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
            <Fragment>
              {radioOptions?.map((item: IRadioOptions, index: number) => {
                return (
                  <Fragment key={index}>
                    <Input
                      type="radio"
                      name={name}
                      className={'me-75'}
                      disabled={disabled ?? false}
                      style={{ marginLeft: index === 0 ? 0 : (marginElement ?? 50) }}
                      checked={value === item.value}
                      onChange={() => {                        
                        onChange(item.value)
                        if (callback) {                          
                          callback(item.value)
                        }
                      }
                      } />
                    <span style={{ fontSize: 13 }} onClick={() => {
                      if (!disabled) {  
                        if (callback) {                          
                          callback(radioOptions[index].value)
                        }                        
                        onChange(radioOptions[index].value)
                      }
                    }}>{t(item.label)}</span>
                  </Fragment>
                )
              })}
            </Fragment>
          )}
        />
      </Fragment>
    )

  }
  return (
    <Fragment>
      <div
        className={classnames(' align', {
          [labelSize ? labelSize : '']: labelSize
        }, inLine === false ? 'form-group ' : 'form-row-inline d-flex'
        )}
      >
        {renderLabel()}
        <div className={classnames('form-input-content cursor-pointer', { 'hidden-label': isLabel === false })}>

          {renderInput()}
        </div>
      </div>
    </Fragment>
  )
}

export default RadioInput