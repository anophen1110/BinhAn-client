import {IContextMenu, IIdContext} from "@src/domain/models/IContextMenu"
import {userSubject} from "@configs/acl/ability"
import { getContext} from "@utils/Utils"
import { ContextMenuItems } from "@src/domain/constants/constantContextMenu"
const resources = localStorage.getItem('resources')

const allPermission = resources ? JSON.parse(resources) : []

export const canContextMenuItems: IContextMenu[] = []

const find = allPermission.find((i: any) => i.code === userSubject.PurchaseRequest)

const listify = (obj: any, mapFn: any) => Object.entries(obj).reduce((acc: any, [key, value]) => {
  if (value) {
    acc.push(mapFn(key, value))
  }
  return acc
}, [])

export const listPermission = find ? listify(find.privileges, (key: string, value: any) => ({ id: key, ...value })) : []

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
  { id: 'REQUEST_EDIT_CANCEL' }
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
