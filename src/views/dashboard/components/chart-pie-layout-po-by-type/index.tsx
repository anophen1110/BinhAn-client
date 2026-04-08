import { Fragment, useContext} from "react"
import {
  Inject,
  AccumulationChartComponent,
  AccumulationSeriesCollectionDirective,
  AccumulationSeriesDirective, AccumulationTooltip, PieSeries, AccumulationDataLabel, AccumulationLegend
} from '@syncfusion/ej2-react-charts'
import { Card } from "reactstrap"
import { useTranslation } from "react-i18next"
import { DateRangePickerComponent } from "@syncfusion/ej2-react-calendars"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { DashboardContext } from "../../useContext"
import themeConfig from "@src/configs/themeConfig"
import { numericFormatted } from "@src/utility/Utils"

const ChartPieLayoutPOByType = () => {
  const { countPurchaseByType, paracountPurchaseByType, setParacountPurchaseByType } = useContext(DashboardContext)

  const { t } = useTranslation()

  // const labelTemplate = (args: any) => {
  //   return (
  //
  //     <div>{args.point.y} %</div>
  //
  //   )
  // }

  const dataLabel: any = { visible: true, name: 'text', position: 'Outside' }
  // const primaryxAxis: any = {
  //   valueType: 'Category',
  //   majorGridLines: {
  //     width: 0
  //   }
  //   // visible: false
  // }
  // const primaryyAxis: any = {
  //   minimum: 0,
  //   // maximum: 80,
  //   majorGridLines: {
  //     width: 0
  //   }
  // }

  const services = countPurchaseByType.accumulationLegend ? [AccumulationLegend, PieSeries, AccumulationDataLabel, AccumulationTooltip] : [PieSeries, AccumulationDataLabel, AccumulationTooltip]

  return (
    <Fragment>
      <Card className='template'>
        <div className='card-container p-1 d-flex flex-column justify-content-between h-100'>
          <div className='card-item__header d-flex justify-content-between'>
            <h4>{t(countPurchaseByType?.title)}</h4>
            <div>
              <div style={{ width: '250px' }}>
                <DateRangePickerComponent
                  id="daterangepicker"
                  placeholder={t('Select date')}
                  format= {themeConfig.system.dateFormat}
                  startDate={!isNullOrUndefined(paracountPurchaseByType) && paracountPurchaseByType?.length > 0 ? paracountPurchaseByType[0] : undefined}
                  endDate={!isNullOrUndefined(paracountPurchaseByType) && paracountPurchaseByType?.length > 0 ? paracountPurchaseByType[1] : undefined}
                  onChange={(val: any) => {
                    if (!isNullOrUndefined(val.target?.value)) {
                      setParacountPurchaseByType(val.target?.value)
                    } else {
                      setParacountPurchaseByType([])
                    }
                  }}
                />
              </div>
            </div>
          </div>

          <AccumulationChartComponent
            tooltip={{ enable: true }}
            style={{ height: "100%", width: "100%" }}
            enableSmartLabels={true}
            enableAnimation={true}
            tooltipRender={(a:any) => {
              if (a.data.pointY !== -0) {
                a.text = `<b>${a.data.pointX}: ${numericFormatted({value: a.data.pointY, decimalScale: 2})}</b>`
              }
            }
            }
          >
            <Inject services={services} />
            <AccumulationSeriesCollectionDirective>
              <AccumulationSeriesDirective
                dataSource={countPurchaseByType.data}
                xName='x'
                yName='y'
                radius='90%'
                innerRadius={countPurchaseByType.innerRadius ? countPurchaseByType.innerRadius : '0%'}
                dataLabel={dataLabel}
                palettes={countPurchaseByType?.palettes}
              // radius='r'
              />
            </AccumulationSeriesCollectionDirective>
          </AccumulationChartComponent>


        </div>
      </Card>


    </Fragment>
  )
}

export default ChartPieLayoutPOByType
