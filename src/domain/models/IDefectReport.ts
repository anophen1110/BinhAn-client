import { IDefectReportDetail } from "./IDefectReportDetail"
import { IFileResponse } from "./IFileResponse"

export interface IDefectReport {
  /** ID */
  id?: string
  /** Tổ chức */
  organizationId: string
  /** Mã phiếu */
  code?: string
  /** Ngày tạo */
  date?: Date
  /** Khách hàng */
  customerId?: string
  /** Mã khách hàng */
  customerCode?: string
  /** Tên khách hàng */
  customerName?: string
  /** Nhân viên tạo phiếu */
  employeeId?: string
  /** Tên nhân viên */
  employeeName?: string
  /** Bộ phận */
  departmentId?: string
  /** Tên bộ phận */
  departmentName?: string
  /** Thời hạn báo cáo */
  reportDate?: Date
  /** Ghi chú */
  note?: string
  /** Trạng thái */
  status?: number
  /** File đính kèm */
  file?: IFileResponse[]
  defectReportDetail: IDefectReportDetail[]
  isAuto?: boolean
  reference: any //IFDataRefDocument[]
  isTransferProcess?: boolean


}

export interface Delete {
  id: string
}
export interface IListBox {
  $date?: Date | undefined
  $status?: number | undefined
  $customerId?: string | undefined
  $isOrder?: number | undefined
}

export interface IPagingParams {
  pageNumber?: number | undefined
  pageSize?: number | undefined
  order?: string | undefined
  filter?: any
  keyword?: string | undefined
  status?: number | undefined
}

export interface IlistBox {
  $date?: Date | undefined
  $status?: number | undefined
  $customerId?: string | undefined
  $isOrder?: number | undefined
  $fromDate?: Date
  $toDate?: Date
  $pageSize?: number | undefined,
  $pageIndex?: number | undefined,
}
