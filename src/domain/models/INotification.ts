import { IFileResponse } from "./IFileResponse"

export interface INotificationObject {
  id?: string
  notificationId?: string
  organizationId?: string
  organizationName?: string
  employeeId?: string
  employeeCode?: string
  employeeName?: string
  departmentId?: string
  departmentName?: string
  positionId?: string
  positionName?: string
}

export interface INotification {
  id: string
  name: string
  image: string
  organizationId: string
  departmentId: string
  departmentName: string
  employeeId: string
  employeeCode: string
  employeeName: string
  startDate?: Date
  endDate?: Date
  releaseDate?: Date
  notificationType: number
  objectApply?: number
  status: number
  description: string
  note: string
  files?: IFileResponse[]
  notificationObjects: INotificationObject[]
}
