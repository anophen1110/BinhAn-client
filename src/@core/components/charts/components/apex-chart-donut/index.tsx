/* eslint-disable no-unused-vars */


import React from "react"
import ReactApexChart from "react-apexcharts"
import ApexCharts, { ApexOptions } from 'apexcharts'
import { getCategoryByKey } from "@components/charts/hook"
// import { numericFormatter } from "react-number-format"

type Props<T> = {
  title?: string
  subtitle?: string
  toolbar?: boolean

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

  legendFormatter?: (seriesName: any, opts: any) => string

  // chart Options
  donutSize?: number
  endAngle?: number,
  startAngle?: number
  customScale?: number
  donutOffsetX?: number
  donutOffsetY?: number

  // Total

  showTotal?: boolean

  totalValue?: number
  totalLabel?: string


}

const ApexChartDonut = <T, >(props: Props<T>) => {

  const {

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
    // dataLabelsFormatter,

    // legend

    legendPosition,
    showLegend,
    legendFontSize,
    legendFontWeight,
    showLegendForSingleSeries,
    legendFormatter,

    // chart Options
    donutSize,
    customScale = 1,
    donutOffsetX = 0,
    donutOffsetY = 0,
    endAngle = 360,
    startAngle = 0,

    // total
    showTotal,
    totalValue,
    totalLabel


  } = props
  const containerRef: any = React.useRef(null)


  React.useEffect(() => {
    const observer = new ResizeObserver(() => {
      ApexCharts.exec(`chart-${chartId}`, 'resetSeries')
    })
    if (containerRef.current) { observer.observe(containerRef.current) }
    return () => observer.disconnect()
  }, [])


  const columnsKey = React.useMemo(() => {
    return columns ? columns.filter((it: any) => it.field !== categoryKey).map((it: any) => it.field) : []
  }, [columns])


  const seriesData = React.useMemo(() => {

    return series.map((it: any) => it[columnsKey[0]] ?? 0)

  }, [series, columns, columnsKey])

  const categories = React.useMemo(() => {
    return getCategoryByKey(series, categoryKey)
  }, [series, categoryKey])


  const options: ApexOptions = {
    chart: {
      id: `chart-${chartId}`,
      width: '100%',
      height: '100%',
      type: "donut",
      // background: "#4173CA",
      zoom: {
        enabled: true
      },
      toolbar: {
        show: toolbar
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
      floating: false,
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
      }

      // formatter: undefined,
      // formatter: (val: string | number | number[], opts): string | number => {

      //   console.log('opts', opts)

      //   if (dataLabelsFormatter) {

      //     const formated = numericFormatter(val.toString(), {
      //       thousandSeparator: dataLabelsFormatter?.thousandSeparator,
      //       decimalSeparator: dataLabelsFormatter?.decimalSeparator,
      //       prefix: dataLabelsFormatter?.prefix,
      //       suffix: dataLabelsFormatter?.suffix,
      //       allowNegative: true
      //     })

      //     return formated
      //   }

      //   return `${val}`

      // }


    },

    legend: {
      show: showLegend ?? false,
      position: legendPosition ?? 'bottom',
      showForSingleSeries: showLegendForSingleSeries,
      fontSize: legendFontSize ? `${legendFontSize}px` : undefined,
      fontWeight: legendFontWeight,
      horizontalAlign: 'center',

      formatter: legendFormatter ?? undefined


    },

    labels: categories,

    plotOptions: {
      pie: {
        // offsetX: -10,
        donut: {
          size: donutSize !== undefined ? `${donutSize}%` : "65%", // Điều chỉnh độ dày của vòng tròn (mặc định là 65%)
          labels: {
            show: true,

            value: {
              show: true,
              // offsetY,
              // color: textColor ? textColor : '#333',
              // color:  '#333',
              fontSize: '32px',
              fontWeight: '700'
              // showAlways: true,

            },

            total: {

              show: showTotal ?? true,
              // color: textColor ? textColor : '#333',
              color: '#333',
              fontSize: '14px',
              showAlways: true,
              label: totalLabel ?? undefined
              // formatter: (val) => {
              //   return `${totalValue ?? 0}`

              // }
            }
          }
        },
        endAngle,
        startAngle,
        customScale,
        offsetX: donutOffsetX,
        offsetY: donutOffsetY

      }
    }


  }

  return (
    <div ref={containerRef} style={{ height: '100%', width: '100%' }}>
      <ReactApexChart options={options as any} series={seriesData} type="donut" height={'100%'} width={'100%'} />
    </div>

  )
}

export default ApexChartDonut
