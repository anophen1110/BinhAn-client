import { getContext } from "../../func"
import { ContextMenuItems } from "../../ultility/any/constantContextMenu"
import { IContextMenu } from "../../ultility/any/ITableGrid"
import { IIdContext } from "../../ultility/any/IUseContext"

const resources = localStorage.getItem('resources')
const allPermission = resources ? JSON.parse(resources) : []

export const canContextMenuItems: IContextMenu[] = []

const find = allPermission.find((i: any) => i.code === 'Optionconfigs')

const listify = (obj: any, mapFn: any) => Object.entries(obj).reduce((acc: any, [key, value]) => {
  if (value) {
    acc.push(mapFn(key, value))
  }
  return acc
}, [])

export const listPermission = find ? listify(find.privileges, (key: string, value: any) => ({ id: key, ...value })) : []

const context = [
  { id: 'VIEW' },
  { id: 'EDIT' },
  { id: 'DELETE' }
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
