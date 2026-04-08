import { IFileResponse } from "./IFileResponse"
import { IFListBoxApi } from "./IModel"
import { IFDataObjectAddress } from "./IObjectAddress"
import { IFDataObjectBank } from "./IObjectBank"
import { IFDataObjectContact, IFDataObjectWorkProcess } from "./IObjectContact"
import { IFPagingApiParams } from "./IPaging"

export interface IFDataObject {
    id?: string
    organizationId?: string | undefined,
    type?: number | undefined,
    scope?: number | undefined,
    isVendor?: boolean | undefined,
    isCustomer?: boolean | undefined,
    isEmployee?: boolean | undefined,
    isSubcontractor?: boolean
    jobTitleId?: string | undefined,
    jobTitleCode?: string | undefined,
    jobTitleName?: string | undefined,
    paymentTermContent?: string | undefined,
    accountId?: string | undefined,
    accountName?: string | undefined,  
    image?: string,
    code?: string,
    name?: string,
    bonusName?: string | undefined,
    phone?: string | undefined,
    email?: string | undefined,
    fax?:  string | null | undefined,
    country?: string | undefined,
    province?: string | undefined,
    district?: string | undefined,
    ward?: string | undefined,
    address?: string | undefined,
    zipCode?: string | undefined,
    website?: string | undefined,
    taxCode?:  string | null | undefined,
    businessSector?:any // lĩnh vực KD 
    buyingPotential?:any // lĩnh vực KD 
    companySize?: string | undefined,
    companySizeArr?: any[],
    captital?: number | undefined,
    establishedDate?: Date | undefined,
    deliveryDate?: Date | undefined,
    tags?: any | undefined,
    status?: number | undefined,
    groupVendorId?: string | undefined,
    groupVendorName?: string | undefined,
    customerAreaName?: string | undefined,
    groupEmployeeId?: string | undefined,
    groupEmployeeName?: string | undefined,
    groupEmployee?: string | undefined,
    note?: string | undefined,
    description?: string | undefined,
    gender?: number | undefined | null,
    year?: number | undefined,
    month?: number | undefined,
    day?: number | undefined,
    idNumber?: string | undefined,
    dateOfIssuanceId?: Date | undefined,
    birthday?: Date | undefined,
    placeOfIssuanceId?: string | undefined,
    employeeSize?: number | undefined,
    debt?: number | undefined,
    debtLimit?: number | undefined,
    currencyCode?: string | undefined,
    currencyName?: string | undefined,
    paymentTermId?: string | undefined,
    paymentTermName?: string | undefined,
    createdBy?: string | undefined,
    createdByName?: string | undefined,
    createdDate?: Date | undefined,
    updatedBy?: string | undefined,
    updatedByName?: string | undefined,
    updatedDate?: Date | undefined,
    listAddress: IFDataObjectAddress[],
    listContact: IFDataObjectContact[],
    listBank: IFDataObjectBank[],
    listWorkProcess: IFDataObjectWorkProcess[],
    isAuto?: boolean | undefined,
    moduleCode?: string | undefined,
    isChangeAvatar?: boolean,
    shortName?: string
    accountNumberRevenue?: string
    oldCustomerCode?: string
    purchaseEmployeeId?: string
    purchaseEmployeeCode?: string
    purchaseEmployeeName?: string
    file?: IFileResponse[]
    fileString?: string
    typeSubmit?: number
}
export interface IFResponseListObjectApi {
    items: IFDataObject[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}
export interface IFDataDelete {
    id?: string
}

export interface IFObjectPagingApi extends IFPagingApiParams {
    GroupId?: string
}

export interface IFListBoxObjectApi extends IFListBoxApi {
  $status?: number
  $type?: number
  $isEmployee?: boolean
  $isCustomer?: boolean
  $isVendor?: boolean
  $includeAddress?: boolean
  $includeBank?: boolean
  $includeContact?: boolean
  $organizationId?: string
  organizationId?: string
  $departmentId?: string
  $keyword?: string
}