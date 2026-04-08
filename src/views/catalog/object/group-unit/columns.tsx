import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { headerTemplate, statusTemplate } from '@src/utility/Common'
const filterOptions = { operator: 'contains', mode: 'Immediate' }

export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "Group unit code",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate,
    filter: filterOptions

  },
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: "Group unit name",
    visible: true,
    width: 200,
    maxWidth: 250,
    minWidth: 150,
    headerTemplate,
    filter: filterOptions

  },
  {
    isPrimaryKey: true,
    field: 'description',
    headerText: "Description",
    visible: true,
    width: 300,
    maxWidth: 350,
    minWidth: 250,
    headerTemplate,
    filter: filterOptions

  },
  {
    isPrimaryKey: false,
    textAlign: "center",
    field: 'status',
    headerText: "Status",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate,
    template: statusTemplate,
    filter: filterOptions,
    allowFiltering: true,
    typeFilter: "Checkbox",
    hideOperator: true

    // headerTemplate,

  }
]