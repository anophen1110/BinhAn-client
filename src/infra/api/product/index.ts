import requester from '../requester'
import { 
  PRODUCT,
  PRODUCTATTRIBUTEMAPPING, 
  PRODUCTCATEGORYMAPPING, 
  PRODUCTINVENTORY,
  PRODUCTMANUFACTURERMAPPING,
  PRODUCTMEDIA, 
  PRODUCTPACKAGE, 
  PRODUCTSERVICEADD, 
  PRODUCTSPECIFICATIONATTRIBUTEMAPPING, 
  PRODUCTTYPE, 
  PRODUCTVARIANTATTRIBUTECOMBINATION, 
  PRODUCTVARIANTATTRIBUTEVALUE, 
  RELATEDPRODUCT, 
  TIERPRICE 
} from '@src/domain/constants'
import { AxiosRequestConfig } from 'axios'
import { getToken } from '../auth'
import {
  IFPagingProductApi, 
  IFInventoryProductApi, 
  IFInventoryWarehouseProductApi,
  IFPagingProductAttributeMappingApi,
  IFPagingProductCategoryMappingApi,
  IFPagingProductInventoryApi,
  IFPagingProductManufacturerMappingApi,
  IFPagingProductMediaApi,
  IFPagingTierPriceApi,
  IFPagingProductSpecificationAttributeMappingApi,
  IFPagingProductVariantAttributeCombinationApi,
  IFPagingProductVariantAttributeValueApi,
  IFPagingProductServiceAddApi,
  IFPagingProductPackageApi,
  IFPagingRelatedProductApi,
  IFListBoxProductTypeApi,
  IFPagingProductSubjectApi
} from '@src/domain/models/IProduct'

const config:AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
}

const productApi = {
  getPagingProductApi: (params: IFPagingProductApi) => requester.get(PRODUCT.URL_API.GET_PAGING_PRODUCT_API, params, config),
  getProductByIdApi: (id: string) => requester.get(`${PRODUCT.URL_API.GET_BY_ID_API}/${id}`, {}, config),
  getProductInventoryApi: (params: IFInventoryWarehouseProductApi) => requester.get(`${PRODUCT.URL_API.GET_INVENTORY_PRODUCT_API}/${params.productId}`, {}, config),
  getInventoryByListIdApi: (params: IFInventoryProductApi) => requester.get(PRODUCT.URL_API.GET_INVENTORY_BY_LIST_ID, params, config),
  getInventoryDetailByListIdApi: (params: IFInventoryProductApi) => requester.get(PRODUCT.URL_API.GET_INVENTORY_DETAIL_BY_LIST_ID, params, config),
  getInventoryByIdApi: (id: string) => requester.get(`${PRODUCT.URL_API.GET_INVENTORY_BY_ID}/${id}`, {}, config),
  getPagingCompareProductApi: (params: IFPagingProductApi) => requester.post(PRODUCT.URL_API.GET_PAGING_COMPARE_PRODUCT_API, params, config),
  getInventoryByWarehouseApi: (id: string) => requester.get(`${PRODUCT.URL_API.GET_INVENTORY_BY_WAREHOUSE_PRODUCT_API}/${id}`, {}, config),
  getPagingSubjectApi: (params: IFPagingProductSubjectApi) => requester.get(PRODUCT.URL_API.GET_PAGING_SUBJECT_API, params, config)
  // addRoleApi: (params: IFDataRoleApi) => requester.post(URL_API.ADD_ROLE_API, params, config),
  // editRoleApi: (params: IFDataRoleApi) => requester.put(URL_API.EDIT_ROLE_API, params, config),
  // deleteRoleApi: (params: IFDeleteApi) => requester.delete(URL_API.DELETE_ROLE_API, params, config)
}


const productVariantAttributeCombinationApi = {
  getPagingApi: (params: IFPagingProductVariantAttributeCombinationApi) => requester.get(PRODUCTVARIANTATTRIBUTECOMBINATION.URL_API.GET_PAGING, params, config)
}

const productVariantAttributeValueApi = {
  getPagingApi: (params: IFPagingProductVariantAttributeValueApi) => requester.get(PRODUCTVARIANTATTRIBUTEVALUE.URL_API.GET_PAGING, params, config)
}

const productAttributeMappingApi = {
  getPagingApi: (params: IFPagingProductAttributeMappingApi) => requester.get(PRODUCTATTRIBUTEMAPPING.URL_API.GET_PAGING, params, config)
}
const productSpecificationAttributeAttributeMappingApi = {
  getPagingApi: (params: IFPagingProductSpecificationAttributeMappingApi) => requester.get(PRODUCTSPECIFICATIONATTRIBUTEMAPPING.URL_API.GET_PAGING, params, config)
}

const productCategoryMappingApi = {
  getPagingApi: (params: IFPagingProductCategoryMappingApi) => requester.get(PRODUCTCATEGORYMAPPING.URL_API.GET_PAGING, params, config)
}

const productInventoryApi = {
  getPagingApi: (params: IFPagingProductInventoryApi) => requester.get(PRODUCTINVENTORY.URL_API.GET_PAGING, params, config)
}

const productManufacturerMappingApi = {
  getPagingApi: (params: IFPagingProductManufacturerMappingApi) => requester.get(PRODUCTMANUFACTURERMAPPING.URL_API.GET_PAGING, params, config)
}

const productMediaApi = {
  getPagingApi: (params: IFPagingProductMediaApi) => requester.get(PRODUCTMEDIA.URL_API.GET_PAGING, params, config)
}

const tierPriceApi = {
  getPagingApi: (params: IFPagingTierPriceApi) => requester.get(TIERPRICE.URL_API.GET_PAGING, params, config)
}

const productServiceAddApi = {
  getPagingApi: (params: IFPagingProductServiceAddApi) => requester.get(PRODUCTSERVICEADD.URL_API.GET_PAGING, params, config)
}

const productPackageApi = {
  getPagingApi: (params: IFPagingProductPackageApi) => requester.get(PRODUCTPACKAGE.URL_API.GET_PAGING, params, config)
}

const relatedProductApi = {
  getPagingApi: (params: IFPagingRelatedProductApi) => requester.get(RELATEDPRODUCT.URL_API.GET_PAGING, params, config)
}

const productTypeApi = {
  getListBoxApi: (params: IFListBoxProductTypeApi) => requester.get(PRODUCTTYPE.URL_API.GET_LISTBOX_API, params, config)
}

export default { 
  productApi,
  productSpecificationAttributeAttributeMappingApi,
  productVariantAttributeCombinationApi,
  productAttributeMappingApi,
  productCategoryMappingApi,
  productInventoryApi,
  productManufacturerMappingApi,
  productMediaApi,
  productVariantAttributeValueApi,
  tierPriceApi,
  productPackageApi,
  relatedProductApi,
  productServiceAddApi,
  productTypeApi
}
