import {IContextMenu, IIdContext} from "@src/domain/models/IContextMenu"
import {ContextMenuItems} from "@src/domain/constants/constantContextMenu"
import {userSubject} from "@configs/acl/ability"
import {getContext} from "@utils/Utils"
const resources = localStorage.getItem('resources')

const allPermission = resources ? JSON.parse(resources) : []

export const canContextMenuItems: IContextMenu[] = []

const find = allPermission.find((i: any) => i.code === userSubject.PaymentRequest)

const listify = (obj: any, mapFn: any) => Object.entries(obj).reduce((acc: any, [key, value]) => {
  if (value) {
    acc.push(mapFn(key, value))
  }
  return acc
}, [])

export const listPermission = find ? listify(find.privileges, (key: string, value: any) => ({ id: key, ...value })) : []

// context menu default
export const context = [
  { id: 'VIEW'},
  { id: 'CANCEL' },
  { id: 'EDIT'},
  { id: 'DELETE'},
  { id: 'MANAGEMENT_PAYMENT' },
  { id: 'UPDATE_PAYMENT' },
  { id: 'VIEW_COMMENT'},
  { id: 'VIEW_PROCESS'},
  { id: 'APPROVE_PROCESS'},
  { id: 'RESET_PROCESS'}
]

const contextMenu: any = getContext(context, ContextMenuItems)

// get data contextMenuStatus in resource
contextMenu.map((item: IContextMenu) => {
  listPermission.map((per: IIdContext) => {
    if (item.action === per.id) {
      canContextMenuItems.push(item)
    }
  })
})
