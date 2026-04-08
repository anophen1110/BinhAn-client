import { createContext } from 'react'
import {IUseContext} from "@src/domain/models/IUseContext"
export interface IContext extends IUseContext{
  dataTableModal?:any,
  setDataTableModal?:any,
  openModalUPL?:any,
  handleModalUPL?:any,
  dataModalUPL?:any,
  setDataModalUPL?:any,
  handleModalCV?:any,
  typeChooseVendor?:string,
  setTypeChooseVendor?:any,
  openModalIW?: any,
  handleModalIW?: any,
  setTypeModalIW?: any,
  typeModalIW?: any,
  setOpenModalIW?: any,
  optionCurrency?:any[],
  optionVendor?:any[],
  optionUnit?:any[]
  optionWarehouse?:any[]
  setDataItemPR?:any
  handleModalViewPR?:any
  toggleSidebarCV?: any;
  openSidebarCV?: any;
  setDataSidebarCV?: any;
  dataSidebarCV?:any;
  typeSidebarCV?: any;
  setTypeSidebarCV?:any;
  setOpenSidebarCV?:any;
  dataSetPO?:any
  setDataSetPO?:any
  handleModalPO?:any
  openModalPO?:any
  setOpenModalPO?:any
  typeModalPO?:any
  setTypeModalPO?:any
  dataItemAP?:any 
  setDataItemAP?:any
  openModalAP?:any 
  handleModalAP?:any,
  dataModalInventory?:any,
  setDataModalInventory?:any,
  openModalInventory?:any,
  handleModalInventory?:any
  setOpenModal?:any
  optionPurchaseType?:any
}

export interface IItem{
  number?: string | undefined,
  employeeId?: string | undefined,
  unitId?: string | undefined,
  itemId?: string | undefined,
  type?: number | undefined,
  quantity?: number | undefined,
  unitPrice?: number | undefined,
  amount?: number | undefined,
  date?: Date | undefined
}

export interface IDetail{
  id?: string | undefined,
  purchaseNumber?: string | undefined,
  itemId?: string | undefined,
  itemCode?: string | undefined,
  itemName?: string | undefined,
  unitId?: string | undefined,
  unitName?: string | undefined,
  quantity?: number | undefined,
  unitPriceEstimate?: number | undefined,
  amountEstimate?: number | undefined,
  unitPriceLatest?: number | undefined,
  currencyId?: string | undefined,
  vendorId?: string | undefined,
  vendorName?: string | undefined,
  unitPriceChoose?: number | undefined,
  amount?: number | undefined
}
  

export const PurchasedetailcommerceContext = createContext<IContext>({})