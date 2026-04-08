import React from "react"
import Chart from "react-apexcharts"

import ApexCharts, {ApexOptions} from "apexcharts"
import {Button} from "reactstrap"
import styled from "styled-components"
import classnames from "classnames"

const ToolbarStyle = styled.div`
  display: flex;
  gap: 5px;
  padding: 6px;

  .btn.toolbar-btn {
    background: none !important;
    padding: 4px 4px;
    border: 0;
    font-size: 12px;
    &.active {
      background: #39393B !important;
    }
  }

`

const ChartStyle = styled.div`
  background-color: #1C1C1E;
  
`

type Props = {
  t?: any
  data: any
  id: string
  time: string
  title?: string
  subtitle?: string
  colors?: string[]
  height?: number
  categories?: string[]
  xAxisFormatDate?: string
  // eslint-disable-next-line no-unused-vars
  toolbarClick?: (id: string) => void
}

const zoomX = (time: string, id: string) => {
  switch (time) {

  case 'today':
    ApexCharts.exec(
      id,
      'zoomX',
      new Date('28 Jan 2013').getTime(),
      new Date('29 Jan 2013').getTime()
    )
    break

  case 'week':
    ApexCharts.exec(
      id,
      'zoomX',
      new Date('28 Jan 2013').getTime(),
      new Date('04 Feb 2013').getTime()
    )
    break

  case '1_month':
    ApexCharts.exec(
      id,
      'zoomX',
      new Date('28 Jan 2013').getTime(),
      new Date('27 Feb 2013').getTime()
    )
    break

  case '3_months':
    ApexCharts.exec(
      id,
      'zoomX',
      new Date('28 Jan 2013').getTime(),
      new Date('27 Apr 2013').getTime()
    )
    break
  case '6_months':
    ApexCharts.exec(
      id,
      'zoomX',
      new Date('27 Sep 2012').getTime(),
      new Date('27 Feb 2013').getTime()
    )
    break

  case 'ytd':
    ApexCharts.exec(
      id,
      'zoomX',
      new Date('01 Jan 2013').getTime(),
      new Date('27 Feb 2013').getTime()
    )
    break
  default:
    ApexCharts.exec(
      id,
      'zoomX',
      new Date('28 Jan 2013').getTime(),
      new Date('29 Jan 2013').getTime()
    )
  }
}

const ApexChartAreaDatetime = (props: Props) => {

  const {
    data,
    id,
    colors,
    t,
    toolbarClick,
    time,
    height = '100%'
    // categories,
    // title,
    // subtitle,
    // xAxisFormatDate
  } = props

  const series = React.useMemo(() => {
    return  data ? [...data] : []
  }, [data])

  const [selection, setSelection] = React.useState('today')


  React.useEffect(() => {

    if (time) {
      setSelection(time)
      zoomX(time, id)

    }

  }, [!!time])


  const options: ApexOptions = {
    chart: {
      id,
      type: 'area',
      height: 350,
      background: '#1C1C1E',

      zoom: {
        // enabled: false,
        type: 'y',
        // zoomedArea: {
        //
        // },
        autoScaleYaxis: false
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
      min: new Date('01 Mar 2012').getTime(),
      labels: {
        style: {

          colors: '#fff'
        }
      },
      tickAmount: 4
    },
    yaxis: {
      opposite: true,
      // max: 40,
      labels: {
        style: {
          colors: '#fff'
        }
      }
    },
    tooltip: {
      x: {
        format: 'dd MMM yyyy'
      }
    },
    colors,
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.7,
        opacityTo: 0.9,
        stops: [0, 100],
        gradientToColors: ['#1C1C1E', 'red']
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

  const updateData = (timeline: string) => {

    toolbarClick?.(timeline)

    setSelection(timeline)

    zoomX(timeline, id)

  }


  return (

    <ChartStyle >
      <ToolbarStyle className="toolbar">

        <Button
          id="today"
          onClick={() => updateData('today')}
          className={ classnames('toolbar-btn', {
            active: selection === 'today'
          })}
        >
          {t('Today')}
        </Button>

        <Button
          id="week"
          onClick={() => updateData('week')}
          className={ classnames('toolbar-btn', {
            active: selection === 'week'
          })}
        >
          {t('Week')}
        </Button>

        <Button
          id="1_month"
          onClick={() => updateData('1_month')}
          className={ classnames('toolbar-btn', {
            active: selection === '1_month'
          })}
        >
          {t('1M')}
        </Button>

        <Button
          id="3_months"
          onClick={() => updateData('3_months')}
          className={ classnames('toolbar-btn', {
            active: selection === '3_months'
          })}
        >
          {t('3M')}
        </Button>

        <Button
          id="6_months"
          onClick={() => updateData('6_months')}
          className={ classnames('toolbar-btn', {
            active: selection === '6_months'
          })}
        >
          {t('6M')}
        </Button>


        <Button
          id="ytd"
          onClick={() => updateData('ytd')}
          className={ classnames('toolbar-btn', {
            active: selection === 'ytd'
          })}
        >
          {t('YTD')}
        </Button>


      </ToolbarStyle>
      <Chart options={options as any} series={series} type="area" height={height} width={'100%'}/>
    </ChartStyle>

  )
}

export default ApexChartAreaDatetime
