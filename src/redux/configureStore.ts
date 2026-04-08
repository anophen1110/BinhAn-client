import { configureStore } from '@reduxjs/toolkit'
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'


// ** Reducers Imports
import navbar from './navbar'
import layout from './layout'

import { menuSlice } from '@src/layouts/store'
import { groupVendorSlice } from '@src/views/catalog/group-vendor/store'
import { PriceListSlice } from '@src/views/catalog/price-list/store'
import { PurchaserecommendSlice } from '@src/views/purchase-recommend/store'
import { reasonImportSlice } from '@src/views/catalog/reason-import/store'
import { reasonReturnSlice } from '@src/views/catalog/reason-return/store'
import { importMethodSlice } from '@src/views/catalog/import-method/store'
import { incotermSlice } from '@src/views/catalog/incoterm/store'
import { bankSlice } from '@src/views/catalog/bank/store' 
import { paymentLCSlice } from '@src/views/catalog/payment-lc/store'
import { keywordSlice } from '@src/views/catalog/keyword/store'
import { vendorSlice } from '@src/views/vendor/store'
import { editRequestSlice } from '@src/views/edit-request/store'
import { purchaseRequestSlice } from '@src/views/purchase-request/store'
import { paymentRequestSlice } from '@src/views/payment-request/store'
import { purchaseOrderSlice } from '@src/views/purchase-order/store'
import { purchaseContractSlice } from '@src/views/purchase-contract/store'
import { returnOrderSlice } from '@src/views/return-order/store'
import { purchaseRequestDetailsSlice } from '@src/views/purchase-item/store'
import { productSlice } from './pim/store/product'
import { categoryRootSlice } from './pim/store/categoryRoot'
import { categorySlice } from './pim/store/category'
import { taxCategorySlice } from './pim/store/taxCategory'
import { groupCategorySlice } from './pim/store/groupCategory'
import { unitSlice } from './pim/store/unit'
import { warehouseSlice } from './pim/store/warehouse'
import { departmentSlice } from './hrm/store/department'
import { soSlice } from './so/store'
import { paymentTermSlice } from '@src/views/catalog/terms-payment/store'
import { businessindustrySlice } from '@src/views/catalog/business-industry/store'
import { deliveryMethodSlice } from '@src/views/catalog/delivery-method/store'
import { shippingMethodSlice } from '../views/catalog/shipping-method/store'
import { contractTypeSlice } from '../views/catalog/contract-type/store'
import { contractTermSlice } from '../views/catalog/contract-term/store'
import { paymentMethodSlice } from '../views/catalog/payment-method/store'
import { countrySlice } from '@src/views/catalog/countries/store'
import { districtSlice } from '@src/views/catalog/district/store'
import { stateProvinceSlice } from '@src/views/catalog/state-province/store'
import { wardSlice } from '@src/views/catalog/ward/store'
import { uploadFileSlice } from '../utility/stores/uploadFile'
import { codeSyntaxSlice } from "@src/views/system/codesyntax/store"
import { employeeGroupSlice } from '../views/catalog/po-group/store'
import {purchaseTypeSlice} from '../views/catalog/purchase-type/store'
import {serviceAddSlice} from '../views/catalog/service-add/store'
import { exchangeRateSlice } from '../views/catalog/exchange-rate/store'
import { currencySlice } from '../views/catalog/currency/store'
import { dashboardSlice } from '../views/dashboard/store'
import { advanceRequestSlice } from '../views/advance-request/store'
import { reportSlice } from '@src/views/report/store'
import { purchaseDiscountSlice } from '@src/views/purchase-discount/store'
import { importWarehouseSlice } from './../views/import-warehouse/store'
import { importWarehouseReceiptSlice } from './../views/import-warehouse-receipt/store'
import { objectSlice } from '@src/views/object/store'

//--------------------------------------------------
import {systemGroupUserSlice} from "@src/views/system/view/group-user/store"
import {permissionAdminSlice} from "@src/views/system/view/permission/store"
import {permissionViewSlice} from "@src/views/sy-permission-view/view/permission/store"
import {systemUserSlice} from "@src/views/system/view/system-user/store"
import { targetSetupSlice } from '@src/views/supplier-evaluate/target-setup/store'
import { supplierReviewsSlice } from '@src/views/supplier-evaluate/supplier-reviews/store'
import { criteriaGroupSlice } from '@src/views/supplier-evaluate/criteria-group/store'
import { configSlice } from './po/config/store'
import { workflowSlice } from '@src/views/workflow/store'
import { employeeHrmSlice } from './hrm/store/employee'
import { taxdeclarationobjectSlice } from './hrm/store/taxdeclarationobject'
import { requestInspectionSlice } from '@src/views/request-inspection/store'
import { generalSettingSlice } from './general-setting/store'
import { advanceReimbursementSlice } from '../views/advance-reimbursement/store'
import { AsnSlice } from '../redux/wms/store/asn'
import { fulfillmentRequestSlice } from '../redux/wms/store/fulfillmentRequest'
import { requestQuoteSlice } from '@src/views/request-a-quote/store'
import { defectReportSlice } from '@src/views/error-ticket/store'
export const store = configureStore({
  reducer: {
    navbar,
    layout,
    fulfillmentRequest: fulfillmentRequestSlice.reducer,
    asn: AsnSlice.reducer,
    menu: menuSlice.reducer,
    taxdeclarationobject: taxdeclarationobjectSlice.reducer,
    product: productSlice.reducer,
    contractTerm: contractTermSlice.reducer,
    deliveryMethod: deliveryMethodSlice.reducer,
    shippingMethod: shippingMethodSlice.reducer,
    groupVendor: groupVendorSlice.reducer,
    reasonImport: reasonImportSlice.reducer,
    reasonReturn: reasonReturnSlice.reducer,
    priceList: PriceListSlice.reducer,
    purchaserecommend: PurchaserecommendSlice.reducer,
    importMethod: importMethodSlice.reducer,
    bank: bankSlice.reducer,
    unit: unitSlice.reducer,
    warehouse: warehouseSlice.reducer,
    paymentLC: paymentLCSlice.reducer,
    paymentMethod: paymentMethodSlice.reducer,
    vendor: vendorSlice.reducer,
    purchaseRequest: purchaseRequestSlice.reducer,
    purchaseContract: purchaseContractSlice.reducer,
    keyword: keywordSlice.reducer,
    employeeHrm: employeeHrmSlice.reducer,
    employeeGroup: employeeGroupSlice.reducer,
    department: departmentSlice.reducer,
    editRequest: editRequestSlice.reducer,
    countries: countrySlice.reducer,
    districts: districtSlice.reducer,
    stateProvinces: stateProvinceSlice.reducer,
    ward: wardSlice.reducer,
    uploadFile: uploadFileSlice.reducer,
    purchaseRequestDetail: purchaseRequestDetailsSlice.reducer,
    paymentTerm: paymentTermSlice.reducer,
    businessindustry: businessindustrySlice.reducer,
    purchaseOrder: purchaseOrderSlice.reducer,
    requestInspection: requestInspectionSlice.reducer,
    incoterm: incotermSlice.reducer,
    codeSyntax: codeSyntaxSlice.reducer,
    category: categorySlice.reducer,
    groupCategory: groupCategorySlice.reducer,
    purchaseType: purchaseTypeSlice.reducer,
    serviceAdd: serviceAddSlice.reducer,
    currency: currencySlice.reducer,
    returnOrder: returnOrderSlice.reducer,
    importWarehouse: importWarehouseSlice.reducer,
    importWarehouseReceipt: importWarehouseReceiptSlice.reducer,
    exchangeRate: exchangeRateSlice.reducer,
    so: soSlice.reducer,
    categoryRoot: categoryRootSlice.reducer,
    contractType: contractTypeSlice.reducer,
    taxCategory: taxCategorySlice.reducer,
    dashboard: dashboardSlice.reducer,
    paymentRequest: paymentRequestSlice.reducer,
    systemGroupUser: systemGroupUserSlice.reducer,
    permissionAdmins: permissionAdminSlice.reducer,
    permissionView :permissionViewSlice.reducer,
    advanceRequest: advanceRequestSlice.reducer,
    report: reportSlice.reducer,
    purchaseDiscount: purchaseDiscountSlice.reducer,
    systemUser: systemUserSlice.reducer,
    targetSetup : targetSetupSlice.reducer,
    supplierReviews: supplierReviewsSlice.reducer,
    criteriaGroup: criteriaGroupSlice.reducer,
    object: objectSlice.reducer,
    config: configSlice.reducer,
    workflow:workflowSlice.reducer,
    generalSetting: generalSettingSlice.reducer,
    advanceReimbursement:advanceReimbursementSlice.reducer,
    requestQuote: requestQuoteSlice.reducer,
    defectReport: defectReportSlice.reducer
  },
  middleware: getDefaultMiddleware => {
    return getDefaultMiddleware({
      serializableCheck: false
    })
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector