// import initialAbility from '@configs/acl/initialAbility'
import { Fragment } from "react"
import { useTranslation } from "react-i18next"
import { Input } from 'reactstrap'
import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { connectString } from '@src/utility/context/map-object'
import { formatDate } from '@src/utility/Utils'
import { headerTemplate} from '@src/utility/Common'
import { getOption } from "@src/utility/stores/getOption"

const checkboxTemplateAddress = (props: any) => {
  return (
    <Fragment>
      <Input type='checkbox' defaultChecked={props.addressDefault} disabled/>
    </Fragment>
  )
}


const checkboxTemplateOrganization = (props: any) => {
  return (
    <Fragment>
      <Input type='checkbox' defaultChecked={props.mainOrganization} disabled />
    </Fragment>
  )
}

const templateError = (props: any) => {
  const { t } = useTranslation()
  const data = props[props.column.field]?.map((a: string) => connectString(t, a.split(' ')))
  return <div style={{ color: 'red' }}>
    {data?.map((a:any, i:number) => <div key={i}>{a}</div>)}
  </div>
}
const filterOptions = { operator: 'contains', mode: 'Immediate' }

export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "vendorCode",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 150,
    maxWidth: 200,
    minWidth: 80,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    isPrimaryKey: true,
    field: 'shortName',
    headerText: "Short name",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 150,
    maxWidth: 200,
    minWidth: 80,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: "vendorName",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 330,
    maxWidth: 350,
    minWidth: 250,
    headerTemplate,
    type: 'string',
    
    filter: filterOptions
  },
  {
    isPrimaryKey: true,
    field: 'scope',
    headerText: "Scope",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 100,
    headerTemplate,
    allowFiltering: true,
    typeFilter: "Checkbox",
    hideOperator: true
  },
  {
    isPrimaryKey: true,
    field: 'type',
    headerText: "TypeVendor",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 100,
    headerTemplate,
    template: (props:any) => getOption({name: 'LOAI_NCC'}).find((a:any) => a.value === props.type)?.label ?? '',
    allowFiltering: true,
    typeFilter: "Checkbox",
    hideOperator: true
  },
  {
    isPrimaryKey: true,
    field: 'groupVendorName',
    headerText: "groupVendor",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 250,
    maxWidth: 300,
    minWidth: 200,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    isPrimaryKey: false,
    field: 'country',
    headerText: "Country",
    visible: true,
    width: 150,
    maxWidth: 200,
    minWidth: 150,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    isPrimaryKey: false,
    field: 'phone',
    headerText: "Phone",
    visible: true,
    width: 170,
    maxWidth: 200,
    minWidth: 150,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    isPrimaryKey: false,
    field: 'taxCode',
    headerText: "taxCode",
    visible: true,
    width: 170,
    maxWidth: 200,
    minWidth: 150,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    isPrimaryKey: true,
    field: 'email',
    headerText: "Email",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 170,
    maxWidth: 200,
    minWidth: 150,
    headerTemplate,
    type: 'string',
    filter: filterOptions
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
    // headerTemplate,
    hideOperator: true
  }
]

export const ColumnsTableContactInfo = [
  {
    field: 'name',
    headerText: "Name",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    field: 'jobTitle',
    headerText: "Job",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    field: 'phone',
    headerText: "Phone",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    field: 'email',
    headerText: "Email",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    field: 'note',
    headerText: "Note",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  }
]

export const ColumnsAddress = [
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: "Name",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'addressDefault',
    headerText: "addressDefault",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate,
    template: checkboxTemplateAddress
  },
  {
    isPrimaryKey: true,
    field: 'phone',
    headerText: "Phone",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'email',
    headerText: "Email",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'addressFull',
    headerText: "Address",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  }
]


export const ColumnsOrganization = [
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "Code",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    field: 'name',
    headerText: "Name",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    field: 'mainOrganization',
    headerText: "mainOrganization",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate,
    template: checkboxTemplateOrganization
  },
  {
    field: 'phone',
    headerText: "Phone",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    field: 'representative',
    headerText: "representative",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  }
]


export const headerColumnsExcel: IGridColumns[] = [
  {
    field: 'row',
    headerText: "Row",
    visible: true,
    width: 70,
    freeze: 'Left',
    textAlign: 'Center'
  },
  {
    field: 'errors',
    headerText: "Listerror",
    visible: true,
    width: 350,
    maxWidth:350,
    minWidth:350,
    headerTemplate,
    template: templateError,
    freeze: 'Left'
  },
  {
    field: 'typeName',
    headerText: "TypeVendor",
    visible: true,
    width: 130,
    maxWidth: 130,
    minWidth: 130,
    headerTemplate
  },
  {
    field: 'isCustomer',
    headerText: "isCustomer",
    visible: true,
    width: 130,
    maxWidth: 130,
    minWidth: 130,
    headerTemplate
  },
  {
    field: 'code',
    headerText: "vendorCodeDes",
    visible: true,
    width: 130,
    maxWidth: 130,
    minWidth: 130,
    headerTemplate
  },
  {
    field: 'oldCustomerCode',
    headerText: "Old  code",
    visible: true,
    width: 130,
    maxWidth: 130,
    minWidth: 130,
    headerTemplate
  },
  {
    field: 'name',
    headerText: "vendorNameDes",
    visible: true,
    width: 300,
    maxWidth: 300,
    minWidth: 300,
    headerTemplate
  },
  {
    field: 'shortName',
    headerText: "Short name",
    visible: true,
    width: 130,
    maxWidth: 130,
    minWidth: 130,
    headerTemplate
  },
  {
    field: 'taxCode',
    headerText: "Tax code",
    visible: true,
    width: 130,
    maxWidth: 130,
    minWidth: 130,
    headerTemplate
  },
  {
    field: 'groupVendorName',
    headerText: "groupProduct",
    visible: true,
    width: 200,
    maxWidth: 250,
    minWidth: 150,
    headerTemplate
  },
  {
    field: 'businessSector',
    headerText: "businessSector",
    visible: true,
    width: 200,
    maxWidth: 250,
    minWidth: 150,
    headerTemplate
  },
  {
    field: 'companySize',
    headerText: "productservice",
    visible: true,
    width: 200,
    maxWidth: 250,
    minWidth: 150,
    headerTemplate
  },
  {
    field: 'phone',
    headerText: "Phone number",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate
  },
  {
    field: 'email',
    headerText: "Email",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate
  },
  {
    field: 'website',
    headerText: "Website",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate
  },
  {
    field: 'fax',
    headerText: "fax",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate
  },
  {
    field: 'establishedDate',
    headerText: "establishedDate",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    template: (props:any) => {
      return props?.[props.column.field] ? formatDate(props?.[props.column.field]) : ''
    }
  },
  {
    field: 'address',
    headerText: "Address",
    visible: true,
    width: 200,
    maxWidth: 200,
    minWidth: 200,
    headerTemplate
  },
  {
    field: 'country',
    headerText: "Country",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate
  },
  {
    field: 'province',
    headerText: "Province",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate
  },
  {
    field: 'ward',
    headerText: "Ward",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate
  },
  {
    field: 'gender',
    headerText: "Gender",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate
  },
  {
    field: 'birthDay',
    headerText: "BirthDay",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    textAlign: 'Right'
  },
  {
    field: 'idNumber',
    headerText: "idNumber",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate
  },
  {
    field: 'dateOfIssuanceId',
    headerText: "issuanceDate",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    template: (props:any) => {
      return props?.[props.column.field] ? formatDate(props?.[props.column.field]) : ''
    }
  },
  {
    field: 'placeOfIssuanceId',
    headerText: "issuancePlace",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate
  },
  {
    field: 'paymentTermCode',
    headerText: "paymentTerm",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate
  },
  {
    field: 'deliveryConditionCode',
    headerText: "Deliveryconditions",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate
  },
  {
    field: 'DebtDay',
    headerText: "debtDay",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate
  },
  {
    field: 'calculatePayment',
    headerText: "CalculateDebtLimit",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate
  },
  {
    field: 'note',
    headerText: "Note",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate
  }
]