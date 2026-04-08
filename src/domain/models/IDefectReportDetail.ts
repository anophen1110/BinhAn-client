export interface IDefectReportDetail {
    id?: string
    organizationId?: string
    /** ID báo cáo lỗi */
    defectReportId?: string
    /** Sản phẩm */
    productId?: string
    /** Mã sản phẩm */
    productCode?: string
    /** Tên sản phẩm */
    productName?: string
    /** Hình ảnh sản phẩm */
    productImage?: string
    /** Mã nội bộ */
    productCodeInternal?: string
    /** Tên sản phẩm nội bộ */
    productNameInternal?: string
    /** Đơn vị tính */
    unitType?: string
    /** Mã đơn vị tính */
    unitCode?: string
    /** Tên đơn vị tính */
    unitName?: string
    /** Số lượng */
    quantity?: number
    /** Số lượng xuất */
    quantityExport?: number
    quantityError?: number
    /** Số lô */
    lotNumber?: string
    /** Thời gian phát sinh */
    dateArise?: Date
    /** Địa điểm phát sinh */
    addressArise?: string
    /** Báo cáo với khách hàng */
    isReport?: number
    /** Thời hạn báo cáo */
    reportDate?: Date
    /** Các số ban hành đã xảy ra */
    issuedNumber?: string
    /** Lý do trả */
    reason?: string
    /** Nguyên nhân sơ bộ */
    preCause?: string
    /** Số đơn hàng */
    orderCode?: string
    /** Ngày đặt hàng */
    orderDate?: Date
    /** Loại đơn hàng */
    orderType?: string
    /** Số phiếu xuất */
    itemFulfillmentCode?: string
    /** Ngày xuất */
    exportDate?: Date
    /** Nguyên nhân */
    cause?: string
    /** Phương án xử lý */
    handle?: number
    /** Thời hạn hoàn thành */
    durationDate?: Date
    /** Đối sách */
    description?: string
    /** Thời hạn hoàn thành sửa/bù lỗi */
    completeDate?: Date
    /** Bộ phận */
    departmentId?: string
    /** Mã bộ phận */
    departmentCode?: string
    /** Tên bộ phận */
    departmentName?: string
    /** Bộ phận NG */
    departmentErrorId?: string
    /** Mã bộ phận NG */
    departmentErrorCode?: string
    /** Tên bộ phận NG */
    departmentErrorName?: string
    /** Ghi chú */
    note?: string
    /** Chi phí xử lý */
    cost?: number
    /** Trạng thái */
    status?: number
    /** Số thứ tự */
    displayOrder?: number
    /** Khảo sát lại */
    survey?: string
}