import { IGridColumns } from "@src/domain/interfaces/IGridColumns"
import { headerTemplate } from "@src/utility/Common"
import { ColumnTable } from "es-grid-template"
import { Badge } from "reactstrap"
import * as Icon from 'becoxy-icons'
import { t } from "i18next"
import { typeDecimal } from "@src/utility/Utils"
import { getOption } from "@src/utility/stores/getOption"

const statusObj: any = {
  1: 'light-success',
  0: 'light-secondary'
}
const methodEvalueteObj: any = {
  0: 'Đang đánh giá',
  1: 'Hoàn thành'
}

const MethodEvaluateTemplate = (props: any) => {
  return (
    <Badge className='text-capitalize' color={statusObj[props.status]} pill>
      {methodEvalueteObj[props.status]}
    </Badge>
  )
}

// const YearTemplate = (props: any) => {
//   if (props.evaluationsType === 1) {
//     return `Tháng ${props.month | 0} năm ${props.year | 0}`
//   }
//   if (props.evaluationsType === 2) {
//     return `Quý ${props.quarterly | 0} năm ${props.year | 0}`
//   }
//   if (props.evaluationsType === 3) {
//     return `Năm ${props.year | 0}`
//   }
//   if (props.evaluationsType === 4) {
//     return `${moment(props.startDate).format(themeConfig.system.dateFormatMoment) || 0} - ${moment(props.endDate).format(themeConfig.system.dateFormatMoment) || 0}`
//   }
// }
const evaluationsTypeTemplate = (props: any) => {
  const evaluationsType = getOption({name: 'evaluationsType'})
  return evaluationsType.find((a: any) => a.value === props.evaluationsType)?.label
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
    isPrimaryKey: true,
    field: 'name',
    headerText: "Nội dung đánh giá",
    visible: true,
    width: 180,
    maxWidth: 200,
    minWidth: 160,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    isPrimaryKey: true,
    field: 'evaluationsType',
    headerText: "Kỳ đánh giá",
    visible: true,
    width: 80,
    maxWidth: 100,
    minWidth: 80,
    headerTemplate,
    template: evaluationsTypeTemplate,
    type: 'string',
    typeFilter: 'Checkbox',
    hideOperator: true
  },
  {
    isPrimaryKey: true,
    field: 'evaluationsTypeString',
    headerText: "Thời gian đánh giá",
    visible: true,
    allowFiltering: true,
    width: 80,
    maxWidth: 100,
    minWidth: 100,
    headerTemplate,
    type: 'string',
    filter: filterOptions
    // template: YearTemplate,
    // type: 'string',
    // typeFilter: 'Checkbox',
    // hideOperator: true
  },
  {
    isPrimaryKey: true,
    field: 'description',
    headerText: "Mô tả",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 100,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    isPrimaryKey: false,
    textAlign: "center",
    field: 'status',
    headerText: "Status",
    visible: true,
    width: 80,
    headerTemplate,
    template: MethodEvaluateTemplate,
    type: 'string',
    typeFilter: 'Checkbox',
    hideOperator: true
  }
]

export const renderColumnsDetail = ({
  optionTargetSetup
}: {
  optionTargetSetup: any
}) => {
  const commandItems: any = [{ id: 'DELETE', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }]
  const headerColumns: ColumnTable<any>[] = [
    {
      field: '#',
      headerText: 'NO',
      textAlign: 'center',
      width: 70,
      minWidth: 70,
      maxWidth: 70
    },
    {
      field: 'targetSetupId',
      editType: 'select',
      headerText: 'Evaluation criteria',
      placeholder: 'Select',
      editEnable: true,
      editSelectSettings: {
        fieldKey: 'id',
        inputKey: 'name',
        menuWidth: 500,
        options: optionTargetSetup ?? []
      },
      template(args) {
        return args.rowData.targetSetupName
      },
      headerTooltip: t("Evaluation criteria") as string,
      width: 250,
      minWidth: 150,
      maxWidth: 600
    },
    {
      field: 'totalPoint',
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('quantity')
      },
      textAlign: 'right',
      headerText: 'pointEvaluation',
      editEnable: true,
      headerTooltip: t("pointEvaluation") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    {
      field: 'description',
      editType: 'text',
      headerText: 'Content of the evaluation',
      editEnable: true,
      headerTooltip: t("Content of the evaluation") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 300
    },
    {
      field: 'command',
      visible: true,
      textAlign: "center",
      commandItems,
      width: 80,
      minWidth: 80,
      maxWidth: 80
    }
  ]
  return headerColumns.map(x => ({ ...x, sorter: false }))
}