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
  BarSeries
} from '@syncfusion/ej2-react-charts'
import {Card} from "reactstrap"

const ChartBarMultiLayout = (props: any) => {
  const {data} = props
  const primaryxAxis: any = {
    valueType: 'Category'
    // majorGridLines: {
    //   width: 0
    // }
    // visible: false
  }
  const primaryyAxis: any = {
    labelFormat: `{value} ${data.unit ? data.unit : ''}`,
    // minimum: 0,
    // maximum: 80,
    majorGridLines: {
      width: 0
    }
  }

  // const primaryxAxis = {
  //   valueType: 'Category'
  // }
  // const primaryyAxis = {
  //   labelFormat: '{value}'
  // }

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
            <Inject services={[BarSeries, Legend, Tooltip, DataLabel, Category]}/>
            <SeriesCollectionDirective>
              {data.data.map((item: any, index: number) => {
                return (
                  <SeriesDirective
                    key={index}
                    dataSource={item.value}
                    xName='x'
                    yName='y'
                    type='Bar'
                    name={item.name}
                    marker={{
                      dataLabel: {
                        visible: true,
                        position: 'Middle',
                        font: { fontWeight: '600', color: '#ffffff' }
                      }
                    }}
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

export default ChartBarMultiLayout
