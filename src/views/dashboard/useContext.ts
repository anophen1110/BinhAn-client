import { createContext } from 'react'
export interface IContext{
  defaultValues?:any
  countOverview?:any
  topPayment?:any
  countPurchaseByType?:any
  countContractByType?:any
  topVendorReturn?:any
  topProductQty?:any
  countPurchaseValue?:any
  valuePurchase?:any
  paraOverView?:any
  setParaOverView?:any
  paraTopPayment?:any
  setParaTopPayment?:any
  paracountPurchaseByType?:any
  setParacountPurchaseByType?:any
  paracountContractByType?:any
  setParacountContractByType?:any
  paratopVendorReturn?:any
  setParatopVendorReturn?:any
  paratopProductQty?:any
  setParatopProductQty?:any
  paracountPurchaseValue?:any
  setParacountPurchaseValue?:any
  paravaluePurchase?:any
  setParavaluePurchase?:any
  topVendor?:any
  setParaTopVendor?:any
  paraTopVendor?:any
  topSupplierReviews?:any
  setParaSupplierReviews?:any
  paraSupplierReviews?:any
}

export const DashboardContext = createContext<IContext>({})