import { IFColumnSelectTable } from "react-table-edit"
import { numericFormatted } from "./Utils"
import Avatar from "@components/avatar"

export const columnsSelectTable_Contract: IFColumnSelectTable[] = [
  { field: 'code', headerText: 'contractNumber',  textAlign: 'left', width: 160, minWidth: 160  },
  { field: 'signDate', headerText: 'signDate', textAlign: 'center', width: 150, minWidth: 150, type: 'date' }
]

export const columnsSelectTable_Employee: IFColumnSelectTable[] = [
  { field: 'key', headerText: 'LoginName',  textAlign: 'left', width: 160, minWidth: 160  },
  { field: 'label', headerText: 'Full name', textAlign: 'left', width: 300, minWidth: 300 }
]
export const columnsSelectTable_Product: any[] = [
  { field: 'code', dataIndex: 'code', headerText: 'productCode', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 200, minWidth: 160, fixedType: 'left'  },
  { field: 'name', dataIndex: 'name', headerText: 'productName', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 400, minWidth: 300 },
  { field: 'stockQuantity', dataIndex: 'stockQuantity', headerText: 'StockQuantity', headerTextAlign: 'center', showTooltip: true, textAlign: 'right', width: 100, minWidth: 100, type: 'number', template: (props: any) => numericFormatted({value: props.rowData.stockQuantity, type: 'quantity'})}
]
export const columnsSelectTable_Product2: any[] = [
  { field: 'code', dataIndex: 'code', headerText: 'ProductCodeNBDes', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 200, minWidth: 160, fixedType: 'left'  },
  { field: 'name', dataIndex: 'name', headerText: 'ProductNameNBDes', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 400, minWidth: 300 },
  { field: 'supplierProductCode', dataIndex: 'supplierProductCode', headerText: 'ProductCodeNCCDes', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 230, minWidth: 160, fixedType: 'left'  },
  { field: 'supplierProductName', dataIndex: 'supplierProductName', headerText: 'ProductNameNCCDes', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 400, minWidth: 300 }
]
export const columnsSelectTable_Product3: any[] = [
  { field: 'customerProductCode', dataIndex: 'customerProductCode', headerText: 'ProductCodeKHDes', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 200, minWidth: 160, fixedType: 'left'  },
  { field: 'customerProductName', dataIndex: 'customerProductName', headerText: 'ProductNameKHDes', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 400, minWidth: 300 },
  { field: 'code', dataIndex: 'code', headerText: 'ProductCodeNBDes', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 230, minWidth: 160, fixedType: 'left'  },
  { field: 'name', dataIndex: 'name', headerText: 'ProductNameNBDes', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 400, minWidth: 300 }
]
export const columnsSelectTable_Code_Name: any[] = [
  { field: 'code', headerText: 'Code', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 150, minWidth: 150, fixedType: 'left'  },
  { field: 'name', headerText: 'Name', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 350, minWidth: 300 }
]

export const columnsSelectTable_Manufacturers: any[] = [
  { field: 'code', headerText: 'Code', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 100, minWidth: 150, fixedType: 'left'  },
  { field: 'name', headerText: 'Name', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 150, minWidth: 300 }
]

export const columnsSelectTable_finishedProductName: any[] = [
  { field: 'productCode', headerText: 'FinishedProductCode', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 160, minWidth: 160, fixedType: 'left'  },
  { field: 'productName', headerText: 'FinishedProductName', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 300, minWidth: 300 }
]
export const columnsSelectTable_Code_CodeInternal: any[] = [
  { field: 'code', headerText: 'SoNumberNB', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 160, minWidth: 160, fixedType: 'left'  },
  { field: 'saleOrderCode', headerText: 'SoNumberKD', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 150, minWidth: 150 }
]
export const columnsSelectTable_Key_Label: any[] = [
  { field: 'key', headerText: 'Code', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 160, minWidth: 160, fixedType: 'left'  },
  { field: 'label', headerText: 'Name', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 300, minWidth: 300 }
]
export const columnsSelectTable_Area: any[] = [
  {
    field: 'key',
    headerText: 'Code',
    headerTextAlign: 'left',
    showTooltip: true,
    textAlign: 'left',
    width: 160,
    minWidth: 160,
    fixedType: 'left'
  },
  {
    field: 'name',
    headerText: 'Name',
    headerTextAlign: 'left',
    showTooltip: true,
    textAlign: 'left',
    width: 300,
    minWidth: 300
  }
]
export const columnsSelectTable_AccountNumber: any[] = [
  { field: 'key', headerText: 'AccountNumber', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 160, minWidth: 160, fixedType: 'left'  },
  { field: 'bankCode', headerText: 'Bank', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 300, minWidth: 300 }
]
export const columnsSelectTable_AccountNumber2: any[] = [
  { field: 'accountName', headerText: 'AccountName', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 200 },
  { field: 'label', headerText: 'AccountNumber', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 150 },
  { field: 'bankName', headerText: 'Bank', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 300 }
]

export const columnsSelectTable_Img_Code_Name: any[] = [
  { 
    field: 'image', 
    headerText: 'Image',
    headerTextAlign: 'left', 
    type:'string',
    showTooltip: true, 
    textAlign: 'left',
    width: 80, 
    minWidth: 80, 
    fixedType: 'left',
    template: (props: any) => {
      return <Avatar img={props?.image ?? ''} content={props?.name ?? ''} imgHeight={23} imgWidth={23} />
    }
  },
  {field: 'code', headerText: 'Code', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 130, minWidth: 120, maxWidth: 200, fixedType: 'left' },
  { field: 'name', headerText: 'Name', headerTextAlign: 'left', showTooltip: true, textAlign: 'left', width: 500, minWidth: 300, maxWidth: 800 }
]