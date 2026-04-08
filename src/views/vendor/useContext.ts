import { IUseContext } from '@src/domain/models/IUseContext'
import { createContext } from 'react'

export interface IContext extends IUseContext{
  windowSize?: any,
  dataSet?:any
  setDataSet?:any
  handleModal?:any
  openModal?:any
  setOpenModal?:any
  typeModal?:any
  setTypeModal?:any,
  typeCustomer?: any,
  setTypeCustomer?:any,
  DatatypeCustomer?:any,
  handleModalImport?:any,
  openModalImport?:boolean,
  optionVendor?:any[]
  setOptionVendor?:any
  objectAddressData?: any
  setObjectAddressData?: any
  objectContactData?: any
  setObjectContactData?: any
  objectBankData?: any
  setObjectBankData?: any
  objectName?: any
  setObjectName?: any
  objectId?: any
  setObjectId?: any
}

export interface IDataTable {
  code: string,
  name: string,
  vendorGroupID: string,
  phone: string,
  email: string,
  organizationID: string
}

export interface IItemOrganizationInfo {
  id?: string| undefined | '',
  vendorId?: string| undefined | '',
  code?: string| undefined | '',
  name?: string| undefined | '',
  mainOrganization?: boolean | undefined,
  organizationId?: string | undefined | '',
  phone?: string | undefined | '',
  representative?: string | undefined | '',
  status?: number | undefined,
  displayOrder?: number | undefined,
}

export interface IItemContactInfo{
  id?: string | undefined | '',
  vendorId?: string | undefined | '',
  name?: string,
  jobName?: string | undefined | '',
  phone?: string | undefined | '',
  email?: string | undefined | '',
  note?: string | undefined | '',
  status?: number | undefined,
  displayOrder?: number | undefined,
  createdBy?: string | undefined | '',
  createdDate?: Date | undefined,
  updatedBy?: string | undefined | '',
  updatedDate?: Date | undefined
}

export const VendorContext = createContext<IContext>({})