import { Category, ChartComponent, ColumnSeries, DataLabel, Inject, Legend, SeriesCollectionDirective, SeriesDirective, Tooltip } from "@syncfusion/ej2-react-charts"

const ColumnTemplate = () => {
  return (
    <div className="template" >
      <ChartComponent style={{ height: "100%", width: "100%" }} primaryXAxis={{ valueType: 'Category',  majorGridLines: { width: 0 }, labelStyle:{size:'11px'} }}  
        primaryYAxis={{
          minimum:0, maximum:100, interval:20, majorTickLines: { width: 0 }, labelFormat: '{value}%', lineStyle: { width: 0 }, labelStyle:{size:'11px'}, titleStyle:{size:'13px'} 
        }} tooltip={{ enable: false }} legendSettings={{ padding:5, shapeHeight:8, shapeWidth:8}} chartArea={{ border: { width: 0 } }}  >
        <Inject services={[ColumnSeries, Legend, Tooltip, Category, DataLabel]}></Inject>
        <SeriesCollectionDirective>
          <SeriesDirective type="Column" dataSource={[
            { Period: '2017', Percentage: 60 },
            { Period: '2018', Percentage: 56 },
            { Period: '2019', Percentage: 71 },
            { Period: '2020', Percentage: 85 },
            { Period: '2021', Percentage: 73 }
          ]}
          name="Online" xName="Period" yName="Percentage" fill='#2485FA' marker={{ dataLabel: { visible: true, position: 'Middle', font: { color: 'white' } } }}></SeriesDirective>
          <SeriesDirective type="Column" dataSource={[
            { Period: '2017', Percentage: 40 },
            { Period: '2018', Percentage: 44 },
            { Period: '2019', Percentage: 29 },
            { Period: '2020', Percentage: 15 },
            { Period: '2021', Percentage: 27 }
          ]}
          name="Retail" xName="Period" yName="Percentage" fill='#FEC200' marker={{ dataLabel: { visible: true, position: 'Middle', font: { color: 'white' } } }}></SeriesDirective>
        </SeriesCollectionDirective>
      </ChartComponent>
    </div>
  )
}
export default ColumnTemplate