import { IGridColumns } from "@src/domain/interfaces/IGridColumns"
import { headerTemplate } from "@src/utility/Common"
import { useTranslation } from "react-i18next"
import { Badge } from "reactstrap"
export const optionStatus: any = {
  0: ("Inactive"),
  1: ("Active")
}
const statusObj: any = {
  null: 'light-warning',
  1: 'light-success',
  0: 'light-secondary'
}
const statusTemplate = (props: any) => {
  const { t } = useTranslation()
  return (
    <Badge className='text-capitalize' color={statusObj[props.status]} pill>
      {t(optionStatus[props.status])}
    </Badge>
  )
}
const filterOptions = { operator: 'contains', mode: 'Immediate' }
export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: "ReasonReturnName",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 140,
    maxWidth: 180,
    minWidth: 100,
    headerTemplate,
    filter: filterOptions

  },
  {
    isPrimaryKey: true,
    field: 'description',
    headerText: "Description",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 180,
    maxWidth: 200,
    minWidth: 160,
    headerTemplate,
    filter: filterOptions

  },
  {
    isPrimaryKey: false,
    textAlign: "center",
    field: 'status',
    headerText: "Status",
    visible: true,
    width: 110,
    typeFilter: "Checkbox",

    allowFiltering: true,
    hideOperator: true,
    headerTemplate,
    template: statusTemplate,
    filter: filterOptions
  }
]