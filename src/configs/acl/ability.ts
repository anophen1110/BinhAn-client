import {AbilityBuilder, Ability} from '@casl/ability'
type ElementType < T extends ReadonlyArray < unknown > > = T extends ReadonlyArray<
    infer ElementType
    >
  ? ElementType
  : never
// const storeResources = (localStorage.getItem('resources'))
// export const allPermission = storeResources ? JSON.parse(storeResources) : []
export const allAction = [
  'ADD', 
  'EDIT', 
  'DELETE',
  'OPEN', 
  'APPROVE',
  'read', 
  'EXPORT', 
  'CANCEL', 
  'FULLCONTROL',
  'FULLCONTROL_DEPT',
  'RESET',
  'ADD_VIEW',
  'EDIT_VIEW',
  'DELETE_VIEW'
] as const

export const allSubjects = [
  "Dashboard",
  "Vendor",
  "PurchaseRequest",
  "PurchaseItem",
  "ProductDeploy",
  "PurchaseContract",
  "PurchaseOrder",
  "ImportWarehouse",
  "VendorReturn",
  "PaymentRequest",
  "AdvanceRequest",
  "PriceList",
  "ProgressPurchase",
  "TrackPurchase",
  "ProductVersion",
  "ProductSubscription",
  "EditRequest",
  "InboundShipment",
  "Catalog",
  "CatalogsProduct",
  "CatalogsWarehouse",
  "CatalogsUnit",
  "CatalogsGroupUnit",
  "Bank",
  "GroupVendor",
  "ImportMethod",
  "Incoterm",
  "GroupPurchase",
  "EmployeePurchase",
  "ReasonImport",
  "ReasonReturn",
  "Currency",
  "ExchangeRate",
  "PurchaseType",
  "ContractType",
  "ContractTerm",
  "PurchaseTerm",
  "DeliveryMethod",
  "PaymentMethod",
  "PaymentTerm",
  "ShippingMethod",
  "ServiceAdd",
  "PaymentLC",
  "Location",
  "Country",
  "Province",
  "District",
  "Ward",
  "Report",
  "System",
  "SystemUser",
  "SystemGroupUser",
  "SystemPermission",
  "SystemPermissionInformaiton",
  "SystemPermissionFunction",
  "SystemPermissionIdentity",
  "PermissionView",
  "PermissionViewInformaiton",
  "PermissionViewFunction",
  "PermissionViewIdentity",
  "RpPurchaseDetail",
  "RpTHMHTMHVNCC",
  "RpTHMHTMH",
  "RpTHMHTNCC",
  "RpTHMHTNVMH",
  "RpTHTHDMH",
  "RpBCTLDM",
  "RpBCTDMH",
  "RpBCTDDMH",
  "RpTHTHHDM",
  "RpTDTDTTDH",
  "RpTDTTTTG",
  "ThongKePD",
  "RpTHDNTUTD",
  "User",
  "SupplierReviews",
  "Tableconfigs",
  "Optionconfigs",
  "PurchaseDiscount",
  "PaymentInvoice",
  "TargetSetup",
  "RequestAQuote",
  "Process",
  "Purchasedetailcommerce",
  "PurchaseDetailProduction",
  "PurchaseTrack",
  "RequestInspection",
  "CheckProgress",
  "PaymentWaiting",
  "ImportWarehousePayment",
  "AdvanceReimbursement",
  "PurchaseRequestCancel",
  "PurchaseOrderCancel",
  "PaymentRequestTax",
  "PaymentRequestPurchase",
  "PurchaseOrderHistory",
  "sys_table_config_viewId",
  "sys_table_config_views",
  "sys_option_configs",
  "Businessindustry",
  "Deliveryconditions",
  "Documenttype",
  "Purchasedcontent",
  "Port",
  "PurchaseRecommend",
  "Poruntime",
  "Sector",
  "ErrorTicket",
  "RpNCCTNVT",
  "RpCTMHTNVTHH",
  "RpCTMHTMH",
  "RpCTMHTLV",
  "RpTheoLinhVuc",
  "RpCTMHTN",
  "RpChiPhiDonHang",
  "MainService",
  "Customer",
  "fulfillmentRequest",
  "RpHangNG"
] as const

export type IActions = ElementType<typeof allAction>
export type ISubjects = 'Menu' | ElementType<typeof allSubjects>

type UserAction = Record<ElementType<typeof allAction>, ElementType<typeof allAction>>
type UserSubject = Record<ElementType<typeof allSubjects>, ElementType<typeof allSubjects>>

const sub: any = {}
const act: any = {}


allAction?.forEach((element: IActions) => {
  act[element] = element
})

allSubjects?.forEach((element: ISubjects) => {
  sub[element]  = element
})

export const userAction: UserAction = act
export const userSubject: UserSubject = sub

// console.log(userAction)
// console.log(userSubject)


export type IAppAbility = Ability<[IActions, ISubjects]>

const defineAbilitiesFor = () => {
  const {
    can,
    // cannot,
    build
  } = new AbilityBuilder<IAppAbility>(Ability)

  can('read', 'Menu')
  // allPermission.map((item: any) => {
  //   for (const property in item.privileges) {
  //     item.privileges[property] ? can(property, item.code) : cannot(property, item.code)
  //   }
  // })

  return build()
}

export default defineAbilitiesFor
