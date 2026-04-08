import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { headerTemplate, statusTemplate } from '@src/utility/Common'
const filterOptions = { operator: 'contains', mode: 'Immediate' }

export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "District code",
    visible: true,
    width: 235,
    maxWidth: 250,
    minWidth: 230,
    headerTemplate,
    filter: filterOptions

  },
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: "District name",
    visible: true,
    width: 235,
    maxWidth: 250,
    minWidth: 230,
    headerTemplate,
    filter: filterOptions

  },
  {
    isPrimaryKey: false,
    field: 'shortName',
    headerText: "Short name",
    visible: true,
    width: 235,
    maxWidth: 250,
    minWidth: 230,
    headerTemplate,
    filter: filterOptions

  },
  {
    isPrimaryKey: false,
    field: 'note',
    headerText: "Description",
    visible: true,
    width: 235,
    maxWidth: 250,
    minWidth: 230,
    headerTemplate,
    filter: filterOptions

  },
  {
    isPrimaryKey: false,
    field: 'status',
    headerText: "Status",
    visible: true,
    textAlign: 'Center',
    allowFiltering: true,
    typeFilter: "Checkbox",
    width: 235,
    maxWidth: 250,
    minWidth: 230,
    // headerTemplate,
    hideOperator: true,
    template: statusTemplate,
    filter: filterOptions

  }
]