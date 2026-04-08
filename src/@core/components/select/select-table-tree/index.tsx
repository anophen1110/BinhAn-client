import { Controller } from "react-hook-form"
import { FormFeedback } from "reactstrap"
import classnames from "classnames"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { Fragment } from "react"
import { renderLabel } from ".."
import { IFColumnSelectTableTree, SelectTableTree } from "react-table-edit"

interface ISelectTableTreeBox {
  name: string,
  control: any,
  isMulti?: boolean,
  isLabel?: boolean,
  inLine?: boolean,
  labelComponent?: any,
  options: any[],
  placeholder?: string,
  disabled?: boolean,
  label?: any
  labelSize?: any
  required?: boolean
  errors?: any,
  cssClass?: string
  callback?: any
  confirmHandle?: any
  columns?: IFColumnSelectTableTree[]
  footerComponent?: any
  handleAddNew?: any
  fieldLabel?: string
  fieldValue?: string
  isClearable?: boolean
  noHeader?: boolean
  selectChilds?: boolean
  desciptionLabel?: string,
  children?: string,
  classLabel?: string,
  showFooter?: boolean
}
const SelectTableTreeBox = (props: ISelectTableTreeBox) => {
  const { isMulti, isLabel, confirmHandle,
    fieldValue, fieldLabel, labelComponent, selectChilds,
    options, control, placeholder, disabled, children,
    name, label, labelSize, required, errors, inLine, callback, desciptionLabel, classLabel,
    isClearable, handleAddNew, columns, showFooter, footerComponent, ...rest
  } = props

  const handChange = ({ onChange, val }: any) => {
    onChange((!isNullOrUndefined(val) && isMulti) ? val.map((item: any) => item.value) : ((!isNullOrUndefined(val) && !isMulti) ? (fieldValue ? val[fieldValue] : val?.value) : undefined))
    if (callback) {
      callback(val)
    }
  }
  const findItemInTree: any = (items: any, value: string) => {
    for (let index = 0; index < items.length; index++) {
      const item = items[index]
      if (item[fieldValue ? fieldValue : 'value'] === value) {
        return { ...item }
      } else if (item[children ? children : 'children']?.length > 0) {
        const itemFilter = findItemInTree(item[children ? children : 'children'], value)
        if (itemFilter) {
          return itemFilter
        }
      }
    }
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
            name={name} // Tên của trường điều khiển
            control={control} // Đối tượng điều khiển từ react-hook-form
            render={({ field: { value, onChange } }) => { // Hàm render nhận vào các thuộc tính của trường
              return (
                <SelectTableTree
                  {...rest} // Truyền tất cả các thuộc tính còn lại vào SelectTableTree
                  value={(isMulti ? value?.length > 0 : !isNullOrUndefined(value)) ? (!isMulti ? findItemInTree(options, value) : value) : (isMulti ? [] : undefined)}
                  // Giá trị của SelectTableTree, nếu isMulti là true và value có độ dài lớn hơn 0, hoặc nếu isMulti là false và value có giá trị, 
                  // thì tìm giá trị tương ứng trong options hoặc sử dụng defaultValue. Nếu không, sử dụng giá trị mặc định tùy thuộc vào isMulti.
                  onChange={(val: any) => { // Hàm xử lý khi giá trị thay đổi
                    if (isMulti || (fieldValue && val ? val[fieldValue] : val?.value) !== value) { // Kiểm tra nếu giá trị mới khác với giá trị hiện tại
                      if (confirmHandle) { // Nếu có hàm confirmHandle
                        confirmHandle(handChange, onChange, val) // Gọi hàm confirmHandle với các tham số tương ứng
                      } else {
                        if (isMulti) {
                          onChange(!isNullOrUndefined(val) ? val : [])
                        } else {
                          onChange(!isNullOrUndefined(val) ? val[fieldValue ?? 'value'] : undefined)
                        }
                        // Nếu giá trị mới không null hoặc undefined và isMulti là true, thì lấy mảng các giá trị. 
                        // Nếu isMulti là false, lấy giá trị mới hoặc giá trị của fieldValue.
                        if (callback) { // Nếu có hàm callback
                          callback(val) // Gọi hàm callback với giá trị mới
                        }
                      }
                    }
                  }}
                  handleAdd={handleAddNew} // Hàm xử lý khi thêm mới
                  isClearable={isClearable} // Thuộc tính cho phép xóa giá trị
                  isMulti={isMulti} // Thuộc tính cho phép chọn nhiều giá trị
                  placeholder={placeholder} // Placeholder cho SelectTableTree
                  invalid={errors} // Trạng thái lỗi
                  options={options} // Các tùy chọn mặc định
                  isDisabled={disabled} // Trạng thái vô hiệu hóa
                  columns={columns} // Các cột của bảng
                  fieldValue={fieldValue} // Trường giá trị
                  fieldLabel={fieldLabel} // Trường giá trị
                  showFooter={showFooter}
                  selectChilds={selectChilds}
                  footerComponent={footerComponent}
                  formatOptionLabel={labelComponent} // Hàm định dạng nhãn của tùy chọn, nếu có labelComponent thì sử dụng nó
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
export default SelectTableTreeBox