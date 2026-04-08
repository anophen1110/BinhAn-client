

import React from "react"
import ReactApexChart from "react-apexcharts"
import {ApexOptions} from "apexcharts"
import moment from "moment"

type Props = {
  data: any
  title?: string
  subtitle?: string
  colors?: string[]
  categories?: string[]
  xAxisFormatDate?: string
}

const ApexChartArea = (props: Props) => {

  const {data, colors, categories, title, subtitle, xAxisFormatDate} = props

  const series = React.useMemo(() => {
    return  data ? [...data] : []
  }, [data])


  const options: ApexOptions = {
    chart: {

      type: "area",
      zoom: {
        enabled: false
      },
      toolbar: {
        show: true
      }

    },
    tooltip: {
      // enabled: false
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
      enabledOnSeries: [0, 2],
      offsetY: -5,
      background: {
        enabled: false
      },

      style: {
        colors: ['#000']
      },
      formatter (val) {
        return `${val  }M`
      }

    },

    stroke: {
      curve: 'straight'
    },

    xaxis: {
      type: 'category',
      // type: 'datetime',
      stepSize: 1,
      categories,

      axisTicks: {
        offsetX: 40
        // height: 50
        // offsetY: 10
      },
      // tickAmount: 10,
      // offsetX: 30,
      tickPlacement: '',
      // tickPlacement: ,
      // position: '',

      labels: {
        hideOverlappingLabels: false,
        style: {

        },
        trim: true,
        // offsetX: 30,
        formatter(value: string): string | string[] {

          return xAxisFormatDate ? moment(value).format(xAxisFormatDate) : value
        },

        datetimeFormatter: {
          year: 'yyyy',
          month: "MMM yyyy",
          day: 'dd MMM',
          hour: 'HH:mm',
          minute: 'HH:mm:ss',
          second: 'HH:mm:ss'
        }
      }

    },
    yaxis: {


      stepSize: 50,
      // min: 0,
      max: 250,
      decimalsInFloat: 0,
      labels: {
        formatter(val: number): string | string[] {
          return `${Math.round(val)}M`
        }
        // formatter (val) {
        //   return Math.round(val)
        // }
      }
    },

    fill: {
      type: 'solid'
      // opacity: 0.7
    },

    colors,

    // plotOptions: {
    //   area: {
    //     fillTo: 'end'
    //   },
    //   bar: {
    //
    //   },
    //   candlestick: {
    //
    //   }
    //
    // },


    legend: {

      // show: false,
      position: 'top',
      // floating: false,
      // offsetY: 40,
      // clusterGroupedSeries: true,
      onItemClick: {
        toggleDataSeries: false
      }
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
    },
    grid: {
      show: true,
      position: 'back',
      xaxis: {
        lines: {
          // show: true
        }
      },
      yaxis: {
        lines: {
          show: true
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
    }

  }

  return (
    // <div>
    <ReactApexChart options={options as any} series={series} type="area" height={'100%'} width={'100%'}/>
    // </div>
  )
}

export default ApexChartArea
