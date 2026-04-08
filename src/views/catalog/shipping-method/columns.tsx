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
    field: 'code',
    headerText: "Shipping method code",
    visible: true,
    width: 80,
    headerTemplate,
    filter: filterOptions

  },
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: "Shipping method name",
    visible: true,
    clipMode: "EllipsisWithTooltip",
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate,
    filter: filterOptions

  },
  {
    isPrimaryKey: true,
    field: 'description',
    headerText: "Description",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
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
    template: statusTemplate
  }
]