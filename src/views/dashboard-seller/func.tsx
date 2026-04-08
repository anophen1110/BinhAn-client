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
  { w: 12, h: 7 },

  { w: 4, h: 8 },
  { w: 4, h: 8 },
  { w: 4, h: 8 },

  { w: 4, h: 10 },
  { w: 4, h: 10 },
  { w: 4, h: 10 },

  { w: 6, h: 10 },
  { w: 6, h: 10 }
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
  { w: 6, h: 10 }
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
  legendPosition: 'right',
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