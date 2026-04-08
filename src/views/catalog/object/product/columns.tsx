import { Fragment } from "react"
import { useTranslation } from "react-i18next"
import { IGridColumns } from "@src/domain/interfaces/IGridColumns"
import {CDN_URL_VIEW} from "@src/domain/constants"
import { headerTemplate, statusTemplate } from "@src/utility/Common"
import { isObjEmpty } from "@src/utility/Utils"
import avatarDefault from '@src/assets/images/avatars/default-pro.jpg'
import { dateTemplate, dateTimeTemplate, numberQuantityTemplate, numberUnitpriceOverseaTemplate } from "@src/utility/tableTemplate"

export const optionYesNO = [
  {
    value: 1,
    label: "Yes"
  },
  {
    value: 0,
    label: "No"
  }
]

export const tierPriceMethod = [
  {
    value: 0,
    label: "Fixed price"
  },
  {
    value: 1,
    label: "Adjustfixed reduction"
  },
  {
    value: 2,
    label: "Percentage reduction"
  }
]

const pictureTemplate = (props: any) => {
  const img: string | null | undefined = props.image
  return (
    <Fragment>
      {img === null || img === undefined || img === "" ? (
        <img src={avatarDefault} width={30} alt={''} />
      ) : (
        <>
          {img.startsWith("http") ? (
            <img src={img} width={30} alt={''} />
          ) : (
            <img
              alt={''}
              src={`${CDN_URL_VIEW}/${img}`}
              width={30}
              onError={(event: any) => {
                event.target.src = ""
              }}
            />
          )}
        </>
      )}
    </Fragment>
  )
}
const pictureTemplateRelated = (props: any) => {
  const img: string | null | undefined = props.image
  return (
    <Fragment>
      {img === null || img === undefined || img === "" ? (
        <div></div>
      ) : (
        <>
          {img.startsWith("http") ? (
            <img src={img} height={60} alt='' />
          ) : (
            <img
              alt={''}
              src={`${CDN_URL_VIEW}/${img}`}
              height={60}
              onError={(event: any) => {
                event.target.src = ""
              }}
            />
          )}
        </>
      )}
    </Fragment>
  )
}
const attrTemp = (props: any) => {
  return (
    <Fragment>
      {props.attr?.filter((a:any) => !isObjEmpty(a)).map((a:any, i:number) => (
        <div key={i}>{Object.keys(a)} : {Object.values(a)}</div>
      ))}
    </Fragment>
  )
}
const booleanParams = { params: { checked: false } }
const filterOptions = { operator: "contains", mode: "Immediate" }
export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: false,
    field: "image",
    headerText: "Image",
    visible: true,
    textAlign: "center",
    width: 50,
    minWidth: 40,
    maxWidth: 65,
    headerTemplate,
    template: pictureTemplate,
    allowFiltering: false
  },
  {
    isPrimaryKey: true,
    field: "code",
    headerText: "productCode",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 125,
    minWidth: 100,
    maxWidth: 150,
    headerTemplate,
    type: "string",
    filter: filterOptions
  },
  {
    isPrimaryKey: true,
    field: "name",
    headerText: "productName",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 200,
    minWidth: 150,
    maxWidth: 350,
    headerTemplate,
    textAlign: "left",
    type: "string",
    filter: filterOptions
  },
  {
    isPrimaryKey: false,
    field: "price",
    headerText: "Price",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 100,
    minWidth: 100,
    maxWidth: 150,
    headerTemplate,
    template: numberUnitpriceOverseaTemplate,
    textAlign: "right",
    type: "number",
    typeFilter: "Number"
  },
  {
    isPrimaryKey: false,
    field: "stockQuantity",
    headerText: "StockQuantity",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 100,
    minWidth: 100,
    maxWidth: 150,
    headerTemplate,
    template: numberQuantityTemplate,
    textAlign: "right",
    type: "string",
    typeFilter: "Number"
  },
  {
    isPrimaryKey: false,
    field: "productType",
    headerText: "Product type",
    visible: true,
    width: 140,
    minWidth: 100,
    maxWidth: 150,
    clipMode: "EllipsisWithTooltip",
    type: "string",
    allowFiltering: true,
    typeFilter: "Checkbox",
    hideOperator: true
  },
  {
    isPrimaryKey: false,
    field: "channel",
    headerText: "InfomationChannel",
    clipMode: "EllipsisWithTooltip",
    visible: false,
    width: 125,
    minWidth: 100,
    maxWidth: 150,
    headerTemplate,
    type: "string",
    filter: filterOptions
  },
  {
    isPrimaryKey: false,
    field: "store",
    headerText: "Store",
    visible: false,
    clipMode: "EllipsisWithTooltip",
    width: 125,
    minWidth: 100,
    maxWidth: 150,
    headerTemplate,
    type: "string",
    filter: filterOptions
  },
  {
    isPrimaryKey: false,
    field: "brand",
    headerText: "Product brand",
    visible: true,
    clipMode: "EllipsisWithTooltip",
    width: 125,
    minWidth: 100,
    maxWidth: 150,
    headerTemplate,
    type: "string",
    filter: filterOptions
  },
  {
    isPrimaryKey: false,
    field: "manufacturer",
    headerText: "Manufacturers",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 250,
    headerTemplate,
    type: "string",
    filter: filterOptions
  },
  {
    isPrimaryKey: false,
    field: "sku",
    headerText: "Sku",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 125,
    minWidth: 100,
    maxWidth: 150,
    headerTemplate,
    type: "string",
    filter: filterOptions
  },
  {
    isPrimaryKey: false,
    field: "warehouse",
    headerText: "Warehouse",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 125,
    minWidth: 100,
    maxWidth: 150,
    headerTemplate,
    type: "string",
    filter: filterOptions
  },
  {
    isPrimaryKey: false,
    field: "status",
    headerText: "Status",
    visible: true,
    width: 100,
    minWidth: 90,
    maxWidth: 125,
    headerTemplate,
    template: statusTemplate,
    clipMode: "EllipsisWithTooltip",
    textAlign: "center",
    type: "string",
    typeFilter: "Checkbox",
    hideOperator: true
  },
  {
    isPrimaryKey: false,
    field: "createdByName",
    headerText: "Created By",
    clipMode: "EllipsisWithTooltip",
    visible: false,
    width: 125,
    minWidth: 100,
    maxWidth: 150,
    headerTemplate,
    type: "string"
  },
  {
    isPrimaryKey: false,
    field: "createdDate",
    headerText: "Created Date",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 125,
    minWidth: 100,
    maxWidth: 150,
    headerTemplate,
    type: "string",
    template: dateTimeTemplate
  },
  {
    isPrimaryKey: false,
    field: "updatedByName",
    headerText: "Updated By",
    clipMode: "EllipsisWithTooltip",
    visible: false,
    width: 125,
    minWidth: 100,
    maxWidth: 150,
    headerTemplate,
    type: "string"
  },
  {
    isPrimaryKey: false,
    field: "updatedDate",
    headerText: "Updated Date",
    clipMode: "EllipsisWithTooltip",
    visible: false,
    width: 125,
    minWidth: 100,
    maxWidth: 150,
    headerTemplate,
    type: "string",
    template: dateTimeTemplate
  }
]
export const headerColumnsVariant: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: "code",
    headerText: "productCode",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 125,
    minWidth: 100,
    maxWidth: 150,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: "name",
    headerText: "productName",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 200,
    minWidth: 150,
    maxWidth: 350,
    headerTemplate,
    textAlign: "left"
  },
  {
    isPrimaryKey: true,
    field: "attributesJson",
    headerText: "Attribute",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 200,
    minWidth: 150,
    maxWidth: 350,
    headerTemplate,
    textAlign: "left",
    template: attrTemp
  },
  {
    isPrimaryKey: false,
    field: "price",
    headerText: "Price",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 100,
    minWidth: 100,
    maxWidth: 150,
    textAlign:"right",
    headerTemplate,
    template: numberUnitpriceOverseaTemplate
  },
  {
    isPrimaryKey: false,
    field: "stockQuantity",
    headerText: "StockQuantity",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 100,
    minWidth: 100,
    maxWidth: 150,
    textAlign:"right",
    headerTemplate,
    template: numberQuantityTemplate
  },
  {
    isPrimaryKey: false,
    field: "status",
    headerText: "Status",
    visible: true,
    width: 100,
    minWidth: 90,
    maxWidth: 125,
    headerTemplate,
    template: statusTemplate,
    textAlign: "center",
    type: "string",
    typeFilter: "Checkbox",
    hideOperator: true
  }, 
  {
    isPrimaryKey: false,
    field: "createdDate",
    headerText: "Created Date",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 125,
    minWidth: 100,
    maxWidth: 150,
    headerTemplate,
    type: "string",
    template: dateTimeTemplate
  }
]

export const ColumnsTablePriceByQty = [
  {
    isPrimaryKey: true,
    field: "Quantity",
    headerText: "Quantity",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 130,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: "Price",
    headerText: "Price",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 130,
    textAlign:"right",
    headerTemplate
  }
]

export const ColumnsExpensePrice = [
  {
    isPrimaryKey: true,
    field: "expensePriceID",
    headerText: "ExpensePriceID",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: "100",
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: "expensePriceName",
    headerText: "ExpensePriceName",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: "100",
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: "percentValue",
    headerText: "PercentValue",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: "100",
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: "isChangeExpense",
    headerText: "IsChangeExpense",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: "100",
    headerTemplate,
    displayAsCheckBox: true,
    edit: booleanParams,
    editType: "booleanedit"
  }
]

export const ColumnsAttribute = [
  {
    isPrimaryKey: true,
    field: "attributeID",
    headerText: "AttributeID",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: "100",
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: "displayType",
    headerText: "DisplayType",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: "100",
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: "attributeValueID",
    headerText: "AttributeValueID",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: "100",
    headerTemplate
  }
]

export const ItemStructure = [
  {
    isPrimaryKey: true,
    field: "ItemStructureID",
    headerText: "ItemStructureID",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: "100",
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: "ItemStructureName",
    headerText: "ItemStructureName",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: "100",
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: "UnitID",
    headerText: "UnitID",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: "100",
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: "ItemName",
    headerText: "ItemName",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: "100",
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: "status",
    headerText: "status",
    visible: true,
    width: "100",
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: "UnitName",
    headerText: "UnitName",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: "100",
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: "Quantity",
    headerText: "Quantity",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: "100",
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: "Note",
    headerText: "Note",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: "100",
    headerTemplate
  }
]
export const headerColumnsWarehouse: IGridColumns[] = [
  {
    isPrimaryKey: false,
    field: "id",
    headerText: "Warehouse",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: "0",
    headerTemplate
  },
  {
    isPrimaryKey: false,
    field: "name",
    headerText: "Warehouse",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 250,
    minWidth: 200,
    maxWidth: 300,
    headerTemplate
  },
  {
    isPrimaryKey: false,
    field: "stockQuantity",
    headerText: "StockQuantity",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 120,
    minWidth: 100,
    maxWidth: 140,
    textAlign:"right",
    headerTemplate,
    template: numberQuantityTemplate
  },
  {
    isPrimaryKey: false,
    field: "reservedQuantity",
    headerText: "ReservedQuantity",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 120,
    minWidth: 100,
    maxWidth: 140,
    textAlign:"right",
    headerTemplate,
    template: numberQuantityTemplate
  },
  {
    isPrimaryKey: false,
    field: "plannedQuantity",
    headerText: "PlannedQuantity",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 120,
    minWidth: 100,
    maxWidth: 140,
    textAlign:"right",
    headerTemplate,
    template: numberQuantityTemplate
  }
]
export const headerColumnsPackage: IGridColumns[] = [
  {
    isPrimaryKey: false,
    field: "id",
    headerText: "",
    visible: true,
    width: "0",
    headerTemplate
  },
  {
    isPrimaryKey: false,
    field: "name",
    headerText: "Package",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 250,
    minWidth: 200,
    maxWidth: 300,
    headerTemplate
  },
  {
    isPrimaryKey: false,
    field: "weight",
    headerText: "Real weight",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 120,
    minWidth: 100,
    maxWidth: 140,
    textAlign:"right",
    headerTemplate,
    template: numberQuantityTemplate
  },
  {
    isPrimaryKey: false,
    field: "length",
    headerText: "Length",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 120,
    minWidth: 100,
    maxWidth: 140,
    textAlign:"right",
    headerTemplate,
    template: numberQuantityTemplate
  },
  {
    isPrimaryKey: false,
    field: "width",
    headerText: "Width",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 120,
    minWidth: 100,
    maxWidth: 140,
    textAlign:"right",
    headerTemplate,
    template: numberQuantityTemplate
  },
  {
    isPrimaryKey: false,
    field: "height",
    headerText: "Height",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 120,
    minWidth: 100,
    maxWidth: 140,
    textAlign:"right",
    headerTemplate,
    template: numberQuantityTemplate
  }
]
export const headerColumnsSpecialAttribute: IGridColumns[] = [
  {
    isPrimaryKey: false,
    field: "specificationAttributeName",
    headerText: "Specification attribute name",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 140,
    minWidth: 120,
    maxWidth: 160,
    headerTemplate
  },
  {
    isPrimaryKey: false,
    field: "optionName",
    headerText: "Option",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 140,
    minWidth: 120,
    maxWidth: 160,
    headerTemplate
  }
]
export const headerColumnsProductAttribute: IGridColumns[] = [
  {
    isPrimaryKey: false,
    field: "name",
    headerText: "Product attribute name",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 140,
    minWidth: 120,
    maxWidth: 160,
    headerTemplate
  },
  {
    isPrimaryKey: false,
    field: "opt",
    headerText: "Option",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 140,
    minWidth: 120,
    maxWidth: 160,
    headerTemplate
  }
]
export const headerColumnsProductAttributeCombination: IGridColumns[] = [
  {
    field: "name",
    headerText: "Product attribute name",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 200,
    minWidth: 180,
    maxWidth: 250,
    headerTemplate
  },
  {
    field: "isActive",
    headerText: "Active",
    visible: true,
    width: 100,
    minWidth: 100,
    maxWidth: 100,
    headerTemplate
  },
  {
    field: "price",
    headerText: "Price",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 100,
    minWidth: 100,
    maxWidth: 100,
    textAlign:"right",
    headerTemplate
  },
  {
    field: "sku",
    headerText: "SKU",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 100,
    minWidth: 100,
    maxWidth: 100,
    headerTemplate
  },
  {
    field: "stockQuantity",
    headerText: "StockQuantity",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 100,
    minWidth: 100,
    maxWidth: 100,
    textAlign:"right",
    headerTemplate
  }
]
export const headerColumnsProductRelated: IGridColumns[] = [
  {
    isPrimaryKey: false,
    field: "image",
    headerText: "Image",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    textAlign: "center",
    width: 20,
    minWidth: 20,
    maxWidth: 25,
    headerTemplate,
    template: pictureTemplateRelated,
    allowFiltering: false
  },
  {
    field: "code",
    headerText: "productCode",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 100,
    minWidth: 100,
    maxWidth: 280,
    headerTemplate
  },
  {
    field: "name",
    headerText: "productName",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 240,
    minWidth: 220,
    maxWidth: 460,
    headerTemplate
  }
]

const calculationMethodTemp = (props: any) => {
  const {t} = useTranslation()
  return (
    <Fragment>
      {t(tierPriceMethod.find((a:any) => a.value === props.calculationMethod)?.label ?? '')}
    </Fragment>
  )
}

const payRequiredTemp = (props: any) => {
  const {t} = useTranslation()
  return (
    <Fragment>
      {t(optionYesNO.find((a:any) => a.value === props.payRequired)?.label ?? '')}
    </Fragment>
  )
}

export const headerColumnsServiceAdd: IGridColumns[] = [
  {
    isPrimaryKey: false,
    field: 'serviceAddName',
    headerText: 'Service name',
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 140,
    minWidth: 120,
    maxWidth: 160,
    headerTemplate
  },
  {
    field: 'calculationMethod',
    headerText: 'Calculation method',
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 140,
    minWidth: 120,
    maxWidth: 160,
    headerTemplate,
    template: calculationMethodTemp
  },
  {
    field: 'payRequired',
    headerText: 'Pay required',
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 140,
    minWidth: 120,
    maxWidth: 160,
    headerTemplate,
    template: payRequiredTemp
  },
  {
    field: 'price',
    headerText: 'Value',
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 140,
    minWidth: 120,
    maxWidth: 160,
    textAlign:"right",
    headerTemplate,
    template: numberUnitpriceOverseaTemplate
  },
  {
    field: 'minPrice',
    headerText: 'MinPrice',
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 140,
    minWidth: 120,
    maxWidth: 160,
    textAlign:"right",
    headerTemplate,
    template: numberUnitpriceOverseaTemplate
  },
  {
    field: 'maxPrice',
    headerText: 'MaxPrice',
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 140,
    minWidth: 120,
    maxWidth: 160,
    textAlign:"right",
    headerTemplate,
    template: numberUnitpriceOverseaTemplate
  },
  {
    isPrimaryKey: false,
    field: 'currencyCode',
    headerText: 'Currency',
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 140,
    minWidth: 120,
    maxWidth: 160,
    headerTemplate
  },
  {
    isPrimaryKey: false,
    field: 'status',
    headerText: 'Status',
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 140,
    minWidth: 120,
    maxWidth: 160,
    headerTemplate,
    template: statusTemplate
  }
]

export const headerColumnsTier: IGridColumns[] = [
  {
    field: 'quantity',
    headerText: 'Quantity',
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 140,
    minWidth: 120,
    maxWidth: 160,
    textAlign:"right",
    headerTemplate,
    template: numberQuantityTemplate
  },
  {
    field: 'price',
    headerText: 'Value',
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 140,
    minWidth: 120,
    maxWidth: 160,
    textAlign:"right",
    headerTemplate,
    template: numberUnitpriceOverseaTemplate
  },
  {
    field: 'method',
    headerText: 'Calculation method',
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 140,
    minWidth: 120,
    maxWidth: 160,
    headerTemplate
  },
  {
    field: 'startDate',
    headerText: 'Start date',
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 140,
    minWidth: 120,
    maxWidth: 160,
    headerTemplate,
    template: dateTemplate
  },
  {
    field: 'endDate',
    headerText: 'End date',
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 140,
    minWidth: 120,
    maxWidth: 160,
    headerTemplate,
    template: dateTemplate
  }
]
