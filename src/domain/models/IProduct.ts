import { IFPagingQueryFilterApi } from "./IPaging"

export interface IFDataProduct {
    id: string,
    name: string,
    supplierProductCode?:string,
    supplierProductName?:string,
    value?: string,
    label?: string,
    key?: string,
    individually?: string,
    codeStep?: string,
    sku?: string,
    taxCategoryId?: string,
    price: number | undefined,
    stockQuantity: number | undefined,
    productType?: number | undefined
    status?: number | undefined,
    orderMinimumQuantity?: number,
    code: string
    image?: string
    origin?: string
    unitType?: string
    unitCode?: string
    unitName?: string
    specificationCode?: string
    productSpeciesKindId?: string
    productSpeciesKindName?: string
    typeOfGoodId?: string
    typeOfGoodName?: string
    weight?: string
    height?: string
    length?: string
    width?: string
    note?: string
    weightStep?: string
    weightDc?: string
    weightCoil?: string
    weightText?: string
    lengthText?: string
    widthText?: string
    heightText?: string
    daysInStorage?: string
    packages?: string
    size?: string
    warehouseId?: string
    isSpec?: boolean
    productBrandId?: string | undefined,
    originId?: string | undefined,
    originName?: string | undefined,
    manufacturer?: string
    manufacturerCode?: string
    manufacturerName?: string
    listProductUnit?: any[]
    listProductSubject?: any[]
}

export interface IFModelProduct extends IFDataProduct {
    parentGroupedProductId?: number | undefined,
    forBuy?: boolean | undefined,
    forSale?: boolean | undefined,
    forProduction?: boolean | undefined,
    condition: number | undefined,
    shortDescription?: string,
    fullDescription?: string,
    adminComment?: string,
    manufacturerPartNumber?: string,
    gtin?: string,
    isShipEnabled: boolean | undefined,
    isFreeShipping: boolean | undefined,
    additionalShippingCharge: number | undefined,
    isTaxExempt: boolean | undefined,
    isEsd: boolean | undefined,
    taxCategoryId?: string,
    manageInventoryMethodId: number | undefined,
    orderMinimumQuantity: number | undefined,
    orderMaximumQuantity: number | undefined,
    quantityStep: number | undefined,
    quantiyControlType: number | undefined,
    currency: string,
    productCost: number | undefined,
    hasTierPrices: boolean | undefined,
    availableStartDateTimeUtc?: Date | undefined,
    availableEndDateTimeUtc?: Date | undefined,
    deleted: boolean | undefined,
    createdOnUtc: Date | undefined,
    updatedOnUtc: Date | undefined,
    deliveryTimeId?: string,
    unitId?: string,
    productTag?: string[],
    customsTariffNumber?: string,
    countryOfOriginId?: string,
    basePriceEnabled: boolean | undefined,
    basePriceMeasureUnit?: string,
    basePriceAmount?: number | undefined,
    basePriceBaseAmount?: number | undefined,
    bundleTitleText?: string | undefined,
    bundlePerItemShipping: boolean | undefined,
    bundlePerItemPricing: boolean | undefined,
    bundlePerItemShoppingCart: boolean,
    originId?: string,
    brandId?: string,
    createdBy: string,
    updatedBy: string
}

export interface IFResponseListProductApi {
    items: IFDataProduct[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}
export interface IFPagingProductApi {
    PageNumber: number,
    PageSize: number,
    Keyword?: string,
    Filter?: string,
    Order?: string,
    ListCode?: string
}
export interface IFInventoryProductApi {
    $listProduct: string | undefined,
}
export interface IFInventoryWarehouseProductApi {
    productId: string | undefined,
}
export interface IFResponseInventory {
    id: string,
    code: string, 
    stockQuantity?: number,
    plannedQuantity?: number,
    reservedQuantity?: number
}
export interface IFOptionProductApi {
    $status?: number | undefined,
    $brandId?: string | undefined,
    $originId?: string | undefined,
    $taxCategoryId?: string | undefined,
    $productType?: number | undefined,
    $unitId?: string | undefined,
}


export interface IFPagingProductAttributeMappingApi {
    $skip?: number | undefined
    $top?: number | undefined
    $keyword?: string
    $productId?: string
    $productAttribute?: string
}

export interface IFPagingProductCategoryMappingApi {
    $skip?: number | undefined
    $top?: number | undefined
    $keyword?: string
    $categoryId?: string
    $productId?: string
}

export interface IFPagingProductInventoryApi {
    $skip?: number | undefined
    $top?: number | undefined
    $keyword?: string
    $productId?: string
    $warehouseId?: string
}

export interface IFPagingProductManufacturerMappingApi {
    $skip?: number | undefined
    $top?: number | undefined
    $keyword?: string
    $productId?: string
    $manufacturerId?: string
}

export interface IFPagingProductMediaApi {
    $skip?: number | undefined,
    $top?: number | undefined,
    $keyword?: string,
    $productId?: string
}

export interface IFPagingTierPriceApi {
    $skip?: number | undefined
    $top?: number | undefined
    $keyword?: string| undefined
    $productId?: string| undefined
    $startDate?: Date| undefined
    $endDate?: string| undefined
    $storeId?: string| undefined
}

export interface IFPagingProductSpecificationAttributeMappingApi {
    $skip?: number | undefined
    $top?: number | undefined
    $keyword?: string
    $productId?: string
    $specificationAttributeOptionId?: string
}

export interface IFPagingProductVariantAttributeCombinationApi {
    $skip?: number | undefined
    $top?: number | undefined
    $keyword?: string | undefined
    $productId?: string | undefined
    $deliveryTimeId?: string | undefined
    $quantityUnitId?: string | undefined
}

export interface IFPagingProductVariantAttributeValueApi {
    $skip?: number | undefined
    $top?: number | undefined
    $keyword?: string
    $productVariantAttributeId?: string
}

export interface IFPagingProductServiceAddApi {
    $skip?: number | undefined
    $top?: number | undefined
    $keyword?: string| undefined
    $productId?: string| undefined
    $serviceAddId?: string| undefined
    $startDate?: Date| undefined
    $endDate?: string| undefined
}

export interface IFPagingProductPackageApi {
    $skip?: number | undefined
    $top?: number | undefined
    $keyword?: string| undefined
    $productId?: string| undefined
}

export interface IFPagingRelatedProductApi {
    $skip?: number | undefined
    $top?: number | undefined
    $keyword?: string| undefined
    $productId1?: string| undefined
    $productId2?: string| undefined
}

export interface IFListBoxProductTypeApi {
    $status?: number | undefined
    $keyword?: string | undefined
}

export interface IFPagingProductSubjectApi extends IFPagingQueryFilterApi{
    $customerId?: string
    $supplierProductCode?: string
    $productCode?: string
    $type?:number
}