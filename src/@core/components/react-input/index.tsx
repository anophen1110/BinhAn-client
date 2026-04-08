import {Fragment, useState} from "react"
import {Input} from "reactstrap"
import styled from "styled-components"
import {X} from "becoxy-icons"
import classnames from "classnames"
import {useTranslation} from "react-i18next"

export const BoxInput = styled.div`
  display: flex;
  position: relative;
  align-items: center;
  .input__value{
    z-index: 1;
    &.is-clearable{
      padding-right: 25px !important;
    }
    
  }
  .input__clear-icon{
    position: absolute;
    right: 5px;
    z-index: 10;
  }
`

const ReactInput = (props: any) => {
  const { t } = useTranslation()
  const [value, setValue] = useState(props.value)

  const handelClear = () => {
    setValue('')
    props.handelClear('')
  }
  return (
    <Fragment>
      <BoxInput>
        <Input
          style={{width: '230px'}}
          placeholder={t('Search')}
          className={classnames('input__value', {
            'is-clearable': value
          })}
          value={value}
          onChange={(val: any) => setValue(val.target.value ?? '') }
          onKeyDown={props.onKeyPress}
        />
        {value ? <X className='input__clear-icon' onClick={handelClear}  strokeWidth={3} fontSize={16}/> : ''}

      </BoxInput>


    </Fragment>
  )
}

export default ReactInput