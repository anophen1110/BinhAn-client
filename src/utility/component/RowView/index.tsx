import { Badge, Input, Label } from "reactstrap"
import classnames from "classnames"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { useTranslation } from "react-i18next"
import { Fragment } from "react"
import themeConfig from "@src/configs/themeConfig"
import moment from "moment"
import styled from "styled-components"
import { TooltipComponent } from "@syncfusion/ej2-react-popups"
import { InfoText } from "becoxy-icons"
import { numericFormatted, typeDecimal } from "@src/utility/Utils"

const String_multi_value = styled.span`
  background-color: rgb(235, 70, 25);
  margin: 0.05rem;
  padding: 1px 0.6rem;
  border-radius: 2px;
  color: rgb(255, 255, 255);
  display: inline-block;
`

interface IProps {
  name?: string,
  label: string,
  labelSize?: any,
  title?: any,
  isLabel?: boolean,
  inLine?: boolean,
  classname?: any,
  data?: any,
  style?: any,
  type?: 'date' | 'datetime' | 'number' | 'string' | 'checkbox' | 'radio' | 'string-multi' | 'exchangeRate' | 'link',
  classes?: string,
  currencyCode?: string,
  decimal?: number,
  textCheckboxRadio?: string,
  stringSplit?: string
  backgroundColor?: string
  operator?: string
  originCurrency?: string
  exchangeCurrency?: string
  path?: string
  paraLink?: string
}

const RowView = (props: IProps) => {
  const { t } = useTranslation()
  const {
    name, label, labelSize, title, isLabel, inLine, data, type,
    classes, style, textCheckboxRadio, stringSplit, backgroundColor,
    operator, path, paraLink,
    originCurrency,
    exchangeCurrency,
    decimal
  } = props


  const renderLabel = () => {
    return (
      <Fragment>
        {isLabel === false ? '' : <Label className="form-label" title={title} for={name}>{t(label)}</Label>}
      </Fragment>
    )
  }
  const renderInput = () => {
    if (type === 'date') {
      return <p>{isNullOrUndefined(data) ? '' : moment(data).format(themeConfig.system.dateFormatMoment)}</p>
    } if (type === 'link') {
      return <u className="text-primary cursor-pointer" onClick={() => window.open(path, paraLink)}>
        {data}
      </u>
    } if (type === 'datetime') {
      return <p>{isNullOrUndefined(data) ? '' : moment(data).format(themeConfig.system.dateTimeFormatMoment)}</p>
    } else if (type === 'number') {
      const value = numericFormatted({ value: data, type: typeDecimal('quantity'), decimalScale: decimal })
      return <p>{isNullOrUndefined(data) ? '' : value}</p>
    } else if (type === 'string') {
      if (backgroundColor) {
        return <Badge className='text-capitalize' color={backgroundColor ?? '#fff'} pill>
          {isNullOrUndefined(data) ? '' : t(data)}
        </Badge>
      } else {
        return <p>{isNullOrUndefined(data) ? '' : t(data)}</p>
      }
    } else if (type === 'string-multi') {
      const str: any[] = data?.split(stringSplit ?? ',').filter((x: any) => x !== '')
      return str?.length > 0 ? str?.map((s: string, i: number) => <String_multi_value key={i}>{isNullOrUndefined(s) ? '' : (s)}</String_multi_value>) : ''
    } else if (type === 'checkbox') {
      return <Input
        type='checkbox'
        disabled={true}
        checked={data}
      />
    } else if (type === 'radio') {
      return <Input
        type='radio'
        disabled={true}
        checked={data}
      />
    } else if (type === 'exchangeRate') {
      const value = numericFormatted({ value: data, type: typeDecimal('rate') })
      return <div className="d-flex">
        <p>{isNullOrUndefined(data) ? '' : value}</p>
        <TooltipComponent content={operator ? `1 ${exchangeCurrency} = 1 ${operator} ${value} ${originCurrency}` : `1 ${exchangeCurrency} = ${value} ${originCurrency}`}>
          <div className="cursor-pointer b-1 ms-50" style={{
            borderRadius: '50px',
            padding: '0 1px'
          }}>
            <InfoText fontSize={16} style={{ strokeWidth: 1.5 }} />
          </div>
        </TooltipComponent>
      </div>
    } else if (isNullOrUndefined(type)) {
      if (backgroundColor) {
        return <Badge className='text-capitalize' color={backgroundColor ?? '#fff'} pill>
          {isNullOrUndefined(data) ? '' : t(data)}
        </Badge>
      } else {
        return <p>{isNullOrUndefined(data) ? '' : t(data)}</p>
      }
    }
  }
  return (
    <Fragment>
      <div
        className={classnames(' align', {
          [labelSize ? labelSize : '']: labelSize,
          [classes ? classes : '']: classes
        }, inLine === false ? 'form-group ' : 'form-row-inline d-flex align-items-start'
        )}
        style={style ? style : {}}
      >
        {renderLabel()}
        <div className={classnames('form-input-content', { 'hidden-label': isLabel === false })}>
          {renderInput()}
          {(type === 'checkbox' || type === 'radio') && textCheckboxRadio && <label className="ms-1">{t(textCheckboxRadio)}</label>}
        </div>
      </div>
    </Fragment>
  )
}
export default RowView