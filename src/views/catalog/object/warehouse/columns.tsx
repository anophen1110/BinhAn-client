import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { headerTemplate } from '@src/utility/Common'
export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "Warehouse code",
    visible: true,
    width: 280,
    maxWidth: 400,
    minWidth: 260,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: "Warehouse name",
    visible: true,
    width: 280,
    maxWidth: 400,
    minWidth: 260,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'country',
    headerText: "Country",
    visible: true,
    width: 280,
    maxWidth: 400,
    minWidth: 260,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'province',
    headerText: "State province",
    visible: true,
    width: 280,
    maxWidth: 400,
    minWidth: 260,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'phoneNumber',
    headerText: "Phone number",
    visible: true,
    width: 260,
    maxWidth: 400,
    minWidth: 250,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'postalCode',
    headerText: "Postal code",
    visible: true,
    width: 240,
    maxWidth: 400,
    minWidth: 230,
    headerTemplate
  }
]