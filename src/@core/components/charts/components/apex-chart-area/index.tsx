import React from "react"
import ReactApexChart from "react-apexcharts"
import { ApexOptions } from "apexcharts"

type Props = {
  data: any
  title?: string
  subtitle?: string
  colors?: string[]
  categories?: string[]
  background?: string
  xAxisFormatDate?: string
  chartId: string


  showTooltip?: boolean
  showLegend?: boolean
  showDataLabels?: boolean
  legendPosition?: 'top' | 'right' | 'bottom' | 'left'

  showXaxis?: boolean
  showYaxis?: boolean
  showXaxisTicks?: boolean

  showGrid?: boolean
  gridColor?: string
  showGridXaxis?: boolean
  showGridYaxis?: boolean

  gridPosition?: 'front' | 'back'

  yStep?: number

  strokeType?: 'smooth' | 'straight' | 'stepline' | 'linestep' | 'monotoneCubic' | ('smooth' | 'straight' | 'stepline' | 'linestep' | 'monotoneCubic')[]
  

}

const ApexChartArea = (props: Props) => {

  const {
    chartId,
    data,
    colors,
    categories,
    gridColor,
    gridPosition = 'back',
    legendPosition,
    showDataLabels,
    showGrid = true,
    showGridXaxis,
    showGridYaxis = true,
    showTooltip = true,
    showXaxis = true,
    showLegend,
    showXaxisTicks,
    showYaxis = true,
    subtitle,
    title,
    strokeType,
    yStep

  } = props

  const series = React.useMemo(() => {
    return data ? [...data] : []
  }, [data])


  const options: ApexOptions = {
    chart: {
      // id,
      id: `chart-${chartId}`,
      type: 'area',
      // background,
      // offsetY: -10,

      zoom: {
        enabled: false
      },
      toolbar: {
        show: true
      }

    },

    colors,

    tooltip: {
      enabled: showTooltip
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
      enabled: showDataLabels,
      // offsetY: -5,
      // formatter: undefined,
      // formatter: (val: string | number | number[], opts: any): string | number => {

      //   if (dataLabelFormatter) {
      //     return dataLabelFormatter(val, opts)
      //   }

      //   return val.toString()

      // },

      background: {
        enabled: false
      }
    },

    xaxis: {
      // type: xAxisType,
      type: 'datetime',
      categories,
      // stepSize: xStep,
      axisTicks: { show: showXaxisTicks },
      // axisBorder: { show: true, color: 'red' },
      labels: {
        show: showXaxis,
        hideOverlappingLabels: false,
        style: {
    
        },
        trim: true
        // formatter: xAxisFormatDate ? (value: string): string | string[] => {
    
        //   return moment(value).format(xAxisFormatDate)
        // } : undefined,
    
        // datetimeFormatter: {
        //   year: 'yyyy',
        //   month: "MMM yyyy",
        //   day: 'dd MMM',
        //   hour: 'HH:mm',
        //   minute: 'HH:mm:ss',
        //   second: 'HH:mm:ss'
        // }
      }
    },

    yaxis: {
      stepSize: yStep,
      // title: {
      //   text: 'Temperature'
      // },
      min: 0,
      // max: maxY,
      show: showYaxis,
      labels: {
        // show: showYaxis,
        // formatter(val: number, opts?: any): string | string[] {
        // }
        // formatter: yAxisLabelFormat
      }
    },

    // markers: {
    //   size: 0
    //   // style: 'hollow'
    // },
   
    legend: {
      show: showLegend,
      position: legendPosition ?? 'bottom'
      
    },
    grid: {
      show: showGrid,
      borderColor: gridColor ?? '#D6D6D6',
      position: gridPosition,
      xaxis: {
        lines: {
          show: showGridXaxis
        }
      },
      yaxis: {
        lines : {
          show: showGridYaxis
        }
      }
    },
   

    // fill: {
    //   type: 'gradient',
    //   gradient: {
    //     shadeIntensity: 1,
    //     opacityFrom: 0.7,
    //     opacityTo: 0.9,
    //     stops: [0, 100]
    //     // gradientToColors: [background, 'blue']
    //   }
    // },

    stroke: {
      curve: strokeType ?? 'smooth',
      // curve: 'monotoneCubic',
      // show: false,
      width: 3
    }
  }


  return (
    // <div>
    <ReactApexChart options={options as any} series={series} type="area" height={'100%'} width={'100%'} />
    // </div>

  )
}

export default ApexChartArea
