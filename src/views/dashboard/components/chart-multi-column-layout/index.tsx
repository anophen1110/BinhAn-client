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
  ColumnSeries
} from '@syncfusion/ej2-react-charts'
import {Card} from "reactstrap"

const ChartMultiColumnLayout = (props: any) => {
  const {data} = props

  const primaryxAxis: any = {
    valueType: 'Category',
    majorGridLines: {
      width: 0
    }
    // visible: false
  }
  const primaryyAxis: any = {
    minimum: 0,
    // maximum: 80,
    majorGridLines: {
      width: 0
    }
  }

  return (
    <Fragment>
      <Card className='template'>
        <div className='card-container p-1 d-flex flex-column justify-content-between h-100'>
          <div className='card-item__header'>
            <h4>{data?.title}</h4>
            {/*<p>Tất cả đơn vị <span>(01/06/2023 - 30/06/2023)</span></p>*/}
          </div>

          <ChartComponent
            tooltip={{enable: true}}
            chartArea={{border: {width: 0}}}
            style={{height: "100%", width: "100%"}}
            primaryXAxis={primaryxAxis}
            primaryYAxis={primaryyAxis}
          >
            <Inject services={[ColumnSeries, Legend, Tooltip, DataLabel, Category]}/>
            <SeriesCollectionDirective>
              {data.data.map((item: any, index: number) => {
                return (
                  <SeriesDirective
                    key={index}
                    dataSource={item.value}
                    name={item.name}
                    xName='x'
                    yName='y'
                    type='Column'
                    columnWidth={0.7}
                  >
                  </SeriesDirective>
                )
              })}

            </SeriesCollectionDirective>
          </ChartComponent>

        </div>
      </Card>


    </Fragment>
  )
}

export default ChartMultiColumnLayout
