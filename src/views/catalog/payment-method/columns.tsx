import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { statusTemplate, headerTemplate } from '@src/utility/Common'

export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "paymentMethodCode",
    visible: true,
    width: 300,
    maxWidth: 350,
    minWidth: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: "paymentMethodName",
    visible: true,
    clipMode: "EllipsisWithTooltip",
    width: 300,
    maxWidth: 350,
    minWidth: 150,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'description',
    headerText: "Description",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 300,
    maxWidth: 350,
    minWidth: 200,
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
    width: 300,
    maxWidth: 350,
    minWidth: 100,
    // headerTemplate,
    hideOperator: true,
    template: statusTemplate
  }
]