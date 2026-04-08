

import React from "react"
import ReactApexChart from "react-apexcharts"
import {ApexOptions} from "apexcharts"

type Props = {
  data: any
  title?: string
  subtitle?: string
  colors?: string[]
  categories: string[]
  showTooltip?: boolean
  showLegend?: boolean
  showDataLabels?: boolean
  legendPosition?: 'top' | 'right' | 'bottom' | 'left'
  chartId: string

  showXaxis?: boolean
  showYaxis?: boolean
  showXaxisTicks?: boolean

  showGrid?: boolean
  gridColor?: any
  showGridXaxis?: boolean
  showGridYaxis?: boolean

  gridPosition?: 'front' | 'back'

  xStep?: number

}

const ApexChartStackBar = (props: Props) => {

  const {
    data, 
    colors,
    title,
    subtitle, 
    categories,
    showLegend,
    showDataLabels = true,
    legendPosition,
    chartId,

    showTooltip = true,
    showGrid = true,
    gridColor,
    showXaxis = true,
    showYaxis = true,
    showXaxisTicks = true,
    gridPosition = 'back',
    showGridXaxis,
    showGridYaxis = true,
    xStep

  } = props

  // const series = [data.value ?? 0, 100 - data.value ?? 0]

  const series = React.useMemo(() => {
    return  data ? [...data] : []
  }, [data])


  const options: ApexOptions = {
    chart: {
      id: `chart-${chartId}`,
      stacked: true,
      type: "bar",
      toolbar: {
        show: true,
        export: {
          csv: {
            filename: '',
            columnDelimiter: '',
            headerCategory: '',
            headerValue: ''

          },
          svg: {
            filename: ''
          },
          png: {
            filename: ''
          }
          // width?: number
          // scale?: number
        }
      }
    },

    tooltip: {
      enabled: showTooltip
    },

    dataLabels: {
      enabled: showDataLabels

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

    grid: {
      show: showGrid,
      position: gridPosition,
      borderColor: gridColor ?? '#D6D6D6',
      xaxis: {
        lines: {
          show: showGridXaxis
        }
      },
      yaxis: {
        lines: {
          show: showGridYaxis
        }
      },
      // row: {
      //   colors: undefined,
      //   opacity: 0.5
      // },
      // column: {
      //   colors: undefined,
      //   opacity: 0.5
      // },
      padding: {
        right: 30,
        left: 30
      }
    },

    xaxis: {
      // type: xAxisType,
      stepSize: xStep,
      axisTicks: { show: showXaxisTicks },
      categories,
      labels: {
        show: showXaxis,
        // rotateAlways: true,
        hideOverlappingLabels: false,
        trim: true
      }
    },

    yaxis: {
      stepSize: 150,
      decimalsInFloat: 0,
      showAlways: true,
      show: showYaxis
      // crosshairs: {
      //
      // }
      // hideOverlappingLabels: true
    },

    fill: {
      type: 'solid',
      opacity: 1
    },
    colors,

    plotOptions: {
      bar: {
        horizontal: true,
        dataLabels: {
          // total: {
          //   enabled: true,
          //   offsetX: 0,
          //   style: {
          //     fontSize: '13px',
          //     fontWeight: 900
          //   }
          // }
        }
      }
    },

    stroke: {
      width: 1,
      colors: ['#fff']
    },


    legend: {
      show: showLegend,
      position: legendPosition ?? 'bottom'
      // floating: false,
      // offsetY: 40,
      // clusterGroupedSeries: true,
      // onItemClick: {
      //   toggleDataSeries: false
      // }
    }

  }

  return (

    <ReactApexChart options={options as any} series={series} type="bar" height={'100%'} width={'100%'}/>

  )
}

export default ApexChartStackBar
