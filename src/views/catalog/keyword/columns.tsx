// import initialAbility from '@configs/acl/initialAbility'
import {IContextMenu} from '@src/domain/models/ITableGrid'

import { useTranslation } from "react-i18next"

import {ContextMenuItems} from "@src/domain/constants/constantContextMenu"
import { Badge } from 'reactstrap'
import { headerTemplate } from '@src/utility/Common'
import { IGridColumns } from '@src/domain/interfaces/IGridColumns'

export const canContextMenuItems: IContextMenu[] = []

// context menu default
const listContextMenuPermission = [
  { id: 'EDIT'},
  { id: 'VIEW'},
  { id: 'DELETE'}
]
// with permission


// without permission
// get data contextMenuStatus in resource
listContextMenuPermission.map((item: any) => {
  const rs: any = ContextMenuItems.find((menu: any) => menu.id === item.id)
  if (rs) {
    canContextMenuItems.push(rs)
  }
})


const statusObj: any = {
  null: 'light-warning',
  1: 'light-success',
  0: 'light-secondary'
}

const statusTemplate = (props: any) => {
  const { t } = useTranslation()
  return (
    <Badge className='text-capitalize' color={statusObj[props.status]} pill>
      {props.status ? t('Active') : t('Inactive')}
    </Badge>
  )
}

export const headerColumns: IGridColumns[] = [

  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "incotermCode",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: "incotermName",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'description',
    headerText: "Description",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    isPrimaryKey: false,
    textAlign: "center",
    field: 'status',
    headerText: "Status",
    visible: true,
    width: 110,
    headerTemplate,
    template: statusTemplate
  }
]