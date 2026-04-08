import { Bold, Droplet, Italic, Type, Underline } from 'becoxy-icons'
import { Button, Input } from "reactstrap"
import classnames from "classnames"
import React, { Fragment } from "react"
import { OptionFont } from './fonts'
import { SelectTable } from 'react-table-edit'
import { IFDataInputStyle } from '../../type'

const InputStyleComponent = (props: IFDataInputStyle) => {
  const { value, onChange, disabled, disabledColor, disabledBackgroundColor,
    disabledFontFamily, disabledFontSize, disabledBold, disabledItalic, disabledUnderline } = props

  return (
    <Fragment>
      <div className='d-flex align-items-center'>
        <SelectTable
          options={OptionFont}
          isDisabled={disabled || disabledFontFamily}
          noHeader
          value={value.fontFamily ? OptionFont.find(x => x.label === value.fontFamily) : null}
          onChange={(val: any) => {
            onChange({ ...value, fontFamily: val.label })
          }}
          fieldValue='label'
          columns={[
            {
              field: 'label',
              headerText: '',
              template: (row: any) => {
                return (
                  <div style={{ fontFamily: row.label }}>{row.label}</div>
                )
              }
            }
          ]}
          formatOptionLabel={(props: any) => {
            return (
              <p style={{
                paddingLeft: 3,
                borderRadius: 2,
                marginTop: 1,
                marginBottom: 0,
                fontFamily: value.fontFamily,
                fontWeight: value.bold ? "bold" : 'normal',
                fontStyle: value.italic ? "italic" : 'normal',
                textDecoration: value.underline ? "underline" : 'normal',
                backgroundColor: value.backgroundColor ?? '#ffffff',
                color: value.color ?? '#000000'
              }}>{props.label}</p>
            )
          }}
        />
        <div className={classnames('ms-25', { 'd-none': disabledFontSize })} style={{ width: 60 }}>
          <SelectTable
            options={Array.from({ length: 100 }, (_, i) => ({ value: i + 1, label: i + 1 }))}
            noHeader
            isDisabled={disabled}
            value={value.fontSize ? { value: value.fontSize, label: value.fontSize } : null}
            onChange={(val: any) => {
              onChange({ ...value, fontSize: val.value })
            }}
          />
        </div>
        <div
          className={classnames('btn-input-style', { 'active-custom': value.bold }, { 'd-none': disabledBold })}
          onClick={() => {
            if (!disabled) {
              onChange({ ...value, bold: !value.bold })
            }
          }} >
          <Bold fontSize={18} />
        </div>
        <div className={classnames('btn-input-style', { 'active-custom': value.italic }, { 'd-none': disabledItalic })}
          onClick={() => {
            if (!disabled) {
              onChange({ ...value, italic: !value.italic })
            }
          }} >
          <Italic fontSize={18} />
        </div>
        <div className={classnames('btn-input-style', { 'active-custom': value.underline }, { 'd-none': disabledUnderline })}
          onClick={() => {
            if (!disabled) {
              onChange({ ...value, underline: !value.underline })
            }
          }} >
          <Underline fontSize={18} />
        </div>
        <Button tag='label' color='none' className={classnames('btn-input-style', { 'd-none': disabledColor })}>
          <Type stroke={value.color ?? '#000000'} fontSize={18} />
          <input
            type="color"
            id="color"
            disabled={disabled}
            value={value.color}
            style={{ color: '#FFF', border: 'none', height: 0, width: 0, outline: 'none', padding: 0 }}
            onChange={(e: any) => {
              onChange({ ...value, color: e.target.value })
            }} />
        </Button>
        <Button tag='label' color='none' className={classnames('btn-input-style', { 'd-none': disabledBackgroundColor })}>
          <Droplet fill={value.backgroundColor ?? '#ffffff'} fontSize={18} />
          <Input
            id="backgroundColor"
            type="color"
            disabled={disabled}
            style={{ color: '#FFF', border: 'none', height: 0, width: 0, outline: 'none', padding: 0 }}
            value={value.backgroundColor}
            onChange={(e: any) => {
              onChange({ ...value, backgroundColor: e.target.value })
            }} />
        </Button>
      </div>
    </Fragment>
  )
}
export { InputStyleComponent }