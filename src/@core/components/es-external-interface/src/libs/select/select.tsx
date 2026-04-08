/* eslint-disable no-unused-vars */
import React, { CSSProperties, memo, useEffect, useState } from "react"
import { isNullOrUndefined, isStringNullOrEmpty, sumValue } from "../../func"
import { ColumnsType } from "rc-master-ui/es/table"
import { Select, TableSelect } from "rc-master-ui"
import { FlattenOptionData } from "rc-master-ui/es/rc-select-table/interface"
import { newGuid } from "es-grid-template/lib/grid-component/hooks"

interface IP {
  id?: string, options: any[], columns?: ColumnsType, isMulti?: boolean, value: any, fieldValue?: string, fieldLabel?: string, onChange?: any, isClearable?: boolean, placeholder?: string,
  loadOptions?: (a: any, b: any) => void, callback?: (a: any) => void, invalid?: boolean, isDisabled?: boolean,
  formatOptionLabel?: (oriOption: FlattenOptionData<any>, info: { index: number; }) => React.ReactNode,
  style?: CSSProperties, className?: string, selectMode?: 'checkbox' | 'radio' | undefined
  width?: number | string
}
export const SelectComp = memo(({ id, options, columns, isMulti, value, fieldValue, fieldLabel, onChange, isClearable, placeholder,
  loadOptions, style, className, formatOptionLabel, width,
  callback, isDisabled, invalid, selectMode }: IP) => {
  const [fetching, setFetching] = useState(false)
  const [op, setOp] = useState<any[]>([])
  const [draft, setDraft] = useState<any>()
  const [draftOpt, setDraftOPt] = useState<any>()

  const onSearch = async (value: any) => {
    setFetching(true)
    if (loadOptions) {
      await loadOptions?.(value, setOp)
    } else {
      if (!isStringNullOrEmpty(value)) {
        setOp(options.filter(a => a?.[fieldLabel ?? 'label'].includes(value)))
      } else {
        setOp(options?.map(a => ({ ...a, label: a?.[fieldLabel ?? 'label'], value: a?.[fieldValue ?? 'value'] })) ?? [])
      }
    }
    setFetching(false)
  }
  useEffect(() => {
    setOp(options?.map(a => ({ ...a, label: a?.[fieldLabel ?? 'label'], value: a?.[fieldValue ?? 'value'] })) ?? [])
  }, [options])

  useEffect(() => {
    setDraft(value)
  }, [value])

  const _onChange = (val: any, opt: any, setV: any, setV2: any) => {
    if (setV) {
      if (isMulti && (isNullOrUndefined(opt) || opt?.length === 0)) {
        setV([])
      } else if (!isMulti && isNullOrUndefined(opt)) {
        setV(undefined)
      } else {
        if (isMulti || JSON.stringify(opt?.[fieldValue ?? 'value']) !== JSON.stringify(draft)) { // Kiểm tra nếu giá trị mới khác với giá trị hiện tại
          if (isMulti) {
            setV((opt?.length ?? 0) > 0 ? opt?.map((x: any) => x?.[fieldValue ?? 'value']) : [])
          } else {
            setV(!isNullOrUndefined(opt) ? opt?.[fieldValue ?? 'value'] : undefined)
          }
        }
      }
    }
    if (setV2) {
      setV2(opt)
    }
  }

  return columns ? <TableSelect
    key={newGuid()}
    columns={columns as any}
    style={{ width: width ?? '100%', marginBottom: 10, ...(style ?? {}) }}
    className={className}
    options={op}
    value={isMulti ? ((Array.isArray(draft) && draft.length > 0) ? op?.filter((x: any) => Array.isArray(draft) && draft.some((y: any) => x?.[fieldValue ?? 'value'] === y)) : []) : (!isNullOrUndefined(draft) ? op?.find((val: any) => val?.[fieldValue ?? 'value'] === draft) : undefined)}
    onChange={(val, option) => {
      if (isMulti) {
        if (columns) {
          _onChange(val, option, onChange, callback)
        } else {
          _onChange(val, option, setDraft, setDraftOPt)
        }
      } else {
        _onChange(val, option, onChange, callback)
      }
    }}
    onDropdownVisibleChange={(a) => {
      if (!a && isMulti) {
        onChange(draft)
        if (callback) {
          setDraftOPt(draftOpt)
        }
      }
    }}
    dropdownStyle={{
      width: sumValue(columns ?? [], 'width', 200),
      zIndex: 2000
    }}
    optionRender={formatOptionLabel}
    status={invalid ? 'error' : undefined}
    disabled={isDisabled}
    mode={isMulti || selectMode === 'checkbox' ? 'multiple' : undefined}
    selectMode={selectMode}
    maxTagCount={'responsive'}
    valueSelectAble={true}
    allowClear={isClearable}
    placeholder={placeholder}
    autoClearSearchValue
    showSearch
    filterOption={false}
    notFoundContent={fetching ? "Loading..." : null}
    onSearch={onSearch}
    rowKey="value"
  /> : <Select
    style={{ width: '100%', marginBottom: 10, ...(style ?? {}) }}
    className={className}
    options={op}
    dropdownStyle={{
      zIndex: 2000
    }}
    value={isMulti ? ((Array.isArray(draft) && draft.length > 0) ? op?.filter((x: any) => Array.isArray(draft) && draft.some((y: any) => x?.[fieldValue ?? 'value'] === y)) : []) : (!isNullOrUndefined(draft) ? op?.find((val: any) => val?.[fieldValue ?? 'value'] === draft) : undefined)}
    onChange={(val, option) => {
      if (isMulti) {
        _onChange(val, option, setDraft, setDraftOPt)
      } else {
        _onChange(val, option, onChange, callback)
      }
    }}
    onDropdownVisibleChange={(a) => {
      if (!a && isMulti) {
        onChange(draft)
        if (callback) {
          setDraftOPt(draftOpt)
        }
      }
    }}
    optionRender={formatOptionLabel}
    status={invalid ? 'error' : undefined}
    disabled={isDisabled}
    mode={isMulti || selectMode === 'checkbox' ? 'multiple' : undefined}
    maxTagCount={'responsive'}
    valueSelectAble={true}
    allowClear={isClearable}
    placeholder={placeholder}
    autoClearSearchValue
    showSearch
    filterOption={false}
    notFoundContent={fetching ? "Loading..." : null}
    onSearch={onSearch}
  />
})