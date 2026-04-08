import React from "react"
import ReactApexChart from "react-apexcharts"
import { ApexOptions } from "apexcharts"
type Props<T> = {
 
  chartId: string
  series: any
  options?: ApexOptions

}

const ApexChartCustom = <T, >(props: Props<T>) => {

  const {
    chartId,
    series,
    options
  } = props


  const optionsSetting: ApexOptions = {
    chart: {
      id: `chart-${chartId}`,
      ...options?.chart
    },
    ...options

  }


  return (
    <div className="h-100 w-100">

      <ReactApexChart 
        options={optionsSetting as any} 
        series={series} 
        type={options?.chart?.type} 
        height={'100%'} 
        width={'100%'} 
      />
    </div>

  )
}

export default ApexChartCustom
