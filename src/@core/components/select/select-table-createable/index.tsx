import { Controller } from "react-hook-form"
import { Button, FormFeedback, Input } from "reactstrap"
import classnames from "classnames"
import { isNullOrUndefined, isStringNullOrEmpty } from "@src/utility/hooks/isNullOrUndefined"
import { Fragment } from "react"
import { renderLabel } from ".."
// import { IFColumnSelectTable } from "react-table-edit"
import { isObjEmpty, renderLink } from "@src/utility/Utils"
import { useTranslation } from "react-i18next"
import { SelectTable } from 'es-grid-template'
import { TableSelectColumn } from "rc-master-ui/es/rc-select-table/Select"
import { defaultColumnLabel } from "@src/utility/columns-listbox"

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
  columns?: TableSelectColumn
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
  searchTextAsValue?: boolean
  menuWidth?: number
}
const SelectTableCustom = (props: ISelectTableBox) => {
  const { isMulti, isLabel, confirmHandle, menuWidth,
    fieldValue, options, control, placeholder, disabled,
    name, label, labelSize, required, errors, inLine, callback, desciptionLabel, classLabel,
    isClearable, columns, showFooter, footerComponent, userSubject, isView, nameView, searchTextAsValue, ...rest
  } = props
  const { t } = useTranslation()
  const handChange = ({ onChange, val }: any) => {
    if (isMulti) {
      onChange((val?.length ?? 0) > 0 ? val.map((item: any) => item[fieldValue ?? 'value']) : [])
    } else {
      onChange(!isNullOrUndefined(val) ? val[fieldValue ?? 'value'] : undefined)
    } if (callback) {
      callback(val)
    }
  }
  const footer = () => {
    return <div className="bt-1 d-flex">
      {footerComponent && footerComponent()}
      <Button outline color='primary' className='d-flex btn p-25 m-25'
        onClick={() => window.open(`${renderLink(userSubject)}`)}
      >
        {t('ViewMore')}
      </Button>
    </div>
  }
  return (
    <Fragment>
      <div
        className={classnames(inLine === false ? 'form-group ' : 'form-row-inline d-flex', 'align', {
          [labelSize ? labelSize : '']: labelSize,
          'form-row-inline-error': errors
        }
        )}>
        {renderLabel({ isLabel, desciptionLabel, classLabel, name, label, required })}
        <div className={classnames('form-input-content', { 'hidden-label': isLabel === false })}>
          <Controller
            name={isView ? (nameView ?? name) : name} // Tên của trường điều khiển
            control={control} // Đối tượng điều khiển từ react-hook-form
            render={({ field: { value, onChange } }) => { // Hàm render nhận vào các thuộc tính của trường
              return isView !== true ? (
                <SelectTable
                  {...rest} // Truyền tất cả các thuộc tính còn lại vào SelectTable
                  value={!isStringNullOrEmpty(value) ? options.find((a: any) => a?.[fieldValue ?? 'value'] === value) : undefined}
                  onChange={(val: any, option: any) => { // Hàm xử lý khi giá trị thay đổi
                    if (!isStringNullOrEmpty(val) && isObjEmpty(option)) {
                      const obj: any = {}
                      obj[fieldValue ?? 'value'] = val
                      obj.label = val
                      option = obj // Cập nhật option nếu giá giá trị đc chọn là tạo bằng tay
                    }
                    if (isMulti || (option?.[fieldValue ?? 'value']) !== value) { // Kiểm tra nếu giá trị mới khác với giá trị hiện tại
                      if (confirmHandle) { // Nếu có hàm confirmHandle
                        confirmHandle(handChange, onChange, option) // Gọi hàm confirmHandle với các tham số tương ứng
                      } else {
                        if (isMulti) {
                          onChange((option?.length ?? 0) > 0 ? option.map((item: any) => item[fieldValue ?? 'value']) : [])
                        } else {
                          onChange(!isNullOrUndefined(option) ? option[fieldValue ?? 'value'] : null)
                        }
                      }
                      if (callback) {
                        callback(option)
                      }
                    }
                  }}
                  showSearch
                  style={{ width: '100%' }}
                  allowClear={isClearable}
                  mode={isMulti ? "multiple" : undefined}
                  status={errors ? 'error' : undefined}
                  popupMatchSelectWidth={menuWidth}
                  placeholder={placeholder} // Placeholder cho SelectTable
                  options={options} // Các tùy chọn mặc định
                  disabled={disabled} // Trạng thái vô hiệu hóa
                  columns={(columns as any) ?? defaultColumnLabel} // Các cột của bảng
                  onBlur={(event: any) => {
                    if (event.inputValue && searchTextAsValue) {
                      const val = event.inputValue
                      onChange(val)
                      const obj: any = {}
                      obj[fieldValue ?? 'value'] = val
                      obj.label = val
                      options.unshift(obj)
                      if (callback) {
                        callback(val ? obj : null)
                      }
                    }
                  }}
                  dropdownRender={(menu) => {
                    return (
                      <>
                        {menu}
                        {showFooter && (
                          footer()
                        )}
                      </>
                    )
                  }}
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
export default SelectTableCustom