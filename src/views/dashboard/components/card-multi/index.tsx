import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { DateRangePickerComponent } from "@syncfusion/ej2-react-calendars"
import { Fragment, useContext} from "react"
import { useTranslation } from "react-i18next"
import { Card, Col, Row } from "reactstrap"
import { DashboardContext } from "../../useContext"
import themeConfig from "@src/configs/themeConfig"

const CardMulti = () => {
  const { countOverview, paraOverView, setParaOverView } = useContext(DashboardContext)
  const { t } = useTranslation()

  return (
    <Fragment>
      <Card className='card-container p-1 d-flex flex-column justify-content-between h-100' style={countOverview?.style ?? {}}>
        <div className='card-item__header d-flex justify-content-between'>
          <div>
            <h4 style={countOverview?.style ?? {}}>{countOverview?.title}</h4>
            <p>{countOverview?.title2}</p>
          </div>
          <div>
            <div style={{ width: '250px' }}>
              <DateRangePickerComponent
                id="daterangepicker"
                style={countOverview?.style ?? {}}
                placeholder={t('Select date')}
                startDate={paraOverView?.startDate}
                endDate={paraOverView?.endDate}
                format= {themeConfig.system.dateFormat}
                onChange={(val: any) => {
                  if (setParaOverView && !isNullOrUndefined(val.value)) {
                    setParaOverView((old: any) => ({ ...old, startDate: val.value[0], endDate: val.value[1] }))
                  }
                  if (setParaOverView && isNullOrUndefined(val.value)) {
                    setParaOverView((old: any) => ({ ...old, startDate: undefined, endDate: undefined }))
                  }
                }}
              />
            </div>
          </div>
        </div>
        <div className=''>
          <Row className=''>
            {countOverview.data.map((item: any, index: number) => {
              return (
                <Col key={index}>
                  <div className="p-50 ps-1 h-100 d-flex flex-column justify-content-between" style={item?.style ?? {}}>
                    <div className='mb-1'>{item.title}</div>
                    <div className='h2'>{item.value}</div>
                  </div>
                </Col>
              )
            })}
          </Row>
        </div>
      </Card>
    </Fragment>
  )
}

export default CardMulti
