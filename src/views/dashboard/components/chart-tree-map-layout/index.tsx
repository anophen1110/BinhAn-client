import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { DateRangePickerComponent } from '@syncfusion/ej2-react-calendars'
import { useContext } from 'react'
import Chart from 'react-apexcharts'
import { useTranslation } from 'react-i18next'
import { Card } from "reactstrap"
import { DashboardContext } from '../../useContext'
import { numericFormatted } from '@src/utility/Utils'
import themeConfig from '@src/configs/themeConfig'

const ChartTreeMapLayout = () => {
  const { topProductQty, paratopProductQty, setParatopProductQty } = useContext(DashboardContext)
  const { t } = useTranslation()

  const listColor: any[] = ['#0D98FF', '#9CD9FF', '#0450C2', '#6166a5', '#a5a061', '#f92e2e', '#e953b4', '#00226C', '#0073DC', '#CD363A']

  const series = [
    {
      data: topProductQty.data?.map((a: any, i: number) => ({ ...a, fillColor: listColor[i] }))
    }
  ]

  const options: any = {
    legend: {
      show: false
    },
    chart: {
      height: 350,
      type: 'treemap',
      toolbar: {
        show: false
      }
    },
    dataLabels: {
      enabled: true
    },
    tooltip: {
      enabled: true,
      custom: ({series, seriesIndex, dataPointIndex, w}: any) =>  {
        const value = series[seriesIndex][dataPointIndex]
        const rowdata = w.config.series[0].data[dataPointIndex]
        return `<div class="arrow_box p-50">${rowdata.name}: <b>${numericFormatted({value, type: 'quantity'})}</b> ${rowdata.unit}</div>`
      }

    }
    // title: {
    //   text: 'Basic Treemap'
    // }
  }

  // const tttt = [
  //   {x:"[SP0001] - Quẩn bò ống loe", y:17946},
  //   {x:"[SP0002] - Quẩn vải ống loe", y:16946},
  //   {x:"[SP0003] - Áo phông 1", y:15946},
  //   {x:"[SP0004] - Quẩn bò ống loe 2", y:10946},
  //   {x:"[SP0005] - Quẩn bò ống loe 3", y:7946},
  //   {x:"[SP0006] - Quẩn bò ống loe4", y:5946},
  //   {x:"[SP0007] - Quẩn bò ống 3", y:2946},
  //   {x:"[SP0008] - Quẩn bò ống 5", y:1946},
  //   {x:"[SP0009] - Quẩn bò ống 7", y:546},
  //   {x:"[SP0010] - Quẩn bò ống 9", y:446}
  // ]
  //
  // const primaryxAxis: any = { valueType: 'Category' }
  // const primaryyAxis: any = {
  //   // title: 'Temperature (Fahrenheit)',
  //   // minimum: 0,
  //   // maximum: 90,
  //   // interval: 20,
  //   lineStyle: { width: 0 }
  //   // labelFormat: '{value}°F'
  // }
  // const lines = { width: 0 }
  // const marker = { visible: true, width: 10, height: 10, border: { width: 3, color: '#F8AB1D' } }
  return (
    <Card className='template'>
      <div className='card-container p-1 d-flex flex-column justify-content-between h-100'>
        <div className='card-item__header d-flex justify-content-between'>
          <h4>{t(topProductQty?.title)}</h4>
          <div>
            <div style={{ width: '250px' }}>
              <DateRangePickerComponent
                id="daterangepicker"
                placeholder={t('Select date')}
                format= {themeConfig.system.dateFormat}
                startDate={!isNullOrUndefined(paratopProductQty) && paratopProductQty?.length > 0 ? paratopProductQty[0] : undefined}
                endDate={!isNullOrUndefined(paratopProductQty) && paratopProductQty?.length > 0 ? paratopProductQty[1] : undefined}
                onChange={(val: any) => {
                  if (!isNullOrUndefined(val.target?.value)) {
                    setParatopProductQty(val.target?.value)
                  } else {
                    setParatopProductQty([])
                  }
                }}
              />
            </div>
          </div>
          {/*<p>Tất cả đơn vị <span>(01/06/2023 - 30/06/2023)</span></p>*/}
        </div>
        {/*<TreeMapComponent*/}
        {/*  style={{height: "100%", width: "100%"}}*/}
        {/*  dataSource={[*/}
        {/*    {name:"[SP0001] - Quẩn bò ống loe", value:17946},*/}
        {/*    {name:"[SP0002] - Quẩn vải ống loe", value:16946},*/}
        {/*    {name:"[SP0003] - Áo phông 1", value:15946},*/}
        {/*    {name:"[SP0004] - Quẩn bò ống loe 2", value:10946},*/}
        {/*    {name:"[SP0005] - Quẩn bò ống loe 3", value:7946},*/}
        {/*    {name:"[SP0006] - Quẩn bò ống loe4", value:5946},*/}
        {/*    {name:"[SP0007] - Quẩn bò ống 3", value:2946},*/}
        {/*    {name:"[SP0008] - Quẩn bò ống 5", value:1946},*/}
        {/*    {name:"[SP0009] - Quẩn bò ống 7", value:546},*/}
        {/*    {name:"[SP0010] - Quẩn bò ống 9", value:446}*/}

        {/*  ]}*/}
        {/*  // tooltipSettings= {{*/}
        {/*  //   visible: true*/}
        {/*  // }}*/}
        {/*  // palette= {['#3B6890', '#4476A3', '#4B82B3', '#528CC1', '#5896CE', '#6FA3D8', '#8FB4DE', '#A6C1E3', '#BBCFE9', '#CEDBEE']}*/}
        {/*  // leafItemSettings= {{*/}
        {/*  //   labelPath: 'name',*/}
        {/*  //   labelPosition:'Center'*/}
        {/*  //   // gap:1*/}
        {/*  // }}*/}

        {/*  weightValuePath= 'value'>*/}
        {/*  <Inject services={[TreeMapTooltip]} />*/}
        {/*</TreeMapComponent>*/}

        <Chart
          options={options}
          series={series}
          type="treemap"
          height={'92%'}
        />
      </div>
    </Card>
  )
}

export default ChartTreeMapLayout
