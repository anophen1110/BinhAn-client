

import React from "react"
import ReactApexChart from "react-apexcharts"
// import { ApexOptions, exec } from "apexcharts"
import ApexCharts, { ApexOptions } from 'apexcharts'
import { getCategoryByKey, getSeriesDataByKeys1 } from "@components/charts/hook"
import { ValueYaxis } from "../yaxis-input"
import { numericFormatter } from "react-number-format"

type Props<T> = {
  title?: string
  xAxisType?: 'category' | 'datetime' | 'numeric'
  subtitle?: string

  xAxisFormatDate?: string
  xStep?: number
  yStep?: number

  chartId: string
  showTooltip?: boolean
  series: any
  categoryKey: keyof T
  columns?: string[]

  toolbar?: boolean

  // theme
  theme?: boolean
  colors?: string[]
  background?: string
  textColor?: string
  fontFamily?: string

  //  Y-axis
  yAxis?: ValueYaxis[]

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
  showLegendForSingleSeries?: boolean

  // chart Options

  columnDistributed?: boolean
  columnBorderRadius?: number
  borderRadiusApplication?: 'end' | 'around',
  columnWidth?: number
  dataLabelsPosition?: string

}
const ApexChartColumn = <T, >(props: Props<T>) => {

  const {
    // xAxisType,
    // yStep,
    // xStep,

    chartId,
    showTooltip = true,
    series,
    columns,
    categoryKey,
    toolbar = true,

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
    enableDataLabelsBackground,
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
    showLegendForSingleSeries,


    //  chart Options
    columnDistributed,
    columnBorderRadius,
    borderRadiusApplication,
    columnWidth,
    dataLabelsPosition

  } = props


  // const seriesData = React.useMemo(() => {
  //   return getSeriesDataByKeys(series, columns as any)
  // }, [series, columns])

  const containerRef: any = React.useRef(null)


  const columnsVisible = React.useMemo(() => {
    return columns ? columns.filter((it: any) => it.field !== categoryKey && it.visible !== false) : []
  }, [columns])


  const seriesData = React.useMemo(() => {

    const aa = getSeriesDataByKeys1(series, columnsVisible as any)
    return aa

  }, [series, columnsVisible])


  const categories = React.useMemo(() => {
    return getCategoryByKey(series, categoryKey)
  }, [series, categoryKey])

  const yaxisData = React.useMemo(() => {

    if (!yAxis) {
      return undefined
    }

    const a: ApexYAxis[] = yAxis?.map((it) => ({
      ...it,
      min: 0,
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


  // React.useEffect(() => {
  //   console.log('isExpanded', isExpanded, chartId)
  //   ApexCharts.exec(`chart-${chartId}`, 'resize')
  //   // if (chartRef.current) {
  //   //   console.log('isExpanded isExpanded', isExpanded)
  //   //   chartRef.current.chart.resize()
  //   //   chartRef.current.chart.resetSeries()
  //   // }
  // }, [isExpanded]) // width là state mô tả chiều rộng container


  React.useEffect(() => {
    const observer = new ResizeObserver(() => {
      ApexCharts.exec(`chart-${chartId}`, 'resetSeries')
    })
    if (containerRef.current) { observer.observe(containerRef.current) }
    return () => observer.disconnect()
  }, [dataLabelsFormatter])


  const options: ApexOptions = {
    chart: {
      id: `chart-${chartId}`,
      type: "bar",
      background,
      fontFamily: fontFamily ?? 'Montserrat, Helvetica, Arial, serif',
      zoom: {
        enabled: true
      },
      toolbar: {
        show: toolbar 

      }
    },
    tooltip: {
      enabled: showTooltip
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
      offsetY: dataLabelsOffsetY ?? 0,
      offsetX: dataLabelsOffsetX ?? 0,
      style: {
        colors: dataLabelsColors && dataLabelsColors.length ? dataLabelsColors : ['#ffffff'],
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
      // textAnchor: 'end',

      // formatter: undefined,
      formatter: (val: string | number | number[]): string | number => {

        console.log('abc', dataLabelsFormatter)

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

    yaxis: yaxisData ? yaxisData[0] : {
      labels: {
        show: true,
        style: {
          colors: textColor ?? '#000000'
        }
      }

    },

    grid: {
      show: showGrid,
      strokeDashArray: gridLineDash,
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
      }


    },

    legend: {
      show: showLegend ?? false,
      position: legendPosition ?? 'bottom',
      showForSingleSeries: showLegendForSingleSeries,
      fontSize: legendFontSize ? `${legendFontSize}px` : undefined,
      fontWeight: legendFontWeight,
      horizontalAlign: 'center'

    },


    plotOptions: {

      bar: {
        columnWidth: (columnWidth || columnWidth === 0)  ? `${columnWidth}%` : '80%',
        distributed: columnDistributed,
        borderRadius: columnBorderRadius ?? 0,
        borderRadiusApplication,
        dataLabels: {
          position: dataLabelsPosition ?? 'center',
          // position: 'top',
          hideOverflowingLabels: true
        }
       
      },
      
      line: {


      }
    }


  }

  return (
    <div ref={containerRef} style={{ height: '100%', width: '100%' }}>


      <ReactApexChart
        options={options as any}
        // series={series}
        series={seriesData}
        type="bar"
        height={'100%'}
      />

    </div>
  )
}

export default ApexChartColumn
