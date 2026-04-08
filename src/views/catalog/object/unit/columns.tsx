import { Fragment } from "react"
import { headerTemplate, checkTemplate, statusTemplate } from '@src/utility/Common'
import { numberRateTemplate } from "@src/utility/tableTemplate"
import { IGridColumns } from "@src/domain/interfaces/IGridColumns"

const groupTemplate = (props: any) => {
  return (
    <Fragment>
      {props.groupUnitName}
    </Fragment>
  )
}
const filterOptions = { operator: 'contains', mode: 'Immediate' }

export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "Unit code",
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
    headerText: "Unit name",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate,
    filter: filterOptions

  },
  {
    isPrimaryKey: true,
    field: 'groupUnitId',
    headerText: "Group unit",
    visible: false,
    width: 200,
    maxWidth: 120,
    minWidth: 80,
    template: groupTemplate,
    headerTemplate

  },
  {
    isPrimaryKey: true,
    field: 'groupUnitName',
    headerText: "Group unit",
    visible: true,
    width: 200,
    maxWidth: 120,
    minWidth: 80,
    template: groupTemplate,
    headerTemplate,
    filter: filterOptions

  },
  {
    isPrimaryKey: true,
    field: 'namePlural',
    headerText: "Name plural",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate,
    filter: filterOptions

  },
  {
    isPrimaryKey: true,
    field: 'isDefault',
    headerText: "Is main unit",
    visible: true,
    width: 80,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate,
    template: checkTemplate,
    filter: filterOptions,
    hideOperator: true,
    typeFilter: "Checkbox"

  },
  {
    isPrimaryKey: true,
    field: 'rate',
    headerText: "Rate",
    textAlign: 'right',
    visible: true,
    width: 50,
    maxWidth: 120,
    minWidth: 80,
    type: 'string',
    template: numberRateTemplate

  },
  {
    isPrimaryKey: false,
    textAlign: "center",
    field: 'status',
    headerText: "Status",
    visible: true,
    width: 80,
    headerTemplate,
    template: statusTemplate,
    allowFiltering: true,
    hideOperator: true,
    typeFilter: "Checkbox"


  }
]