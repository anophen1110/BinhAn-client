import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { headerTemplate, statusTemplate } from '@src/utility/Common'

export const sortColumns = [
  {
    isPrimaryKey: true,
    field: 'key',
    headerText: "State province code",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'label',
    headerText: "State province name",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  }
]
export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "State province code",
    visible: true,
    width: 280,
    maxWidth: 300,
    minWidth: 270,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: "State province name",
    visible: true,
    width: 280,
    maxWidth: 300,
    minWidth: 270,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'shortName',
    headerText: "Short name",
    visible: true,
    width: 280,
    maxWidth: 300,
    minWidth: 270,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'note',
    headerText: "Description",
    visible: true,
    width: 280,
    maxWidth: 300,
    minWidth: 270,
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
    width: 280,
    maxWidth: 300,
    minWidth: 270,
    // headerTemplate,
    hideOperator: true,
    template: statusTemplate
  }
]