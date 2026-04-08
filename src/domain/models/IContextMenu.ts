import {IActions} from "@configs/acl/ability"

export interface IIdContext {
  id: string
}
export interface IContextMenu {
  key: string
  icon?: any
  label: string
  text?: string
  className?: string
  action: IActions
  children?: IContextMenu[]
}
// export interface IContextMenu {
//   id: string,
//   text: string,
//   target?: string,
//   iconCss?: string,
//   action: IActions
// }