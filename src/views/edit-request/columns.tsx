import { useTranslation } from "react-i18next"
import { Badge } from 'reactstrap'
import { headerTemplate } from '@src/utility/Common'
import { dateTemplate } from "@src/utility/tableTemplate"
import { IGridColumns } from "@src/domain/interfaces/IGridColumns"
const statusObj: any = {
  2: 'light-success',
  1: 'light-primary',
  0: 'light-secondary'
}

const statusTemplate = (props: any) => {
  const { t } = useTranslation()
  return (
    <Badge className='text-capitalize' color={statusObj[props.status]} pill>
      {props.status === 0 && t('draft')}
      {props.status === 1 && t('sentApproval')}
      {props.status === 2 && t('approved')}
    </Badge>
  )
}

export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'title',
    headerText: "requestNumber",
    visible: true,
    width: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'vendorName',
    headerText: "Vendor",
    visible: true,
    width: 200,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'date',
    headerText: "requestDate",
    visible: true,
    width: 80,
    headerTemplate,
    template: dateTemplate,
    textAlign: "Center"
  },
  {
    isPrimaryKey: true,
    field: 'reason',
    headerText: "Reason",
    visible: true,
    width: 150,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'createdBy',
    headerText: "requestEmployee",
    visible: true,
    width: 100,
    headerTemplate
  },
  {
    isPrimaryKey: false,
    field: 'status',
    headerText: "Status",
    visible: true,
    width: 80,
    headerTemplate,
    template: statusTemplate,
    textAlign: "Center"
  }
]