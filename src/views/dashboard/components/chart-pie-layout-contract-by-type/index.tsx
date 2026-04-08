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

const ChartPieLayoutContractByType = () => {
  const { countContractByType, paracountContractByType, setParacountContractByType } = useContext(DashboardContext)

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

  const services = countContractByType.accumulationLegend ? [AccumulationLegend, PieSeries, AccumulationDataLabel, AccumulationTooltip] : [PieSeries, AccumulationDataLabel, AccumulationTooltip]

  return (
    <Fragment>
      <Card className='template'>
        <div className='card-container p-1 d-flex flex-column justify-content-between h-100'>
          <div className='card-item__header d-flex justify-content-between'>
            <h4>{t(countContractByType?.title)}</h4>
            <div>
              <div style={{ width: '250px' }}>
                <DateRangePickerComponent
                  id="daterangepicker"
                  placeholder={t('Select date')}
                  format= {themeConfig.system.dateFormat}
                  startDate={!isNullOrUndefined(paracountContractByType) && paracountContractByType?.length > 0 ? paracountContractByType[0] : undefined}
                  endDate={!isNullOrUndefined(paracountContractByType) && paracountContractByType?.length > 0 ? paracountContractByType[1] : undefined}
                  onChange={(val: any) => {
                    if (!isNullOrUndefined(val.target?.value)) {
                      setParacountContractByType(val.target?.value)
                    } else {
                      setParacountContractByType([])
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
          >
            <Inject services={services} />
            <AccumulationSeriesCollectionDirective>
              <AccumulationSeriesDirective
                dataSource={countContractByType.data}
                xName='x'
                yName='y'
                radius='90%'
                innerRadius={countContractByType.innerRadius ? countContractByType.innerRadius : '0%'}
                dataLabel={dataLabel}
                palettes={countContractByType?.palettes}
              // radius='r'
              />
            </AccumulationSeriesCollectionDirective>
          </AccumulationChartComponent>


        </div>
      </Card>


    </Fragment>
  )
}

export default ChartPieLayoutContractByType
