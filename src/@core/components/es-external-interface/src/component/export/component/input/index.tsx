import { useTranslation } from 'react-i18next'
import React, { Fragment } from 'react'
import { Label } from 'reactstrap'
import { IPropLabel_input } from '../type'

export const renderLabel = (props: IPropLabel_input) => {
  const { t } = useTranslation()
  const { isLabel, name, label, required } = props

  return (
    <Fragment>
      {isLabel === false ? '' : <Label for={name}>{t(label ? label : '')} {required ? <span className="text-danger">*</span> : ''} </Label>}
    </Fragment>
  )
}