

import React from "react"
import ReactApexChart from "react-apexcharts"
import { ApexOptions } from 'apexcharts'

type Props = {
  data: any
  title?: string
  xAxisType?: 'category' | 'datetime' | 'numeric'
  subtitle?: string
  colors?: string[]
  categories: string[]
  xAxisFormatDate?: string
  xStep?: number
  yStep?: number
  maxY?: number
  // eslint-disable-next-line no-unused-vars
  yAxisLabelFormat?(val: number, opts?: any): string | string[]
  // eslint-disable-next-line no-unused-vars
  dataLabelFormatter?(val: string | number | number[], opts?: any): string | number

  showTooltip?: boolean
  showLegend?: boolean
  showDataLabels?: boolean
  legendPosition?: 'top' | 'right' | 'bottom' | 'left'
  chartId: string

}

const ChartApexSparkLine = (props: Props) => {

  const {
    // chartId,
    // data
    // colors,
    // title,
    // subtitle,
    // categories,
    // xAxisType,
    // xAxisFormatDate,
    // xStep,
    // yStep,
    // maxY,
    // showTooltip = true,
    // showDataLabels = true,
    // showLegend,
    // legendPosition,

    // yAxisLabelFormat,
    // dataLabelFormatter
  } = props

  // const containerRef: any = React.useRef(null)
  

  // const series = React.useMemo(() => {
  //   return  data ? [...data] : []
  // }, [data])

  // const series = [{ data: [40, 10, 65, 45] }]
  const series = [
    {
      data: [12, 14, 2, 47, 42, 15, 47, 75, 65, 19, 14]
    }
  ]


  // React.useEffect(() => {
  //   const observer = new ResizeObserver(() => {
  //     ApexCharts.exec(`chart-${chartId}`, 'resetSeries')
  //   })
  //   if (containerRef.current) { observer.observe(containerRef.current) }
  //   return () => observer.disconnect()
  // }, [])


  // const options: ApexOptions = {
  //   chart: {
  //     // height: 350,
  //     id: `chart-${chartId}`,
  //     type: 'area',
  //     zoom: {
  //       enabled: false
  //     },
  //     toolbar: {
  //       show: false
  //     }
  //   },
  //   tooltip: {
  //     enabled: showTooltip
  //   },
  //   title: {
  //     text: title,
  //     style: {
  //       fontWeight: '600',
  //       fontFamily: '"Montserrat", Helvetica, Arial, serif'
  //     }
  //   },
  //   subtitle: {
  //     text: subtitle,
  //     style: {
  //       fontWeight: '600',
  //       fontFamily: '"Montserrat", Helvetica, Arial, serif'
  //     }
  //   },
  //   colors,

  //   dataLabels: {
  //     enabled: showDataLabels,
  //     offsetY: -5,
  //     // formatter: undefined,
  //     formatter:  (val: string | number | number[], opts: any): string | number => {

  //       if (dataLabelFormatter) {
  //         return dataLabelFormatter(val, opts)
  //       }

  //       return val.toString()

  //     },

  //     background: {
  //       enabled: false
  //     }
  //   },
  //   stroke: {
  //     curve: 'straight',
  //     width: 3
  //   },
  //   // title: {
  //   //   text: 'Average High & Low Temperature',
  //   //   align: 'left'
  //   // },

  //   xaxis: {
  //     type: xAxisType,
  //     categories,
  //     stepSize: xStep,
  //     labels: {
  //       hideOverlappingLabels: false,
  //       style: {

  //       },
  //       trim: true,
  //       formatter: xAxisFormatDate ? (value: string): string | string[] => {

  //         return moment(value).format(xAxisFormatDate)
  //       } : undefined,

  //       datetimeFormatter: {
  //         year: 'yyyy',
  //         month: "MMM yyyy",
  //         day: 'dd MMM',
  //         hour: 'HH:mm',
  //         minute: 'HH:mm:ss',
  //         second: 'HH:mm:ss'
  //       }
  //     }
  //   },
  //   yaxis: {
  //     stepSize: yStep,
  //     // title: {
  //     //   text: 'Temperature'
  //     // },
  //     min: 0,
  //     max: maxY,
  //     labels: {
  //       // formatter(val: number, opts?: any): string | string[] {
  //       // }
  //       formatter: yAxisLabelFormat
  //     }
  //   },
  //   legend: {
  //     show: showLegend,
  //     position: legendPosition ?? 'bottom'
  //     // horizontalAlign: 'right',
  //     // floating: true,
  //     // offsetY: -25,
  //     // offsetX: -5
  //   },
  //   markers: {
  //     size: 4,
  //     // colors: undefined,
  //     // strokeColors: '#000',
  //     strokeWidth: 2,
  //     strokeOpacity: 0.9,
  //     strokeDashArray: 0,
  //     fillOpacity: 1,
  //     shape: "circle",
  //     offsetX: 0,
  //     offsetY: 0,
  //     showNullDataPoints: true,
  //     hover: {
  //       size: undefined,
  //       sizeOffset: 3
  //     }
  //   },
  //   grid: {
  //     show: true,
  //     position: 'back',
  //     xaxis: {
  //       lines: {
  //         // show: true
  //       }
  //     },
  //     yaxis: {
  //       lines: {
  //         show: true
  //       }
  //     },
  //     // row: {
  //     //   colors: undefined,
  //     //   opacity: 0.5
  //     // },
  //     // column: {
  //     //   colors: undefined,
  //     //   opacity: 0.5
  //     // },
  //     padding: {
  //       right: 30,
  //       left: 30
  //     }
  //   }


  // }

  // const options: ApexOptions = {
  //   chart: {
  //     parentHeightOffset: 0,
  //     toolbar: { show: false },
  //     sparkline: { enabled: true }
  //   },
  //   tooltip: { enabled: false },
  //   dataLabels: { enabled: false },
  //   stroke: {
  //     width: 2,
  //     curve: 'smooth'
  //   },
  //   grid: {
  //     show: false,
  //     padding: {
  //       top: 10,
  //       bottom: 15
  //     }
  //   },
  //   fill: {
  //     type: 'gradient',
  //     gradient: {
  //       opacityTo: 0,
  //       opacityFrom: 1,
  //       shadeIntensity: 1,
  //       stops: [0, 100],
  //       colorStops: [
  //         [
  //           {
  //             offset: 0,
  //             opacity: 0.4,
  //             color: 'blue'
  //           },
  //           {
  //             opacity: 0,
  //             offset: 100,
  //             color: 'var(--mui-palette-background-paper)'
  //           }
  //         ]
  //       ]
  //     }
  //   },
  //   theme: {
  //     monochrome: {
  //       enabled: true,
  //       shadeTo: 'light',
  //       shadeIntensity: 1
  //       // color: successColor
  //     }
  //   },
  //   xaxis: {
  //     labels: { show: false },
  //     axisTicks: { show: false },
  //     axisBorder: { show: false }
  //   },
  //   yaxis: { show: false }
  // }

  const options: ApexOptions = {
    chart: {
      type: 'area',
      // width: 100,
      height: 160,
      parentHeightOffset: 0,
      toolbar: { show: false },
      sparkline: { enabled: true }
    },
    // tooltip: { enabled: false },
    dataLabels: { enabled: false },
    stroke: {
      width: 2,
      curve: 'smooth'
      // curve: 'straight'
    },

    fill: {
      opacity: 0.3
    },

    // yaxis: {
    //   min: 0
    // },

    xaxis: {
      labels: { show: false },
      axisTicks: { show: false },
      axisBorder: { show: false }
    },
    yaxis: { 
      show: false,
      min: 0 
    },
   
    colors: ['#DCE6EC'],

    // title: {
    //   text: '$424,652',
    //   offsetX: 0,
    //   style: {
    //     fontSize: '24px'
    //   }
    // },

    // subtitle: {
    //   text: 'Sales',
    //   offsetX: 0,
    //   style: {
    //     fontSize: '14px'
    //   }
    // },

    tooltip: {
      fixed: {
        enabled: false
      },
      x: {
        show: false
      },
      y: {
        title: {
          formatter () {
            return ''
          }
        }
      },
      marker: {
        show: false
      }
    }
   
    // xaxis: {
    //   labels: { show: false },
    //   axisTicks: { show: false },
    //   axisBorder: { show: false }
    // },
    // yaxis: { show: false }
  }


  return (

    // <div ref={containerRef} className="h-100 w-100">
    // <ReactApexChart  type="area"  options={options as any} series={series} height={'100%'} width={'100%'}/>
    <ReactApexChart type="area"   options={options as any} series={series} height={'100%'} width={'100%'}/>
    // </div>
    

  )
}

export default ChartApexSparkLine
