import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { headerTemplate, statusTemplate } from '@src/utility/Common'

export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "Employee code",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 100,
    minWidth: 80,
    maxWidth: 250,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: "Employee name",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 450,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'email',
    headerText: "Email",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 450,  
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'groupEmployee',
    clipMode: "EllipsisWithTooltip",
    headerText: "groupPurchase",
    visible: true,
    width: 350,
    minWidth: 200,
    maxWidth: 550,
    headerTemplate
  },
  {
    isPrimaryKey: false,
    textAlign: "center",
    field: 'status',
    headerText: "Status",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 70,
    minWidth: 70,
    maxWidth: 150,
    typeFilter: 'Checkbox',
    hideOperator: true,
    headerTemplate,   
    template: statusTemplate
  }
]