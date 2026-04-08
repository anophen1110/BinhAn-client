

import React from "react"
import ReactApexChart from "react-apexcharts"
import {ApexOptions} from "apexcharts"

type Props = {
  data: any
  title?: string
  textColor?: string
  colors?: string[]
  height?: number
  offsetY?: number
  fontSize?: string
}

const ChartApexRadialBar = (props: Props) => {

  const {
    data,
    colors,
    textColor,
    height = '100%',
    fontSize = '14',
    offsetY = 0,
    title
  } = props

  // const series = [data.value ?? 0, 100 - data.value ?? 0]

  const series = React.useMemo(() => {
    return [data ?? 0, 100 - (data ?? 0)]
  }, [data])

  const options: ApexOptions = React.useMemo(() => {

    return {
      dataLabels: {
        enabled: false
      },
      tooltip: {
        enabled: false
      },
      chart: {
        height,
        type: "donut",
        // background: "#4173CA",
        toolbar: {
          show: false
        }
      },
      labels: ['a', 'b'],
      title: {
        text: title,
        style: {
          fontWeight: '600',
          fontFamily: '"Montserrat", Helvetica, Arial, serif'
        }
      },
      // responsive: [
      //   {
      //     breakpoint: 480,
      //     options: {
      //       chart: {
      //         width: 200
      //       },
      //       legend: {
      //         position: 'bottom'
      //       }
      //     }
      //   }
      // ],
      fill: {
        type: 'solid'
      },
      colors: colors ?   [...colors, '#e0e0e0'] : ['#003F5C', '#e0e0e0'],

      plotOptions: {
        pie: {
          // offsetX: -10,
          donut: {
            size: "75%", // Điều chỉnh độ dày của vòng tròn (mặc định là 65%)
            labels: {
              show: true,

              value: {
                show: true,
                offsetY,
                color: textColor ? textColor : '#333',
                fontSize,
                showAlways: true,
                formatter: () => {
                  return `${ data ?? 0}%`
                }
              },
              total: {

                show: true,
                // color: textColor ? textColor : '#333',
                // fontSize: '14px',
                // showAlways: true,
                label: '',
                formatter: () => {
                  return `${ data ?? 0}%`
                }
              }
            }
          }

        }
      },
      legend: {
        show: false,
        position: 'right',
        offsetY: 40
      },

      states: {
        hover: {
          filter: {
            type: 'none' // Tắt hiệu ứng hover
          }
        },
        active: {
          filter: {
            type: 'none' // Tắt hiệu ứng active (khi click)
          }
        }
      }
    }

  }, [data, colors, title])

  return (
     
      
    <ReactApexChart options={options as any} series={series} type="donut" height={'100%'} width={'100%'}/>
  )
}

export default ChartApexRadialBar
