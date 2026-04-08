import {Fragment} from "react"
import {
  ChartComponent,
  SeriesCollectionDirective,
  SeriesDirective,
  Inject,
  Legend,
  Category,
  Tooltip,
  DataLabel,
  SplineSeries
} from '@syncfusion/ej2-react-charts'
import { useTranslation } from "react-i18next"

const ChartSplineLayout = (props: any) => {
  const {data} = props
  const marker = { visible: true, width: 10, height: 10, allowHighlight: true }
  const primaryxAxis: any = {
    valueType: 'Category',
    majorGridLines: {
      width: 0
    }
    // visible: false
  }
  const primaryyAxis: any = {
    labelFormat: '{value}'
    // minimum: 0,
    // maximum: 80,
    // majorGridLines: {
    //   width: 0
    // }
  }
  const { t } = useTranslation()
  return (
    <Fragment>
      <div className='template'>
        <div className='card-container p-1 d-flex flex-column justify-content-between h-100'>
          <div className='card-item__header'>
            <h4>{data?.title}</h4>
            <p>{t('All units')} <span>(01/06/2023 - 30/06/2023)</span></p>
          </div>

          <ChartComponent
            tooltip={{enable: true}}
            chartArea={{border: {width: 0}}}
            style={{height: "100%", width: "100%"}}
            primaryXAxis={primaryxAxis}
            primaryYAxis={primaryyAxis}
          >
            <Inject services={[SplineSeries, Legend, Tooltip, DataLabel, Category]}/>
            <SeriesCollectionDirective>
              <SeriesDirective
                dataSource={data.data}
                xName='x'
                yName='y'
                type='Spline'
                width={3}
                marker={marker}
              >
              </SeriesDirective>
            </SeriesCollectionDirective>
          </ChartComponent>


        </div>
      </div>


    </Fragment>
  )
}

export default ChartSplineLayout
