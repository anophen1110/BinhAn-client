export interface IFDataRequestQuoteDetail {
    id?: string
    rowId?: string
    /** Khóa ngoại YCBG */
    requestQuoteId?: string
    /** ID sản phẩm */
    productId?: string
    /** Sản phẩm mã (NCC/KH) */
    productCode?: string
    /** Tên sản phẩm */
    productName?: string
    /** Mã sản phẩm nội bộ */
    productIdInternal?: string
    productCodeInternal?: string
    /** Tên sản phẩm nội bộ */
    productNameInternal?: string
    /** Phân loại mã */
    typeCode?: string
    /** Phân loại tên */
    typeName?: string
    /** Lớp phủ */
    coating?: string
    /** ID vật liệu */
    materialId?: string
    /** Vật liệu gia công/vật liệu */
    material?: string
    /** Yêu cầu */
    request?: string
    /** Đơn vị tính */
    unitType?: string
    /** Mã đơn vị tính */
    unitCode?: string
    /** Tên đơn vị tính */
    unitName?: string
    //** ID loại hàng hóa */
    typeOfGoodId?: string
    /** Số lượng */
    quantity?: number
    /** Số lượng tối thiểu (MOQ) */
    moq?: number
    /** Quy cách đóng gói theo MOQ */
    isMoq?: boolean
    /** ID xuất xứ */
    originId?: string
    /** Xuất xứ */
    origin?: string
    /** Mã nhà cung cấp */
    vendorCode?: string
    /** Tên nhà cung cấp */
    vendorName?: string
    employeeIdPo?: string
    userIdPo?: string
    /** Mã nhân viên mua hàng */
    employeeCodePo?: string
    /** Tên nhân viên mua hàng */
    employeeNamePo?: string
    /** Tiền tệ */
    currency?: string
    /** Tên tiền tệ */
    currencyName?: string
    /** Phương thức tính */
    calculation?: string
    /** Tỷ giá */
    exchangeRate?: number
    /** Tiền tệ mua vào */
    currencyBuy?: string
    /** Tên tiền tệ mua vào */
    currencyNameBuy?: string
    /** Dấu mua vào */
    calculationBuy?: string
    /** Tỷ giá mua vào */
    exchangeRateBuy?: number
    /** Tỷ lệ */
    ratio?: number
    /** Tỷ giá chuyển đổi */
    rateTransfer?: number
    /** % Chi phí vận chuyển */
    costTransfer?: number
    /** % Thuế VAT */
    tax?: number
    /** % Thuế chiết khấu */
    taxDiscount?: number
    /** % Thuế nhập khẩu */
    taxImport?: number
    /** % Thuế tiêu thụ đặc biệt */
    taxSpecial?: number
    /** % Thuế bảo vệ môi trường */
    taxProtection?: number
    /** % Thuế khác 1 */
    taxOther1?: number
    /** % Thuế khác 2 */
    taxOther2?: number
    /** Đơn giá bán cho PKD/Đơn giá bộ phận */
    unitPrice?: number
    /** Đơn giá bán cho PKD/Đơn giá bộ phận QĐ */
    unitPriceQd?: number
    /** Gửi giá */
    sendPrice?: number
    /** Đơn giá bán cho PKD/Đơn giá bộ phận nhập khẩu */
    unitPriceImport?: number
    /** Đơn giá về kho */
    unitPriceWarehouse?: number
    /** Tiền thuế nhập khẩu */
    amountTaxImport?: number
    /** Thành tiền đến kho */
    amountWarehouse?: number
    /** Tổng tiền */
    totalAmount?: number
    /** Tổng tiền quy đổi */
    totalAmountQd?: number
    /** Khai báo hải quan nhập khẩu */
    impCustomsFee?: number
    /** Chi phí vận chuyển của 1 PCS */
    amountShip?: number
    /** Phí hàng ủy thác của 1 PCS */
    consignmentFee?: number
    /** Tổng khai báo hải quan nhập khẩu */
    totalAmountShip?: number
    /** Tổng phí hàng ủy thác */
    totalConsignmentFee?: number
    /** Mã khách hàng */
    customerCode?: string
    /** Tên khách hàng */
    customerName?: string
    /** Mã hình thức kinh doanh của khách hàng */
    formCode?: string
    /** Tên hình thức kinh doanh của khách hàng */
    formName?: string
    employeeIdSo?: string
    userIdSo?: string
    /** Mã nhân viên bán hàng */
    employeeCodeSo?: string
    /** Tên nhân viên bán hàng */
    employeeNameSo?: string
    /** Hiệu lực báo giá */
    effectDate?: Date
    /** Mã TTO */
    ttoCode?: string
    /** Tên TTO */
    ttoName?: string
    /** Thời gian giao hàng mong muốn/dự kiến */
    desiredDeliveryDate?: Date
    /** Thời gian giao hàng thực tế */
    actualDeliveryDate?: Date
    /** Ngày xác nhận hoàn thành */
    confirmDate?: Date
    /** Ngày hoàn thành thực tế */
    completeDate?: Date
    /** Ghi chú */
    note?: string
    /** Trạng thái */
    status?: number
    /** Là nhà cung cấp */
    isVendor?: boolean
    /** Thuế xuất khẩu */
    text1?: string
    /** Văn bản 2 */
    text2?: string
    /** Văn bản 3 */
    text3?: string
    /** Văn bản 4 */
    text4?: string
    /** Văn bản 5 */
    text5?: string
    /** Ngày 1 */
    date1?: Date
    /** Ngày 2 */
    date2?: Date
    /** Ngày 3 */
    date3?: Date
    /** Ngày 4 */
    date4?: Date
    /** Ngày 5 */
    date5?: Date
    /** Thời gian giao hàng dự kiến */
    number1?: number
    /** Số 2 */
    number2?: number
    /** Số 3 */
    number3?: number
    /** Số 4 */
    number4?: number
    /** Số 5 */
    number5?: number
    /** Thứ tự hiển thị */
    displayOrder?: number
    /** ID tổ chức */
    organizationId?: string
    /** Mã đơn vị tính chính */
    mainUnitCode?: string
    /** Tên đơn vị tính chính */
    mainUnitName?: string
    /** Hệ số */
    coefficient?: number
    /** ID cha */
    parentId?: string
    /** 1: là version */
    statusVersion?: number
    /** Quy cách */
    specifications?: string
    /** ID nhà sản xuất */
    manufacturerId?: string
    /** Tên hãng sản xuất */
    manufacturerName?: string
    /** Loại nhựa */
    plasticType?: string
    /** Vận chuyển */
    amountTransport?: number
    /** Mã thuế */
    taxCode?: string
    /** % VAT */
    taxRate?: number
    /** Tiền VAT */
    amountTax?: number
    /** Thành tiền cuối cùng */
    amount?: number
    /** Giá mục tiêu */
    unitPriceTarget?: number
    /** Mô tả */
    description?: string
    /** Danh sách con của chi tiết */
    children?: IFDataRequestQuoteDetail[]
}