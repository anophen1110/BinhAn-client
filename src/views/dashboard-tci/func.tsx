import { lang, numericFormatted } from "@src/utility/Utils"

import imgProduct from '@src/assets/images/elements/product.png'
import brand1 from '@src/assets/images/icons/brands/figma-label.png'
import brand2 from '@src/assets/images/icons/brands/sketch-label.png'
import brand3 from '@src/assets/images/icons/brands/social-label.png'
import { Layout } from "react-grid-layout"
import { ILayout_out, renderLayout } from "../dashboard/func"
import { isNullOrUndefined, isNumberEmptyOrZero } from "@src/utility/hooks/isNullOrUndefined"
import { Minus, SolidDown, SolidUp } from "becoxy-icons"
import { DateRangePickerComponent } from "@syncfusion/ej2-react-calendars"
import themeConfig from "@src/configs/themeConfig"
import { SelectComp } from "@components/es-external-interface/src/libs/select/select"
import { listFilterDate } from "@esvndev/es-react-table-interface"

export const colors = [
  '#008FFB',
  '#00E396',
  '#FEB019',
  '#FF4560',
  '#775DD0',
  '#3F51B5',
  '#546E7A',
  '#D4526E',
  '#8D5B4C',
  '#F86624',
  '#D7263D',
  '#1B998B',
  '#2E294E',
  '#F46036',
  '#E2C044'
]
export const filterListDate = ({ para, setPara, t, width }: { para: any, setPara: any, t: any, width?: number }) => {
  return <div style={{ width: width ?? 300 }}>
    {
      (para?.date?.value === null ? <div className="date-component">
        {!(!isNullOrUndefined(para?.date?.type) && para?.date?.type?.length > 0) && <div
          className="cursor-pointer icon-clear"
          onClick={() => {
            setPara((prev: any) => ({ ...prev, date: null }))
          }}
        >
          ×
        </div>}
        <DateRangePickerComponent
          id="daterangepicker"
          startDate={!isNullOrUndefined(para?.date?.type) && para?.date?.type?.length > 0 ? para?.date?.type?.[0] : undefined}
          endDate={!isNullOrUndefined(para?.date?.type) && para?.date?.type?.length > 0 ? para?.date?.type?.[1] : undefined}
          format={themeConfig.system.dateFormat}
          onChange={(val: any) => {
            if (!isNullOrUndefined(val.target?.value)) {
              setPara((prev: any) => ({ ...prev, date: { ...prev.date, type: val.target?.value } }))
            } else {
              setPara((prev: any) => ({ ...prev, date: {} }))
            }
          }}
          openOnFocus
          locale={lang}
        />
      </div> : <SelectComp
        callback={(val: any) => {
          if (val?.value === 0) {
            setPara((prev: any) => ({ ...prev, date: { value: val.value, type: para?.date?.type } }))
          } else {
            setPara((prev: any) => ({ ...prev, date: val }))
          }
        }}
        onChange={() => {

        }}
        isClearable
        options={listFilterDate(t)}
        value={listFilterDate(t).find(a => a.value === para?.date?.value)?.value}
      />)
    }
  </div>
}
export const renderIcon = (per: number) => {
  return isNumberEmptyOrZero(per) ? <Minus fontSize={15} color={'white'} /> : (per < 0 ? <SolidDown fontSize={15} color={'primary'} /> : <SolidUp fontSize={15} color={'success'} />)
}
type LayoutItem = Layout & {
  type?: string,
  data?: any
  title?: string
  categories?: string[]
  colors?: string[]
  setting?: any
}
type Layouts = { [P: string]: LayoutItem[] }
const layoutLg: ILayout_out[] = renderLayout([
  { w: 3, h: 4 },
  { w: 3, h: 4 },
  { w: 3, h: 4 },
  { w: 3, h: 4 },

  { w: 4, h: 8 },
  { w: 4, h: 8 },
  { w: 4, h: 8 },

  { w: 4, h: 14 },
  { w: 4, h: 14 },
  { w: 4, h: 14 },

  { w: 6, h: 10 },
  { w: 6, h: 10 },

  { w: 12, h: 14 },
  { w: 12, h: 14 },
  { w: 12, h: 14 },

  { w: 6, h: 14 },
  { w: 6, h: 14 },

  { w: 6, h: 14 },
  { w: 6, h: 14 },

  { w: 12, h: 14 },
  { w: 12, h: 14 },
  { w: 12, h: 14 },
  { w: 12, h: 14 }

])
const layoutmd: ILayout_out[] = renderLayout([
  { w: 12, h: 8 },

  { w: 6, h: 8 },
  { w: 6, h: 8 },

  { w: 6, h: 10 },
  { w: 6, h: 10 },

  { w: 6, h: 10 },
  { w: 6, h: 10 },

  { w: 6, h: 10 },
  { w: 6, h: 10 },

  { w: 12, h: 14 },
  { w: 12, h: 14 },
  { w: 12, h: 14 },

  { w: 6, h: 14 },
  { w: 6, h: 14 },

  { w: 6, h: 14 },
  { w: 6, h: 14 },

  { w: 12, h: 14 },
  { w: 12, h: 14 },
  { w: 12, h: 14 },
  { w: 12, h: 14 }

])

// const [layouts] = React.useState<Layouts>(dataDashboardSalse.layouts as any)

export const layouts: Layouts = {
  lg: layoutLg,
  md: layoutmd,
  sm: layoutLg,
  xs: layoutLg
}


export const settingChartPie = {
  title: 'Sản phẩm chờ mua',
  categoryKey: 'category',
  showTooltip: true,
  showDataLabels: false,
  columns: [
    {
      field: 'category',
      headerText: 'category'
    },
    {
      field: 'value',
      headerText: 'value'
    }
  ],
  series: [
    {
      category: 'Thấp',
      value: 10
    },
    {
      category: 'Bình thường',
      value: 8
    },
    {
      category: 'Gấp',
      value: 5
    },
    {
      category: 'Đã đặt hàng',
      value: 297
    }
  ],
  showLegend: true,
  legendPosition: 'right',
  legendFormatter: (seriesName: any, opts: any) => {
    const value = opts.w.globals.series[opts.seriesIndex]

    return `<div class="d-flex gap-1"> <span style="min-width: 150px;">${seriesName}:</span>  <span style="font-weight: bold">${numericFormatted({ decimalScale: 0, value })}</span></div>`
  }
}

export const settingChartPie2: any = {
  title: 'Trạng thái đơn mua',
  categoryKey: 'category',
  showTooltip: true,
  showDataLabels: false,
  columns: [
    {
      field: 'category',
      headerText: 'category'
    },
    {
      field: 'value',
      headerText: 'value'
    }
  ],
  series: [
    {
      category: 'Chưa giao',
      value: 90
    },
    {
      category: 'Đang giao',
      value: 180
    },
    {
      category: 'Đã giao',
      value: 220
    },
    {
      category: 'Trễ hẹn',
      value: 11
    }
  ],
  showLegend: true,
  legendPosition: 'right',
  legendFormatter: (seriesName: any, opts: any) => {
    const value = opts.w.globals.series[opts.seriesIndex]

    return `<div class="d-flex gap-1"> <span style="min-width: 150px;">${seriesName}:</span>  <span style="font-weight: bold">${numericFormatted({ decimalScale: 0, value })}</span></div>`
  }
}


export const settingChartPie3: any = {
  title: 'Count PO with content',
  categoryKey: 'category',
  showTooltip: true,
  showDataLabels: true,
  columns: [
    {
      field: 'category',
      headerText: 'category'
    },
    {
      field: 'value',
      headerText: 'value'
    }
  ],
  series: [
    {
      category: 'dịch vụ',
      value: 5.68
    },
    {
      category: 'Tiêu dùng nội bộ',
      value: 2.27
    },
    {
      category: 'Sản xuất',
      value: 50
    },
    {
      category: 'Thương mại',
      value: 40.91
    },
    {
      category: 'Chi phí bán hàng và marketing',
      value: 1.14
    }
  ],
  showLegend: true,
  legendPosition: 'bottom',
  legendFormatter: (seriesName: any, opts: any) => {
    const value = opts.w.globals.series[opts.seriesIndex]

    return `<div class="d-flex gap-1"> <span style="min-width: 150px;">${seriesName}:</span>  <span style="font-weight: bold">${numericFormatted({ decimalScale: 0, value })}</span></div>`
  }
}


export const settingChartPie4: any = {
  title: 'Purchase order structure by purchase method',
  categoryKey: 'category',
  showTooltip: true,
  showDataLabels: true,
  columns: [
    {
      field: 'category',
      headerText: 'category'
    },
    {
      field: 'value',
      headerText: 'value'
    }
  ],
  series: [
    {
      category: 'Nội địa',
      value: 81.82
    },
    {
      category: 'Nhập khẩu tiểu ngạch',
      value: 4.54
    },
    {
      category: 'Nhập khẩu chính ngạch',
      value: 13.64
    }

  ],
  showLegend: true,
  legendPosition: 'right',
  legendFormatter: (seriesName: any, opts: any) => {
    const value = opts.w.globals.series[opts.seriesIndex]

    return `<div class="d-flex gap-1"> <span style="min-width: 150px;">${seriesName}:</span>  <span style="font-weight: bold">${numericFormatted({ decimalScale: 0, value })}</span></div>`
  }
}


export const warnings = [
  {
    id: 1,
    name: 'Sản phẩm chờ mua chưa giao việc',
    value: 12
  },
  {
    id: 2,
    name: 'PO chưa duyệt > 1 ngày',
    value: 12
  },
  {
    id: 3,
    name: 'PO quá hạn thanh toán',
    value: 12
  },
  {
    id: 4,
    name: 'Sản phẩm giao trễ',
    value: 12
  },
  {
    id: 5,
    name: 'Đề nghị mua chưa duyệt > 1 ngày',
    value: 12
  },
  {
    id: 6,
    name: 'Phiếu báo lỗi',
    value: 12
  }
]

export const top10Vendor = [
  {
    id: 1,
    name: 'NCC Tập đoàn Hòa Phát',
    image: brand1,
    value: 10250000
  },
  {
    id: 2,
    name: 'NCC Công ty Inox Tân',
    image: brand2,
    value: 8400000
  },
  {
    id: 3,
    name: 'NCC Điện máy xanh',
    image: brand3,
    value: 7150000
  },
  {
    id: 4,
    name: 'NCC Phụ tùng ô tô ABC',
    image: brand1,
    value: 5900000
  }

]

export const expectedIncomingItems = [
  {
    id: 1,
    name: 'INN-125 Cuộn inox 304',
    image: imgProduct,
    code: 'DMH2602-001',
    date: '15/02/2026',
    value: 3500,
    unit: 'cuộn'
  },
  {
    id: 2,
    name: 'Motor A',
    image: imgProduct,
    code: 'DMH2602-001',
    date: '16/02/2026',
    value: 3500,
    unit: 'cái'
  },
  {
    id: 3,
    name: 'Vật tư D',
    image: imgProduct,
    code: 'DMH2602-001',
    date: '19/02/2026',
    value: 3500,
    unit: 'kg'
  },
  {
    id: 4,
    name: 'Sản phẩm E',
    image: imgProduct,
    code: 'DMH2602-001',
    date: '01/03/2026',
    value: 3500,
    unit: 'chiếc'
  }

]

export const settingChartMix: any = {
  title: 'Phân tích Paretor',
  categoryKey: 'name',
  showTooltip: true,
  columns: [
    {
      field: 'name',
      headerText: 'Name'
    },
    {
      field: 'value',
      headerText: 'Giá trị'
    },
    {
      field: 'rate',
      chartType: 'line',
      headerText: 'rate',
      lineStyle: 'straight'
    }
  ],
  series: [
    {
      name: 'SMCBN',
      value: 9100000000,
      rate: 20
    },
    {
      name: 'KEYENCEHN',
      value: 8500000000,
      rate: 40
    },
    {
      name: 'MISUMIBN',
      value: 6900000000,
      rate: 60
    },
    {
      name: 'Hợp Long',
      value: 1900000000,
      rate: 62
    },
    {
      name: 'TDT',
      value: 1800000000,
      rate: 64
    },
    {
      name: 'GP HN',
      value: 1700000000,
      rate: 66
    },
    {
      name: 'TEMAS',
      value: 1600000000,
      rate: 68
    },
    {
      name: 'SANKY',
      value: 1500000000,
      rate: 70
    },
    {
      name: 'CKD',
      value: 1400000000,
      rate: 72
    },
    {
      name: 'ETC',
      value: 1300000000,
      rate: 74
    },
    {
      name: 'FCTECH',
      value: 1200000000,
      rate: 76
    },
    {
      name: 'JADEMTECH',
      value: 1000000000,
      rate: 78
    },
    {
      name: 'ORISTA',
      value: 1000000000,
      rate: 80
    },
    {
      name: 'DAI THANG',
      value: 900000000,
      rate: 82
    },
    {
      name: 'EC',
      value: 900000000,
      rate: 84
    },
    {
      name: 'KSMC',
      value: 800000000,
      rate: 86
    },
    {
      name: 'DUONG DAI',
      value: 800000000,
      rate: 88
    },
    {
      name: 'PHAM DUONG',
      value: 700000000,
      rate: 89
    },
    {
      name: 'SSTECHVINA',
      value: 700000000,
      rate: 90
    },
    {
      name: 'SWOER',
      value: 600000000,
      rate: 92
    },
    {
      name: 'TOAN CAU',
      value: 600000000,
      rate: 93
    },
    {
      name: 'ANTECH',
      value: 500000000,
      rate: 94
    },
    {
      name: 'ILGAK',
      value: 500000000,
      rate: 95
    },
    {
      name: 'SON LONG',
      value: 400000000,
      rate: 96
    },
    {
      name: 'SEBONG',
      value: 400000000,
      rate: 97
    },
    {
      name: 'HAP',
      value: 300000000,
      rate: 98
    },
    {
      name: 'SON DUONG',
      value: 200000000,
      rate: 99
    },
    {
      name: 'BAO AN',
      value: 100000000,
      rate: 100
    }
  ],
  yAxis: [
    {
      opposite: false,
      // show: boolean
      // stepSize: number
      min: 0,
      // max?: number
      seriesName: 'Giá trị',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: ''
      // prefix: string
    },
    {
      opposite: true,
      // show: boolean
      // stepSize: number
      min: 0,
      // max?: number
      seriesName: 'rate',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: '%'
      // prefix: string
    }
  ],
  // colors: ['#E9EDF7', '#E9EDF7', '#E9EDF7', '#E9EDF7', '#E9EDF7', '#4318FF'],
  colors: ['#4e86e0', '#6ce8c7'],
  showLegend: false,
  legendPosition: 'bottom'
}

export const settingChartMix5: any = {
  title: 'Top 20 NCC có giá trị mua lớn nhất',
  categoryKey: 'name',
  showTooltip: true,
  columns: [
    {
      field: 'name',
      headerText: 'Name'
    },
    {
      field: 'value',
      headerText: 'Giá trị mua'
    },
    {
      field: 'sum',
      chartType: 'line',
      headerText: 'Tổng giá trị mua TBTC đến năm 2025',
      lineStyle: 'straight'
    }
  ],
  series: [
    {
      name: 'SMCBN',
      value: 9100000000,
      sum: 44737583548
    },
    {
      name: 'KEYENCEHN',
      value: 8500000000,
      sum: 44737583548
    },
    {
      name: 'MISUMIBN',
      value: 6900000000,
      sum: 44737583548
    },
    {
      name: 'Hợp Long',
      value: 1900000000,
      sum: 44737583548
    },
    {
      name: 'TDT',
      value: 1800000000,
      sum: 44737583548
    },
    {
      name: 'GP HN',
      value: 1700000000,
      sum: 44737583548
    },
    {
      name: 'TEMAS',
      value: 1600000000,
      sum: 44737583548
    },
    {
      name: 'SANKY',
      value: 1500000000,
      sum: 44737583548
    },
    {
      name: 'CKD',
      value: 1400000000,
      sum: 44737583548
    },
    {
      name: 'ETC',
      value: 1300000000,
      sum: 44737583548
    },
    {
      name: 'FCTECH',
      value: 1200000000,
      sum: 44737583548
    },
    {
      name: 'JADEMTECH',
      value: 1000000000,
      sum: 44737583548
    },
    {
      name: 'ORISTA',
      value: 1000000000,
      sum: 44737583548
    },
    {
      name: 'DAI THANG',
      value: 900000000,
      sum: 44737583548
    },
    {
      name: 'EC',
      value: 900000000,
      sum: 44737583548
    },
    {
      name: 'KSMC',
      value: 800000000,
      sum: 44737583548
    },
    {
      name: 'DUONG DAI',
      value: 800000000,
      sum: 44737583548
    },
    {
      name: 'PHAM DUONG',
      value: 700000000,
      sum: 44737583548
    },
    {
      name: 'SSTECHVINA',
      value: 700000000,
      sum: 44737583548
    },
    {
      name: 'SWOER',
      value: 600000000,
      sum: 44737583548
    },
    {
      name: 'TOAN CAU',
      value: 600000000,
      sum: 44737583548
    },
    {
      name: 'ANTECH',
      value: 500000000,
      sum: 44737583548
    },
    {
      name: 'ILGAK',
      value: 500000000,
      sum: 44737583548
    },
    {
      name: 'SON LONG',
      value: 400000000,
      sum: 44737583548
    },
    {
      name: 'SEBONG',
      value: 400000000,
      sum: 44737583548
    },
    {
      name: 'HAP',
      value: 300000000,
      sum: 44737583548
    },
    {
      name: 'SON DUONG',
      value: 200000000,
      sum: 44737583548
    },
    {
      name: 'BAO AN',
      value: 100000000,
      sum: 44737583548
    }
  ],
  yAxis: [
    {
      opposite: false,
      // show: boolean
      // stepSize: number
      min: 0,
      // max?: number
      seriesName: 'Giá trị mua',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: ''
      // prefix: string
    },
    {
      opposite: true,
      // show: boolean
      // stepSize: number
      min: 0,
      // max?: number
      seriesName: 'Tổng giá trị mua TBTC đến năm 2025',
      thousandSeparator: ',',
      decimalSeparator: '.'
      // suffix: '%'
      // prefix: string
    }
  ],
  // colors: ['#E9EDF7', '#E9EDF7', '#E9EDF7', '#E9EDF7', '#E9EDF7', '#4318FF'],
  colors: ['#4e86e0', '#6ce8c7'],
  showLegend: false,
  legendPosition: 'bottom'
}

export const settingChartColumn: any = {
  title: 'Số lần giao hàng lỗi',
  categoryKey: 'month',
  showTooltip: true,
  columns: [
    {
      field: 'month',
      headerText: 'month'
    },
    {
      field: 'value',
      headerText: 'value'
    }

  ],
  series: [
    {
      month: 'Tháng 1',
      value: 2
    },
    {
      month: 'Tháng 2',
      value: 2
    },
    {
      month: 'Tháng 3',
      value: 1
    },
    {
      month: 'Tháng 4',
      value: 1
    },
    {
      month: 'Tháng 5',
      value: 1
    },
    {
      month: 'Tháng 6',
      value: 1
    },
    {
      month: 'Tháng 7',
      value: 4
    },
    {
      month: 'Tháng 8',
      value: 5
    },
    {
      month: 'Tháng 9',
      value: 3
    },
    {
      month: 'Tháng 10',
      value: 2
    },
    {
      month: 'Tháng 11',
      value: 2
    },
    {
      month: 'Tháng 12',
      value: 1
    }

  ],
  yAxis: [
    {
      opposite: false,
      // show: boolean
      // stepSize: number
      min: 0,
      // max?: number
      seriesName: 'value',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: ''
    }

  ],
  // colors: ['#E9EDF7', '#E9EDF7', '#E9EDF7', '#E9EDF7', '#E9EDF7', '#4318FF'],
  colors: ['#4e86e0', '#6ce8c7'],
  showLegend: false,
  legendPosition: 'bottom'
}

export const settingChartColumn6: any = {
  title: 'Tỷ lệ chậm tiến độ giao hàng',
  categoryKey: 'month',
  showTooltip: true,
  columns: [
    {
      field: 'month',
      headerText: 'month'
    },
    {
      field: 'value',
      headerText: 'value'
    }

  ],
  series: [
    {
      month: 'Tháng 1',
      value: 22.3
    },
    {
      month: 'Tháng 2',
      value: 4.62
    },
    {
      month: 'Tháng 3',
      value: 0
    },
    {
      month: 'Tháng 4',
      value: 10.5
    },
    {
      month: 'Tháng 5',
      value: 30.5
    },
    {
      month: 'Tháng 6',
      value: 40.5
    },
    {
      month: 'Tháng 7',
      value: 10.5
    },
    {
      month: 'Tháng 8',
      value: 35.5
    },
    {
      month: 'Tháng 9',
      value: 15.5
    },
    {
      month: 'Tháng 10',
      value: 5.5
    },
    {
      month: 'Tháng 11',
      value: 10.5
    },
    {
      month: 'Tháng 12',
      value: 10.5
    }

  ],
  yAxis: [
    {
      opposite: false,
      // show: boolean
      // stepSize: number
      min: 0,
      // max?: number
      seriesName: 'value',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: ''
    }

  ],
  // colors: ['#E9EDF7', '#E9EDF7', '#E9EDF7', '#E9EDF7', '#E9EDF7', '#4318FF'],
  colors: ['#4e86e0', '#6ce8c7'],
  showLegend: false,
  legendPosition: 'bottom'
}

export const settingChartColumn1: any = {
  title: 'Giá trị đặt hàng',
  categoryKey: 'month',
  showTooltip: true,
  columns: [
    {
      field: 'month',
      headerText: 'month'
    },
    {
      field: 'value',
      headerText: 'value'
    }

  ],
  series: [
    {
      month: 'Tháng 1',
      value: 100000000
    },
    {
      month: 'Tháng 2',
      value: 800000000
    },
    {
      month: 'Tháng 3',
      value: 800000000
    },
    {
      month: 'Tháng 4',
      value: 500000000
    },
    {
      month: 'Tháng 5',
      value: 600000000
    },
    {
      month: 'Tháng 6',
      value: 550000000
    },
    {
      month: 'Tháng 7',
      value: 800000000
    },
    {
      month: 'Tháng 8',
      value: 700000000
    },
    {
      month: 'Tháng 9',
      value: 900000000
    },
    {
      month: 'Tháng 10',
      value: 900000000
    },
    {
      month: 'Tháng 11',
      value: 750000000
    },
    {
      month: 'Tháng 12',
      value: 450000000
    }

  ],
  yAxis: [
    {
      opposite: false,
      // show: boolean
      // stepSize: number
      min: 0,
      // max?: number
      seriesName: 'QuotationNo',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: ''
    }

  ],
  // colors: ['#E9EDF7', '#E9EDF7', '#E9EDF7', '#E9EDF7', '#E9EDF7', '#4318FF'],
  colors: ['#4e86e0', '#6ce8c7'],
  showLegend: false,
  legendPosition: 'bottom'
}

export const settingChartColumn2: any = {
  title: 'Biểu đồ danh sách kế hoạch mua hàng',
  categoryKey: 'category',
  showTooltip: true,
  columns: [
    {
      field: 'category',
      headerText: 'category'
    },
    {
      field: 'value',
      headerText: 'Tiền dự toán'
    },
    {
      field: 'value1',
      headerText: 'Tiền đề nghị mua'
    },
    {
      field: 'value2',
      headerText: 'Tiền đã mua'
    }

  ],
  series: [
    {
      category: 'Dự án A',
      value: 100000000,
      value1: 86000000,
      value2: 85000000
    },
    {
      category: 'Dự án B',
      value: 82000000,
      value1: 70000000,
      value2: 44000000
    },
    {
      category: 'Dự án C',
      value: 86000000,
      value1: 84000000,
      value2: 5900000
    },
    {
      category: 'Dự án D',
      value: 70000000,
      value1: 58000000,
      value2: 50000000
    },
    {
      category: 'Dự án E',
      value: 87000000,
      value1: 85000000,
      value2: 18000000
    },
    {
      category: 'Dự án F',
      value: 70000000,
      value1: 58000000,
      value2: 27500000
    }


  ],
  yAxis: [
    {
      opposite: false,
      // show: boolean
      // stepSize: number
      min: 0,
      // max?: number
      seriesName: 'value',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: ''
    }

  ],
  // colors: ['#E9EDF7', '#E9EDF7', '#E9EDF7', '#E9EDF7', '#E9EDF7', '#4318FF'],
  // colors: ['#4e86e0', '#6ce8c7'],
  showLegend: false,
  legendPosition: 'bottom'
}

export const settingChartColumn3: any = {
  title: 'Phân loại hàng mua NVL',
  categoryKey: 'category',
  showTooltip: true,
  columns: [
    {
      field: 'category',
      headerText: 'category'
    },
    {
      field: 'value',
      headerText: 'value'
    }

  ],
  series: [
    {
      category: 'Xy lanh',
      value: 100000000
    },
    {
      category: 'Van tiết lưu',
      value: 75000000
    },
    {
      category: 'Fitting đấu nối khí',
      value: 88000000
    },
    {
      category: 'Ống khí',
      value: 70000000
    },
    {
      category: 'Van định hướng',
      value: 87000000
    }


  ],
  yAxis: [
    {
      opposite: false,
      // show: boolean
      // stepSize: number
      min: 0,
      // max?: number
      seriesName: 'QuotationNo',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: ''
    }

  ],
  // colors: ['#E9EDF7', '#E9EDF7', '#E9EDF7', '#E9EDF7', '#E9EDF7', '#4318FF'],
  colors: ['#4e86e0', '#6ce8c7'],
  showLegend: false,
  legendPosition: 'bottom'
}

export const settingChartColumn4: any = {
  title: 'Phân loại các thiết bị tiêu chuẩn mua nhiều',
  categoryKey: 'category',
  showTooltip: true,
  columns: [
    {
      field: 'category',
      headerText: 'category'
    },
    {
      field: 'value',
      headerText: 'value'
    }

  ],
  series: [
    {
      category: 'Cảm biến LR,LV',
      value: 100000000
    },
    {
      category: 'Cảm biến IV',
      value: 75000000
    },
    {
      category: 'Bộ điều khiển KV',
      value: 88000000
    },
    {
      category: 'Các loại cáp OP',
      value: 70000000
    },
    {
      category: 'Cảm biến PR',
      value: 87000000
    }


  ],
  yAxis: [
    {
      opposite: false,
      // show: boolean
      // stepSize: number
      min: 0,
      // max?: number
      seriesName: 'value',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: ''
    }

  ],
  colors: ['#4e86e0', '#6ce8c7'],
  showLegend: false,
  legendPosition: 'bottom'
}

export const settingChartColumn5: any = {
  title: 'Phân loại hàng linh kiện',
  categoryKey: 'category',
  showTooltip: true,
  columns: [
    {
      field: 'category',
      headerText: 'category'
    },
    {
      field: 'value',
      headerText: 'value'
    }

  ],
  series: [
    {
      category: 'FASTENERS',
      value: 97000000
    },
    {
      category: 'SCREW STOPPER',
      value: 78000000
    },
    {
      category: 'Nhôm định hình',
      value: 88000000
    },
    {
      category: 'Vòng bi bạc trượt',
      value: 70000000
    },
    {
      category: 'BALL SCREWs',
      value: 90000000
    },
    {
      category: 'TERMINAL',
      value: 80000000
    },
    {
      // category: 'SLIDE GUIDE + LINERARSHAFT',
      category: 'SLIDE GUIDE',
      value: 133000000
    }


  ],
  yAxis: [
    {
      opposite: false,
      // show: boolean
      // stepSize: number
      min: 0,
      // max?: number
      seriesName: 'QuotationNo',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: ''
    }

  ],
  // colors: ['#E9EDF7', '#E9EDF7', '#E9EDF7', '#E9EDF7', '#E9EDF7', '#4318FF'],
  colors: ['#4e86e0', '#6ce8c7'],
  showLegend: false,
  legendPosition: 'bottom'
}

export const settingChartMix1: any = {
  title: 'Tiến độ mua hàng linh kiện',
  categoryKey: 'category',
  showTooltip: true,
  columns: [
    {
      field: 'category',
      headerText: 'category'
    },
    {
      field: 'value',
      headerText: 'Tổng số ngày kế hoạch'
    },
    {
      field: 'value1',
      headerText: 'Tổng ngày chậm theo ĐNM'
    },
    {
      field: 'reality',
      headerText: 'Thực tế',
      chartType: 'line',
      showDataLabels: true,
      lineStyle: 'straight',
      dataLabelsFormatter: {
        // thousandSeparator: ',',
        suffix: '%'
      }
    },
    {
      field: 'target',
      headerText: 'Mục tiêu',
      chartType: 'line',
      showDataLabels: true,
      lineStyle: 'straight',
      dataLabelsFormatter: {
        // thousandSeparator: ',',
        suffix: '%'
      }
    }

  ],
  series: [
    {
      category: 'Tháng 1',
      value: 600,
      value1: 143,
      reality: 68,
      target: 94
    },
    {
      category: 'Tháng 2',
      value: 600,
      value1: 150,
      reality: 78,
      target: 94
    },
    {
      category: 'Tháng 3',
      value: 600,
      value1: 80,
      reality: 68,
      target: 94
    },
    {
      category: 'Tháng 4',
      value: 600,
      value1: 150,
      reality: 78,
      target: 94
    },
    {
      category: 'Tháng 5',
      value: 600,
      value1: 165,
      reality: 68,
      target: 94
    },
    {
      category: 'Tháng 6',
      value: 600,
      value1: 165,
      reality: 78,
      target: 94
    },
    {
      category: 'Tháng 7',
      value: 600,
      value1: 178,
      reality: 68,
      target: 94
    },
    {
      category: 'Tháng 8',
      value: 600,
      value1: 150,
      reality: 78,
      target: 94
    },
    {
      category: 'Tháng 9',
      value: 600,
      value1: 250,
      reality: 68,
      target: 94
    },
    {
      category: 'Tháng 10',
      value: 600,
      value1: 200,
      reality: 78,
      target: 94
    }


  ],
  yAxis: [
    {
      opposite: false,
      // show: boolean
      // stepSize: number
      min: 0,
      // max?: number
      seriesName: 'Tổng số ngày kế hoạch',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: ''
    },
    {
      opposite: false,
      // show: boolean
      // stepSize: number
      min: 0,
      // max?: number
      seriesName: 'Tổng số ngày kế hoạch',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: ''
    },
    {
      opposite: false,
      show: false,
      stepSize: 20,
      min: 0,
      max: 100,
      seriesName: 'Mục tiêu',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: '%'
    },
    {
      opposite: true,
      // show: boolean
      stepSize: 20,
      min: 0,
      // max?: number
      max: 100,
      seriesName: 'Mục tiêu',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: '%'
    }


  ],
  // colors: ['#E9EDF7', '#E9EDF7', '#E9EDF7', '#E9EDF7', '#E9EDF7', '#4318FF'],
  colors: ['#4285F5', '#fbab17', '#d32626', '#0eb255'],
  showLegend: true,
  legendPosition: 'bottom'
}

export const settingChartMix2: any = {
  title: 'Tiến độ mua hàng nguyên vật liệu',
  categoryKey: 'category',
  showTooltip: true,
  columns: [
    {
      field: 'category',
      headerText: 'category'
    },
    {
      field: 'value',
      headerText: 'Tổng số ngày kế hoạch'
    },
    {
      field: 'value1',
      headerText: 'Tổng ngày chậm theo ĐNM'
    },
    {
      field: 'reality',
      headerText: 'Thực tế',
      chartType: 'line',
      showDataLabels: true,
      lineStyle: 'straight',
      dataLabelsFormatter: {
        // thousandSeparator: ',',
        suffix: '%'
      }
    },
    {
      field: 'target',
      headerText: 'Mục tiêu',
      chartType: 'line',
      lineStyle: 'straight',
      showDataLabels: true,
      dataLabelsFormatter: {
        // thousandSeparator: ',',
        suffix: '%'
      }
    }

  ],
  series: [
    {
      category: 'Tháng 1',
      value: 600,
      value1: 143,
      reality: 68,
      target: 94
    },
    {
      category: 'Tháng 2',
      value: 800,
      value1: 150,
      reality: 78,
      target: 94
    },
    {
      category: 'Tháng 3',
      value: 750,
      value1: 80,
      reality: 68,
      target: 94
    },
    {
      category: 'Tháng 4',
      value: 725,
      value1: 150,
      reality: 78,
      target: 94
    },
    {
      category: 'Tháng 5',
      value: 700,
      value1: 165,
      reality: 68,
      target: 94
    },
    {
      category: 'Tháng 6',
      value: 720,
      value1: 165,
      reality: 78,
      target: 94
    },
    {
      category: 'Tháng 7',
      value: 660,
      value1: 178,
      reality: 68,
      target: 94
    },
    {
      category: 'Tháng 8',
      value: 812,
      value1: 150,
      reality: 78,
      target: 94
    },
    {
      category: 'Tháng 9',
      value: 685,
      value1: 250,
      reality: 68,
      target: 94
    },
    {
      category: 'Tháng 10',
      value: 850,
      value1: 200,
      reality: 78,
      target: 94
    }


  ],
  yAxis: [
    {
      opposite: false,
      // show: boolean
      // stepSize: number
      min: 0,
      // max?: number
      seriesName: 'Tổng số ngày kế hoạch',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: ''
    },
    {
      opposite: false,
      // show: boolean
      // stepSize: number
      min: 0,
      // max?: number
      seriesName: 'Tổng số ngày kế hoạch',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: ''
    },
    {
      opposite: false,
      show: false,
      // stepSize: number
      min: 0,
      max: 100,
      seriesName: 'Mục tiêu',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: '%'
    },
    {
      opposite: true,
      // show: boolean
      // stepSize: number
      min: 0,
      // max?: number
      max: 100,
      seriesName: 'Mục tiêu',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: '%'
    }


  ],
  // colors: ['#E9EDF7', '#E9EDF7', '#E9EDF7', '#E9EDF7', '#E9EDF7', '#4318FF'],
  colors: ['#4285F5', '#fbab17', '#d32626', '#0eb255'],
  showLegend: true,
  legendPosition: 'bottom'
}

export const settingChartMix3: any = {
  title: 'Hạn mức công nợ thanh toán cố định 1 lần tháng kế tiếp',
  categoryKey: 'category',
  showTooltip: true,
  columns: [
    {
      field: 'category',
      headerText: 'category'
    },
    {
      field: 'value',
      headerText: 'Tổng số ngày kế hoạch'
    },
    {
      field: 'value1',
      headerText: 'Tổng ngày chậm theo ĐNM'
    },
    {
      field: 'reality',
      headerText: 'Thực tế',
      chartType: 'line',
      showDataLabels: true,
      lineStyle: 'straight',
      dataLabelsFormatter: {
        // thousandSeparator: ',',
        suffix: '%'
      }
    },
    {
      field: 'target',
      headerText: 'Mục tiêu',
      chartType: 'line',
      showDataLabels: true,
      lineStyle: 'straight',
      dataLabelsFormatter: {
        // thousandSeparator: ',',
        suffix: '%'
      }
    }

  ],
  series: [
    {
      category: 'Tháng 1',
      value: 600,
      value1: 143,
      reality: 65,
      target: 90
    },
    {
      category: 'Tháng 2',
      value: 800,
      value1: 150,
      reality: 70,
      target: 90
    },
    {
      category: 'Tháng 3',
      value: 750,
      value1: 80,
      reality: 65,
      target: 90
    },
    {
      category: 'Tháng 4',
      value: 725,
      value1: 150,
      reality: 70,
      target: 90
    },
    {
      category: 'Tháng 5',
      value: 700,
      value1: 165,
      reality: 60,
      target: 90
    },
    {
      category: 'Tháng 6',
      value: 720,
      value1: 165,
      reality: 65,
      target: 90
    },
    {
      category: 'Tháng 7',
      value: 660,
      value1: 178,
      reality: 60,
      target: 90
    },
    {
      category: 'Tháng 8',
      value: 812,
      value1: 150,
      reality: 70,
      target: 90
    },
    {
      category: 'Tháng 9',
      value: 685,
      value1: 250,
      reality: 65,
      target: 90
    },
    {
      category: 'Tháng 10',
      value: 850,
      value1: 200,
      reality: 70,
      target: 90
    }


  ],
  yAxis: [
    {
      opposite: false,
      // show: boolean
      // stepSize: number
      min: 0,
      // max?: number
      seriesName: 'Tổng số ngày kế hoạch',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: ''
    },
    {
      opposite: false,
      // show: boolean
      // stepSize: number
      min: 0,
      // max?: number
      seriesName: 'Tổng số ngày kế hoạch',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: ''
    },
    {
      opposite: false,
      show: false,
      // stepSize: number
      min: 0,
      max: 100,
      seriesName: 'Mục tiêu',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: '%'
    },
    {
      opposite: true,
      // show: boolean
      // stepSize: number
      min: 0,
      // max?: number
      max: 100,
      seriesName: 'Mục tiêu',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: '%'
    }


  ],
  // colors: ['#E9EDF7', '#E9EDF7', '#E9EDF7', '#E9EDF7', '#E9EDF7', '#4318FF'],
  colors: ['#4285F5', '#fbab17', '#d32626', '#0eb255'],
  showLegend: true,
  legendPosition: 'bottom'
}

export const settingChartMix4: any = {
  title: 'Tỷ lệ giảm giá trong tháng 4',
  categoryKey: 'category',
  showTooltip: true,
  columns: [
    {
      field: 'category',
      headerText: 'category'
    },
    {
      field: 'value',
      headerText: 'Tổng giá mua trong quý'
    },
    {
      field: 'value1',
      headerText: 'Tổng giá trị dự toán trong quý'
    },
    {
      field: 'value2',
      headerText: 'Tiền tiết kiệm được'
    },
    {
      field: 'reality',
      headerText: 'Thực tế',
      chartType: 'line',
      showDataLabels: true,
      lineStyle: 'straight',
      dataLabelsFormatter: {
        // thousandSeparator: ',',
        suffix: '%'
      }
    },
    {
      field: 'target',
      headerText: 'Mục tiêu',
      chartType: 'line',
      showDataLabels: true,
      lineStyle: 'straight',
      dataLabelsFormatter: {
        // thousandSeparator: ',',
        suffix: '%'
      }
    }

  ],
  series: [
    {
      category: 'Tháng 1',
      value: 600,
      value1: 457,
      value2: 143,
      reality: 3,
      target: 4
    },
    {
      category: 'Tháng 2',
      value: 800,
      value2: 150,
      value1: 650,
      reality: 3,
      target: 4
    },
    {
      category: 'Tháng 3',
      value: 750,
      value2: 80,
      value1: 670,
      reality: 1,
      target: 4
    },
    {
      category: 'Tháng 4',
      value: 725,
      value2: 150,
      value1: 575,
      reality: 3,
      target: 4
    },
    {
      category: 'Tháng 5',
      value: 700,
      value2: 165,
      value1: 535,
      reality: 2,
      target: 4
    },
    {
      category: 'Tháng 6',
      value: 720,
      value2: 165,
      value1: 555,
      reality: 3,
      target: 4
    },
    {
      category: 'Tháng 7',
      value: 660,
      value2: 178,
      value1: 555,
      reality: 1,
      target: 4
    },
    {
      category: 'Tháng 8',
      value: 812,
      value2: 150,
      value1: 662,
      reality: 2,
      target: 4
    },
    {
      category: 'Tháng 9',
      value: 685,
      value2: 250,
      value1: 435,
      reality: 3,
      target: 4
    },
    {
      category: 'Tháng 10',
      value: 850,
      value2: 200,
      value1: 650,
      reality: 2,
      target: 4
    }


  ],
  yAxis: [
    {
      opposite: false,
      // show: boolean
      // stepSize: number
      min: 0,
      // max?: number
      seriesName: 'Tổng giá mua trong quý',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: ''
    },
    {
      opposite: false,
      // show: boolean
      // stepSize: number
      min: 0,
      // max?: number
      seriesName: 'Tổng giá mua trong quý',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: ''
    }, ,
    {
      opposite: false,
      // show: boolean
      // stepSize: number
      min: 0,
      // max?: number
      seriesName: 'Tổng giá mua trong quý',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: ''
    },
    {
      opposite: false,
      show: false,
      // stepSize: number
      min: 0,
      // max: 100,
      seriesName: 'Mục tiêu',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: '%'
    },
    {
      opposite: true,
      // show: boolean
      // stepSize: number
      min: 0,
      // max?: number
      // max: 100,
      seriesName: 'Mục tiêu',
      thousandSeparator: ',',
      decimalSeparator: '.',
      suffix: '%'
    }


  ],
  // colors: ['#E9EDF7', '#E9EDF7', '#E9EDF7', '#E9EDF7', '#E9EDF7', '#4318FF'],
  colors: ['#2B7AF6', '#FF8A00', '#28C76F', '#D3D6DC', '#2FD077'],
  showLegend: true,
  legendPosition: 'bottom'
}