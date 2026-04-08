

import React from "react"
import ReactApexChart from "react-apexcharts"
import { ApexOptions } from "apexcharts"
import { getCategoryByKey } from "@components/charts/hook"
import { numericFormatter } from "react-number-format"

// type Props = {
//   data: any[]
//   categories?: string[]
//   title?: string
//   subtitle?: string
//   colors?: string[]
//   toolbar?: boolean

//   showTooltip?: boolean
//   showLegend?: boolean
//   showDataLabels?: boolean
//   legendPosition?: 'top' | 'right' | 'bottom' | 'left'

//   startAngle?: number
//   endAngle?: number
//   hollowSize?: number
//   chartId: string

// }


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
  donutOffsetX?: number
  donutOffsetY?: number
  hollowSize?: number
  inverseOrder?: boolean

  // value
  nameColor?: string
  nameOffsetY?: number
  nameFontSize?: number
  nameFontWeight?: number
  showName?: boolean

  // value
  valueColor?: string
  valueOffsetY?: number
  valueFontSize?: number
  valueFontWeight?: number
  showValue?: boolean

  // total
  showTotal?: boolean
  totalLabel?: string
  totalFontWeight?: string
  totalFontSize?: string
  totalColor?: string
}

const ChartCircularGaugeApex = <T, >(props: Props<T>) => {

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
    hollowSize,
    // donutSize,
    // customScale = 1,
    donutOffsetX = 0,
    donutOffsetY = 0,
    endAngle = 360,
    startAngle = 0,
    inverseOrder,
    // value
    valueColor = '#000000',
    valueOffsetY,
    valueFontSize,
    valueFontWeight,
    showValue = true,

    // total
    showTotal,
    totalLabel,
    totalFontSize,
    totalFontWeight,
    totalColor = '#000000',

    nameColor = '#000000',
    nameFontSize,
    nameFontWeight,
    nameOffsetY,
    showName

  } = props

  // const series = [data.value ?? 0, 100 - data.value ?? 0]


  const columnsKey = React.useMemo(() => {
    return columns ? columns.filter((it: any) => it.field !== categoryKey && it.visible !== false).map((it: any) => it.headerText ?? it.field) : []
  }, [columns])


  const seriesData = React.useMemo(() => {

    return series.map((it: any) => it[columnsKey[0]])

  }, [series, columns, columnsKey])


  const categories = React.useMemo(() => {
    return getCategoryByKey(series, categoryKey)
  }, [series, categoryKey])


  console.log('columnsKey', columnsKey)
  console.log('seriesData', seriesData)
  console.log('categories', categories)

  const options: ApexOptions = {

    chart: {
      id: `chart-${chartId}`,
      width: '100%',
      height: '100%',
      type: "radialBar",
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

      radialBar: {
        startAngle: startAngle ?? 0,
        endAngle: endAngle ?? 360,
        offsetX: donutOffsetX ?? 0,
        offsetY: donutOffsetY ?? 0,
        inverseOrder,
        hollow: {
          size: hollowSize ? `${hollowSize}%` : '50%'
        },

        dataLabels: {
          name: {
            show: showName,
            offsetY: nameOffsetY ?? 0,
            
            color: nameColor,

            fontSize: nameFontSize ? `${nameFontSize}px` : '16px',
            fontWeight: nameFontWeight ?? 600

            // color: undefined
          },
          value: {
            offsetY: valueOffsetY ?? 5,
            
            show: showValue,
            color: valueColor,

            fontSize: valueFontSize ? `${valueFontSize}px` : '16px',
            fontWeight: valueFontWeight ?? 400
            // color: undefined,
            // formatter(val) {

            //   return `${val}%`
            // }
          },
          total: {
            
            show: seriesData.length > 1 && showTotal,
            color: totalColor,
            label: totalLabel ? totalLabel : 'Total',
            fontSize: totalFontSize ? `${totalFontSize}px` : '16px',
            fontWeight: totalFontWeight ?? 600
            // label: totalLabel
          }
        }


      }
    }
  }


  return (
    <ReactApexChart options={options as any} series={seriesData} type="radialBar" height={'100%'} width={'100%'} />
  )
}

export default ChartCircularGaugeApex
