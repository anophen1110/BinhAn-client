import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { headerTemplate, statusTemplate } from '@src/utility/Common'

const filterOptions = { operator: 'contains', mode: 'Immediate' }
export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "purchaseTypeCode",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 320,
    maxWidth: 350,
    minWidth: 100,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: "purchaseTypeName",
    visible: true,
    clipMode: "EllipsisWithTooltip",
    width: 320,
    maxWidth: 350,
    minWidth: 200,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    isPrimaryKey: true,
    field: 'description',
    headerText: "Description",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 320,
    maxWidth: 350,
    minWidth: 200,
    headerTemplate
  },
  {
    isPrimaryKey: false,
    textAlign: "center",
    field: 'status',
    clipMode: "EllipsisWithTooltip",
    headerText: "Status",
    allowFiltering: true,
    typeFilter: "Checkbox",
    visible: true,
    width: 320,
    maxWidth: 350,
    minWidth: 100,
    headerTemplate,
    hideOperator: true,
    template: statusTemplate
  }
]