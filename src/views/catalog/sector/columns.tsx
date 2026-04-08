import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { headerTemplate, statusTemplate } from '@src/utility/Common'

export const headerColumns: IGridColumns[] = [

  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "purchasedcontentCode",
    visible: true,
    width: 320,
    maxWidth: 300,
    minWidth: 350,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: "purchasedcontentName",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 320,
    maxWidth: 300,
    minWidth: 350,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'description',
    headerText: "Description",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 320,
    maxWidth: 300,
    minWidth: 350,
    headerTemplate
  },
  {
    isPrimaryKey: false,
    field: 'status',
    headerText: "Status",
    visible: true,
    textAlign: 'Center',
    allowFiltering: true,
    typeFilter: "Checkbox",
    width: 320,
    maxWidth: 300,
    minWidth: 350,
    // headerTemplate,
    hideOperator: true,
    template: statusTemplate
  }
]