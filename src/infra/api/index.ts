import rolesPermissionsApi from './roles-permissions'
import branchApi from './branch'
import groupVendorApi from './groupVendor'
import reasonImportApi from './reason-import'
import portApi from './port'
import importMethodApi from './importMethod'
import incotermApi from './incoterm'
import locationApi from './location'
import bankApi from './bank'
import paymentLCApi from './paymentLC'
import organizationApi from './organization'
import keywordApi from './keyword'
import vendorApi from './vendor'
import priceListApi from './priceList'
import productApi from './product'
import unitApi from './unit'
import warehouseApi from './warehouse'
import currencyApi from './currency'
import purchaseRequestApi from './purchaseRequest'
import requestPurchaseApi from './request-puchase'
import purchaseOrderApi from './purchaseOrder'
import returnOrderApi from './return-order'
import purchaseContractApi from './purchaseContract'
import importWarehouseApi from './importWarehouse'
import religionApi from './religion'
import universityApi from './university'
import professionalApi from './profestional'
import employeeHrmApi from './employee'
import employeeGroupApi from './employee-group'
import fileApi from './file'
import departmentApi from './department'
import editRequestApi from './editRequest'
import purchaseRequestDetailApi from './purchaseRequestDetail'
import menuApi from './menu'
import tenantApi from './tenans'
import mealshitfApi from './mealshitf'
import personaltaxruleApi from './personaltaxrule'
import productUserApi from './product-user'
import codeSyntaxApi from './code-syntax'
import categoryApi from './category'
import groupCategoryApi from './groupCategory'
import purchaseTypeApi from './purchase-type'
import serviceAddApi from './service-add'
import exchangeRateApi from './exchange-rate'
import contractTypeApi from './contractType'
import paymentMethodApi from './paymentMethod'
import contractTermApi from './contractTerm'
import paymentTermApi from './payment-term'
import shippingMethodApi from './shippingMethod'
import deliveryMethodApi from './deliveryMethod'
import categoryRootApi from './categoryRoot'
import vendorAddressApi from './vendorAddress'
import vendorContactApi from './vendorContact'
import paymentRequestApi from './payment-request'
import reasonReturnApi from './reason-return'
import dashboardApi from './dashboard'
import taxCategoryApi from './taxCategory'
import orderInvoiceApi from './orderInvoice'
import vendorBankApi from './vendorBank'
import expectedDeliveryApi from './expectedDelivery'
import advanceRequestApi from './advanceRequest'
import reportApi from './report'
import purchaseDiscount from './purchase-discount'
import paymentInfomationApi from './paymentInfomation'
import importWarehouseReceiptApi from './import-warehouse-receipt'
import groupUnitApi from './group-unit'
import templateApi from './template'
import configApi from './config'
import objectApi from './object'
import objectAddressApi from './objectAddress'
import objectContactApi from './objectContact'
import objectBankApi from './objectBank'
import requestEditCancelApi from './requestEditCancel'
import userApi from './user'
//
import groupUserApi from '@src/views/system/infra/group-user'
import permissionApi from '@src/views/system/infra/permission'
import genericPermissionApi from '@src/views/sy-permission-view/infra/permission'

import systemUserApi from '@src/views/system/infra/user'
import targetSetupApi from './target-setup'
import excelApi from './excel'
import supplierReviewsApi from './supplier-reviews'
import tableConfigsApi from './table_configs'
import criteriaGroupApi from './criteria-group'
import businessindustryApi from './business-industry'
import taxdeclarationobjectApi from './taxdeclarationobject'
import commonApi from './common'
import purchaserecommendApi from './purchaseRecommend'
import requestInspectionApi from './request-inspection'
import advanceReimbursementApi from './advancereimbursement'
import accountLogApi from './account-log'
import wms_Api from './wms'
import notificationUserApi from './notification-user'
import notificationSubscriptionApi from './notification-subscription'
import asnApi from './asn'
import requestQuoteApi from './request-quote'
import defectReportApi from './defect-report'
import generalSettingApi from './generalSetting'
import accWarehouseInApi from './acc_warehouseIn'
import fulfillmentRequestApi from './fulfillment-request'
import areaApi from './area'

const api = {
  ...areaApi,
  ...fulfillmentRequestApi,
  ...accWarehouseInApi,
  ...generalSettingApi,
  ...asnApi,
  ...requestEditCancelApi,
  ...notificationUserApi,
  ...notificationSubscriptionApi,
  ...taxdeclarationobjectApi,
  ...rolesPermissionsApi,
  ...reportApi,
  ...productApi,
  ...branchApi,
  ...universityApi,
  ...religionApi,
  ...professionalApi,
  ...fileApi,
  ...menuApi,
  ...tenantApi,
  ...mealshitfApi,
  ...personaltaxruleApi,
  ...groupVendorApi,
  ...priceListApi,
  ...returnOrderApi,
  ...templateApi,
  ...unitApi,
  ...currencyApi,
  ...deliveryMethodApi,
  ...contractTermApi,
  ...shippingMethodApi,
  ...paymentTermApi,
  ...vendorApi,
  ...organizationApi,
  ...keywordApi,
  ...reasonImportApi,
  ...purchaseOrderApi,
  ...warehouseApi,
  ...portApi,
  ...importMethodApi,
  ...incotermApi,
  ...bankApi,
  ...paymentLCApi,
  ...locationApi,
  ...purchaseContractApi,
  ...purchaseRequestApi,
  ...purchaseRequestDetailApi,
  ...requestInspectionApi,
  ...employeeHrmApi,
  ...employeeGroupApi,
  ...departmentApi,
  ...editRequestApi,
  ...paymentMethodApi,
  ...productUserApi,
  ...codeSyntaxApi,
  ...categoryApi,
  ...groupCategoryApi,
  ...purchaseTypeApi,
  ...serviceAddApi,
  ...exchangeRateApi,
  ...contractTypeApi,
  ...requestPurchaseApi,
  ...categoryRootApi,
  ...importWarehouseApi,
  ...vendorAddressApi,
  ...vendorContactApi,
  ...paymentRequestApi,
  ...taxCategoryApi,
  ...dashboardApi,
  ...orderInvoiceApi,
  ...reasonReturnApi,
  ...permissionApi,
  ...genericPermissionApi,
  ...groupUserApi,
  ...vendorBankApi,
  ...expectedDeliveryApi,
  ...advanceRequestApi,
  ...systemUserApi,
  ...paymentInfomationApi,
  ...purchaseDiscount,
  ...importWarehouseReceiptApi,
  ...groupUnitApi,
  ...targetSetupApi,
  ...excelApi,
  ...templateApi,
  ...supplierReviewsApi,
  ...criteriaGroupApi,
  ...configApi,
  ...objectApi,
  ...objectAddressApi,
  ...objectContactApi,
  ...objectBankApi,
  ...tableConfigsApi,
  ...userApi,
  ...commonApi,
  ...purchaserecommendApi,
  ...businessindustryApi,
  ...advanceReimbursementApi,
  ...accountLogApi,
  ...wms_Api,
  ...requestQuoteApi,
  ...defectReportApi
}

export default api
