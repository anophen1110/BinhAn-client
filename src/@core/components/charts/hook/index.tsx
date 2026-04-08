import { ColumnsTable } from "es-grid-template"
import { IRules } from "../form/style-form-condition"


export const chartFont = [
  { value: 'Montserrat, Helvetica, Arial, serif', label: 'Montserrat' },
  // {value: 'Montserrat, Helvetica, Arial, serif', label: 'Roboto'},
  { value: 'Helvetica, Arial, sans-serif', label: 'Helvetica' }
]

export const lineStyleOpt = [
  { value: 'smooth', label: 'Smooth' },
  { value: 'straight', label: 'Straight' },
  { value: 'stepline', label: 'Stepline' },
  { value: 'linestep', label: 'Linestep' }
]

export const wrapModeOpt = [
  { value: 'none', label: 'None' },

  { value: 'Both', label: 'Both' },
  { value: 'Content', label: 'Content' },
  { value: 'Header', label: 'Header' }
]

export const gridPlacement = [
  { value: 'back', label: 'Back' },
  { value: 'front', label: 'Front' }
]

export const XAxisTypeOptions = [
  { value: 'category', label: 'category' },
  { value: 'datetime', label: 'datetime' },
  { value: 'numeric', label: 'numeric' }
]

export const XAxisPositionOptions = [
  { value: 'top', label: 'Top' },
  { value: 'bottom', label: 'Bottom' }
]

export const chartTypeOptions = [
  { value: 'column', label: 'Column' },
  { value: 'line', label: 'Line' }
]

export function getCategoryByKey<T>(data: T[], key: keyof T): string[] {
  return data ? data.map(item => item[key]) as any[] : []
}

export function getSeriesDataByKeys<T extends Record<string, any>>(data: T[], keys: (keyof T)[]) {


  return data && keys ? keys.map(key => {

    const item: any = {

      name: key as string,
      data: data.map(item => item[key])

    }
    delete item.group
    return item
  }
  ) : []
}


export function getSeriesDataByKeys1<T extends Record<string, any>>(data: T[], column: any[]) {


  return data && column ? column.map(col => {

    const dataWithZero = data.map(item => item[col.field])
    const dataWithoutZero = removeTrailingZeros(dataWithZero)

    const item: any = {

      name: col.headerText ?? col.field as string,
      // name: col.field  as string,
      data: col.renderZerosData ? dataWithoutZero : dataWithZero,
      type: col.chartType

    }
    delete item.group

    return item
  }
  ) : []
}

export const addTypeFromColumns = (arrayA: any[], arrayB: any[]) => {

  const typeMap = arrayB.reduce((acc, item) => {
    if (item.field && item.chartType) {
      acc[item.headerText ?? item.field] = item.chartType
    }
    return acc
  }, {})

  // Gán thêm thuộc tính type cho arrayA
  return arrayA.map(item => ({
    ...item,
    type: typeMap[item.name] || null // nếu không có thì để null hoặc undefined
  }))
}

export const renderRow = (columns: ColumnsTable, index: number) => {
  const row: any = {}
  columns.forEach((col) => {
    if (col.field === 'category') {
      row[col.field] = `category${index}`
    } else {
      row[col.field ?? ''] = 0
    }
  })
  return row
}


export const getTreemapData = (dataChartColumn: any[], categoryKey: string, columnsChartColumn: any[]) => {
  // Lọc những cột visible (hoặc không có thuộc tính visible)
  const visibleColumns = columnsChartColumn.filter(col => col.visible !== false)

  // Tạo dữ liệu treemap theo từng series
  const result = visibleColumns.map(col => ({
    name: col.field,
    data: dataChartColumn.map(item => ({
      x: item[categoryKey],
      y: item[col.field] ?? 0
    }))
  }))

  return result
}

export const convertToSeriesBubble = (dataTable: any[], categoryKey: string, columns: any[]) => {
  // Gom nhóm theo 'name'
  const grouped = dataTable.reduce((acc, curr) => {
    if (!acc[curr[categoryKey]]) { acc[curr[categoryKey]] = [] }
    // acc[curr[categoryKey]].push([curr.x, curr.y, curr.z])
    acc[curr[categoryKey]].push([curr[columns[0]?.field], curr[columns[1]?.field] ?? 0, curr[columns[2]?.field] ?? 0])
    return acc
  }, {})

  // Chuyển thành mảng series Apex
  return Object.entries(grouped).map(([name, data]) => ({
    name,
    data: data ?? []
  }))
}

export const getDataLabelOnSeries = (arr: any[]) => {
  return arr.map((item, index) => (item.showDataLabels ? index : -1)).filter(i => i !== -1)
}


export const removeTrailingZeros = (arr: any[]) => {
  let i = arr.length - 1

  while (i >= 0 && arr[i] === 0) {
    i--
  }

  return arr.slice(0, i + 1)
}


export const generateOnCellStyles = (rules: IRules[]) => {
  
  return (cellValue: any) => {
    if (!rules || rules.length === 0) { return {} }

    const defaultRules = rules.find((it) => !it.operator && !it.cellValue)

    for (const rule of rules) {

      // Nếu rule có điều kiện → kiểm tra
      if (rule.cellValue !== undefined && rule.operator) {

        if (applyOperator(cellValue, rule.cellValue, rule.operator)) {
          return { ...rule.style }
        }

      }
    }

    // Không trùng rule nào
    return defaultRules ? {...defaultRules.style} : {}
  }
}


export function applyOperator(value: any, target: any, operator?: string) {
  switch (operator) {
  case '>': return value > target
  case '>=': return value >= target
  case '<': return value < target
  case '<=': return value <= target
  case '===': return value === target
  case '!==': return value !== target
  default: return false
  }
}

export function convertToColumns({
  columns
}: {
  columns: any

}) {

  // const expandIconColumnIndex = expandable?.expandIconColumnIndex ?? 0

  return columns.map((col: any) => {

    const { children } = col

    const newCol = {
      ...col,
      onCellStyles: generateOnCellStyles(col?.rules)

    }


    if (children) {
      // @ts-ignore
      newCol.children = convertToColumns({
        columns: children
      })
    }


    return newCol
  })
}