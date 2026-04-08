import React, { useMemo } from "react"
import { DateRangePickerComponent } from "@syncfusion/ej2-react-calendars"
import { L10n, loadCldr, setCulture } from "@syncfusion/ej2-base"
import {
  columnsSelectTable_Key_Label,
  isNullOrUndefined,
  renderColumn
} from "../../func"
import { IToolbarTemplate } from "../../ultility/Export"
import themeConfig from "../../ultility/any/themeConfig"
import { SelectComp } from "../../libs/select/select"
import "../../ultility/css/css.scss"

/**
 * Dùng để xây dựng thanh toolbar phía trên bảng
 */

type TDateFilterItem = {
  value: number | null
  label: string
  type: Date[]
}

const getStartOfWeek = (date: Date = new Date()) => {
  const day = date.getDay()
  const diff = day === 0 ? -6 : 1 - day
  const start = new Date(date)
  start.setDate(date.getDate() + diff)
  return start
}

const getEndOfWeek = (date: Date = new Date()) => {
  const day = date.getDay()
  const diff = day === 0 ? 0 : 7 - day
  const end = new Date(date)
  end.setDate(date.getDate() + diff)
  return end
}

const getCurrentLanguage = () => {
  const lag = window.localStorage.getItem("i18nextLng")
  return lag ? lag : "vi"
}

const loadDateRangeCulture = (lang: string) => {
  L10n.load({
    vi: {
      daterangepicker: {
        placeholder: "Chọn ngày",
        startLabel: "Ngày bắt đầu",
        endLabel: "Ngày kết thúc",
        applyText: "Chọn",
        cancelText: "Hủy",
        selectedDays: "Chọn ngày",
        days: "Ngày",
        customRange: "Tùy chỉnh"
      }
    }
  })

  loadCldr(
    require(`@src/assets/cldr-data/main/${lang}/ca-gregorian.json`),
    require(`@src/assets/cldr-data/main/${lang}/numbers.json`),
    require(`@src/assets/cldr-data/main/${lang}/timeZoneNames.json`),
    require("@src/assets/supplemental/numberingSystems.json")
  )

  setCulture(lang)
}

const findItemInTree = (items: any[], value: string) => {
  for (let index = 0; index < items.length; index++) {
    const item = items[index]
    const fieldValue = item.fieldValue ? item.fieldValue : "value"

    if (item[fieldValue] === value) {
      return { ...item }
    }

    if (item.children?.length > 0) {
      const itemFilter: any = findItemInTree(item.children, value)
      if (itemFilter) {
        return itemFilter
      }
    }
  }

  return undefined
}

const renderDateRangeTemplate = (item: any, index: number, lang: string) => {
  return (
    <div
      key={index}
      className="select-custom-wrap"
      style={{ width: item.width ?? 200 }}
      title={item.t(item.placeholder ?? "")}
    >
      <DateRangePickerComponent
        id={`daterangepicker_${index}`}
        placeholder={item.t(item.placeholder ?? "")}
        startDate={
          !isNullOrUndefined(item.data) && item.data?.length > 0 ? item.data[0] : undefined
        }
        endDate={
          !isNullOrUndefined(item.data) && item.data?.length > 0 ? item.data[1] : undefined
        }
        format={themeConfig.system.dateFormat}
        onChange={(val: any) => {
          if (!isNullOrUndefined(val.target?.value)) {
            item.setData(val.target?.value)
          } else {
            item.setData([])
          }
        }}
        openOnFocus={true}
        locale={lang}
      />
    </div>
  )
}

const renderListDateTemplate = (
  item: any,
  index: number,
  lang: string,
  dateFilterOptions: TDateFilterItem[]
) => {
  const hasDateType =
    !isNullOrUndefined(item.data?.type) && item.data?.type?.length > 0

  const selectedFilterValue = dateFilterOptions.find((a) => {
    return a.value === item.data?.value
  })?.value

  if (item.data?.value === null) {
    return (
      <div
        key={index}
        className="select-custom-wrap"
        style={{ width: item.width ?? 220 }}
        title={item.t(item.placeholder ?? "")}
      >
        <div className="date-component">
          {!hasDateType && (
            <div
              className="cursor-pointer icon-clear"
              onClick={() => {
                item.setData(null)
              }}
            >
              ×
            </div>
          )}
          <DateRangePickerComponent
            id={`daterangepicker_${index}`}
            placeholder={item.t(item.placeholder ?? "")}
            startDate={hasDateType ? item.data?.type?.[0] : undefined}
            endDate={hasDateType ? item.data?.type?.[1] : undefined}
            format={themeConfig.system.dateFormat}
            onChange={(val: any) => {
              if (!isNullOrUndefined(val.target?.value)) {
                item.setData({ ...item.data, type: val.target?.value })
              } else {
                item.setData({})
              }
            }}
            openOnFocus={true}
            locale={lang}
          />
        </div>
      </div>
    )
  }

  return (
    <div
      key={index}
      className="select-custom-wrap"
      style={{ width: item.width ?? 220 }}
      title={item.t(item.placeholder ?? "")}
    >
      <SelectComp
        callback={(val: any) => {
          if (val?.value === 0) {
            item.setData({ value: val.value, type: item.data?.type })
          } else {
            item.setData(val)
          }
        }}
        isClearable={true}
        options={dateFilterOptions}
        value={selectedFilterValue}
        placeholder={item.t(item.placeholder ?? "")}
      />
    </div>
  )
}

const renderSelectTemplate = (item: any, index: number, options: any[]) => {
  return (
    <div
      id={`id${item.type}${item.keyCode}`}
      key={index}
      className="select-custom-wrap"
      style={{ width: item.width ?? 200 }}
      title={item.t(item.placeholder ?? "")}
    >
      <div
        className={`toolbar_template_ ${item.showFooter !== true ? "hide-footer" : ""}`}
      >
        <SelectComp
          value={item.data}
          onChange={(val: any) => {
            item.setData(val)
          }}
          fieldValue={item.fieldValue ?? "value"}
          fieldLabel={item.fieldLabel ?? "label"}
          placeholder={item.t(item.placeholder ?? "")}
          isMulti={item.isMulti ?? false}
          options={options}
          isClearable={item.isClearable ?? true}
          columns={renderColumn(item.columns, item.t)}
          loadOptions={item.loadOption}
          selectMode={item.isMulti ? "checkbox" : undefined}
        />
      </div>
    </div>
  )
}

const renderSelectTreeTemplate = (item: any, index: number, options: any[]) => {
  const value = item.isMulti ? item.data?.length > 0 ? item.data : [] : !isNullOrUndefined(item.data) ? findItemInTree(options, item.data) : undefined

  return (
    <div
      key={index}
      className="select-custom-wrap"
      style={{ width: item.width ?? 200 }}
      title={item.t(item.placeholder ?? "")}
    >
      <div
        className={`toolbar_template_ ${item.showFooter !== true ? "hide-footer" : ""          }`}
      >
        <SelectComp
          value={value}
          onChange={(val: any) => {
            const nextValue = val ? val[item.fieldValue ?? "value"] : undefined

            if (
              item.isMulti ||
              nextValue !== item.data
            ) {
              if (item.isMulti) {
                item.setData(!isNullOrUndefined(val) ? val : [])
              } else {
                item.setData(nextValue)
              }
            }
          }}
          columns={item.columns ?? columnsSelectTable_Key_Label}
          placeholder={item.t(item.placeholder ?? "")}
          options={options ?? []}
          isMulti={item.isMulti ?? false}
          isClearable={true}
        />
      </div>
    </div>
  )
}

const renderDefaultTemplate = (
  item: any,
  index: number,
  lang: string,
  dateFilterOptions: TDateFilterItem[],
  options: any[]
) => {
  return {
    template: (
      <>
        {item.type === "daterange" && renderDateRangeTemplate(item, index, lang)}
        {item.type === "listDate" &&
          renderListDateTemplate(item, index, lang, dateFilterOptions)}
        {item.type === "select" && renderSelectTemplate(item, index, options)}
        {item.type === "selecttree" &&
          renderSelectTreeTemplate(item, index, options)}
      </>
    ),
    position: item.position ?? "left",
    align: item.align ?? "left"
  }
}

export const listFilterDate = (t?: any) => {
  const datenow = new Date()
  const year = datenow.getFullYear()
  const month = datenow.getMonth()
  const day = datenow.getDate()

  return [
    { value: null, label: t?.("Option"), type: [] },
    {
      value: 1,
      label: t?.("Current Year"),
      type: [new Date(year, 0, 1), new Date(year + 1, 0, 0)]
    },
    {
      value: 2,
      label: t?.("Current Quarter"),
      type: [
        new Date(year, Math.floor(month / 3) * 3, 1),
        new Date(year, (Math.floor(month / 3) * 3) + 3, 0)
      ]
    },
    {
      value: 3,
      label: t?.("Current Month"),
      type: [new Date(year, month, 1), new Date(year, month + 1, 0)]
    },
    {
      value: 4,
      label: t?.("Last 30 Days"),
      type: [new Date(year, month, day - 30), new Date()]
    },
    {
      value: 5,
      label: t?.("Next 30 Days"),
      type: [new Date(), new Date(year, month, day + 30)]
    },
    {
      value: 6,
      label: t?.("Current Week"),
      type: [getStartOfWeek(), getEndOfWeek()]
    },
    {
      value: 7,
      label: t?.("Today"),
      type: [new Date(), new Date()]
    },
    {
      value: 8,
      label: t?.("Previous Year"),
      type: [new Date(year - 1, 0, 1), new Date(year, 0, 0)]
    },
    {
      value: 9,
      label: t?.("Previous Quarter"),
      type: [
        new Date(year, Math.floor((month / 3) - 1) * 3, 1),
        new Date(year, (Math.floor((month / 3) - 1) * 3) + 3, 0)
      ]
    },
    {
      value: 10,
      label: t?.("Previous Month"),
      type: [new Date(year, month - 1, 1), new Date(year, month, 0)]
    },
    {
      value: 11,
      label: t?.("Next Month"),
      type: [new Date(year, month + 1, 1), new Date(year, month + 2, 0)]
    },
    {
      value: 12,
      label: t?.("Previous Week"),
      type: [
        getStartOfWeek(new Date(year, month, day - 7)),
        getEndOfWeek(new Date(year, month, day - 7))
      ]
    },
    {
      value: 13,
      label: t?.("Next Week"),
      type: [
        getStartOfWeek(new Date(year, month, day + 7)),
        getEndOfWeek(new Date(year, month, day + 7))
      ]
    },
    {
      value: 14,
      label: t?.("Yesterday"),
      type: [new Date(year, month, day - 1), new Date(year, month, day - 1)]
    }
  ]
}

export const ToolbarTemplate = (props: IToolbarTemplate[]) => {
  const lang = useMemo(() => {
    return getCurrentLanguage()
  }, [])

  useMemo(() => {
    loadDateRangeCulture(lang)
    return undefined
  }, [lang])

  return props.map((item, index) => {
    const options: any[] = item.option ?? []
    const dateFilterOptions = listFilterDate(item.t)

    if (isNullOrUndefined(item.template)) {
      return renderDefaultTemplate(
        item,
        index,
        lang,
        dateFilterOptions,
        options
      )
    }

    return {
      template:
        item.template instanceof Function ? item.template() : item.template,
      position: item.position ?? "Top",
      align: item.align ?? "left"
    }
  })
}
