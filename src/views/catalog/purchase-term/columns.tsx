import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { headerTemplate } from '@src/utility/Common'
import { useTranslation } from 'react-i18next'
import { Badge } from 'reactstrap'


const statusObj: any = {
  null: 'light-warning',
  1: 'light-success',
  0: 'light-secondary'
}

export const optionStatus: any = {
  0: ("Inactive"),
  1: ("Active")
}
const statusTemplate = (props: any) => {
  const { t } = useTranslation()
  return (
    <Badge className='text-capitalize' color={statusObj[props.status]} pill>
      {t(optionStatus[props.status])}
    </Badge>
  )
}

export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "termCode",
    visible: true,
    width: 380,
    maxWidth: 350,
    minWidth: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: "termName",
    visible: true,
    clipMode: "EllipsisWithTooltip",
    width: 380,
    maxWidth: 450,
    minWidth: 150,
    headerTemplate
  },
  {
    isPrimaryKey: false,
    field: 'status',
    headerText: "Status",
    visible: true,
    textAlign: 'Center',
    allowFiltering: true,
    typeFilter: "Checkbox",
    width: 320,
    maxWidth: 350,
    minWidth: 80,
    // headerTemplate,
    hideOperator: true,
    template: statusTemplate
  }
]