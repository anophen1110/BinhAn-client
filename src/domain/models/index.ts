export interface ISelectDefault {
  value: any,
  label: string,
  key?: any
}

export type IType = 'Add' | 'Edit' | 'View' | 'Process' | 'Copy' | 'Order' | 'Approval' | 'Duplicate' | ''
export type ITypeModal = 'Add' | 'Edit' | 'View' | 'Process' | 'Copy' | 'Order' | 'Approval' | 'Duplicate' | 'RequestEditCancel' | ''

// export interface ITypeModal extends IType

export interface ITypeBoolean {
  value?: boolean
}
export interface IFTypeModal {
  key?:string,
  value?: IType
}
