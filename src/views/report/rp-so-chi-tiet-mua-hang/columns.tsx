import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { headerTemplate} from "@utils/Common"
import { templateName } from "../component"
import { dateTemplate } from '@src/utility/tableTemplate'

const filterOptions = { operator: 'contains', mode: 'Immediate' }
export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: "ReportName",
    visible: true,
    width: 350,
    maxWidth: 350,
    minWidth: 350,
    headerTemplate,
    clipMode: 'EllipsisWithTooltip',
    type: 'string',
    filter: filterOptions
  },
  {
    isPrimaryKey: true,
    field: 'fromDate',
    headerText: "From date",
    visible: true,
    width: 120,
    maxWidth: 120,
    minWidth: 120,
    type: 'string',
    typeFilter: 'DateRange', 
    hideOperator: true,
    headerTemplate,
    template: dateTemplate
  },
  {
    isPrimaryKey: true,
    field: 'toDate',
    headerText: "To date",
    visible: true,
    width: 120,
    maxWidth: 120,
    minWidth: 120,
    type: 'string',
    typeFilter: 'DateRange',
    hideOperator: true,
    headerTemplate,
    template: dateTemplate
  },
  // {
  //   isPrimaryKey: true,
  //   field: 'vendorName',
  //   headerText: "Vendor",
  //   clipMode: 'EllipsisWithTooltip',
  //   visible: true,
  //   width: 350,
  //   maxWidth: 350,
  //   minWidth: 350,
  //   headerTemplate,
  //   type: 'string',
  //   filter: filterOptions,
  //   template: templateName
  // },
  {
    isPrimaryKey: true,
    field: 'vendorName',
    headerText: "Vendor",
    visible: true,
    width: 350,
    maxWidth: 350,
    minWidth: 350,
    headerTemplate,
    clipMode: 'Ellipsis',
    type: 'string',
    filter: filterOptions,
    template: templateName
  },
  {
    isPrimaryKey: true,
    field: 'employeePurchaseName',
    headerText: "EmpPurchase",
    clipMode: 'Ellipsis',
    visible: true,
    width: 350,
    maxWidth: 350,
    minWidth: 350,
    headerTemplate,
    type: 'string',
    filter: filterOptions,
    template: templateName
  },
  {
    isPrimaryKey: true,
    field: 'productName',
    headerText: "Product",
    clipMode: 'Ellipsis',
    visible: true,
    width: 350,
    maxWidth: 350,
    minWidth: 350,
    headerTemplate,
    type: 'string',
    filter: filterOptions,
    template: templateName
  },
  {
    isPrimaryKey: true,
    field: 'createdByName',
    headerText: "Created by name",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    isPrimaryKey: true,
    field: 'createdDate',
    headerText: "Created date",
    visible: true,
    width: 120,
    maxWidth: 120,
    minWidth: 120,
    type: 'string',
    typeFilter: 'DateRange',
    hideOperator: true,
    headerTemplate,
    template: dateTemplate
  }
]
