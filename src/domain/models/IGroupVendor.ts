
export interface IFDataGroupVendor {
    id: string
    name?: string | undefined,
    code?: string | undefined,
    description?: string | undefined,
    status?: number | undefined,
    organizationId?: string
}
export interface IFResponseListGroupVendorApi {
    items: IFDataGroupVendor[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}

export interface IFPagingApi {
    $skip?: number | undefined,
    $top?: number | undefined,
    $keyword?: string | undefined,
    $status?: number | undefined
}

export interface IGroupVendorImportExcel{
    step: number
    file?: any,
    sheetId?: string,
    warehouseId?: string,
    headerRow?: number,
    code?: number,
    name?: number,
    description?: number,
    color?: number,
    coordinatesX?: number,
    coordinatesY?: number,
    length?: number,
    width?: number,
    height?: number,
    status?: number
    displayOrder?: number
  }
export interface IGroupVendorValidateExcel {
    file?: any,
    sheetId?: string,
    headerColumn?: number,
    code?: string,
    name?: string,
    warehouseId?: string,
    description?: string,
    color?: string,
    coordinatesX?: number,
    coordinatesY?: number,
    length?: number,
    width?: number,
    height?: number,
    status?: number
  }
