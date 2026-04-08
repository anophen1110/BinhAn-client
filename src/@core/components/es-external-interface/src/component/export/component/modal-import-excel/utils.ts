import { Dispatch, SetStateAction } from 'react'
import { UseFormSetValue } from 'react-hook-form'
import * as XLSX from 'xlsx'
import { IFDataMapExcel } from '../type'

export const getSheetsExcel = (file: any, setValue?: UseFormSetValue<any>, setOptionSheetName?: Dispatch<SetStateAction<any[]>>) => {
  const reader = new FileReader()
  reader.readAsBinaryString(file)
  reader.onload = (e: any) => {
    const data = e.target.result
    const workbook = XLSX.read(data, { type: "binary" })
    const sheetName = workbook.SheetNames
    setValue?.('file', file)
    setOptionSheetName?.(sheetName.map((ele: any) => ({ value: ele, label: ele })))
    if (sheetName.length > 0) {
      setValue?.('sheetId', sheetName[0])
    } else {
      setValue?.('sheetId', undefined)
    }
  }
}

export const getColumnsSheetExcel = (file: any, headerRow: number, sheetName: string, handleSetColumns: any) => {
  const reader = new FileReader()
  reader.readAsBinaryString(file)
  reader.onload = (e: any) => {
    const data = e.target.result
    const workbook = XLSX.read(data, { type: "binary" })
    const sheet: any = workbook.Sheets[sheetName]
    const headerColumns: any[] = []
    const dataSheet: any = {}
    Object.keys(sheet).forEach((value) => {
      const rowNumber = value.replaceAll(new RegExp(`[^0-9]`, "g"), '')
      if (rowNumber) {
        if (Number(rowNumber) === Number(headerRow) && sheet[value]?.v) {
          headerColumns.push({ label: sheet[value]?.v?.toString(), value: value.replaceAll(new RegExp(`[^A-Z]`, "g"), '')?.toString() })
        }
        if (dataSheet[rowNumber]) {
          dataSheet[rowNumber][value.replaceAll(new RegExp(`[^A-Z]`, "g"), '')] = sheet[value]?.v
        } else {
          dataSheet[rowNumber] = {}
          dataSheet[rowNumber][value.replaceAll(new RegExp(`[^A-Z]`, "g"), '')] = sheet[value]?.v
        }
      }
    })
    handleSetColumns(headerColumns, dataSheet)
  }
}

function excelDateToJSDate(excelDate: number) {
  const platform = navigator.platform.toLowerCase()

  const excelEpoch = platform.includes("mac") ? new Date(1904, 0, 1) : new Date(1900, 0, 1) // Excel epoch
  const offsetDays = platform.includes("mac") ? -1 : -2 // Adjust for Excel's leap year bug (1900 isn't a leap year)
  const millisPerDay = 24 * 60 * 60 * 1000// Milliseconds in a day

  // Convert to JavaScript date
  const utcDateMillis = excelEpoch.getTime() + ((excelDate + offsetDays) * millisPerDay)
  return new Date(utcDateMillis - (((17 * 60) + 56) * 1000))
}

export const mapDataImportExcel = async (dataSheet: any[], headerRow: number, dataMap: IFDataMapExcel[], handleValidate: any) => {
  const arr: any[] = []
  for (const [indexRow, row] of Object.entries(dataSheet)) {
    if (Number(indexRow) > headerRow) {
      const item: any = { row: indexRow, errors: [] }
      for (const ele of dataMap) {
        let value: any
        if (ele.column && row[ele.column]) {
          try {
            if (ele.dataType === 'numeric') {
              value = Number(row[ele.column] ?? 0)
            } else if (ele.dataType === 'boolean') {
              if (row[ele.column] === 'Có') {
                value = true
              } else if (row[ele.column] === 'Không') {
                value = false
              }
            } else if (ele.dataType === 'date') {
              const date = excelDateToJSDate(row[ele.column])
              if (!isNaN(new Date(date).getTime())) {
                value = new Date(date.getTime() + Math.abs(date.getTimezoneOffset() * 60000))
              } else {
                value = undefined
                item.errors.push([ele.header, 'malformed'])
              }
            } else {
              value = row[ele.column] ? row[ele.column].toString() : undefined
            }
            //validate cho mỗi loại
          } catch (err) {
            value = row[ele.column]
            item.errors.push([ele.header, 'malformed'])
          }
        } else {
          if (ele.isRequired) {
            item.errors.push([ele.header, 'is required'])
          }
          if (ele.dataType === 'numeric') {
            value = 0
          }
        }
        const flag = await handleValidate(item, ele, value)
        if (!flag) {
          item[ele.field] = value
        }
      }
      arr.push(item)
    }
  }
  return arr
}

export const connectString = (t: any, props: string[]) => {
  if (props.length > 1) {
    const s = props.reduce((a: string, b: string) => t(a) + t(' ') + t(b))
    return s
  } else {
    return t(props.toString())
  }

}