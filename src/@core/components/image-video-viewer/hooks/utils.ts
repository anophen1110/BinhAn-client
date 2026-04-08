import { newGuid } from '@utils/Utils'
import moment from 'moment'
import { ReactNode } from 'react'

export const formatShortDate = (dateString: string | undefined) => {
  if (!dateString) {
    return ''
  }
  const inputDate: any = new Date(dateString)
  const today: any = new Date()

  today.setHours(0, 0, 0, 0)
  inputDate.setHours(0, 0, 0, 0)

  const diffTime = inputDate - today
  const diffDays = diffTime / (1000 * 60 * 60 * 24)

  if (diffDays === 0) {
    return 'Today'
  } else if (diffDays === -1) {
    return 'Hôm qua'
  } else {
    const day = String(inputDate.getDate()).padStart(2, '0')
    const month = String(inputDate.getMonth() + 1).padStart(2, '0') // Tháng tính từ 0
    return `${day}/${month}`
  }
}

export const formatLongDate = (dateString: string | undefined) => {
  if (!dateString) {
    return ''
  }
  const date = new Date(dateString)
  const now = new Date()

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const yesterday = new Date(today)
  yesterday.setDate(today.getDate() - 1)

  const checkDate = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  )

  const hours = date.getHours().toString().padStart(2, '0')
  const minutes = date.getMinutes().toString().padStart(2, '0')

  if (checkDate.getTime() === today.getTime()) {
    return `${hours}:${minutes} hôm nay`
  } else if (checkDate.getTime() === yesterday.getTime()) {
    return `${hours}:${minutes} hôm qua`
  } else {
    const day = date.getDate().toString().padStart(2, '0')
    const month = (date.getMonth() + 1).toString().padStart(2, '0')
    const year = date.getFullYear()
    return `${hours}:${minutes} ${day}/${month}/${year}`
  }
}

export const isVideoFile = (filename: string) => {
  const videoExtensions: string[] = [
    'mp4',
    'mkv',
    'avi',
    'mov',
    'wmv',
    'flv',
    'webm',
    '3gp',
    'mpeg',
    'mpg',
    'ogv',
    'rm',
    'rmvb',
    'vob',
    'mts',
    'm2ts',
    'divx',
    'mxf',
    'ts'
  ]

  // @ts-ignore
  const extension = filename.split('.').pop().toLowerCase()

  return videoExtensions.includes(extension as string)
}

export const getTemplate = (template: any): ReactNode => {
  if (template && typeof template === 'function') {
    return template()
  }
  return template
}

export const getDate = (date: any) => {
  return moment(new Date(date)).format('DD/MM/yyyy')
}

export const updatedArray456 = (array: any[]) => {
  const transformedArray: any = []
  let currentDate = ''

  array.forEach((item) => {
    const itemDate = getDate(item.createdDate) // Lấy phần ngày từ createDate

    // Nếu ngày hiện tại khác với ngày trước đó, thêm phần tử 'type: date'
    if (itemDate !== currentDate) {
      transformedArray.push({ type: 'date', createdDate: item.createdDate })
      currentDate = itemDate // Cập nhật ngày hiện tại
    }

    // Thêm phần tử gốc vào mảng mới với tên thuộc tính 'createdDate'
    transformedArray.push({
      id: item.id ? item.id : newGuid(),
      createdBy: item.createdBy,
      createdDate: item.createdDate,
      ...item
    })
  })

  return transformedArray
}
