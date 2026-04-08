import { Controller } from "react-hook-form"
import { Label, FormFeedback } from "reactstrap"
import classnames from "classnames"
import { Fragment, useState } from "react"
import { useTranslation } from "react-i18next"
import CreatableSelect from "react-select/creatable"

// type InputType = 'text' | 'textarea' | 'email' | 'number'

interface IFFormInput {
  control: any,
  name: string,
  label: string,
  labelSize?: string,
  required?: boolean,
  errors?: any,
  disabled?: boolean,
  isLabel?: boolean,
  inLine?: boolean,
  autoFocus?: boolean,
  setValue?: any
}

const createOption = (label: string) => ({
  label,
  value: label
})

const CreateInput = (props: IFFormInput) => {
  const { t } = useTranslation()
  const { control, name, label, labelSize, required, errors, isLabel, inLine, ...rest } = props
  const components = {
    DropdownIndicator: null
  }

  const [inputValue, setInputValue] = useState<any>("")

  const renderLabel = () => {
    return (
      <Fragment>
        {isLabel === false ? '' : <Label className="form-label" for={name}>{t(label ? label : '')} {required ? <span className="text-danger">*</span> : ''} </Label>}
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
            <CreatableSelect
              components={components}
              inputValue={inputValue}
              isClearable
              classNamePrefix="select"
              className="react-select"
              isMulti
              menuIsOpen={false}
              onChange={(newValue) => {
                onChange(newValue.map((item: any) => item.value))
              }}
              onInputChange={(newValue) => setInputValue(newValue)}
              onKeyDown={(event) => {
                if (!inputValue) {
                  return
                }
                /*eslint-disable */
                switch (event.key) {
                  case "Enter":
                  case "Tab":
                    onChange([...value, inputValue])
                    setInputValue("")
                    event.preventDefault()
                }
                /*eslint-disable */
              }}
              placeholder=""
              value={value ? value.map((item: string) => { return createOption(item) }) : []}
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

export default CreateInput