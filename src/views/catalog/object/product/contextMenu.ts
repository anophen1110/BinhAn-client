import {IContextMenu, IIdContext} from "@src/domain/models/IContextMenu"
import {ContextMenuItems} from "@src/domain/constants/constantContextMenu"
import {userSubject} from "@configs/acl/ability"
import {getContext} from "@utils/Utils"
const resources = localStorage.getItem('resources')

const allPermission = resources ? JSON.parse(resources) : []

export const canContextMenuItems: IContextMenu[] = []
export const canContextMenuVariant: IContextMenu[] = []

// get quyền chức năng
const find = allPermission.find((i: any) => i.code === userSubject.CatalogsProduct)

//  hàm lấy quyền = true
const listify = (obj: any, mapFn: any) => Object.entries(obj).reduce((acc: any, [key, value]) => {
  if (value) {
    acc.push(mapFn(key, value))
  }
  return acc
}, [])

const listPermission = find ? listify(find.privileges, (key: string, value: any) => ({ id: key, ...value })) : []


const context = [
  { id: "VIEW" },
  { id: "VARIANT" }
]
const contextVariant = [{ id: "VIEW" }]

const contextMenu: any = getContext(context, ContextMenuItems)
const contextMenuVariant: any = getContext(contextVariant, ContextMenuItems)

// get data contextMenuStatus in resource
contextMenu.map((item: IContextMenu) => {
  listPermission.map((per: IIdContext) => {
    if (item.action === per.id) {
      canContextMenuItems.push(item)
    }
  })
})

// get data contextMenuStatus in resource
contextMenuVariant.map((item: IContextMenu) => {
  listPermission.map((per: IIdContext) => {
    if (item.action === per.id) {
      canContextMenuVariant.push(item)
    }
  })
})
