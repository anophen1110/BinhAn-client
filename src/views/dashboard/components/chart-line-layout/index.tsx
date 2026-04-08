import { Card } from 'reactstrap'
import {
  ChartComponent,
  SeriesCollectionDirective,
  SeriesDirective,
  Inject,
  Legend,
  Category,
  Tooltip,
  DataLabel,
  LineSeries,
  Zoom
} from '@syncfusion/ej2-react-charts'

const ChartLineLayout = (props: any) => {
  // ** Props
  const { data } = props
  const marker: any = { visible: true, width: 10, height: 10, border: { width: 2, color: 'red' }, dataLabel: { visible: true, position: 'Top' } }
  const zoomsettings: any = {
    mode: 'X',
    enableMouseWheelZooming: true,
    enablePinchZooming: true,
    enableSelectionZooming: true
  }
  return (
    <Card className='template'>
      <div className='card-container p-1 d-flex flex-column justify-content-between h-100'>
        <div className='card-item__header'>
          <h4>{data.title}</h4>
        </div>

        <ChartComponent
          style={{height: "100%", width: "100%"}}
          tooltip={{enable: true}}
          zoomSettings={zoomsettings}
          primaryXAxis={{ valueType: 'Category', labelIntersectAction: 'Rotate45', majorGridLines: {width: 0} }}
          primaryYAxis={{ labelFormat: '{value} M' }}>

          <Inject services={[LineSeries, Legend, Tooltip, DataLabel, Category, Zoom]}/>
          <SeriesCollectionDirective>
            <SeriesDirective
              marker={marker}
              dataSource={data.data}
              xName='x'
              yName='y'
              width={3}
              fill='#c4c4c4'
              type='Line'>
            </SeriesDirective>
          </SeriesCollectionDirective>
        </ChartComponent>
      </div>
    </Card>
  )
}

export default ChartLineLayout
