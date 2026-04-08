import { IFDataVendorAddress } from "./IVendorAddress"
import { IFDataVendorContact } from "./IVendorContact"

export interface IFDataVendor {
    id?: string | undefined,
    type?: number | undefined,
    typeName?: string,
    isCustomer?: boolean | undefined,
    image?: string,
    code?: string,
    name?: string,
    phone?: string | undefined,
    email?: string | undefined|null,
    fax?:  string | null | undefined,
    country?: string | undefined,
    province?: string | undefined,
    district?: string | undefined,
    ward?: string | undefined,
    address?: string | undefined,
    zipCode?: string | undefined,
    website?: string | undefined,
    taxCode?:  string | null | undefined,
    businessSector?: string | undefined,
    companySize?: string | undefined,
    captital?: number | undefined,
    establishedDate?: Date | undefined,
    tags?: any | undefined,
    status?: number | undefined,
    statusName?: string,
    groupVendorId?: string | undefined,
    groupVendorName?: string | undefined,
    groupEmployeeId?: string | undefined,
    groupEmployeeName?: string | undefined,
    note?: string | undefined,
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
    ListAddress?: IFDataVendorAddress[],
    listContact?: IFDataVendorContact[],
    ListDeleteAddress?: IFDataDelete[],
    ListDeleteContactInfo?: IFDataDelete[],
    isAuto?: number | undefined,
    moduleCode?: string | undefined,
    isChangeAvatar?: boolean,

}
export interface IFResponseListVendorApi {
    items: IFDataVendor[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}
export interface IFDataDelete {
    id?: string
}
export interface IFPagingApi {
    skip?: number | undefined,
    top?: number | undefined,
    keyword?: string | undefined,
    listFilter?: any
}
