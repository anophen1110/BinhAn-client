import { createContext } from "react"
import { IUseContext } from "@src/domain/models/IUseContext"

export interface IContext extends IUseContext {
  windowSize?: any,
  handleAside?: any,
  openSubModal?: any,
  handleSubModal?: any,
  typeSubModal?: any,
  setTypeSubModal?: any,
  dataModalDetail?: any;
  setDataModalDetail?: any;
  dataSetPO?:any
  setDataSetPO?:any
  handleModalPO?:any
  openModalPO?:any
  setOpenModalPO?:any
  typeModalPO?:any
  setTypeModalPO?:any,
  optionVendor?:any,
  optionDeliveryMethod?:any
  dataPurchaseRequest?: any
  setDataPurchaseRequest?: any
  openModalInventoryPO?:any;
  setOpenModalInventoryPO?:any;
  dataInventoryPO?:any;
  setDataInventoryPO?:any;
  handleModalInventoryPO?:any;
  handleOpenModalInventory?:any
  openModalInventory?:boolean
  setDataInventory?:any 
  dataInventory?:any[]
  dataSet?:any
  setDataSet?:any
  deleteDetail?:any
  setDeleteDetail?:any
  tableDetail?:any
  setTableDetail?:any
  handleModal?:any
  openModal?:any
  setOpenModal?:any
  typeModal?:any
  setTypeModal?:any,
  createROFromPO?:any,
  setCreateROFromPO?:any,
  handleModalER?:any,
  setOpenModalER?:any,
  openModalER?:boolean
  setTypeModalIW?: any,
  setOrderFromPOrder?: any,
  handleModalIW?: any,
  handleOpenModalSM?:any
  setDataSetSM?:any
  handleOpenModalPD?:any
  setTableDetailPD?:any
  dataExpectedDelivery?:any[]
  optionPurchaseContent?:any[]
  setdataExpectedDelivery?:any
  setDataModalProcess?:React.Dispatch<React.SetStateAction<any>>
}

export const PurchaseOrderContext = createContext<IContext>({})
