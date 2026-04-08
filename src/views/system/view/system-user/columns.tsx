import { Badge } from 'reactstrap'
import {userAction, userSubject} from "@configs/acl/ability"
import Avatar from '@components/avatar'
import initAbility from '@src/configs/acl/initialAbility'
import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { getOption } from "@src/utility/stores/getOption"
import { statusObjDefault } from '@src/domain/constants/constantSelect'
import { findItem } from '@src/utility/Utils'


const statusTemplate = (props: any) => {
  const optionStatusActive = getOption({name: 'TRANG_THAI_SU_DUNG'})

  return (
    <Badge className='text-capitalize' color={statusObjDefault[props.status]} pill>
      {findItem(optionStatusActive, 'value', props.status)?.label}
    </Badge>
  )
}

const commandList: any = [
  initAbility.can(userAction.EDIT, userSubject.SystemUser) && { type: 'Edit', buttonOption: { cssClass: 'e-flat', iconCss: 'e-edit e-icons' }, title: 'Edit' },
  initAbility.can(userAction.DELETE, userSubject.SystemUser) && { type: 'Delete', buttonOption: { cssClass: 'e-flat', iconCss: 'e-delete e-icons' }, title: 'Delete' }
].filter(Boolean)
  
export const userTemplate = (props: any) => {
  return (
    <div className="d-flex align-items-center">
      <div>
        <Avatar img={props.photo === '' ? '' : props.photo} initials content={props.userName ? props.userName : ''} imgHeight='30' imgWidth='30' />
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
    maxWidth: 200,
    minWidth: 80,
    clipMode:'EllipsisWithTooltip',
    template: userTemplate
  },
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: "Full name",
    visible: true,
    width: 120,
    maxWidth: 200,
    minWidth: 80,
    clipMode:'EllipsisWithTooltip'
  },
  {
    isPrimaryKey: true,
    field: 'email',
    headerText: "Email",
    visible: true,
    width: 120,
    maxWidth: 200,
    minWidth: 80,
    clipMode:'EllipsisWithTooltip'
  },
  {
    isPrimaryKey: false,
    textAlign: "center",
    field: 'status',
    headerText: "Status",
    visible: true,
    width: 80,
    maxWidth: 160,
    minWidth: 80,
    clipMode:'EllipsisWithTooltip',
    template: statusTemplate,
    allowFiltering: true,
    typeFilter: "Checkbox",
    hideOperator: true
  },
  {
    headerText: 'Action',
    width: 60,
    maxWidth: 100,
    minWidth: 60,
    textAlign: "center",
    commands: commandList
  }
]