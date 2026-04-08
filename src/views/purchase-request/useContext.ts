/* eslint-disable no-unused-vars */
import { createContext, Dispatch, SetStateAction } from "react"
import { ITypeModal } from "@src/domain/models"
export interface IContext {
  windowSize?: any,
  openModal?: boolean,
  openModalView?: boolean,
  handleModalView?: any,
  handleAside?: any,
  handleModal?: any,
  openSubModal?: any,
  handleSubModal?: any,
  typeSubModal?: any,
  setTypeSubModal?: (value: ITypeModal) => void,
  dataItem?: any,
  setDataItem?: any,
  openModalDetail?: any
  handleModalDetail?: any
  setDataModalPO?: any
  typeModal?: any
  setTypeModal?: Dispatch<SetStateAction<ITypeModal>>
  dataSubItem?: any;
  setDataSubItem?: any;
  dataTableDetailPR?: any;
  setDataTableDetailPR?: any;
  dataAttachment?: any;
  setDataAttachment?: any;
  setDataSidebar?: any;
  dataSidebar?:any;
  indexRow?: any;
  setIndexRow?: any;
  typeSidebar?: any;
  setTypeSidebar?:any;
  setOpenSidebar?:any;
  dataItemPR?:any;
  setDataItemPR?:any;
  openModalViewPR?:any;
  handleModalViewPR?:any;
  setOpenModalPS?:any;
  openModalPS?:any;
  handleModalPS?:any;
  handleModalAP?:any;
  openModalInventory?:any;
  setOpenModalInventory?:any;
  dataInventory?:any;
  setDataInventory?:any;
  handleModalInventory?:any;
  dataInventories?:any; 
  setOptionCurrency?:any; 
  openModalAP?:any, 
  setOpenModalAP?:any,
  handleModalER?:any,
  setopenModalER?:any,
  openModalER?:boolean,
  dataModalER?:any[],
  optionCurrency?:any[],
  setDataModalER?:any
  currencyCode?: string,
  setCurrencyCode?:any
  setDataPurchaseRequest?:any
  handleModalPO?:any
  setTypeModalPO?:any
  openModalDup?: boolean
  setOpenModalDup?:any
  handleModalDup?:any
  handleSidebar?: any;
  openSidebar?: boolean;
  openModalViewPO?:any;
  setOpenModalViewPO?:any;
  dataViewPO?:any;
  setDataViewPO?:any;
  handleModalViewPO?:any;
  setDataSetPO?:any;
  itemPrint?:any;
  setItemPrint?:any;
  openModalPrint?:boolean
  handleModalPrint?:any
  setOptionEmployee?:any
  optionEmployee:any[]
  optionUnit?:any[]
  optionTaxDeclare?:any[]
  optionVendor?:any[]
  optionWarehouse?:any[]
  optionDepartment?:any[]
  optionPurchaseContent?:any[]
  optionPurchaseRequestType?:any[]
}
export interface IDataTable {
  employeeName?: string | undefined;
  currencyId?: string | undefined;
  exchangeRate?: number | undefined;
  proposal?: string | undefined;
  date?: Date | undefined;
  type?: number | undefined;
  status?: number | undefined;
}

export interface IItem extends IDataTable {
  code?: string | undefined;
  requestBy?: string;
  requestByName?: string;
  requestByEmail?: string;
  requestDate?: Date;
  proposal?: string | undefined;
  status?: number | undefined;
  isAuto?: number | undefined;
  moduleCode?: string | undefined;
  purchaseTypeId?: string | undefined;
  purchaseType?: string | undefined;
  currencyCode?: string | undefined;
  currencyName?: string | undefined;
  approveComment?: string | undefined;
  requestECComment?: string | undefined;
  requestECByName?: string | undefined;
}

export interface ItemPurchaseRequestDetail {
  id?: string | undefined;
  purchaseRequestId?: string | undefined;
  productId?: string;
  productName?: string;
  productCode?: string;
  stockQuantity?: number | undefined;
  reservedQuantity?: number | undefined;
  plannedQuantity?: number | undefined;
  unitType?: string | undefined;
  unitCode?: string | undefined;
  unitName?: string | undefined;
  quantity?: number;
  quantityApproved?: number;
  unitPrice?: number | undefined;
  serviceFee?: number | undefined;
  amount?: number | undefined;
  priorityLevel?: number | undefined;
  deliveryDate?: Date | undefined;
  soCode?: string | undefined;
  note?: string | undefined;
  status?: number | undefined;
  currencyCode?: string | undefined;
  currencyName?: string | undefined;
  idGroupCategories?: string;
  categoryId?: string;
  origin?: string | undefined;
  vendorCode?: string | undefined;
  vendorName?: string | undefined;
  categoryRootId?: string | undefined;
}

export const PurchaseRequestContext = createContext<IContext>({
  optionEmployee: []
})
