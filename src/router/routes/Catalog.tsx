import { lazy } from 'react'
import * as IFRoutes from '../../domain/models/IRouteObject'

const Catalogs = lazy(() => import('../../views/catalog'))

const GroupVendorPage = lazy(() => import('../../views/catalog/group-vendor'))
const ReasonImportPage = lazy(() => import('../../views/catalog/reason-import'))
const PortPage = lazy(() => import('../../views/catalog/port'))
const ImportMethodPage = lazy(() => import('../../views/catalog/import-method'))
const IncotermPage = lazy(() => import('../../views/catalog/incoterm'))
const BankPage = lazy(() => import('../../views/catalog/bank'))
const PaymentLCPage = lazy(() => import('../../views/catalog/payment-lc'))
const Country = lazy(() => import('../../views/catalog/countries'))
const StateProvince = lazy(() => import('../../views/catalog/state-province'))
const District = lazy(() => import('../../views/catalog/district'))
const Ward = lazy(() => import('../../views/catalog/ward'))
const PoGroup = lazy(() => import('../../views/catalog/po-group'))
const PoStaff = lazy(() => import('../../views/catalog/po-staff'))
const PurchaseType = lazy(() => import('../../views/catalog/purchase-type'))
const ServiceAdd = lazy(() => import('../../views/catalog/service-add'))
const CurrencyPage = lazy(() => import('../../views/catalog/currency'))
const ExchangeRatePage = lazy(() => import('../../views/catalog/exchange-rate'))
const ContractType = lazy(() => import('../../views/catalog/contract-type'))
const ContractTerm = lazy(() => import('../../views/catalog/contract-term'))
const PurchaseTerm = lazy(() => import('../../views/catalog/purchase-term'))
const DeliveryMethod = lazy(() => import('../../views/catalog/delivery-method'))
const PaymentMethod = lazy(() => import('../../views/catalog/payment-method'))
const ShippingMethod = lazy(() => import('../../views/catalog/shipping-method'))
const TermsPaymentPage = lazy(() => import('../../views/catalog/terms-payment'))
const BusinessindustryPage = lazy(() => import('../../views/catalog/business-industry'))
const DocumenttypePage = lazy(() => import('../../views/catalog/document-type'))
const DeliveryconditionsPage = lazy(() => import('../../views/catalog/delivery-conditions'))
const ReasonReturnPage = lazy(() => import('../../views/catalog/reason-return'))
const ProductPage = lazy(() => import('../../views/catalog/object/product'))
const WarehousePage = lazy(() => import('../../views/catalog/object/warehouse'))
const UnitPage = lazy(() => import('../../views/catalog/object/unit'))
const GroupUnitPage = lazy(() => import('../../views/catalog/object/group-unit'))
const TableconfigsPage = lazy(() => import('../../views/config/table'))
const OptionconfigsPage = lazy(() => import('../../views/config/option'))
const PurchasedcontentPage = lazy(() => import('../../views/catalog/purchased-content'))
const SectorPage = lazy(() => import('../../views/catalog/sector'))
const MainServicePage = lazy(() => import('../../views/catalog/main-service'))

const CatalogRoutes:IFRoutes.RouteObject[] = [
  {
    path: '/catalog',
    element: <Catalogs />
  },
  {
    path: '/catalog/sector',
    element: <SectorPage />
  },
  {
    path: '/catalog/currency',
    element: <CurrencyPage />
  },
  {
    path: '/catalog/exchange-rate',
    element: <ExchangeRatePage />
  },
  {
    path: '/catalog/groupPurchase',
    element: <PoGroup />
  },
  {
    path: '/catalog/employee',
    element: <PoStaff />
  },
  {
    path: '/catalog/group-vendor',
    element: <GroupVendorPage />
  },
  {
    path: '/catalog/reason-import',
    element: <ReasonImportPage />
  },
  {
    path: '/catalog/reason-return',
    element: <ReasonReturnPage />
  },
  {
    path: '/catalog/terms-payment',
    element: <TermsPaymentPage />
  },
  {
    path: '/catalog/main-service',
    element: <MainServicePage />
  },
  {
    path: '/catalog/business-industry',
    element: <BusinessindustryPage />
  },
  {
    path: '/catalog/document-type',
    element: <DocumenttypePage />
  },
  {
    path: '/catalog/delivery-conditions',
    element: <DeliveryconditionsPage />
  },
  {
    path: '/catalog/port',
    element: <PortPage />
  },
  {
    path: '/catalog/purchased-content',
    element: <PurchasedcontentPage />
  },
  {
    path: '/catalog/import-method',
    element: <ImportMethodPage />
  },
  {
    path: '/catalog/incoterm',
    element: <IncotermPage />
  },
  {
    path: '/catalog/paymentmethod',
    element: <PaymentMethod />
  },
  {
    path: '/catalog/bank',
    element: <BankPage />
  },
  {
    path: '/catalog/country',
    element: <Country />
  },
  {
    path: '/catalog/state-province',
    element: <StateProvince />
  },
  {
    path: '/catalog/district',
    element: <District />
  },
  {
    path: '/catalog/ward',
    element: <Ward />
  },
  {
    path: '/catalog/payment-lc',
    element: <PaymentLCPage />
  },
  {
    path: '/catalog/purchasetype',
    element: <PurchaseType />
  },
  {
    path: '/catalog/contracttype',
    element: <ContractType />
  },
  {
    path: '/catalog/contractterm',
    element: <ContractTerm />
  },
  {
    path: '/catalog/purchaseterm',
    element: <PurchaseTerm />
  },
  {
    path: '/catalog/shippingmethod',
    element: <ShippingMethod />
  },
  {
    path: '/catalog/deliverymethod',
    element: <DeliveryMethod />
  },
  {
    path: '/catalog/service-add',
    element: <ServiceAdd />
  },
  {
    path: '/catalog/product',
    element: <ProductPage />
  },
  {
    path: '/catalog/warehouse',
    element: <WarehousePage />
  },
  {
    path: '/catalog/unit',
    element: <UnitPage />
  },
  {
    path: '/catalog/group-unit',
    element: <GroupUnitPage />
  },
  {
    path: '/table_configs',
    element: <TableconfigsPage />
  },
  {
    path: '/option_configs',
    element: <OptionconfigsPage />
  }
]

export default CatalogRoutes
