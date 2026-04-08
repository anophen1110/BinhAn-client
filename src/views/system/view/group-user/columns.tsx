import Avatar from "@components/avatar"
import {userAction, userSubject} from "@configs/acl/ability"
import initAbility from "@src/configs/acl/initialAbility"
import { IGridColumns } from "@src/domain/interfaces/IGridColumns"

const commandList: any = [initAbility.can(userAction.DELETE, userSubject.SystemGroupUser) && { type: 'Delete', buttonOption: { cssClass: 'e-flat', iconCss: 'e-delete e-icons' }, title: 'Delete' }].filter(Boolean)
  
const userTemplate = (props: any) => {
  return (
    <div className="d-flex align-items-center">
      <div>
        <Avatar img={(props.photo === undefined || props.photo === '') ? '' : props.photo} initials content={props.userName ? props.userName : ''} imgHeight='30' imgWidth='30' />
      </div>
      <div className="ms-50">
        <div id="Emptext" className="fw-bolder">{props.userName}</div>
      </div>
    </div>
  )
}

export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'userName',
    headerText: "User",
    visible: true,
    width: 120,
    maxWidth: 160,
    minWidth: 80,
    template: userTemplate,
    clipMode:'EllipsisWithTooltip'
  },
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: "Full name",
    visible: true,
    width: 120,
    maxWidth: 160,
    minWidth: 80,
    clipMode:'EllipsisWithTooltip'
  },
  {
    isPrimaryKey: false,
    field: 'email',
    headerText: "Email",
    visible: true,
    width: 120,
    maxWidth: 160,
    minWidth: 80,
    clipMode:'EllipsisWithTooltip'
  },
  {
    headerText: 'Action',
    width: 40,
    maxWidth: 80,
    minWidth: 40,
    textAlign: "center",
    commands: commandList
  }
]