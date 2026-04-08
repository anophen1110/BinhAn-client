

import React from "react"
import ReactApexChart from "react-apexcharts"
import ApexCharts, { ApexOptions } from 'apexcharts'
import { getCategoryByKey, getDataLabelOnSeries, getSeriesDataByKeys1 } from "@components/charts/hook"
import { numericFormatter } from "react-number-format"
import { ValueYaxis } from "../yaxis-input"

type Props<T> = {
  data?: any
  title?: string
  subtitle?: string
  toolbar?: boolean
  categories?: string[]
  chartId: string
  strokeType?: 'smooth' | 'straight' | 'stepline' | 'linestep' | 'monotoneCubic' | ('smooth' | 'straight' | 'stepline' | 'linestep' | 'monotoneCubic')[]
  series: any

  categoryKey: keyof T
  columns?: any[]
  stacked?: boolean

  // theme
  theme?: boolean
  colors?: string[]
  background?: string
  textColor?: string
  fontFamily?: string

  //  Y-axis
  yAxis: ValueYaxis[]

  // ------- x axis -------

  showXaxis?: boolean
  xAxisPosition?: 'bottom' | 'top',

  // ------- x axis label -------

  xAxisLabelColor?: string
  xAxisLabelFontSize?: number
  xAxisLabelFontWeight?: number
  xAxisLabelStrim?: boolean

  // ------- x axis title -------

  xAxisTitleText?: string
  xAxisTitleFontSize?: number
  xAxisTitleFontWeight?: number
  xAxisTitleColor?: string

  // ------- x axis ticks -------
  showXaxisTicks?: boolean
  xAxisTicksColor?: string
  xAxisTicksHeight?: number

  // ------- x axis border -------
  showXaxisBorder?: boolean
  xAxisBorderColor?: string
  xAxisBorderHeight?: number

  //  Grid
  showGrid?: boolean
  gridPosition?: 'back' | 'front',
  gridColor?: string
  gridRowOpacity?: number
  gridRowColor?: string[]
  gridColumnOpacity?: number
  gridColumnColor?: string[]
  showGridXaxis?: boolean
  showGridYaxis?: boolean
  gridLineDash?: number

  // Data labels
  showDataLabels?: boolean
  dataLabelsOffsetX?: number
  dataLabelsOffsetY?: number
  dataLabelsFontWeight?: number
  dataLabelsFontSize?: number
  dataLabelsColors?: any[]
  enableDataLabelsBackground?: boolean
  dataLabelsBgOpacity?: number
  dataLabelsBgBorderRadius?: number
  dataLabelsBgBorderWidth?: number
  dataLabelsBgBorderColor?: string
  dataLabelsBgForeColor?: string
  dataLabelsBgPadding?: number
  dataLabelsFormatter?: any

  // legend
  showLegend?: boolean
  legendPosition?: 'top' | 'right' | 'bottom' | 'left'
  legendFontSize?: number
  legendFontWeight?: number

  // chart option
  dataLabelsPosition?: string

  columnBorderRadius?: number
  borderRadiusApplication?: 'end' | 'around',
}

const ApexMixChart = <T, >(props: Props<T>) => {

  const {
    chartId,
    series,
    columns,
    categoryKey,
    stacked,
    toolbar,
    // theme
    title,
    subtitle,
    colors,
    theme,
    background,
    fontFamily,
    textColor,

    // xAxis label
    showXaxis = true,
    xAxisPosition = 'bottom',
    xAxisLabelColor,
    xAxisLabelFontSize,
    xAxisLabelFontWeight,
    xAxisLabelStrim,

    // xAxis title
    xAxisTitleColor,
    xAxisTitleFontSize,
    xAxisTitleFontWeight,
    xAxisTitleText,

    // xAxis ticks
    showXaxisTicks,
    xAxisTicksColor,
    xAxisTicksHeight = 6,

    // xAxis Border
    showXaxisBorder,
    xAxisBorderColor,
    // xAxisBorderHeight,

    // yAxis
    yAxis,

    // grid
    showGrid = true,
    gridPosition = 'back',
    gridColor,
    showGridXaxis,
    showGridYaxis = true,
    // gridRowColor,
    // gridRowOpacity,
    // gridColumnColor,
    // gridColumnOpacity,
    gridLineDash,

    // data Labels
    showDataLabels = true,
    dataLabelsOffsetY,
    dataLabelsOffsetX,
    dataLabelsFontSize,
    dataLabelsFontWeight,
    dataLabelsColors,
    enableDataLabelsBackground = true,
    dataLabelsBgOpacity,
    dataLabelsBgBorderRadius,
    dataLabelsBgBorderWidth,
    dataLabelsBgBorderColor,
    dataLabelsBgForeColor = '#ffffff',
    dataLabelsBgPadding = 4,
    dataLabelsFormatter,

    // legend

    legendPosition,
    showLegend,
    legendFontSize,
    legendFontWeight,

    // chart option
    dataLabelsPosition,
    columnBorderRadius,
    borderRadiusApplication

  } = props


  const containerRef: any = React.useRef(null)


  React.useEffect(() => {
    const observer = new ResizeObserver(() => {
      ApexCharts.exec(`chart-${chartId}`, 'resetSeries')
    })
    if (containerRef.current) { observer.observe(containerRef.current) }
    return () => observer.disconnect()
  }, [])


  React.useEffect(() => {
    if (xAxisTitleText) {
      ApexCharts.exec(`chart-${chartId}`, 'resetSeries')
    }

  }, [xAxisTitleText])


  const columnsVisible = React.useMemo(() => {
    return columns ? columns.filter((it: any) => it.field !== categoryKey && it.visible !== false) : []
  }, [columns])


  const seriesData = React.useMemo(() => {

    const aa = getSeriesDataByKeys1(series, columnsVisible as any)

    // console.log('aa', aa)

    // const rs = addTypeFromColumns(aa, columnsVisible ?? [])

    // console.log('rs', rs)

    return aa

  }, [series, columnsVisible])


  const categories = React.useMemo(() => {
    return getCategoryByKey(series, categoryKey)
  }, [series, categoryKey])


  const strokeWidth = React.useMemo(() => {

    return columnsVisible.map((it: any) => (it.lineWidth ? it.lineWidth : (it.chartType === 'line' ? 2 : 0)))

  }, [columnsVisible])

  const strokeDashArray = React.useMemo(() => {

    return columnsVisible.map((it: any) => (it.dashWidth ? it.dashWidth : 0))

  }, [columnsVisible])


  const lineStyles = React.useMemo(() => {

    return columnsVisible.map((it: any) => (it.lineStyle ? it.lineStyle : 'smooth'))

  }, [columnsVisible])

  const dataLabelOnSeries = React.useMemo(() => {

    // return columnsVisible.filter((it) => it.showDataLabels).map((it: any, index: number) => index)
    return getDataLabelOnSeries(columnsVisible)

  }, [columnsVisible])


  const yaxisData = React.useMemo(() => {

    const a: ApexYAxis[] = yAxis?.map((it) => ({
      ...it,
      min: it.min ?? undefined,
      max: it.max || undefined,
      opposite: it.opposite,
      seriesName: it.seriesName ? it.seriesName : seriesData[0].name,
      stepSize: it.stepSize ? it.stepSize : undefined,
      show: it.show !== false,
      labels: {
        show: it.showYAxisLabel !== false,
        formatter: (val) => {
          const formated = numericFormatter(val.toString(), {
            thousandSeparator: it.thousandSeparator,
            decimalSeparator: it.decimalSeparator,
            // prefix: it.prefix ? `${it.prefix} ` : undefined,
            // suffix: it.suffix ? ` ${it.suffix}` : undefined,

            prefix: it.prefix,
            suffix: it.suffix,
            allowNegative: true
          })


          return formated

        },
        style: {
          colors: it.yAxisLabelColor ?? textColor ?? '#000000',
          fontSize: it.yAxisLabelFontSize ? `${it.yAxisLabelFontSize}px` : '12px',
          fontWeight: it.yAxisLabelFontWeight
          // fontFamily: 'Montserrat, Helvetica, Arial, serif'
        }
      },
      title: {
        text: it.yAxisTitleText,
        style: {
          colors: it.yAxisTitleColor ?? '#000000',
          fontSize: it.yAxisTitleFontSize ? `${it.yAxisTitleFontSize}px` : '12px',
          fontWeight: it.yAxisTitleFontWeight
          // fontFamily: 'Montserrat, Helvetica, Arial, serif'
        }
      }
    }))

    return a

  }, [yAxis, seriesData])


  const options: ApexOptions = {
    chart: {
      id: `chart-${chartId}`,
      // type: "line",
      type: "bar",
      stacked,
      background,
      fontFamily: fontFamily ?? 'Montserrat, Helvetica, Arial, serif',


      zoom: {
        enabled: false
      },
      toolbar: {
        show: toolbar ?? true
      }
      // stackOnlyBar: true
    },

    theme: {
      mode: theme ? 'dark' : 'light',
      monochrome: {
        // color: 'red'
      }

    },

    title: {
      text: title,
      style: {
        color: textColor,
        fontWeight: '600'
        // fontFamily: '"Montserrat", Helvetica, Arial, serif'
      }
    },

    subtitle: {
      text: subtitle,
      style: {
        fontWeight: '600'
        // fontFamily: '"Montserrat", Helvetica, Arial, serif'
      }
    },

    colors,

    dataLabels: {
      enabled: showDataLabels,
      enabledOnSeries: dataLabelOnSeries,
      offsetY: dataLabelsOffsetY ?? 0,
      offsetX: dataLabelsOffsetX ?? 0,
      style: {
        colors: dataLabelsColors && dataLabelsColors.length ? dataLabelsColors : undefined,
        // colors:  undefined,
        fontSize: dataLabelsFontSize ? `${dataLabelsFontSize}px` : '12px',
        fontWeight: dataLabelsFontWeight
      },
      background: {
        enabled: enableDataLabelsBackground,
        borderColor: dataLabelsBgBorderColor,
        borderWidth: dataLabelsBgBorderWidth,
        borderRadius: dataLabelsBgBorderRadius,
        opacity: dataLabelsBgOpacity,
        padding: dataLabelsBgPadding,
        foreColor: dataLabelsBgForeColor
      },

      // formatter: undefined,
      formatter: (val: string | number | number[]): string | number => {

        if (dataLabelsFormatter) {

          const formated = numericFormatter(val.toString(), {
            thousandSeparator: dataLabelsFormatter?.thousandSeparator,
            decimalSeparator: dataLabelsFormatter?.decimalSeparator,
            // prefix: it.prefix ? `${it.prefix} ` : undefined,
            // suffix: it.suffix ? ` ${it.suffix}` : undefined,

            prefix: dataLabelsFormatter?.prefix,
            suffix: dataLabelsFormatter?.suffix,
            allowNegative: true
          })

          return formated
        }

        return val.toString()

      }

      // enabledOnSeries: [2]

      // background: {
      //   enabled: false
      // }
    },

    stroke: {
      curve: lineStyles,
      // curve: 'monotoneCubic',
      // show: false,
      width: strokeWidth,
      dashArray: strokeDashArray
    },


    xaxis: {

      // type: 'category',
      categories,
      position: xAxisPosition,
      // position: 'Bottom',

      title: {
        text: xAxisTitleText,
        // offsetX: 0,
        // offsetY: 0,
        style: {
          color: xAxisTitleColor ?? textColor ?? '#000000',
          fontSize: xAxisTitleFontSize ? `${xAxisTitleFontSize}px` : undefined,
          fontWeight: xAxisTitleFontWeight
        }
      },

      labels: {
        show: showXaxis,
        trim: xAxisLabelStrim,
        style: {
          colors: xAxisLabelColor ?? textColor ?? '#000000',
          fontSize: xAxisLabelFontSize ? `${xAxisLabelFontSize}px` : undefined,
          fontWeight: xAxisLabelFontWeight

        }

      },
      axisTicks: {
        show: showXaxisTicks,
        color: xAxisTicksColor,
        height: xAxisTicksHeight ?? 6
      },
      axisBorder: {
        show: showXaxisBorder,
        color: xAxisBorderColor
        // height: xAxisBorderHeight
      }
    },

    // labels: categories,


    yaxis: yaxisData ? yaxisData : {
      labels: {
        show: true,
        style: {
          colors: textColor ?? '#000000'
        }
      },
      title: {
        // text: '',
        style: {
          // fontSize: '12px',
          // fontWeight: 500
          // fontFamily: 'Montserrat, Helvetica, Arial, serif'
        }
      }
    },

    grid: {
      show: showGrid,
      strokeDashArray: gridLineDash,
      position: gridPosition,
      borderColor: gridColor ?? '#D6D6D6',
      // row: {
      //   colors: gridRowColor,
      //   opacity: gridRowOpacity
      // },
      // column: {
      //   colors: gridColumnColor,
      //   opacity: gridColumnOpacity
      // },
      xaxis: {
        lines: {
          show: showGridXaxis
        }
      },
      yaxis: {
        lines: {
          show: showGridYaxis
        }
      }


    },

    legend: {
      show: showLegend,
      position: legendPosition ?? 'bottom',
      fontSize: legendFontSize ? `${legendFontSize}px` : undefined,
      fontWeight: legendFontWeight
      // horizontalAlign: 'left'

    },
    plotOptions: {

      bar: {
        // columnWidth: (columnWidth || columnWidth === 0)  ? `${columnWidth}%` : '80%',
        // distributed: columnDistributed,
        borderRadius: columnBorderRadius ?? 0,
        borderRadiusApplication: borderRadiusApplication ?? 'end',
        dataLabels: {
          position: dataLabelsPosition ?? 'center'
          // hideOverflowingLabels: true
        }

      },

      line: {


      }
    },

    // fill: {
    //   opacity: [0.85, 0.25, 1],
    //   gradient: {
    //     inverseColors: false,
    //     shade: 'light',
    //     type: "vertical",
    //     opacityFrom: 0.85,
    //     opacityTo: 0.55,
    //     stops: [0, 100, 100, 100]
    //   }
    // },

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
        size: 8,
        sizeOffset: 3
      }
    }

  }

  return (
    <div ref={containerRef} style={{ height: '100%', width: '100%' }}>
      <ReactApexChart options={options as any} type="bar" series={seriesData} height={'100%'} width={'100%'} />
    </div>
  )
}

export default ApexMixChart
