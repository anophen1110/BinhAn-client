

import React from "react"
import ReactApexChart from "react-apexcharts"
import {ApexOptions} from "apexcharts"
import { getCategoryByKey } from "@components/charts/hook"
import { numericFormatter } from "react-number-format"

type Props<T> = {
   title?: string
  subtitle?: string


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

  // chart Options
  endAngle?: number,
  startAngle?: number
  customScale?: number
  donutOffsetX?: number
  donutOffsetY?: number
  dataLabelsOffset?: number
}

const ChartPieApex = <T, > (props: Props<T>) => {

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

    // chart Options
    customScale = 1,
    donutOffsetX = 0,
    donutOffsetY = 0,
    endAngle = 360,
    startAngle = 0,
    dataLabelsOffset = 0
  } = props

  // const series = [data.value ?? 0, 100 - data.value ?? 0]

  const columnsKey = React.useMemo(() => {
    return columns ? columns.filter((it: any) => it.field !== categoryKey).map((it: any) => it.field) : []
  }, [columns])


  const seriesData = React.useMemo(() => {

    return series.map((it: any) => it[columnsKey[0]])

  }, [series, columns, columnsKey])

  const categories = React.useMemo(() => {
    return getCategoryByKey(series, categoryKey)
  }, [series, categoryKey])


  // const options: ApexOptions = React.useMemo(() => {

  //   return {
  //     chart: {
  //       id: `chart-${chartId}`,
  //       width: '100%',
  //       height: '100%',
  //       type: "pie",
  //       // background: "#4173CA",
  //       zoom: {
  //         enabled: true
  //       },
  //       toolbar: {
  //         show: true
  //       }
  //     },
  //     dataLabels: {
  //       // offsetX: -50
  //       enabled: showDataLabels
  //       // textAnchor: 'middle',
  //       // distributed: false

  //       // formatter(val: string | number | number[]): string | number | string[] {
  //       //   return  'aaaaaa'
  //       // }
  //     },
  //     tooltip: {
  //       enabled: showTooltip
  //     },

  //     title: {
  //       text: title,
  //       style: {
  //         fontWeight: '600',
  //         fontFamily: '"Montserrat", Helvetica, Arial, serif'
  //       }
  //     },
  //     subtitle: {
  //       text: subtitle,
  //       style: {
  //         fontWeight: '600',
  //         fontFamily: '"Montserrat", Helvetica, Arial, serif'
  //       }
  //     },
  //     labels: categories,
  //     // responsive: [
  //     //   {
  //     //     breakpoint: 480,
  //     //     options: {
  //     //       chart: {
  //     //         width: 200
  //     //       },
  //     //       legend: {
  //     //         position: 'bottom'
  //     //       }
  //     //     }
  //     //   }
  //     // ],
  //     fill: {
  //       type: 'solid'
  //     },
  //     colors,

  //     plotOptions: {

  //     },
  //     legend: {
  //       show: showLegend,
  //       position: legendPosition ?? 'bottom'
  //       // offsetY: 40
  //     },
  //     states: {
  //       hover: {
  //         filter: {
  //           type: 'none' // Tắt hiệu ứng hover
  //         }
  //       },
  //       active: {
  //         filter: {
  //           type: 'none' // Tắt hiệu ứng active (khi click)
  //         }
  //       }
  //     }
  //   }

  // }, [data, colors, title, subtitle, categories, toolbar, legendPosition, showLegend])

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
  
        return `${val.toString()}%`
  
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
  
    labels: categories,
  
    plotOptions: {
      pie: {
        // offsetX: -10,
        // donut: {
        //   size: donutSize ? `${donutSize}%` : "65%", // Điều chỉnh độ dày của vòng tròn (mặc định là 65%)
        //   labels: {
        //     show: false
  
        //     // value: {
        //     //   show: true,
        //     //   offsetY,
        //     //   color: textColor ? textColor : '#333',
        //     //   // fontSize,
        //     //   showAlways: true,
        //     //   formatter: () => {
        //     //     return `${ data ?? 0}%`
        //     //   }
        //     // }
        //     // total: {
  
        //     //   show: true,
        //     //   // color: textColor ? textColor : '#333',
        //     //   // fontSize: '14px',
        //     //   // showAlways: true,
        //     //   label: '',
        //     //   formatter: () => {
        //     //     return `${ data ?? 0}%`
        //     //   }
        //     // }
        //   }
        // },
        endAngle,
        startAngle,
        customScale,
        offsetX: donutOffsetX,
        offsetY: donutOffsetY,
        dataLabels: {
          offset: dataLabelsOffset
        }
  
      }
    }
  
  
  }

  return (
    <ReactApexChart options={options as any} series={seriesData} type="pie" height={'100%'} width={'100%'}/>
  )
}

export default ChartPieApex
