import { IGridColumns } from "@src/domain/interfaces/IGridColumns"
import {  statusTemplate, headerTemplate } from "@src/utility/Common"

export const headerColumns : IGridColumns[] = [

  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "groupCode",
    visible: true,
    clipMode: "EllipsisWithTooltip",
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    type:"string"
  },

  {
    isPrimaryKey: true,
    field: 'name',
    headerText: "groupName",
    visible: true,
    clipMode: "EllipsisWithTooltip",
    width: 300,
    maxWidth: 400,
    minWidth: 260,
    headerTemplate,
    type:"string"
  },
  // {
  //   isPrimaryKey: true,
  //   field: 'description',
  //   headerText: "Description",
  //   visible: true,
  //   clipMode: "EllipsisWithTooltip",
  //   width: 350,
  //   maxWidth: 400,
  //   minWidth: 100,
  //   headerTemplate,
  //   type:"string"
  // },
  {
    isPrimaryKey: false,
    field: 'status',
    headerText: "Status",
    visible: true,
    textAlign: 'Center',
    allowFiltering: true,
    typeFilter: "Checkbox",
    clipMode: "EllipsisWithTooltip",
    width: 100,
    maxWidth: 100,
    minWidth: 100,
    headerTemplate,
    hideOperator: true,
    template: statusTemplate
  }
]