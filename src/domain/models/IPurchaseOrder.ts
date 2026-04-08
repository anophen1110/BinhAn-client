import { IExpectedDelivery } from "./IExpectedDelivery"
import { IFileResponse } from "./IFileResponse"
import { IFopPagingRequest } from "./IModel"
import { IPaymentPlan } from "./IPaymentPlan"
import { IFDataPOInvoice } from "./IPOInvoice"
import { IFDataPurchaseOrderDetail } from "./IPurchaseOrderDetail"
import { IFDataPurchaseOrderServiceAdd } from "./IPurchaseOrderServiceAdd"
import { IFDataRefDocument } from "./IRefDocument"
export interface IPurchaseCost {
  id?: string
  costId?: string // 
  costCode?: string // mã chi phí
  costName?: string
  currencyCode: string
  calculation: string
  exchangeRate: number
  amountCost: number
  amountCostQd: number
  taxId?: string
  tax?: string
  taxRate?: number
  amountTax?: number
  customsDeclarationNumber?:string //số tờ khai hải quan
  billOfLadingNumber?: string // số vận đơn
  invoiceCode?: string
  invoiceDate?: Date
  invoiceForm?: string
  invoiceSymbol?: string
  serviceProviderId?: string
  serviceProviderCode1?: string
  serviceProviderCode?: string
  serviceProviderName?: string
  shippingUnitCode1?: string
  shippingUnitCode?: string
  shippingUnitName?: string
  shippingUnitId?:string
  shippingDate?:Date
  note?: string
  boolField1?: boolean //Check box in 
  boolField2?: boolean
}
export interface IReceiptGoods {
  id?: string
  code?: string // số tờ khai
  date?: Date //ngày tờ khai
  requestImportWarehouseCode?: string // số phiếu đề nghị nhập kho gắn với tờ khai
  deliveryConditionId?: string //điều kiện giao hàng
  shippingUnitId?: string //đơn vị vận chuyển
  shippingUnitCode?: string
  shippingUnitName?: string
  shippingMethodCode?: string //Phương thức vận chuyển
  packingMethodCode?: string //phương thức đóng hàng
  departurePortCode?: string //Cảng đi
  arrivalPortCode?: string //Cảng đến
  eTD?: Date
  eTA?: Date
  aTD?: Date
  aTA?: Date
  billOfLadingNumber?: string // số vận đơn
}
export interface IFDataPurchaseOrder {
  id?: string | undefined;
  organizationId: string
  code?: string | undefined;
  vendorId?: string | undefined;
  vendorCode?: string | undefined;
  vendorName?: string | undefined;
  contractId?: string | undefined;
  contractCode?: string | undefined;
  purchaseTypeId?: string | undefined;
  purchaseTypeCode?: string | undefined;
  purchaseType?: string | undefined;
  purchaseDate: Date ;
  status?: number | undefined;
  paymentTermId?: string | undefined;
  paymentTermName?: string | undefined;
  paymentTermContent?: string | undefined;
  currencyId?: string | undefined;
  currencyCode?: string | undefined;
  currencyName?: string | undefined;
  paymentStatus?: number | undefined;
  warehouseId?: string | undefined;
  warehouseCode?: string | undefined;
  warehouseName?: string | undefined;
  expectedDate?: Date | undefined;
  shippingMethodId?: string | undefined;
  shippingMethodName?: string | undefined;
  deliveryMethodName?: string | undefined;
  deliveryMethodId?: string | undefined;
  deliveryAddress?: string | undefined;
  deliveryCountry?: string | undefined;
  deliveryProvince?: string | undefined;
  deliveryDistrict?: string | undefined;
  deliveryWard?: string | undefined;
  addressShipping?: string | undefined;
  receiptStatus?: number | undefined;
  note?: string | undefined;
  paymentMethodId?: string | undefined;
  paymentMethodName?: string | undefined;
  groupEmployeeId?: string | undefined;
  groupEmployeeName?: string | undefined;
  accountId?: string | undefined;
  accountName?: string | undefined;
  priceListId?: string | undefined;
  priceListName?: string | undefined;
  approveBy?: string | undefined;
  approveByName?: string | undefined;
  approveComment?: string | undefined;
  createdByName?: string | undefined;
  updatedByName?: string | undefined;
  createdBy?: string | undefined;
  createdDate?: Date | undefined;
  updatedBy?: string | undefined;
  updatedDate?: Date | undefined;
  isAuto: number;
  moduleCode?: string | undefined;
  details: IFDataPurchaseOrderDetail[];
  ListServiceAdd?: IFDataPurchaseOrderServiceAdd[];
  ListDeleteDetail?: IFDataDelete[];
  ListDeleteServiceAdd?: IFDataDelete[];
  ListOrderInvoice?: IFDataPOInvoice[]
  listPurchaseCost: IPurchaseCost[]
  listExpectedDelivery: IExpectedDelivery[]
  listPaymentPlan: IPaymentPlan[]
  listReceiptGoods: IReceiptGoods[]
  proposedAmount?: number | undefined;
  dateFilter?:any[]
  typeReference?:number
  discountPercent?:number
  discountType?: number
  exchangeRate: number
  calculation?: string | undefined;
  discountValue: number
  distributionType: number
  amount: number
  amountDiscount: number //Tổng tiền Chiết khấu
  amountNoTax: number //Tổng tiền đơn chưa thuế
  amountTax: number //Tổng tiền thuế
  amountTotal: number //Tổng tiền gồm thuế
  amountPayment?: number //Tổng tiền đề nghị thanh toán
  totalAmount: number //Tổng tiền gồm thuế
  amountPaid: number //đã thanh toán
  discountPurchaseAmount: number // giảm giá hàng mua
  amountReturn: number // trả lại hàng mua
  amountRefund: number //hoàn tiền
  amountRemaing: number // còn lại
  files?: IFileResponse[]
  vendorAddressId?: string
  vendorAddress?: string
  purchaseEmployeeId?: string
  purchaseEmployeeCode?: string
  purchaseEmployeeName?: string
  purchaseEmployeeImage?: string
  groupEmployeeCode?: string
  purchaseTermsName?: string
  purchaseTermsContent?: string
  purchaseContent?: string
  purchaseContentName?: string
  purchaseContent_Mua_SX_bu?: string
  currentProcess?: string
  deliveryCondition?: string
  employeeContactId?: string
  employeeContactCode?: string
  employeeContactName?: string
  invoiceNumber?: string
  invoiceDate?: Date
  deliveryDate?: Date
  refDocument?: IFDataRefDocument[]
  remainingAmount?: number
  paidAmount?: number
  purchaseDiscount?: number
  returnAmount?: number
  refundAmount?: number
  purchaseForm?: number
  typeWorkflow?: number
  importWarehouseForm?: number
  hasInvoice?: boolean
  objectDeclareTax?: string
  objectDeclareTaxName?: string
  debtDay?: number
  isTransferProcess?: boolean
  hasWorkflow?: boolean
  boolField1?: boolean //cho biết Lấy từ tab Chi phí mua hàng (Chức năng Phân bổ chi phí mua hàng)
  intField1?: number //Trạng thái kiểm tra. 0-Chưa, 1-Đang, 2-Hoàn thành
  intField2?: number // Trạng thái yêu cầu sản xuất
  intField4?: number // 0: Chưa YCKT/ĐNNK, 1: Đã YCKT/ĐNNK
  decimalField10?: number // TỔng chi phí mua hàng
  textField1?: string // Loại phân bổ chi phí
  textField2?: string // Ghi chú trả lại lần này
  textField3?: string // Lịch sử ghi chú trả lại
  optionSaleOrderProduct?: any[]
  typeSubmit?: 'continue' | undefined
  taxId?: string
  tax?: string
  taxRate?: number
  isChangeTax?: boolean
}

export interface IFResponseListPurchaseOrderApi {
  items: IFDataPurchaseOrder[];
  total: number;
  pageSize: number;
  pageIndex: number;
  status: boolean;
  detailErrors: any;
}
export interface IFDataDelete {
  id?: string;
}
export interface IGetItemRq {
  id: string;
  screen?: string;
  cultureName?: string
}
export interface IFHistoryRequest {
  Id: string;
  Pagesize: number;
  Status: number;
  VendorId?: string
  CurrencyCode?: string
}
export interface IProgressPurchasePaging extends IFopPagingRequest {
  PurchaseTypeId?: string;
  StartExpectedDate?: Date;
  EndExpectedDate?: Date;
  StartPurchaseDate?: Date;
  EndPurchaseDate?: Date;
}

export interface IPurchaseProductPaging extends IFopPagingRequest {
  PurchaseOrderId?: string;
  ContractId?: string;
  WarehouseId?: string;
  VendorId?: string;
  CurrencyId?: string;
  StartDate?: Date;
  EndDate?: Date;
  IsReturned?: boolean
  IsImported?: boolean
  Type?:string
}

export interface IPurchaseOrderPaging extends IFopPagingRequest {
  IsCombobox?: boolean
}
export interface IFGetPrice {
  $jsonInput?: string
  type?: number
  date?: Date
  currencyCode?: string
  productCode?: string
  unitCode?: string
  quantity?: number
}

interface IHeaderColumn {
  text: string;
  field: string;
}
export interface IProgressPurchaseExportRequest
  extends IProgressPurchasePaging {
  PurchaseTypeId?: string;
  StartExpectedDate?: Date;
  EndExpectedDate?: Date;
  StartPurchaseDate?: Date;
  EndPurchaseDate?: Date;
  Header: IHeaderColumn[];
}

export interface IPurchaseOptionRq {
  VendorCode?: string
  VendorId?:string
  OrganizationId?:string
  PurchaseTypeId?:string
  PurchaseDate?:Date
  StartDate?:Date
  EndDate?:Date
  Code?:string
  Currency?:string
  Keyword?:string
  Status?:number
  RequestPaymentStatus?:number
  PaymentStatus?:number
  ReceiptStatus?:number
  PageSize?:number
  TypeScreen?:string
  PurchaseForm?:number
  TypeCheck?:number
  TypeRequest?:string
  ObjectDeclareTax?:string
}

export interface IFUpdateCancelOrder {
    id?: string,
    type?: number
    status?: number
    statusCancel?: number
    isStatusCancel?: number
    reason?: string
    contentCancel?: string
    commentCancel?: string
    userIdCancel?: string
    userNameCancel?: string
    departmentIdCancel?: string
    departmentNameCancel?: string
}