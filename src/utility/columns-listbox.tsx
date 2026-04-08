import Avatar from "@components/avatar"
import moment from "moment"
import { Fragment } from "react"
import { IFColumnSelectTable } from "react-table-edit"
import productDefault from '@src/assets/images/avatars/default-pro.jpg'
import { CDN_URL_VIEW } from "@src/domain/constants"
import { t } from "i18next"

export const pictureColumnsTemplate = (props: any) => {
  const img: string = props.image ?? ""
  return (
    <Fragment>
      <div className="d-flex align-items-center" >
        <img alt={''} rel="preload" src={`${img === "" || img?.startsWith("http") ? '' : `${CDN_URL_VIEW}/`}${img === "" ? productDefault : img}`} loading="lazy" width={20} onError={(event: any) => { event.target.src = "" }} />
        <span className='ms-50' > {props.key} </span>
      </div>
    </Fragment>
  )
}

export const defaultColumnsName_Import: IFColumnSelectTable[] =
  [
    { headerText: 'Ticket number', field: 'key', width: 150 },
    { headerText: 'ImportDate', field: 'date', width: 120, type: 'date' },
    { headerText: 'Identity', field: 'vendorName', width: 300 }
  ]
export const defaultColumnsName: IFColumnSelectTable[] =
  [{ headerText: 'select', field: 'label', width: 500 }]

export const defaultColumnsObjects: IFColumnSelectTable[] =
  [
    { headerText: 'object_code', field: 'key', width: 140 },
    { headerText: 'object_name', field: 'name', width: 160 },
    { headerText: 'Type', field: 'type', width: 160 }
  ]

const defaultColumnsProduct: IFColumnSelectTable[] =
  [
    { headerText: 'ProductCode', field: 'key', width: 120 },
    { headerText: 'Product name', field: 'label', width: 300 }
  ]
const defaultColumnsProductNCC: IFColumnSelectTable[] =
  [
    { headerText: 'ProductCodeNCC', field: 'key', width: 120 },
    { headerText: 'ProductNameNCC', field: 'label', width: 300 }
  ]
const defaultColumnsSaleOrder: IFColumnSelectTable[] =
  [
    { headerText: 'SaleOrderCode', field: 'key', width: 100 },
    { headerText: 'SaleOrderName', field: 'label', width: 300 }
  ]
const defaultColumnsSaleOrder1: IFColumnSelectTable[] =
  [{ headerText: 'SaleOrderCode', field: 'key', width: 100 }]

const defaultColumnsProduct2: IFColumnSelectTable[] =
  [
    { headerText: 'Product code', field: 'key', width: 120 },
    { headerText: 'Product name', field: 'label', width: 300 },
    { headerText: 'ĐVT', field: 'productTypeCode', width: 150 }
    // { headerText: 'Quantity in stock', field: 'label', width: 150 }
  ]

const defaultColumnsPurchaseInvoice: IFColumnSelectTable[] =
  [
    { headerText: 'Document number', field: 'code', width: 140 },
    { headerText: 'Vendor', field: 'objectName', width: 400 },
    { headerText: 'AccountingDate', field: 'voucherDate', type: 'date', width: 120 }
  ]

const defaultColumnsSODepartment: IFColumnSelectTable[] =
  [
    { headerText: 'DepartmentCode', field: 'key', width: 120 },
    { headerText: 'DepartmentName', field: 'label', width: 300 }
  ]
const defaultColumnsGroupVendor: IFColumnSelectTable[] =
  [
    { headerText: 'GroupVendorCode', field: 'key', width: 120 },
    { headerText: 'GroupVendorName', field: 'label', width: 300 }
  ]
const defaultColumnsIndustry: IFColumnSelectTable[] =
  [
    { headerText: 'IndustryCode', field: 'key', width: 120 },
    { headerText: 'IndustryName', field: 'label', width: 300 }
  ]

export const columnsSelectTable_Img_Code_Name: any[] = [
  {
    field: 'image',
    headerText: 'Image',
    headerTextAlign: 'left',
    type: 'string',
    showTooltip: true,
    textAlign: 'left',
    width: 80,
    minWidth: 80,
    fixedType: 'left',
    template: (props: any) => {
      return <Avatar img={props?.image ?? ''} content={props?.name ?? ''} imgHeight={23} imgWidth={23} />
    }
  },
  { field: 'code', headerText: 'Code', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 160, minWidth: 160, fixedType: 'left' },
  { field: 'name', headerText: 'Name', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 300, minWidth: 300 }
]


const defaultColumnsVendor: IFColumnSelectTable[] =
  [
    { headerText: 'vendorCode', field: 'key', width: 120 },
    {
      headerText: 'vendorName',
      field: 'label',
      width: 300,
      template: (props: any) => {
        return (<div className="d-flex align-items-center" >
          <Avatar img={props.image} initials content={props.name ?? ''} contentStyles={{ height: 23, width: 23 }} imgHeight='23' imgWidth='23' />
          <span className='ms-50' > {props.name} </span>
        </div>
        )
      }
    }
  ]

const defaultColumnsCustomer: IFColumnSelectTable[] =
  [
    { headerText: 'CustomerCode', field: 'key', width: 120 },
    {
      headerText: 'CustomerName',
      field: 'label',
      width: 300,
      template: (props: any) => {
        return (<div className="d-flex align-items-center" >
          <Avatar img={props.image} initials content={props.name ?? ''} contentStyles={{ height: 23, width: 23 }} imgHeight='23' imgWidth='23' />
          <span className='ms-50' > {props.name} </span>
        </div>
        )
      }
    }
  ]
  
const defaultColumnsEmployee: IFColumnSelectTable[] =
  [
    { headerText: 'Employee code', field: 'key', width: 120 },
    {
      headerText: 'Employee name',
      field: 'label',
      width: 300,
      template: (props: any) => {
        return (<div className="d-flex align-items-center" >
          <Avatar img={props.image} initials content={props.name ?? ''} contentStyles={{ height: 23, width: 23 }} imgHeight='23' imgWidth='23' />
          <span className='ms-50' > {props.name} </span>
        </div>
        )
      }
    }
  ]

const defaultColumnsObject: IFColumnSelectTable[] =
  [
    { headerText: 'object_code', field: 'key', width: 150 },
    {
      headerText: 'object_name',
      field: 'label',
      width: 400,
      template: (props: any) => {
        return (<div className="d-flex align-items-center" >
          <Avatar img={props.image} initials content={props.name ?? ''} imgHeight='23' imgWidth='23' />
          <span className='ms-50' > {props.name} </span>
        </div>
        )
      }
    }
  ]

const defaultColumnsSOContract: IFColumnSelectTable[] =
  [
    { headerText: 'NumberOfVotes', field: 'key', width: 150 },
    { headerText: 'voucher_date', field: 'date', width: 120, type: 'date' },
    { headerText: 'Customer', field: 'name', width: 300 }
  ]

const defaultColumnsSOOrder: IFColumnSelectTable[] =
  [
    { headerText: 'NumberOfVotes', field: 'key', width: 150 },
    { headerText: 'voucher_date', field: 'date', width: 120, type: 'date' },
    { headerText: 'Customer', field: 'name', width: 300 }
  ]

const defaultColumnsPOContract: IFColumnSelectTable[] =
  [
    { headerText: 'NumberOfVotes', field: 'key', width: 150 },
    { headerText: 'voucher_date', field: 'date', width: 120, type: 'date' },
    { headerText: 'Vendor', field: 'name', width: 300 }
  ]

const defaultColumnsPOOrder: IFColumnSelectTable[] =
  [
    { headerText: 'NumberOfVotes', field: 'key', width: 150 },
    { headerText: 'voucher_date', field: 'date', width: 120, type: 'date' },
    { headerText: 'Vendor', field: 'name', width: 300 }
  ]

const defaultColumnsWarehouse: IFColumnSelectTable[] =
  [
    { headerText: 'Warehouse code', field: 'key', width: 100 },
    { headerText: 'Warehouse name', field: 'label', width: 300 }
  ]
const defaultColumnsArea: IFColumnSelectTable[] =
  [
    { headerText: 'Area code', field: 'key', width: 100 },
    { headerText: 'Area name', field: 'label', width: 300 }
  ]
const defaultColumnsGroupProduct: IFColumnSelectTable[] =
  [
    { headerText: 'VTHH group code', field: 'key', width: 100 },
    { headerText: 'VTHH group name', field: 'name', width: 300 }
  ]
const defaultColumnsAccountPeriod: IFColumnSelectTable[] = [{ headerText: 'Accounting period name', field: 'label', width: 300 }]
const defaultColumnsAccountNumber: IFColumnSelectTable[] =
  [
    { headerText: 'accountNumber', field: 'key', width: 100 },
    { headerText: 'Account name', field: 'label', width: 250 }
  ]
const defaultColumnsAccountLogin: IFColumnSelectTable[] =
  [
    { headerText: 'Login name', field: 'loginName', width: 80 },
    { headerText: 'Full name', field: 'fullName', width: 100 },
    { headerText: 'Email', field: 'email', width: 120 }
  ]


const defaultColumnsSignature: IFColumnSelectTable[] =
  [
    { field: 'position', headerText: 'Position', width: 200 },
    { field: 'title', headerText: "Signer title", width: 300 },
    { field: 'name', headerText: "Signer name", width: 400 }
  ]

const defaultColumnsBankAccount: IFColumnSelectTable[] =
  [
    { headerText: 'accountNumber', field: 'key', width: 150 },
    { headerText: 'Bank code', field: 'bankCode', width: 120 },
    { headerText: 'Bank name', field: 'bankName', width: 200 },
    { headerText: 'Bank Branch', field: 'bankBranch', width: 200 }
  ]

const defaultColumnsProductionOrder: IFColumnSelectTable[] =
  [
    { headerText: 'NumberOfVotes', field: 'key', width: 150 },
    { headerText: 'voucher_date', field: 'productionDate', width: 120, type: 'date' },
    { headerText: 'Product code', field: 'productCode', width: 120 },
    { headerText: 'Product name', field: 'productName', width: 200 }
  ]

const defaultColumnsExpenseItem: IFColumnSelectTable[] =
  [
    { headerText: 'ExpenseItem code', field: 'key', width: 100 },
    { headerText: 'ExpenseItem name', field: 'label', width: 300 }
  ]
const defaultColumnsAccountExpense: IFColumnSelectTable[] =
  [
    { headerText: 'AccountNumber', field: 'key', width: 100 },
    { headerText: 'AccountName', field: 'label', width: 300 }
  ]
const defaultColumnsExpenseItemViewTree: IFColumnSelectTable[] =
  [
    { headerText: 'ExpenseItem code', field: 'key', width: 250 },
    { headerText: 'ExpenseItem name', field: 'label', width: 400 }
  ]
const defaultColumnsCurrency: IFColumnSelectTable[] =
  [
    { headerText: 'currencyCode', field: 'key', width: 100 },
    { headerText: 'currencyName', field: 'label', width: 300 }
  ]
const defaultColumnsAccount: IFColumnSelectTable[] =
  [
    { headerText: 'AccountCode', field: 'key', width: 100 },
    { headerText: 'AccountName', field: 'label', width: 300 }
  ]
const defaultColumnsAgreement: IFColumnSelectTable[] =
  [
    { headerText: 'Credit contract code', field: 'key', width: 100 },
    { headerText: 'Credit contract name', field: 'label', width: 300 }
  ]
const defaultColumnsLocation: IFColumnSelectTable[] =
  [
    { headerText: 'Bin location code', field: 'key', width: 100 },
    { headerText: 'Bin location name', field: 'name', width: 300 }
  ]
const defaultColumnsAssetSource: IFColumnSelectTable[] =
  [
    { headerText: 'Asset source code', field: 'key', width: 100 },
    { headerText: 'Asset source name', field: 'label', width: 300 }
  ]
const defaultColumnsLotNumber: IFColumnSelectTable[] =
  [
    { headerText: 'Lot number', field: 'key', width: 180 },
    { headerText: 'Date of manufacture', field: 'date', type: 'date', width: 180 }
  ]
const defaultColumnsDepartment: IFColumnSelectTable[] =
  [
    { headerText: 'DepartmentCode', field: 'key', width: 150 },
    { headerText: 'DepartmentName', field: 'label', width: 300 }
  ]
const defaultColumnsAsset: IFColumnSelectTable[] =
  [
    { headerText: 'Asset code', field: 'key', width: 100 },
    { headerText: 'Asset name', field: 'label', width: 300 }
  ]
const defaultColumnsGroupTSCD: IFColumnSelectTable[] =
  [
    { headerText: 'Group TSCD Code', field: 'key', width: 100 },
    { headerText: 'Group TSCD Name', field: 'label', width: 300 }
  ]
const defaultColumnsSupply: IFColumnSelectTable[] =
  [
    { headerText: 'CCDCCode', field: 'key', width: 100 },
    { headerText: 'CCDCName', field: 'label', width: 300 }
  ]
const defaultColumnsConstruction: IFColumnSelectTable[] =
  [
    { headerText: 'Code project', field: 'key', width: 100 },
    { headerText: 'Name project', field: 'label', width: 300 }
  ]
const defaultColumnsConstructionItemCode: IFColumnSelectTable[] =
  [
    { headerText: 'Construction item code', field: 'key', width: 200 },
    { headerText: 'Construction item name', field: 'label', width: 300 }
  ]
const defaultColumnsUnit: IFColumnSelectTable[] =
  [
    { headerText: 'Unit code', field: 'key', width: 200 },
    { headerText: 'Unit name', field: 'label', width: 300 }
  ]
const defaultColumnsUnits: IFColumnSelectTable[] =
  [
    { headerText: 'UnitCode', field: 'key', width: 150 },
    { headerText: 'UnitName', field: 'label', width: 300 }
  ]
const defaultColumnsRevenueExpenditure: IFColumnSelectTable[] =
  [
    { headerText: 'Revenue/expenditure code', field: 'key', width: 100 },
    { headerText: 'Revenue/expenditure name', field: 'label', width: 300 }
  ]

const defaultColumnsCostPeriod: IFColumnSelectTable[] =
  [
    { headerText: 'Cost period name', field: 'label', width: 300 },
    {
      headerText: 'Since',
      field: 'startDate',
      width: 100,
      template: (props: any) => {
        return (
          <Fragment>
            {props.startDate ? moment(new Date(props.startDate)).format('DD/MM/yyyy') : ''}
          </Fragment>
        )
      }
    },
    {
      headerText: 'To date',
      field: 'endDate',
      width: 100,
      template: (props: any) => {
        return (
          <Fragment>
            {props.endDate ? moment(new Date(props.endDate)).format('DD/MM/yyyy') : ''}
          </Fragment>
        )
      }
    }
  ]

const defaultColumnsPaymentTerm: IFColumnSelectTable[] =
  [
    { headerText: 'termCode', field: 'key', width: 150 },
    { headerText: 'termName', field: 'name', width: 400 }
  ]
const defaultColumnsPaymentTerm2: IFColumnSelectTable[] =
  [
    { headerText: 'termCode', field: 'key', width: 150 },
    { headerText: 'termName', field: 'name', width: 400 },
    { headerText: 'Debt date', field: 'day', width: 150 }
  ]
const defaultColumnsBank: IFColumnSelectTable[] =
  [
    { headerText: 'bankCode', field: 'key', width: 150 },
    { headerText: 'bankName', field: 'label', width: 400 }
  ]
const defaultColumnsAccountNumber2: any[] =
  [
    { headerText: 'AccountName', field: 'accountName', width: 120, dataIndex: 'accountName', key: 'accountName', title: t('AccountName') },
    { headerText: 'AccountNumber', field: 'label', width: 120, dataIndex: 'label', key: 'label', title: t('AccountNumber') },
    { headerText: 'Bank', field: 'name', width: 300, dataIndex: 'name', key: 'name', title: t('Bank') }
  ]
const defaultColumnLabel: any[] =  [{ headerText: '', field: 'label', width: 300, dataIndex: 'label', key: 'label', title: t('') }]
const defaultColumnsFactory: IFColumnSelectTable[] =
  [
    { headerText: 'Workshop code', field: 'key', width: 150 },
    { headerText: 'Workshop name', field: 'label', width: 400 }
  ]
const defaultColumnsCostComponents: IFColumnSelectTable[] =
  [
    { headerText: 'Cost element code', field: 'key', width: 150 },
    { headerText: 'Cost element name', field: 'label', width: 400 }
  ]
const defaultColumnsOrganization: IFColumnSelectTable[] =
  [
    { headerText: 'Organization code', field: 'key', width: 150 },
    { headerText: 'Organization name', field: 'label', width: 400 }
  ]
const defaultColumns: IFColumnSelectTable[] =
  [
    { headerText: 'Code', field: 'key', width: 150 },
    { headerText: 'Name', field: 'label', width: 300 }
  ]
const defaultColumnsPurchaseType: IFColumnSelectTable[] =
  [
    { headerText: 'purchaseTypeCode', field: 'key', width: 150 },
    { headerText: 'purchaseTypeName', field: 'label', width: 300 }
  ]
const defaultColumnsAllocation: IFColumnSelectTable[] =
  [
    { headerText: 'Allocation code', field: 'key', width: 100 },
    { headerText: 'Allocation name', field: 'label', width: 200 }
  ]
export const defaultColumnsCodeName: IFColumnSelectTable[] =
  [
    { headerText: 'Code', field: 'code', width: 150 },
    { headerText: 'Name', field: 'name', width: 300 }
  ]

const defaultTaxColumns: IFColumnSelectTable[] =
  [
    { headerText: 'TaxCode', field: 'key', width: 150 },
    { headerText: 'Tax Name', field: 'label', width: 200 },
    { headerText: 'taxPercent', field: 'taxPercent', width: 100 }
  ]

const defaultConstructionColumns: IFColumnSelectTable[] = // công trình
  [
    { headerText: 'Code project', field: 'key', width: 150 },
    { headerText: 'Name project', field: 'label', width: 200 }
  ]
const defaultLoanAgreementColumns: IFColumnSelectTable[] = // công trình
  [
    { headerText: 'LoanAgreementCode', field: 'key', width: 150 },
    {
      headerText: 'Disbursement date',
      field: 'date',
      width: 150,
      template: (props: any) => {
        return (
          <Fragment>
            {props.date ? moment(new Date(props.date)).format('DD/MM/yyyy') : ''}
          </Fragment>
        )
      }
    },
    { headerText: 'object_for_loan', field: 'objectName', width: 200 }
  ]
const defaultConstruction2Columns: IFColumnSelectTable[] = // hạng mục công trình
  [
    { headerText: 'Construction item code', field: 'key', width: 150 },
    { headerText: 'Construction item name', field: 'label', width: 200 }
  ]
const defaultColumnsExpense: IFColumnSelectTable[] =
  [
    { headerText: 'Cost item code', field: 'key', width: 170 },
    { headerText: 'Expense item name', field: 'name', width: 250 }
  ]

const defaultColumnsExpenditure: IFColumnSelectTable[] =
  [
    { headerText: 'Expenditure code', field: 'key', width: 100 },
    { headerText: 'Expenditure name', field: 'label', width: 300 }
  ]
const defaultColumnsRevenue: IFColumnSelectTable[] =
  [
    { headerText: 'Revenue code', field: 'key', width: 100 },
    { headerText: 'Revenue name', field: 'label', width: 300 }
  ]
export {
  defaultColumns,
  defaultColumnsProduct,
  defaultColumnsSOOrder,
  defaultColumnsSOContract,
  defaultColumnsSODepartment,
  defaultColumnsPOOrder,
  defaultColumnsPOContract,
  defaultColumnsWarehouse,
  defaultColumnsAccountNumber,
  defaultColumnsVendor,
  defaultColumnsEmployee,
  defaultColumnsCustomer,
  defaultColumnsObject,
  defaultColumnsProductionOrder,
  defaultColumnsBankAccount,
  defaultColumnsExpenseItem,
  defaultColumnsGroupProduct,
  defaultColumnsSignature,
  defaultColumnsCurrency,
  defaultColumnsAccount,
  defaultColumnsDepartment,
  defaultColumnsAccountPeriod,
  defaultColumnsAsset,
  defaultColumnsConstruction,
  defaultColumnsConstructionItemCode,
  defaultColumnsUnit,
  defaultColumnsAccountLogin,
  defaultColumnsSupply,
  defaultColumnsCostPeriod,
  defaultColumnsBank,
  defaultColumnsAccountNumber2,
  defaultColumnsFactory,
  defaultColumnsPaymentTerm,
  defaultColumnsPaymentTerm2,
  defaultColumnsOrganization,
  defaultColumnsCostComponents,
  defaultColumnsPurchaseInvoice,
  defaultTaxColumns,
  defaultConstructionColumns,
  defaultConstruction2Columns,
  defaultLoanAgreementColumns,
  defaultColumnsRevenueExpenditure,
  defaultColumnsExpense,
  defaultColumnsGroupVendor,
  defaultColumnsExpenseItemViewTree,
  defaultColumnsRevenue,
  defaultColumnsExpenditure,
  defaultColumnsArea,
  defaultColumnsLotNumber,
  defaultColumnsAssetSource,
  defaultColumnsLocation,
  defaultColumnsAgreement,
  defaultColumnsAccountExpense,
  defaultColumnsUnits,
  defaultColumnsGroupTSCD,
  defaultColumnsAllocation,
  defaultColumnsProduct2,
  defaultColumnsPurchaseType,
  defaultColumnsIndustry,
  defaultColumnsProductNCC,
  defaultColumnsSaleOrder,
  defaultColumnsSaleOrder1,
  defaultColumnLabel
}