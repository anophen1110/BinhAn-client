import { ITypeNumericFormatted } from "@src/domain/constants/constantConfigNumeric"
import { numberConvertRate, numericFormatted } from "@src/utility/Utils"
import { UseFormWatch } from "react-hook-form"
import { useTranslation } from "react-i18next"
import { Col, Row } from "reactstrap"
interface IList {
  value: string,
  label: string
  isQd?: boolean
  minus?: boolean
  currency?: string
  typeDecimal?: ITypeNumericFormatted
  decimalScale?: number
}
export interface IListTotalTabAmount {
  list: IList[]
  indexBorder: any[]
  indexBorderQd: any[]
}
interface IPropsTabAmount {
  watch: UseFormWatch<any>
  listTotal: IListTotalTabAmount
  xs?: number
  md?: number
  lg?: number
}
export const TabAmount = (props: IPropsTabAmount) => {
  const { watch, listTotal, xs, md, lg } = props
  const { t } = useTranslation()  
  return <Col xs={xs ?? 12} md={md ?? 3} lg={lg ?? 3} className='ps-0' style={{
    overflowY: 'hidden',
    maxHeight: document.getElementById('col-left')?.offsetHeight ?? 0
  }}>
    <div className="box form-box__border d-flex flex-column p-0 pb-1 ms-1" style={{ marginBottom: '2px', height: '100%', overflowY: 'scroll' }}>
      <Row className="m-0">
        {
          (watch('exchangeRate') === 1 ? listTotal.list.filter((a: any) => !a.isQd) : listTotal.list)?.map((a, i: number) => {
            const is = watch('exchangeRate') === 1 ? listTotal.indexBorder.includes(i + 1) : listTotal.indexBorderQd.includes(i + 1)
            return <Col key={i} lg={12} md={12} xs={12} className={`p-0`}>
              <div style={{
                borderBottomWidth: is ? '2px' : '1px',
                borderBottomStyle: is ? 'solid' : 'dotted'
              }} className={`bb-1 pt-75 pb-75 d-flex justify-content-between align-items-center ${is ? 'ps-1 pe-1' : 'ms-1 me-1'}`}>
                <span className='text-primary fw-bold' style={{ fontSize: 13 }}>{t(a.label)}</span>
                <span>{a.minus ? `-` : ''} {numericFormatted({
                  value: a.isQd ? numberConvertRate(watch(a.value), watch('calculation'), watch('exchangeRate')) : watch(a.value),
                  type: a.isQd ? 'exchangeMoney' : (a.typeDecimal ?? 'overseaMoney'),
                  currency: a.isQd ? 'VND' : a.currency ?? watch('currencyCode'),
                  decimalScale: a.decimalScale
                })}
                </span>
              </div>
            </Col>
          })
        }
      </Row>
    </div>
  </Col>
}