import { isObjEmpty, numericFormatted } from "./Utils"
import moment from "moment"
import themeConfig from "@src/configs/themeConfig"
import { Fragment } from 'react'
import avatarDefault from '@src/assets/images/avatars/default-pro.jpg'
import { CDN_URL_VIEW } from '@src/domain/constants'

export const numberQuantityTemplate = (props: any) => {
  return numericFormatted({ value: isObjEmpty(props) ? 0 : props[props.column.field], type: 'quantity' })
}

export const numberOverseaMoneyTemplate = (props: any) => {
  return numericFormatted({ value: isObjEmpty(props) ? 0 : props[props.column.field], type: 'overseaMoney' })
}

export const numberExchangeMoneyTemplate = (props: any) => {
  return numericFormatted({ value: isObjEmpty(props) ? 0 : props[props.column.field], type: 'exchangeMoney' })
}

export const numberUnitpriceExchangeTemplate = (props: any) => {
  return numericFormatted({ value: isObjEmpty(props) ? 0 : props[props.column.field], type: 'unitPriceExchange' })
}

export const numberUnitpriceOverseaTemplate = (props: any) => {
  return numericFormatted({ value: isObjEmpty(props) ? 0 : props[props.column.field], type: 'unitPriceOversea' })
}

export const numberRateTemplate = (props: any) => {
  return numericFormatted({ value: isObjEmpty(props) ? 0 : props[props.column.field], type: 'rate' })
}

export const numberRatioTemplate = (props: any) => {
  return numericFormatted({ value: isObjEmpty(props) ? 0 : props[props.column.field], type: 'ratio' })
}

export const numberAllocationRatioTemplate = (props: any) => {
  return numericFormatted({ value: isObjEmpty(props) ? 0 : props[props.column.field], type: 'allocationRatio' })
}

export const numberSo_CongTemplate = (props: any) => {
  return numericFormatted({ value: isObjEmpty(props) ? 0 : props[props.column.field], type: 'so_cong' })
}


export const dateTemplate = (props: any) => {
  return (
    <Fragment>
      {moment(props[props.column.field]).isValid() && props[props.column.field] ? moment(props[props.column.field]).format(themeConfig.system.dateFormatMoment) : undefined}
    </Fragment>
  )
}

export const dateTimeTemplate = (props: any) => {
  return (
    <Fragment>
      {moment(props[props.column.field]).isValid() && props[props.column.field] ? moment(props[props.column.field]).format(themeConfig.system.dateTimeFormatMoment) : undefined}
    </Fragment>
  )
}

interface IPictureTemplateProps{
  data: string
  width?: number
  height?: number
}
export const pictureTemplate = (props: IPictureTemplateProps) => {
  const {data, width, height} = props
  const image: string | null | undefined = data
  return <Fragment>
    <div className='box-image-preview m-auto' style={{ width: width ?? 25, height: height ?? 25 }}>
      <img
        className='border border-1'
        alt=''
        style={{ maxHeight: '100%', maxWidth: '100%' }}
        src={(!image || image === '') ? avatarDefault : image.startsWith("http") ? image : `${CDN_URL_VIEW}/${image}`}
      />
    </div>
  </Fragment>
}
export const widthColumnProduct = (windowSize:any) => {
  return 1200 > (windowSize?.innerWidth - 200) ? (windowSize?.innerWidth - 200) : 1200
}