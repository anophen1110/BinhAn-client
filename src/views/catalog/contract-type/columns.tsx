import { IGridColumns } from "@src/domain/interfaces/IGridColumns"
import {  headerTemplate, statusTemplate } from "@src/utility/Common"
export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "Contract type code",
    visible: true,
    width: 320,
    maxWidth: 350,
    minWidth: 300,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: "Contract type name",
    visible: true,
    clipMode: "EllipsisWithTooltip",
    width: 320,
    maxWidth: 350,
    minWidth: 300,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'description',
    headerText: "Description",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 320,
    maxWidth: 350,
    minWidth: 300,
    headerTemplate
  },
  {
    isPrimaryKey: false,
    textAlign: "center",
    field: 'status',
    headerText: "Status",
    allowFiltering: true,
    typeFilter: "Checkbox",
    visible: true,
    width: 320,
    maxWidth: 350,
    minWidth: 300,
    headerTemplate,
    hideOperator: true,
    template: statusTemplate
  }
]