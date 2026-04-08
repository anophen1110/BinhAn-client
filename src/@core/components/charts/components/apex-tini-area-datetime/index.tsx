import React from "react"
import Chart from "react-apexcharts"
import  {ApexOptions} from "apexcharts"

type Props = {
  height: string | number
  width?: string | number
  data: any
  id: string
  title?: string
  subtitle?: string
  colors?: string[]
  categories?: string[]
  background?: string
  xAxisFormatDate?: string
}

const ApexChartAreaTini = (props: Props) => {

  const {
    data,
    // id,
    colors,
    height,
    width,
    background = '#000'
    // categories,
    // title,
    // subtitle,
    // xAxisFormatDate
  } = props

  const series = React.useMemo(() => {
    return  data ? [...data] : []
  }, [data])


  const options: ApexOptions = {
    chart: {
      // id,
      type: 'area',
      background,
      // offsetY: -10,

      zoom: {
        enabled: false
      },
      toolbar: {
        show: false
      }

    },
    annotations: {
      yaxis: [
        {
          y: 30,
          borderColor: '#999',
          label: {

            // show: true,
            // text: 'Support',
            style: {
              color: "#fff",
              background: '#00E396'
            }
          }
        }
      ]
      // xaxis: [
      //   {
      //     x: new Date('14 Nov 2012').getTime(),
      //     borderColor: '#999',
      //     // yAxisIndex: 0,
      //     label: {
      //       // show: true,
      //       text: 'Rally',
      //       style: {
      //         color: "#fff",
      //         background: '#775DD0'
      //       }
      //     }
      //   }
      // ]
    },
    dataLabels: {
      enabled: false
    },
    markers: {
      size: 0
      // style: 'hollow'
    },
    xaxis: {

      type: 'datetime',
      floating: true,
      min: new Date('01 Mar 2012').getTime(),
      labels: {
        show: false,
        style: {
          fontSize: '0px',
          colors: '#fff'
        }
      },
      axisBorder: {
        show: false
      },
      axisTicks: {
        show: false
      }
    },
    yaxis: {
      show: false
    },
    legend: {
      show: false
    },
    tooltip: {
      enabled: false
    },
    colors,
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.7,
        opacityTo: 0.9,
        stops: [0, 100],
        gradientToColors: [background, 'blue']
      }
    },
    grid: {
      show: false,
      xaxis: {
        lines: {
          show: false
        }
      },
      yaxis: {

      }
    },
    stroke: {
      width: 1
    }
  }


  return (
    <div>
      <Chart options={options as any} series={series} type="area" height={height} width={width ?? '100%'}/>
    </div>

  )
}

export default ApexChartAreaTini
