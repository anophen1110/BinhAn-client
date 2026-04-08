import { IFopPagingRequest } from "./IModel"

export interface IFDataVendorBank{
  id?: string
  vendorId?: string
  bankId?: string
  bankCode?: string
  bankName?: string
  bankShortName?: string
  bankBranch?: string
  accountName?: string
  accountNumber?: string
  isDefault: boolean
  status?: number
  sortOrder?: number
}

export interface IProgressReturnOrderPaging extends IFopPagingRequest {
  PurchaseTypeId?: string;
  StartExpectedDate?: Date;
  EndExpectedDate?: Date;
  StartPurchaseDate?: Date;
  EndPurchaseDate?: Date;
}
interface IHeaderColumn {
  text: string;
  field: string;
}
export interface IProgressReturnOrrderExportRequest
  extends IProgressReturnOrderPaging {
  PurchaseTypeId?: string;
  StartExpectedDate?: Date;
  EndExpectedDate?: Date;
  StartPurchaseDate?: Date;
  EndPurchaseDate?: Date;
  Header: IHeaderColumn[];
}
