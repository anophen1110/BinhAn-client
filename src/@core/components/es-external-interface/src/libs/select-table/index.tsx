import { Controller } from "react-hook-form"
import { FormFeedback, Input, Label } from "reactstrap"
import classnames from "classnames"
import React, { Fragment } from "react"
import { useTranslation } from "react-i18next"
import { isNullOrUndefined } from "../../func"
import { ColumnsType } from "rc-master-ui/es/table"
import { SelectComp } from "../select/select"
import '../../ultility/css/css.scss'
interface ISelectTableBox {
  name: string,
  control: any,
  defaultValue?: any,
  isMulti?: boolean,
  isLabel?: boolean,
  inLine?: boolean,
  labelComponent?: any,
  options: any[],
  loadOptions?: any,
  placeholder?: string,
  disabled?: boolean,
  label?: any
  labelSize?: any
  required?: boolean
  errors?: any,
  cssClass?: string
  callback?: any
  confirmHandle?: any
  columns?: ColumnsType
  footerComponent?: any
  handleAddNew?: any
  fieldLabel?: string
  fieldValue?: string
  isClearable?: boolean
  noHeader?: boolean
  desciptionLabel?: string,
  classLabel?: string,
  showFooter?: boolean,
  allowCreate?: boolean
  onPaste?: any
  onOpenMenu?: any
  onCloseMenu?: any
  userSubject?: any
  isView?: boolean
  nameView?: string
}

interface IPropLabel {
  required?: boolean,
  label: string,
  name: string,
  classLabel?: string
  isLabel?: boolean,
  desciptionLabel?: string
}
const renderLabel = (props: IPropLabel) => {
  const { t } = useTranslation()
  const { isLabel, desciptionLabel, classLabel, name, label, required } = props
  return (
    <Fragment>
      {isLabel === false ? '' : (!isNullOrUndefined(desciptionLabel) && desciptionLabel !== '') ? <Label className={classLabel} for={name}>
        {t(label ? label : '')} {required ? <span className="text-danger">*</span> : ''}
      </Label> : <Label className={classLabel} for={name}>
        {t(label ? label : '')} {required ? <span className="text-danger">*</span> : ''}
      </Label>}
    </Fragment>
  )
}
const SelectTableBox = (props: ISelectTableBox) => {
  const { isMulti, isLabel,
    // confirmHandle,
    fieldValue, fieldLabel,
    //  labelComponent, 
    options,
    loadOptions, control, placeholder, disabled,
    //  allowCreate, onPaste, onOpenMenu, onCloseMenu,
    name, label, labelSize, required, errors, inLine, callback, desciptionLabel, classLabel,
    isClearable, 
    columns, 
    // defaultValue, handleAddNew, 
    // showFooter, footerComponent, userSubject, 
    isView, nameView, ...rest
  } = props
  // const handChange = ({ onChange, val }: any) => {
  //   if (isMulti) {
  //     onChange((val?.length ?? 0) > 0 ? val.map((item: any) => item[fieldValue ?? 'value']) : [])
  //   } else {
  //     onChange(!isNullOrUndefined(val) ? val[fieldValue ?? 'value'] : undefined)
  //   } if (callback) {
  //     callback(val)
  //   }
  // }
  // const footer = () => {
  //   return <div className="bt-1 d-flex">
  //     {footerComponent && footerComponent()}
  //     <Button outline color='primary' className='d-flex btn p-25 m-25'
  //       onClick={() => window.open(`${renderLink(userSubject)}`)}
  //     >
  //       {t('ViewMore')}
  //     </Button>
  //   </div>
  // }
  return (
    <Fragment>
      <div
        className={classnames(inLine === false ? 'form-group ' : 'form-row-inline d-flex', 'align', {
          [labelSize ? labelSize : '']: labelSize,
          'form-row-inline-error': errors
        }
        )}>
        {renderLabel({ isLabel, desciptionLabel, classLabel, name, label, required })}
        <div className={`select-custom-wrap ${classnames('form-input-content', { 'hidden-label': isLabel === false })}`}>
          <Controller
            name={isView ? (nameView ?? name) : name} // Tên của trường điều khiển
            control={control} // Đối tượng điều khiển từ react-hook-form
            render={({ field: { value, onChange } }) => { // Hàm render nhận vào các thuộc tính của trường
              return isView !== true ? (
                <SelectComp
                  {...rest}
                  onChange={onChange}
                  options={options}
                  value={value}
                  callback={callback}
                  columns={columns}
                  isMulti={isMulti}
                  placeholder={placeholder}
                  fieldLabel={fieldLabel}
                  fieldValue={fieldValue}
                  invalid={errors}
                  isDisabled={disabled}
                  isClearable={isClearable}
                  loadOptions={loadOptions}
                  
                />
              ) : (
                <Input
                  value={value}
                  disabled={disabled}
                  placeholder={placeholder}
                  type={'text'}
                />
              )
            }}
          />
          {errors && <FormFeedback>{errors?.message}</FormFeedback>}
        </div>
      </div>
    </Fragment>
  )
}
export default SelectTableBox