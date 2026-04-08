import { createContext } from 'react'
import { IUseContext } from "@src/domain/models/IUseContext"

export interface IContext extends IUseContext {
  dataTableModal?: any,
  setDataTableModal?: any,
  openModalUPL?: any,
  handleModalUPL?: any,
  dataModalUPL?: any,
  setDataModalUPL?: any,
  handleModalCV?: any,
  typeChooseVendor?: string,
  setTypeChooseVendor?: any,
  openModalIW?: any,
  handleModalIW?: any,
  setTypeModalIW?: any,
  typeModalIW?: any,
  setOpenModalIW?: any,
  optionCurrency?: any[],
  optionPurchaseOrder?: any[],
  optionSaleOrder?: any[],
  optionVendor?: any[],
  optionUnit?: any[]
  optionWarehouse?: any[]
  setDataItemPR?: any
  handleModalViewPR?: any
  toggleSidebarCV?: any;
  openSidebarCV?: any;
  setDataSidebarCV?: any;
  dataSidebarCV?: any;
  typeSidebarCV?: any;
  setTypeSidebarCV?: any;
  setOpenSidebarCV?: any;
  dataSetPO?: any
  setDataSetPO?: any
  dataItemAP?: any 
  setDataItemAP?: any
  openModalAP?: any 
  handleModalAP?: any,
  dataModalInventory?: any,
  setDataModalInventory?: any,
  openModalInventory?: any,
  handleModalInventory?: any
  setOpenModal?: any
  optionPurchaseType?: any
  optionPurchaseContent?: any[]
}

export const CheckProgressContext = createContext<IContext>({})