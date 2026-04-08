import {Fragment} from "react"
import { headerTemplate } from '@src/utility/Common'
import { IGridColumns } from "@src/domain/interfaces/IGridColumns"
import { getOption } from "@src/utility/stores/getOption"
import { findItem } from "@src/utility/Utils"

const statusTemplate = (props: any) => {
  const optionStatusActive = getOption({name: 'TRANG_THAI_SU_DUNG'})
  return (
    <Fragment>
      {findItem(optionStatusActive, 'value', props.status)?.label}
    </Fragment>
  )
}

export const headerColumns: IGridColumns[] = [

  {
    isPrimaryKey: true,
    field: 'documentNumber',
    headerText: "documentNumber",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'date',
    headerText: "date",
    visible: true,
    width: 180,
    maxWidth: 200,
    minWidth: 160,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'customsClearanceNo',
    headerText: "customsClearanceNo",
    visible: true,
    width: 80,
    maxWidth: 200,
    minWidth: 160,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'expectedDeliveryDate',
    headerText: "expectedDeliveryDate",
    visible: true,
    width: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'actualDeliveryDate',
    headerText: "actualDeliveryDate",
    visible: true,
    width: 80,
    headerTemplate

  },
  {
    isPrimaryKey: true,
    field: 'externalDocumentNumber',
    headerText: "externalDocumentNumber",
    visible: true,
    width: 80,
    headerTemplate
  },
  {
    isPrimaryKey: false,
    field: 'status',
    headerText: "Status",
    visible: true,
    width: 110,
    headerTemplate,
    template: statusTemplate
  }
]

export const ColumnsDocument = [

  {
    isPrimaryKey: true,
    field: 'orderNumber',
    headerText: "OrderNumber",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'itemID',
    headerText: "ItemID",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'itemName',
    headerText: "productName",
    visible: true,
    width: 180,
    maxWidth: 200,
    minWidth: 160,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'vendor',
    headerText: "Vendor",
    visible: true,
    width: 180,
    maxWidth: 200,
    minWidth: 160,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'warehouseID',
    headerText: "WarehouseID",
    visible: true,
    width: 80,
    maxWidth: 200,
    minWidth: 160,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'qtyPackingList',
    headerText: "QtyPackingList",
    visible: true,
    width: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'quantity',
    headerText: "Quantity",
    visible: true,
    width: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'tolerance',
    headerText: "Tolerance",
    visible: true,
    width: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'note',
    headerText: "Note",
    visible: true,
    width: 80,
    headerTemplate
  }
]

export const ColumnsItemReceipt = [

  {
    isPrimaryKey: true,
    field: 'date',
    headerText: "Date",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'employee',
    headerText: "Employee",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'receipt',
    headerText: "Receipt",
    visible: true,
    width: 180,
    maxWidth: 200,
    minWidth: 160,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'quantityReceipt',
    headerText: "QuantityReceipt",
    visible: true,
    width: 180,
    maxWidth: 200,
    minWidth: 160,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'status',
    headerText: "Status",
    visible: true,
    width: 180,
    maxWidth: 200,
    minWidth: 160,
    headerTemplate,
    template: statusTemplate
  },
  {
    isPrimaryKey: true,
    field: 'note',
    headerText: "Note",
    visible: true,
    width: 180,
    maxWidth: 200,
    minWidth: 160,
    headerTemplate
  }
]