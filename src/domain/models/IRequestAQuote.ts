import { IFileResponse } from "./IFileResponse"
import { IFPagingQueryFilterApi } from "./IPaging"
import { IFDataRequestQuoteDetail } from "./IRequestAQuoteDetail"

export interface IFPagingApi {
    $pageNumber?: number
    $pageSize?: number
    $order?: string
    $organizationId?: string
    $filter?: any
    $keyword?: string
    $status?: number
    $typeQuote?: number
    $priority?: number
    $startDate?: Date | undefined | string
    $endDate?: Date | undefined | string
}

export interface IFCbxApi {
    $status?: number | undefined
    $customerId?: string | undefined
}

export interface IFDataRequestQuote {
    /** ID của phiếu */
    id?: string | undefined,
    /** ID tổ chức */
    organizationId?: string
    /** Mã */
    code?: string
    /** Tên */
    name?: string
    /** Loại YCBG: 0: hàng hóa, 1: dịch vụ */
    typeQuote?: number
    /**Nhóm nghành hàng: 0:Chiến lược, 1: Tiêu chuẩn */
    industryGroup?: number
    /** Ngày yêu cầu */
    requestDate?: Date
    /** Ngày đến hạn */
    dueDate?: Date
    /** ID kho */
    storeId?: string
    /** Mã kho */
    storeCode?: string
    /** Tên kho */
    storeName?: string
    /** ID khách hàng */
    customerId?: string
    /** Mã khách hàng */
    customerCode?: string
    /** Tên khách hàng */
    customerName?: string
    /** Số điện thoại */
    phone?: string
    /** Địa chỉ email */
    email?: string
    /** Địa chỉ */
    address?: string
    /** ID nhân viên */
    employeeId?: string
    /** Tên nhân viên */
    employeeName?: string
    /** Mô tả */
    description?: string
    /** Ghi chú */
    note?: string
    /** Trạng thái */
    status?: number
    /** ID kênh */
    channelId?: string
    /** Mã kênh */
    channelCode?: string
    /** Tên kênh */
    channelName?: string
    /** ID bộ phận */
    departmentId?: string
    /** Mã bộ phận */
    departmentCode?: string
    /** Tên bộ phận */
    departmentName?: string
    /** Ngày xác nhận hoàn thành */
    confirmDate?: Date
    /** Ngày hoàn thành thực tế */
    completeDate?: Date
    /** Mức độ ưu tiên */
    priority?: number
    /** Tệp */
    file?: IFileResponse[]
    /** Phiên bản */
    version?: string
    /** Mã module */
    moduleCode?: string
    /** Loại */
    type?: string
    /** ID cha */
    parentId?: string
    /** 1: là version */
    statusVersion?: number
    reference: any //IFDataRefDocument[]
    /** check tự động mã */
    isAuto: boolean
    isVersion?: boolean | undefined
    /** hạn YC tiêu chuẩn */
    numberDates?: number
    /** Danh sách chi tiết */
    requestQuoteDetail?: IFDataRequestQuoteDetail[]
    /** Danh sách giá NCC */
    listSupplierPrice?: IFDataSupplierPrice[]
    hasWorkflow?: any
    isTransferProcess?: boolean
    accountId?: string
    userId?: string
    isTech?: boolean
}

export interface IFDataSupplierPrice {
    id?: string
    /** ID chi tiết yêu cầu báo giá */
    requestQuoteDetailId: string
    /** ID tổ chức */
    organizationId: string
    /** Nhà cung cấp */
    vendorId?: string
    /** Mã nhà cung cấp */
    vendorCode?: string
    /** Tên nhà cung cấp */
    vendorName?: string
    /** Mã tiền tệ */
    currencyCode?: string
    /** Tên tiền tệ */
    currencyName?: string
    /** Phương thức tính */
    calculation?: string
    /** Tỷ giá */
    exchangeRate?: number
    /** Đơn giá nhà cung cấp */
    unitPrice?: number
    /** Đơn giá nhà cung cấp quy đổi */
    unitPriceQd?: number
    /** Mặc định đổ dữ liệu không */
    isDefault?: boolean
    /** Thứ tự hiển thị */
    displayOrder?: number
    rowId?: string
}

export interface IFDataRequestQuoteUpdateDetail {
    requestQuoteDetail: IFDataRequestQuoteDetail[]
}

export interface IFResponseListRequestQuoteApi {
    items: IFDataRequestQuote[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}

export interface IFListRequestQuote {
    id?: string | undefined,
    code?: string | undefined,
    date?: Date | undefined,
    requestDate?: Date | undefined,
    customerId?: string | undefined,
    customerName?: string | undefined,
    phone?: string | undefined,
    email?: string | undefined,
    employeeId?: string | undefined
}

export interface IFUpdateStatus {
    id?: string | undefined
    status?: number | undefined
}

export interface IFPagingDetailApi extends IFPagingQueryFilterApi {
    $customerCode?: string
    $accountId?: string
}

export interface IFApplyVersion {
    id?: string | undefined
    versionId?: string | undefined
}