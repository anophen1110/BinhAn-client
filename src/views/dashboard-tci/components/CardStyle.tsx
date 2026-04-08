import IconCustom from "@components/icon"
import { formatCompactNumber, numericFormatted } from "@src/utility/Utils"
import { motion } from 'motion/react'
import { useMemo } from "react"
// import { numericFormatter } from "react-numeric-component"

import { Card } from "reactstrap"
import styled from "styled-components"
import { isNumberEmptyOrZero } from "@src/utility/hooks/isNullOrUndefined"
import { Minus, SolidDown, SolidUp } from "becoxy-icons"
import { t } from "i18next"
type Props = {
  icon: any
  title: string
  color: string
  bgcColor?: string[]
  value: any
  direction?: 0 | 1
  directionValue?: number
  directionLabel?: string
  targetValue?: number
  className?: string
  showProgress?: boolean
  percent: number
  diff_value?: number
  note?: React.ReactNode
  percentColor?: number
  fomat?: {
    suffix?: string
    prefix?: string
    thousandSeparator?: string
    decimalSeparator?: string
    allowNegative?: boolean
    decimalScale?: number
    fixedDecimalScale?: boolean
  }
}


type StyleIconProps = {
  $color?: string

}

const StyleIcon = styled.div<StyleIconProps>`


  /* --base-color: #6a5af9; */
  --base-color: ${props => `${props.$color ? props.$color : '#6a5af9'}`};

  /* background: linear-gradient(
    135deg,
    var(--base-color),
    color-mix(in srgb, var(--base-color) 70%, #6b6060)
  ); */

  border: none;
  /* padding: 12px 12px; */
  border-radius: 14px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;


`
const CardStyle = (props: Props) => {

  const {
    icon,
    title,
    value,
    // note,
    percent,
    diff_value,
    bgcColor,
    // fomat,
    percentColor,
    showProgress
  } = props

  // const numberFormatter = {
  //   thousandSeparator: ',',
  //   decimalSeparator: '.',
  //   ...fomat
  // }

  const bg = useMemo(() => {

    if (bgcColor && bgcColor.length === 1) {
      return [bgcColor[0], bgcColor[0]]
    } else if (bgcColor && bgcColor.length > 1) {
      return bgcColor
    } else {
      return ['#6a5af9', '#6a5af9']
    }

  }, [bgcColor])
  return (
    <Card
      className={`p-2 h-100 text-white ${props.className ?? ''}`}
      style={{
        // backgroundColor: bgcColor,
        background: `linear-gradient(180deg, ${bg[0]} 0%, ${bg[1]} 100%)`
      }}>
      <div className="d-flex flex-column  gap-25" style={{ flexGrow: 1 }}>

        <div className="d-flex align-items-center gap-1">
          <div className="d-flex justify-content-between pb-25" style={{ alignItems: 'flex-start' }}>
            <StyleIcon>
              <IconCustom iconName={icon} size={25} color={'#ffffff'} />
            </StyleIcon>
          </div>
          <p style={{ color: '#ffffff' }} className="fs-4 m-0 fw-bolder" >{title}</p>
        </div>


        <div className="fs-2 fw-bolder text-white text-right">{formatCompactNumber(value, 'vi')} </div>


      </div>

      {/* <div style={{ color: percent < 0 ? '#d10000' : percent > 0 ? '#28c76f' : '#ffffff', textAlign: 'end', fontWeight: 500 }}> */}
      <div style={{ color:  '#ffffff', textAlign: 'end', fontWeight: 500 }}>
        {/* {isNumberEmptyOrZero(percent) && <span><Minus fontSize={15} color={'white'} /></span>}
        {percent < 0 && <span><SolidDown fontSize={15} color={'#d10000'} /></span>}
        {percent > 0 && <span><SolidUp fontSize={15} color={'#28c76f'} /></span>} */}
        {isNumberEmptyOrZero(percent) && <span>{t('Increase') as any}: </span>}
        {percent < 0 && <span><span>{t('Decrease') as any}: </span></span>}
        {percent > 0 && <span><span>{t('Increase') as any}: </span></span>}
        <span className="ms-25">{numericFormatted({ value: percent ?? 0, type: 'ratio' })}%</span> <span className="ms-1">{formatCompactNumber(diff_value ?? 0, 'vi')}</span> 
      </div>

      {showProgress && (
        <div>
          <div className="mt-25 w-100 rounded overflow-hidden" style={{ height: 5, backgroundColor: 'oklch(98.5% 0.002 247.839)' }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${percentColor ?? 0}%` }} // tỉ lệ màu ở dưới 
              transition={{ duration: 1, delay: 0.5 }}
              className={`h-100`}
              style={{ backgroundColor: '#3688EDFF' }}
            />
          </div>

        </div>
      )}


    </Card>
  )
}

export default CardStyle