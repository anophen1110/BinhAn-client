

import React from "react"
import ReactApexChart from "react-apexcharts"
import {ApexOptions} from "apexcharts"

type Props = {
  data: any
  title?: string
  subtitle?: string
  colors?: string[]
  categories?: string[]
}

const ApexMixChartColumnLine = (props: Props) => {

  const {data, title, subtitle, categories, colors} = props

  // const series = [data.value ?? 0, 100 - data.value ?? 0]

  const series = React.useMemo(() => {
    return  data ? [...data] : []
  }, [data])


  const options: ApexOptions = {
    chart: {
      type: "line",
      zoom: {
        enabled: false
      },
      toolbar: {
        show: true
      },
      stackOnlyBar: true
    },
    title: {
      text: title,
      style: {
        fontWeight: '600',
        fontFamily: '"Montserrat", Helvetica, Arial, serif'
      }
    },
    subtitle: {
      text: subtitle,
      style: {
        fontWeight: '600',
        fontFamily: '"Montserrat", Helvetica, Arial, serif'
      }
    },


    dataLabels: {
      enabled: true,
      enabledOnSeries: [1],
      offsetY: -10,
      background: {
        enabled: false
      },

      style: {
        colors: ['#000']
      },
      formatter (val) {
        return `${val  }%`
      }

    },

    stroke: {
      curve: "straight",
      width: [0, 4]
    },


    xaxis: {
      // type: 'category',
      // categories: ['Assembly Errors', 'Dimensional Errors', 'Labeling Errors', 'Material Defect', 'Packaging Error', 'Surface Defects']
      categories
    },

    colors,

    yaxis: [
      {
        decimalsInFloat: 0,
        title: {
          text: 'Defects',
          style: {
            fontFamily: '"Montserrat", Helvetica, Arial, serif'
          }
        }

      },
      {
        stepSize: 1,
        opposite: true,
        decimalsInFloat: 0,
        labels: {
          formatter(val: number): string | string[] {
            return  `${val} %`
          }
        },
        title: {
          text: 'Defect Rate',
          style: {
            fontFamily: '"Montserrat", Helvetica, Arial, serif'
          }
        }
      }
    ],


    legend: {
      position: 'top'
    },
    markers: {
      size: 4,
      // colors: undefined,
      // strokeColors: '#000',
      strokeWidth: 2,
      strokeOpacity: 0.9,
      strokeDashArray: 0,
      fillOpacity: 1,
      shape: "circle",
      offsetX: 0,
      offsetY: 0,
      showNullDataPoints: true,
      hover: {
        size: undefined,
        sizeOffset: 3
      }
    }
  }

  return (
    // <div>
    <ReactApexChart options={options as any} series={series} height={'100%'} width={'100%'}/>
    // </div>
  )
}

export default ApexMixChartColumnLine
