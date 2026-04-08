import {IContextMenu, IIdContext} from "@src/domain/models/IContextMenu"
import {ContextMenuItems} from "@src/domain/constants/constantContextMenu"
import {userSubject} from "@configs/acl/ability"
import {getContext} from "@utils/Utils"
const resources = localStorage.getItem('resources')

const allPermission = resources ? JSON.parse(resources) : []

export const canContextMenuItems: IContextMenu[] = []
export const canContextMenuDetail: IContextMenu[] = []

const find = allPermission.find((i: any) => i.code === userSubject.AdvanceRequest)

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
  { id: 'EDIT'},
  { id: 'DELETE'},
  { id: 'CANCEL' },
  { id: 'VIEW_COMMENT'},
  { id: 'VIEW_PROCESS'},
  { id: 'APPROVE_PROCESS'},
  { id: 'RESET_PROCESS'}
]
const contextDetail = [
  { id: 'VIEW'},
  { id: 'EDIT'},
  { id: 'DELETE'}
]

const contextMenu: any = getContext(context, ContextMenuItems)
const contextMenuDetail: any = getContext(contextDetail, ContextMenuItems)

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
      canContextMenuDetail.push(item)
    }
  })
})
