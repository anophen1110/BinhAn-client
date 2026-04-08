import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { headerTemplate, statusTemplate } from '@src/utility/Common'
import { numberUnitpriceOverseaTemplate } from '@src/utility/tableTemplate'

export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "ServiceCode",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: "ServiceName",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'description',
    headerText: "Description",
    visible: false,
    width: 200,
    maxWidth: 250,
    minWidth: 150,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'price',
    headerText: "FixPrice",
    textAlign: 'right',
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate,
    template: numberUnitpriceOverseaTemplate
  },
  {
    isPrimaryKey: true,
    field: 'minPrice',
    headerText: "MinPrice",
    textAlign: 'right',
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate,
    template: numberUnitpriceOverseaTemplate
  },
  {
    isPrimaryKey: true,
    field: 'maxPrice',
    headerText: "MaxPrice",
    textAlign: 'right',
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate,
    template: numberUnitpriceOverseaTemplate
  },
  {
    isPrimaryKey: false,
    field: 'priceSyntax',
    headerText: "PriceSyntax",
    visible: true,
    width: 150,
    headerTemplate
  },
  {
    isPrimaryKey: false,
    textAlign: "center",
    field: 'status',
    headerText: "Status",
    visible: true,
    width: 80,
    headerTemplate,
    template: statusTemplate
  }

]
export const sortColumns = [
  {
    isPrimaryKey: true,
    field: 'key',
    headerText: "ServiceCode",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'label',
    headerText: "ServiceName",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  }
]