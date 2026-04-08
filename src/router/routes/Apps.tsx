// ** React Imports
// import { lazy } from 'react'

// import { Navigate } from 'react-router-dom'
import * as IFRoutes from '../../domain/models/IRouteObject'
import {lazy} from "react"

const PaymentInvoicePage = lazy(() => import('../../views/payment-invoice'))
const EditRequestPage = lazy(() => import('../../views/edit-request'))
const WarehouseImportPage = lazy(() => import('../../views/import-warehouse'))
const PurchaseOrderPage = lazy(() => import('../../views/purchase-order'))
const VendorReturnPage = lazy(() => import('../../views/return-order'))
const InboundShipmentPage = lazy(() => import('../../views/inbound-shipment'))
const PurchaseContractPage = lazy(() => import('../../views/purchase-contract'))
const PurchaseRequestPage = lazy(() => import('../../views/purchase-request'))
const PurchaserecommendPage = lazy(() => import('../../views/purchase-recommend'))
const RequestAQuotePage = lazy(() => import('../../views/request-a-quote'))
const PurchaseItemPage = lazy(() => import('../../views/purchase-item'))
const PurchasedetailcommercePage = lazy(() => import('../../views/purchasedetail-commerce'))
const PurchaseDetailProductionPage = lazy(() => import('../../views/purchase-detail-production'))
const PurchaseTrackPage = lazy(() => import('../../views/purchase-track'))
const RequestInspectionPage = lazy(() => import('../../views/request-inspection'))
const CheckProgressPage = lazy(() => import('../../views/check-progress'))
const PurchaseOrderHistoryPage = lazy(() => import('../../views/purchase-order-history'))
const PriceListPage = lazy(() => import('../../views/catalog/price-list'))
const PaymentWaitingPage = lazy(() => import('../../views/payment-waiting'))
const ImportWarehousePaymentPage = lazy(() => import('../../views/import-warehouse-payment'))
const AdvanceReimbursementPage = lazy(() => import('../../views/advance-reimbursement'))
const PurchaseRequestCancelPage = lazy(() => import('../../views/purchase-request-cancel'))
const PurchaseOrderCancelPage = lazy(() => import('../../views/purchase-order-cancel'))
const PaymentRequestTaxPage = lazy(() => import('../../views/payment-request-tax'))
const PaymentRequestPurchasePage = lazy(() => import('../../views/payment-request-purchase'))
const PaymentRequestPage = lazy(() => import('../../views/payment-request'))
const AdvanceRequestPage = lazy(() => import('../../views/advance-request'))
const ErrorTicketPage = lazy(() => import('../../views/error-ticket'))
const ReportPage = lazy(() => import('../../views/report'))
const PurchaseDiscountPage = lazy(() => import('../../views/purchase-discount'))
const ProcessPage = lazy(() => import('../../views/process'))
const TargetSetupPage = lazy(() => import('../../views/supplier-evaluate/target-setup'))
const SupplierReviewsPage = lazy(() => import('../../views/supplier-evaluate/supplier-reviews'))
const CriteriaGroupPage = lazy(() => import('../../views/supplier-evaluate/criteria-group'))
//const SupplierReviewsPage = lazy(() => import('../../views/supplier-evaluate/'))

const AppRoutes:IFRoutes.RouteObject[] = [
  {
    path: '/report',
    element: <ReportPage />
  },
  {
    path: '/payment-invoice',
    element: <PaymentInvoicePage />
  },
  {
    path: '/request-a-quote',
    element: <RequestAQuotePage />
  },
  {
    path: '/advance-request',
    element: <AdvanceRequestPage />
  },
  {
    path: '/edit-request',
    element: <EditRequestPage />
  },
  {
    path: '/import-warehouse',
    element: <WarehouseImportPage />
  },
  {
    path: '/purchase-item',
    element: <PurchaseItemPage />
  },
  {
    path: '/purchasedetail-commerce',
    element: <PurchasedetailcommercePage />
  },
  {
    path: '/purchase-detail-production',
    element: <PurchaseDetailProductionPage />
  },
  {
    path: '/purchase-track',
    element: <PurchaseTrackPage />
  },
  {
    path: '/request-inspection',
    element: <RequestInspectionPage />
  },
  {
    path: '/check-progress',
    element: <CheckProgressPage />
  },
  {
    path: '/purchase-order-history',
    element: <PurchaseOrderHistoryPage />
  },
  {
    path: '/payment-waiting',
    element: <PaymentWaitingPage />
  },
  {
    path: '/import-warehouse-payment',
    element: <ImportWarehousePaymentPage />
  },
  {
    path: '/advance-reimbursement',
    element: <AdvanceReimbursementPage />
  },
  {
    path: '/purchase-request-cancel',
    element: <PurchaseRequestCancelPage />
  },
  {
    path: '/purchase-order-cancel',
    element: <PurchaseOrderCancelPage />
  },
  {
    path: '/payment-request-tax',
    element: <PaymentRequestTaxPage />
  },
  {
    path: '/payment-request-purchase',
    element: <PaymentRequestPurchasePage />
  },
  {
    path: '/purchase-order',
    element: <PurchaseOrderPage />
  },
  {
    path: '/return-order',
    element: <VendorReturnPage />
  },
  {
    path: '/inbound-shipment',
    element: <InboundShipmentPage />
  },
  {
    path: '/purchase-contract',
    element: <PurchaseContractPage />
  },
  {
    path: '/purchase-request',
    element: <PurchaseRequestPage />
  },
  {
    path: '/error-ticket',
    element: <ErrorTicketPage />
  },
  {
    path: '/purchase-recommend',
    element: <PurchaserecommendPage />
  },
  {
    path: '/price-list',
    element: <PriceListPage />
  },
  {
    path: '/target-setup',
    element: <TargetSetupPage />
  },
  {
    path: '/supplier-reviews',
    element: <SupplierReviewsPage />
  },
  {
    path: '/criteria-group',
    element: <CriteriaGroupPage />
  },
  
  {
    path: '/payment-request',
    element: <PaymentRequestPage />
  },
  {
    path: '/purchase-discount',
    element: <PurchaseDiscountPage />
  },
  {
    path: '/process',
    element: <ProcessPage />
  }
]

export default AppRoutes
