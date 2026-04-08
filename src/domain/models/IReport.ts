import { IFopPagingRequest } from "./IModel"

export interface IReport {
  id?: string
  name?: string
  reportTypeId?: string
  contractTypeId?: string
  contractTypeName?: string
  purchaseTypeId?: string
  purchaseTypeName?: string
  fromDate?: Date
  toDate?: Date
  vendorId?: any
  vendorCode?: any
  vendorName?: any
  employeePurchaseId?: any
  employeePurchaseCode?: any
  employeePurchaseName?: any
  categoryRootId?: any
  categoryRootName?: any
  productId?: any
  productCode?: any
  productName?: any
  status?: number
  loadDate?: Date
  createdBy?: string
  createdDate?: Date
  createdByName?: string
  updatedBy?: string
  updatedDate?: Date
  updatedByName?: string
  vendor?: any[]
  purchaseT?: any[]
  contractT?: any[]
  employeePurchase?: any[]
  categoryRoot?: any[]
  product?: any[]
  currencyCode?: string
  currencyId?: string
}
export interface IParamenterReport{
  fromDate?: Date
  toDate?: Date
  reportTypeId?: string,
  name?: string
}
export interface IFopReportDetailRequest extends IFopPagingRequest{
  CategoryRootId?: string
  ProductCode?: string
  TypeReport?: string
}
export interface IExportHeaderColumn {
  text: string;
  field: string;
}
export interface IExportFooterColumn {
  field: string;
  type: string;
}
export interface IReportDetailExportRequest
  extends IFopReportDetailRequest {
  Header: IExportHeaderColumn[];
  Footer?: IExportFooterColumn[];
  Id: string
}
export interface IUpdateDetailRequest{
  Id: string
  TypeReport: string
}
export interface IReportGetDataStore{
  JData: string 
  NameStoreProcedure: string
}
export interface IReportLoadNow {
  PageSize?: number
  PageNumber?: number
  FromDate?: Date
  ToDate?: Date
  TypeReport: string
  ReportId?: string
  ReportTypeId?: string
  Filter?: string,
  Order?: string,
  Status?: number,
  Type?: number,
  Keyword?: string
  PurchaseType?: string
  Product?: string
  Vendor?: string
  PurchaseEmployee?: string
  Data?: any
  OrganizationId?: string
  Year?: number
  Months?: string
}