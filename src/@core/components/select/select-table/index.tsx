import { Controller } from "react-hook-form"
import { Button, FormFeedback, Input } from "reactstrap"
import classnames from "classnames"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { Fragment } from "react"
import { renderLabel } from ".."
import { IFColumnSelectTable, SelectTable } from "react-table-edit"
import { isObjEmpty, renderLink } from "@src/utility/Utils"
import { useTranslation } from "react-i18next"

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
  columns?: IFColumnSelectTable[]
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
const defaultColumnsName: any[] =
  [{ headerText: 'select', field: 'label', width: 500 }]
const SelectTableBox = (props: ISelectTableBox) => {
  const { isMulti, isLabel, confirmHandle,
    fieldValue, fieldLabel, labelComponent, options,
    loadOptions, control, placeholder, disabled, allowCreate, onPaste, onOpenMenu, onCloseMenu,
    name, label, labelSize, required, errors, inLine, callback, desciptionLabel, classLabel,
    isClearable, defaultValue, handleAddNew, columns, showFooter, footerComponent, userSubject, isView, nameView, ...rest
  } = props
  const { t } = useTranslation()
  const handChange = ({ onChange, val }: any) => {
    if (isMulti) {
      onChange((val?.length ?? 0) > 0 ? val.map((item: any) => item?.[fieldValue ?? 'value']) : [])
    } else {
      onChange(!isNullOrUndefined(val) ? val?.[fieldValue ?? 'value'] : undefined)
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
                  value={
                    //(isMulti ? value?.length > 0 : !isNullOrUndefined(value)) ? (!isMulti ? (options.find((val: any) => val[fieldValue ?? 'value'] === value) ?? (defaultValue ?? '')) : options.filter(x => value.some((y: any) => x[fieldValue ?? 'value'] === y))) : (isMulti ? [] : undefined)
                    (isMulti ? (Array.isArray(value) && value.length > 0) : (value !== null && value !== undefined)) ? (!isMulti ? ((options ?? []).find((val: any) => val?.[fieldValue ?? 'value'] === value) ?? (defaultValue ?? '')) : options.filter((x: any) => Array.isArray(value) && value.some((y: any) => x?.[fieldValue ?? 'value'] === y))) : (isMulti ? [] : undefined)
                  }
                  // Giá trị của SelectTable, nếu isMulti là true và value có độ dài lớn hơn 0, hoặc nếu isMulti là false và value có giá trị, 
                  // thì tìm giá trị tương ứng trong options hoặc sử dụng defaultValue. Nếu không, sử dụng giá trị mặc định tùy thuộc vào isMulti.
                  onChange={(val: any) => { // Hàm xử lý khi giá trị thay đổi
                    if (isMulti || (val?.[fieldValue ?? 'value']) !== value) { // Kiểm tra nếu giá trị mới khác với giá trị hiện tại
                      if (confirmHandle) { // Nếu có hàm confirmHandle
                        confirmHandle(handChange, onChange, val) // Gọi hàm confirmHandle với các tham số tương ứng
                      } else {
                        if (isMulti) {
                          onChange((val?.length ?? 0) > 0 ? val.map((item: any) => item?.[fieldValue ?? 'value']) : [])
                        } else {
                          if (!options.some((a:any) => a?.[fieldValue ?? 'value'] === val?.[fieldValue ?? 'value']) && !isObjEmpty(val)) {
                            options.unshift(val)
                          }
                          onChange(!isNullOrUndefined(val) ? val?.[fieldValue ?? 'value'] : null)
                        }
                      }
                      if (callback) {
                        callback(val)
                      }
                    }
                  }}
                  isClearable={isClearable ?? true} // Thuộc tính cho phép xóa giá trị
                  isMulti={isMulti} // Thuộc tính cho phép chọn nhiều giá trị
                  placeholder={placeholder} // Placeholder cho SelectTable
                  invalid={errors} // Trạng thái lỗi
                  loadOptions={loadOptions} // Hàm tải các tùy chọn
                  options={options} // Các tùy chọn mặc định
                  isDisabled={disabled} // Trạng thái vô hiệu hóa
                  columns={columns ?? defaultColumnsName} // Các cột của bảng
                  fieldValue={fieldValue} // Trường giá trị
                  fieldLabel={fieldLabel} // Trường hiển thị
                  showFooter={showFooter}
                  handleAdd={handleAddNew} // Hàm xử lý khi thêm mới
                  footerComponent={footer}
                  allowCreate={allowCreate}
                  formatOptionLabel={labelComponent} // Hàm định dạng nhãn của tùy chọn, nếu có labelComponent thì sử dụng nó
                  onCloseMenu={onCloseMenu}
                  onOpenMenu={onOpenMenu}
                  onPaste={onPaste}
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