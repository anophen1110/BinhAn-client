import { Controller } from "react-hook-form"
import { Label, FormFeedback } from "reactstrap"
import AsyncSelect from "react-select/async"
import classnames from "classnames"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import {Fragment} from "react"
import {useTranslation} from "react-i18next"

interface IAsyncSelectBox {
  name: string,
  control: any,
  // options: any[],
  isMulti?: boolean,
  isLabel?: boolean,
  inLine?: boolean,
  labelComponent?: any,
  defaultOptions: any[],
  loadOptions?: any,
  placeholder?: string,
  disabled?: boolean,
  label?: any
  labelSize?: any
  required?: boolean
  errors?: any,
  cssClass?: string
  callback?: any
  isClearable?: boolean,
}
const AsyncSelectBox = (props: IAsyncSelectBox) => {
  const { t } = useTranslation()
  const {
    isMulti, isLabel, labelComponent, defaultOptions, loadOptions, control, placeholder, disabled, 
    name, label, labelSize, required, errors, inLine, callback, isClearable, ...rest 
  } = props
  const id = `async-select-${name}`
  return (
    <Fragment>
      <div
        className={classnames(inLine === false ? 'form-group ' : 'form-row-inline d-flex', 'align', {
          [labelSize ? labelSize : '']: labelSize,
          'form-row-inline-error': errors}
        )}>

        {isLabel === false ? '' : <Label className="form-label" for={id}>{t(label)} {required ? <span className="text-danger">*</span> : ''} </Label>}

        <div className={classnames('form-input-content', {'hidden-label': isLabel === false})}>

          <Controller
            name={name}
            control={control}
            render={({ field: { value, onChange } }) => (
              
              <AsyncSelect
                id={id}
                {...rest}
                value={(isMulti && value?.length > 0) ? (value.map((x: any) => defaultOptions?.find((e: any) => e.value === x))) : (!isNullOrUndefined(value) && value !== '') ? defaultOptions?.find((val: any) => val.value === value) : ''}
                onChange={(val: any) => {
                  onChange((val && isMulti) ? val.map((item: any) => item.value) : (val && !isMulti) ? val.value : null)
                  if (isMulti) {
                    val.forEach((e:any) => {
                      const n = defaultOptions.find(a => a.value === e.value)                                            
                      if (isNullOrUndefined(n)) {
                        defaultOptions.unshift(e)
                      }
                    })                    
                  }
                  if (callback) {
                    callback(val)
                  }
                }}
                isClearable={isClearable}
                isMulti={isMulti}
                placeholder={placeholder}
                classNamePrefix="select"
                className={`react-select ${errors && 'is-invalid'}`}
                isDisabled={disabled}
                menuPosition="fixed"
                loadOptions={loadOptions}
                cacheOptions
                defaultOptions={defaultOptions}
                formatOptionLabel={labelComponent ? labelComponent : undefined}
              />
            )}
          />
          {errors && <FormFeedback>{errors?.message}</FormFeedback>}
        </div>
      </div>
    </Fragment>
  )
}

export default AsyncSelectBox