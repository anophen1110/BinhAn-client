export { default as SelectBox } from './select'
export { default as SelectBoxMultiple } from './select-multiple'
export { default as SelectBoxGroup } from './select-group'
export { default as SelectBoxMultipleGroup } from './select-multiple-group'
export { default as AsyncSelectBox } from './async-selectbox'
export { default as SelectTreeCustom } from './select-tree-custom'
export { default as CreatableSelectBox } from './creactable-select'
export { default as CreatableSelectBoxGroup } from './creactable-select-group'

import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { TooltipComponent } from '@syncfusion/ej2-react-popups'
import { useTranslation } from 'react-i18next'
import { Fragment } from 'react'
import { Label } from 'reactstrap'

interface IPropLabel {
  required?: boolean,
  label: string,
  name: string,
  classLabel?: string
  isLabel?: boolean,
  desciptionLabel?: string
}
export const renderLabel = (props: IPropLabel) => {
  const { t } = useTranslation()
  const { isLabel, desciptionLabel, classLabel, name, label, required } = props
  return (
    <Fragment>
      {isLabel === false ? '' : (!isNullOrUndefined(desciptionLabel) && desciptionLabel !== '') ? <Label className={classLabel} for={name}>
        <TooltipComponent content={t(desciptionLabel ?? '')}>
          {t(label ? label : '')} {required ? <span className="text-danger">*</span> : ''}
        </TooltipComponent>
      </Label> : <Label className={classLabel} for={name}>
        {t(label ? label : '')} {required ? <span className="text-danger">*</span> : ''}
      </Label>}
    </Fragment>
  )
}