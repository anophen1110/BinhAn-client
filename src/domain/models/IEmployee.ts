import { IFileResponse } from "./IFileResponse"
import { IFopPagingRequest } from "./IModel"
import { IFDataVendorAddress } from "./IVendorAddress"
import { IFDataVendorBank } from "./IVendorBank"
import { IFDataVendorContact } from "./IVendorContact"

export interface IEmployeePagingRequest extends IFopPagingRequest {
    GroupId?: string
}
export interface IFOptionApi {
    $status?: number | undefined
    $realm?: string | undefined
    $groupId?: string | undefined
}
export interface IEmployeeImportExcel {
    step?: number
    file?: any,
    sheetId?: string,
    headerRow?: number,
    code?: number,
    name?: number,
    attendanceCode?: number,
    accountEmail?: number,
    departmentCode?: number,
    positionCode?: number,
    rankCode?: number,
    dateOfBirth?: number,
    nationalityCode?: number,
    placeOfResidence?: number,
    identification?: number,
    apprenticeshipDay?: number,
    probationaryDay?: number,
    officialDate?: number,
    status?: number,
    managerCode?: number,
    indirectManagementCode?: number,
    workplace?: number,
    isJoinUnion?: number,
    gender?: number,
    religionCode?: number,
    ethnicCode?: number,
    placeOfTemporary?: number,
    placeOfOrigin?: number,
    marriageCode?: number,
    personalTaxCode?: number,
    dateOfIssuanceId?: number,
    placeOfIssuanceId?: number,
    passport?: number,
    passportDate?: number,
    passportIssuer?: number,
    workPhone?: number,
    personalPhone?: number,
    workEmail?: number,
    personalEmail?: number,
    organizationId: string,
    organizationName: string
}

export interface IFDataEmployee {
    isAuto?: boolean
    moduleCode: string
    id?: string | undefined
    isVendor: boolean
    code?: string | undefined
    accountId?: string | undefined
    accountName?: string | undefined
    email?: string | undefined
    name?: string | undefined
    image?: string
    phone?: string
    country?: string
    province?: string
    district?: string
    ward?: string
    address?: string
    taxCode?: string
    gender?: number
    year?: number
    month?: number
    day?: number
    description?: string | undefined
    status?: number | undefined
    listAddress: IFDataVendorAddress[]
    listContact: IFDataVendorContact[]
    listBank: IFDataVendorBank[]
}
export interface IFResponseListEmployeeApi {
    items: IFDataEmployee[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}
export interface IFPagingPostEmployeeApi extends IFopPagingRequest {
    ByMealShifts?: boolean
}
export interface IListEmployeeApi {
    departmentId?: string,
    positionId?: string
}
export interface IEmployeeListBoxApi {
    $organizationId?: string
    $departmentId?: string
    $positions?: string
    $positionId?: string
    $keyword? :any
    $differentStatus? :number
    $status? :number
    $date? :Date
}
export interface IListBoxIdApi {
    username?: string
    email? :string
}

export interface IEmployeeBank {
    id?: string
    employeeId?: string
    bankId?: string
    shortName?: string
    code?: string
    name?: string
    bankBranch: string
    accountName: string
    accountNumber: string
    isDefault: boolean
    status: number
}
export interface IEmployee {
    id: string
    organizationId: string
    organizationName: string
    name: string
    code: string
    attendanceCode: string
    userId?: string
    userName: string
    image: string
    workplace: string
    departmentId: string | undefined
    departmentName: string
    positionId: string | undefined
    typeOfContract: string | undefined
    indirectManagementId: string | undefined
    positionName: string
    managerId?: string
    managerName: string
    onboardingDate?: Date
    endProbationDate?: Date
    endWorkDate?: Date
    rankId?: string
    rankName: string
    yearSeniority: number
    monthSeniority: number
    applicantId?: string
    paySalaryMethod?: number
    dateOfBirth?: Date
    nationalityId: string
    nationalityCode?: string
    nationalityName?: string
    passport: string
    identification?: string
    dateOfIssuanceId?: Date
    placeOfIssuanceId: string
    personalTaxCode: string
    placeOfResidence: string
    placeOfTemporary: string
    placeOfOrigin: string
    gender: number
    ethnicId?: string
    ethnicName?: string
    religionId?: string
    religionName?: string
    educationId?: string
    educationName?: string
    qualificationId?: string
    qualificationName?: string
    marriageId?: string
    marriageName?: string
    bankId?: string
    bankName?: string
    bankAccount?: string
    isHaveChild?: number
    workPhone?: string
    workEmail?: string
    personalPhone?: string
    personalEmail?: string
    emergencyName?: string
    emergencyRelationship?: string
    emergencyPhone?: string
    emergencyEmail?: string
    emergencyAddress?: string
    personalGoal?: string
    hobby?: string
    strength?: string
    weakness?: string
    passportDate?: Date
    passportIssuer?: string
    expiredPassport?: Date
    expiredIssuanceId?: Date
    trainingLevel?: number
    graduationYear?: number
    trainingPlaces?: string
    facultyOfTraining?: string
    apprenticeshipDay?: Date,
    probationaryDay?: Date,
    officialDate?: Date,
    relationship?: string
    resignDay?: Date,
    isJoinUnion: number
    status: number
    note?: string
    otherInformation: string
    isAuto: boolean
    files?: IFileResponse[]
    ListBanks?: IEmployeeBank[]
    mealShiftId?: string
    mealShiftName?: string
    mealShifts?:any
    workingShifts?: any
  }
  
export interface IFOptionOrganizationApi {
    value: string,
    key: string,
    label: string,
    expanded: boolean,
    sortOrder: number,
    parentId: string,
    children: any
} 
export interface IFOptionDepartmentApi {
    value: string,
    label: string,
    expanded: boolean,
    sortOrder: number,
    parentId: string,
    children: any
} 
export interface IFOptionEmployeeApi {
    value: string,
    label: string
} 
