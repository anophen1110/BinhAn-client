import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { headerTemplate, statusTemplate } from '@src/utility/Common'
const filterOptions = { operator: 'contains', mode: 'Immediate' }

export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "Country code",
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
    headerText: "Country name",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate,
    filter: filterOptions
  },
  {
    isPrimaryKey: true,
    field: 'localName',
    headerText: "Local",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate,
    filter: filterOptions
  },
  {
    isPrimaryKey: true,
    field: 'shortName',
    headerText: "Short name",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate,
    filter: filterOptions
  },
  {
    isPrimaryKey: true,
    field: 'note',
    headerText: "Description",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate,
    filter: filterOptions
  },
  {
    isPrimaryKey: false,
    field: 'status',
    headerText: "Status",
    visible: true,
    textAlign: 'Center',
    width: 170,
    maxWidth: 200,
    minWidth: 150,
    typeFilter: "Checkbox",
    hideOperator: true,
    template: statusTemplate,
    allowFiltering: true,
    filter: filterOptions
  }
]