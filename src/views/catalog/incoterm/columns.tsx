import { IGridColumns } from "@src/domain/interfaces/IGridColumns"
import { headerTemplate, statusTemplate } from "@src/utility/Common"

export const headerColumns: IGridColumns[] = [

  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "incotermCode",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: "incotermName",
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
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    isPrimaryKey: false,
    textAlign: "center",
    field: 'status',
    headerText: "Status",
    visible: true,
    width: 110,
    headerTemplate,
    template: statusTemplate
  }
]