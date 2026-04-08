import { Controller } from "react-hook-form"
import { FormFeedback, Label, UncontrolledTooltip } from "reactstrap"
import classnames from "classnames"
import React, { Fragment } from "react"
import { SelectTable } from "react-table-edit"
import { useTranslation } from "react-i18next"
import { isNullOrUndefined } from "../utils"
import { ISelectTableBox, IPropLabel } from '../type'


const SelectTableBox = (props: ISelectTableBox) => {
  const { isMulti, isLabel, confirmHandle, id,
    fieldValue, fieldLabel, labelComponent, options,
    loadOptions, control, placeholder, disabled,
    name, label, labelSize, required, errors, inLine, callback, desciptionLabel, classLabel,
    isClearable, defaultValue, handleAddNew, columns, ...rest
  } = props

  const handChange = ({ onChange, val }: any) => {
    onChange((!isNullOrUndefined(val) && isMulti) ? val.map((item: any) => item.value) : ((!isNullOrUndefined(val) && !isMulti) ? (fieldValue ? val[fieldValue] : val?.value) : undefined))
    if (callback) {
      callback(val)
    }
  }

  const renderLabel = (props: IPropLabel) => {
    const { t } = useTranslation()
    const { isLabel, desciptionLabel, id, classLabel, name, label, required } = props
    return (
      <Fragment>
        {isLabel === false ? '' : <Label id={`label-${id}`} className={classLabel} for={name}>
          {t(label ? label : '')} {required ? <span className="text-danger">*</span> : ''}
        </Label>}
        {
          (!isNullOrUndefined(desciptionLabel) && desciptionLabel !== '') ?? <>
            <UncontrolledTooltip target={`label-${id}`}>{t(desciptionLabel ?? '')}</UncontrolledTooltip>
          </>
        }
      </Fragment>
    )
  }
  return (
    <Fragment>
      <div
        className={classnames(inLine === false ? 'form-group ' : 'form-row-inline d-flex', 'align', {
          [labelSize ? labelSize : '']: labelSize,
          'form-row-inline-error': errors
        }
        )}>
        {renderLabel({ isLabel, desciptionLabel, classLabel, name, label, required, id: id ?? '' })}
        <div className={classnames('form-input-content', { 'hidden-label': isLabel === false })}>
          <Controller
            name={name} // Tên của trường điều khiển
            control={control} // Đối tượng điều khiển từ react-hook-form
            render={({ field: { value, onChange } }) => { // Hàm render nhận vào các thuộc tính của trường
              return (
                <SelectTable
                  {...rest} // Truyền tất cả các thuộc tính còn lại vào SelectTable
                  id={id} // ID của SelectTable
                  value={(isMulti ? value?.length > 0 : value) ? (!isMulti ? (options.find((val: any) => val[fieldValue ?? 'value'] === value) ?? (defaultValue ?? '')) : value) : (isMulti ? [] : undefined)}
                  // Giá trị của SelectTable, nếu isMulti là true và value có độ dài lớn hơn 0, hoặc nếu isMulti là false và value có giá trị, 
                  // thì tìm giá trị tương ứng trong options hoặc sử dụng defaultValue. Nếu không, sử dụng giá trị mặc định tùy thuộc vào isMulti.
                  onChange={(val: any) => { // Hàm xử lý khi giá trị thay đổi
                    if (isMulti || (fieldValue && val ? val[fieldValue] : val?.value) !== value) { // Kiểm tra nếu giá trị mới khác với giá trị hiện tại
                      if (confirmHandle) { // Nếu có hàm confirmHandle
                        confirmHandle(handChange, onChange, val) // Gọi hàm confirmHandle với các tham số tương ứng
                      } else {
                        if (isMulti) {
                          onChange(!isNullOrUndefined(val) ? val.map((item: any) => item[fieldValue ?? 'value']) : [])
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
                  placeholder={placeholder} // Placeholder cho SelectTable
                  invalid={errors} // Trạng thái lỗi
                  loadOptions={loadOptions} // Hàm tải các tùy chọn
                  options={options} // Các tùy chọn mặc định
                  isDisabled={disabled} // Trạng thái vô hiệu hóa
                  columns={columns} // Các cột của bảng
                  fieldValue={fieldValue} // Trường giá trị
                  fieldLabel={fieldLabel} // Trường giá trị
                  formatOptionLabel={labelComponent ? labelComponent : undefined} // Hàm định dạng nhãn của tùy chọn, nếu có labelComponent thì sử dụng nó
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