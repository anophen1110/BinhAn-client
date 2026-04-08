

import React from "react"
import ReactApexChart from "react-apexcharts"
import { ApexOptions } from "apexcharts"
import { getCategoryByKey, getSeriesDataByKeys1 } from "@components/charts/hook"
import { numericFormatter } from "react-number-format"
import { ValueYaxis } from "../yaxis-input"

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
  showLegendForSingleSeries?: boolean

  // chart Options

  columnDistributed?: boolean
  columnBorderRadius?: number
  borderRadiusApplication?: 'end' | 'around',
  columnWidth?: number
}

const ApexChartStackColumn = <T, >(props: Props<T>) => {

  const {
    chartId,
    showTooltip = true,
    series,
    columns,
    categoryKey,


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
    xAxisBorderHeight,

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
    dataLabelsBgForeColor,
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
    columnWidth

  } = props

  // const series = [data.value ?? 0, 100 - data.value ?? 0]

  // const series = React.useMemo(() => {
  //   return  data ? [...data] : []
  // }, [data])

  const columnsVisible = React.useMemo(() => {
    return columns ? columns.filter((it: any) => it.field !== categoryKey && it.visible !== false) : []
  }, [columns])


  const seriesData = React.useMemo(() => {

    const aa = getSeriesDataByKeys1(series, columnsVisible as any)
    return aa

  }, [series, columns, columnsVisible])


  const categories = React.useMemo(() => {
    return getCategoryByKey(series, categoryKey)
  }, [series, categoryKey])


  const yaxisData = React.useMemo(() => {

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

  // const options: ApexOptions = React.useMemo(() => {
  //
  //   return {
  //     chart: {
  //       // height: 350,
  //       // width: 500,
  //       stacked: true,
  //       type: "bar",
  //       toolbar: {
  //         show: false
  //       }
  //     },
  //     tooltip: {
  //       enabled: false
  //     },
  //
  //     xaxis: {
  //       type: 'category',
  //       stepSize: 2,
  //       // tickAmount: 4,
  //       categories: ['operator_1', 'operator_2', 'operator_3', 'operator_4', 'operator_5', 'operator_6', 'operator_7'],
  //       labels: {
  //         // rotateAlways: true,
  //         hideOverlappingLabels: false,
  //         trim: true
  //       }
  //     },
  //     yaxis: {
  //       stepSize: 2
  //       // min: 0,
  //       // max: 100,
  //       // logarithmic: true
  //       // opposite: true
  //       // labels: {
  //       //   formatter (val) {
  //       //     return Math.round(val)
  //       //   }
  //       // }
  //     },
  //
  //     fill: {
  //       type: 'solid',
  //       opacity: 1
  //     },
  //     colors,
  //
  //     plotOptions: {
  //     },
  //
  //
  //     legend: {
  //       // show: false,
  //       position: 'bottom'
  //       // floating: false,
  //       // offsetY: 40,
  //       // clusterGroupedSeries: true,
  //       // onItemClick: {
  //       //   toggleDataSeries: false
  //       // }
  //     }
  //
  //   }
  //
  // }, [data, colors])

  const options: ApexOptions = {
    chart: {
      id: `chart-${chartId}`,
      // height: 350,
      // width: 500,
      stacked: true,
      type: "bar",
      toolbar: {
        show: true
      },
      background,
      fontFamily: fontFamily ?? 'Montserrat, Helvetica, Arial, serif'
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
        color: xAxisBorderColor,
        height: xAxisBorderHeight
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
        columnWidth: (columnWidth || columnWidth === 0) ? `${columnWidth}` : 60,
        distributed: columnDistributed,
        borderRadius: columnBorderRadius ?? 0,
        borderRadiusApplication
        // colors: {
        //   backgroundBarColors: ['red'],
        //   backgroundBarOpacity: 1,
        //   backgroundBarRadius: 0
        // }


      }
    }


  }

  return (
    <ReactApexChart options={options as any} series={seriesData} type="bar" height={'100%'} />
  )
}

export default ApexChartStackColumn
