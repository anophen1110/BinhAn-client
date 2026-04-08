import { IFopPagingRequest } from "./IModel"
import { IFDataObjectAddress } from "./IObjectAddress"
import { IFDataObjectContact } from "./IObjectContact"

export interface IFDataObjectBank{
  id?: string
  objectId?: string
  vendorId?: string | undefined
  bankId?: string
  bankCode?: string
  name?: string
  bankName?: string
  bankShortName?: string
  bankBranch?: string
  accountName?: string
  accountNumber?: string
  rowId?: string
  default: boolean
  status?: number
  sortOrder?: number
}
export interface IFUpdateObjectBankRequest {
    objectId?: string
    listBank? : IFDataObjectBank[]
} 
export interface IFUpdateObjectAddressRequest {
    objectId?: string
    listAddress? : IFDataObjectAddress[]
}
export interface IFUpdateObjectContactRequest {
    objectId?: string
    listContact? : IFDataObjectContact[]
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
