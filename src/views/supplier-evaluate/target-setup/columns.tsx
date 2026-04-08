import { IGridColumns } from "@src/domain/interfaces/IGridColumns"
import { headerTemplate } from "@src/utility/Common"
import { getOption } from "@src/utility/stores/getOption"
import { useTranslation } from "react-i18next"
import { Badge } from "reactstrap"
const statusObj: any = {
  null: 'light-warning',
  1: 'light-success',
  0: 'light-secondary'
}

const statusTemplate = (props: any) => {
  const { t } = useTranslation()
  return (
    <Badge className='text-capitalize' color={statusObj[props.status]} pill>
      {props.status ? t('Active') : t('Inactive')}
    </Badge>
  )
}
const MethodEvaluateTemplate = (props: any) => {
  const methodEvalueteObj = getOption({name: 'MethodEvaluete'})
  return (
    <div>
      {methodEvalueteObj.find((a:any) => a.value === props.methodEvaluete)?.label}
    </div>
  )
}

const filterOptions = { operator: 'contains', mode: 'Immediate' }
export const columns: IGridColumns[] = [
  // {
  //   isPrimaryKey: true,
  //   field: 'code',
  //   headerText: "Code",
  //   visible: true,
  //   width: 100,
  //   maxWidth: 120,
  //   minWidth: 80,
  //   headerTemplate
  // },
  {
    field: 'name',
    headerText: "Name target",
    visible: true,
    width: 180,
    maxWidth: 200,
    minWidth: 160,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'methodEvaluete',
    headerText: "Method evaluate",
    visible: true,    
    width: 80,
    maxWidth: 100,
    minWidth: 100,
    headerTemplate,
    template: MethodEvaluateTemplate,
    typeFilter: 'Checkbox',
    type: 'string',
    hideOperator: true
  },
  {
    field: 'criteriaGroupName',
    headerText: "Thuộc nhóm",
    visible: true,    
    width: 80,
    maxWidth: 100,
    minWidth: 100,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'description',
    headerText: "Mô tả",
    visible: true,    
    width: 80,
    maxWidth: 100,
    minWidth: 100,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    textAlign: "center",
    field: 'status',
    headerText: "Status",
    visible: true,
    width: 50,
    headerTemplate,
    template: statusTemplate,
    allowFiltering: true,
    typeFilter: 'Checkbox',
    type: 'string',
    hideOperator: true
  }
]