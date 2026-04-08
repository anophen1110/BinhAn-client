import {IContextMenu, IIdContext} from "@src/domain/models/IContextMenu"
import {ContextMenuItems} from "@src/domain/constants/constantContextMenu"
import {userSubject} from "@configs/acl/ability"
import {getContext} from "@utils/Utils"
const resources = localStorage.getItem('resources')

const allPermission = resources ? JSON.parse(resources) : []

export const canContextMenuItems: IContextMenu[] = []
export const canContextMenuDetailItems: IContextMenu[] = []
export const canContextMenuEDItems: IContextMenu[] = []

const find = allPermission.find((i: any) => i.code === userSubject.PurchaseOrder)

const listify = (obj: any, mapFn: any) => Object.entries(obj ?? {})?.reduce((acc: any, [key, value]) => {
  if (value) {
    acc.push(mapFn(key, value))
  }
  return acc
}, [])

const listPermission  = listify(find?.privileges, (key: string, value: any) => ({ id: key, ...value }))

// context menu default
export const context = [
  { id: 'VIEW' },
  { id: 'EDIT' },
  { id: 'DELETE' },
  { id: 'DUPLICATE' },
  { id: 'VIEW_COMMENT'},
  { id: 'VIEW_PROCESS'},
  { id: 'APPROVE_PROCESS'},
  { id: 'RESET_PROCESS'},
  { id: 'REQUEST_INSPECTION'},
  { id: 'ORDER_CONFIRM'},
  // { id: 'RETURNEORDER'},
  { id: 'UPDATE_DELIVERY_INFORMATION' },
  { id: 'UPDATE_PURCHASE_COST' },
  { id: 'UPDATE_IMPORT_TAX' },
  { id: 'UpdateQuantityTT' },
  // { id: 'UPDATE_COMPLETED' },
  // { id: 'PRODUCTION_REQUIREMENTS' },
  // { id: 'REQUEST_EDIT_CANCEL' },
  { id: 'ALLOCATION_PURCHASE_COST' }
  // { id: 'UPDATE_UNIT_PRICE' }
]  
const contextED = [
  { id: 'EDIT' },
  { id: 'DELETE' }
]
const contexDetail = [
  { id: 'CREATE_RETURNEORDER' },
  { id: 'IMPORT_WAREHOUSE' },
  { id: 'EXPECTED_DELIVERY' }
]

const contextMenu: any = getContext(context, ContextMenuItems)
const contextMenuDetail: any = getContext(contexDetail, ContextMenuItems)
const contextMenuED: any = getContext(contextED, ContextMenuItems)

// get data contextMenuStatus in resource
contextMenu.map((item: IContextMenu) => {
  listPermission.map((per: IIdContext) => {
    if (item.action === per.id) {
      canContextMenuItems.push(item)
    }
  })
})
contextMenuDetail.map((item: IContextMenu) => {
  listPermission.map((per: IIdContext) => {
    if (item.action === per.id) {
      canContextMenuDetailItems.push(item)
    }
  })
})
contextMenuED.map((item: IContextMenu) => {
  listPermission.map((per: IIdContext) => {
    if (item.action === per.id) {
      canContextMenuEDItems.push(item)
    }
  })
})
