import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { headerTemplate, statusTemplate } from '@src/utility/Common'

export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "Ward code",
    visible: true,
    width: 250,
    maxWidth: 260,
    minWidth: 230,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: "Ward name",
    visible: true,
    width: 250,
    maxWidth: 260,
    minWidth: 230,
    headerTemplate
  },
  {
    isPrimaryKey: false,
    field: 'shortName',
    headerText: "Short name",
    visible: true,
    width: 250,
    maxWidth: 260,
    minWidth: 230
    // headerTemplate
  },
  {
    isPrimaryKey: false,
    field: 'note',
    headerText: "Description",
    visible: true,
    width: 250,
    maxWidth: 260,
    minWidth: 230
    // headerTemplate
  },
  {
    isPrimaryKey: false,
    field: 'status',
    headerText: "Status",
    visible: true,
    textAlign: 'Center',
    allowFiltering: true,
    typeFilter: "Checkbox",
    width: 250,
    maxWidth: 260,
    minWidth: 230,
    // headerTemplate,
    hideOperator: true,
    template: statusTemplate
  }
]