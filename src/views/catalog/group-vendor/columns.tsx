import { IGridColumns } from "@src/domain/interfaces/IGridColumns"
import { headerTemplate, statusTemplate } from "@src/utility/Common"
import { connectString } from '@src/utility/context/map-object'
import { TooltipComponent } from "@syncfusion/ej2-react-popups"
import { Fragment } from "react"
import { useTranslation } from "react-i18next"

const templateError = (props: any) => {
  const { t } = useTranslation()
  const data = props[props.column.field]?.map((a: string) => connectString(t, a.split(' ')))
  return <Fragment>
    {data?.length === 0 ? '' : <TooltipComponent content={`${data?.toString()}`} className='cursor-pointer' style={{ textOverflow: 'ellipsis', overflow: 'hidden' }}>
      {data?.length}
    </TooltipComponent>}
  </Fragment>
}

export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: 'groupVendorCode',
    visible: true,
    width: 300,
    maxWidth: 400,
    minWidth: 150,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: "groupVendorName",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 300,
    maxWidth: 400,
    minWidth: 200,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'description',
    headerText: "Description",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 300,
    maxWidth: 400,
    minWidth: 200,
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
    width: 170,
    maxWidth: 200,
    minWidth: 150,
    headerTemplate,
    hideOperator: true,
    template: statusTemplate
  }
]
export const headerColumnsExcel: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'errors',
    headerText: "Errors",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 50,
    template: templateError
  },
  {
    isPrimaryKey: true,
    field: 'row',
    headerText: "Row",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 50
  },
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "CodeArea",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: "NameArea",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  // {
  //   isPrimaryKey: true,
  //   field: 'warehouseName',
  //   headerText: "warehouse",
  //   visible: true,
  //   width: 100,
  //   maxWidth: 120,
  //   minWidth: 80,
  //   headerTemplate
  // },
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
    width: 80,
    headerTemplate,
    template: statusTemplate
  }
]