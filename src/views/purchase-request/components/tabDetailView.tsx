import { Fragment, useContext } from 'react'
import { PurchaseRequestContext } from '../useContext'
import { formatDate, numericFormatted, typeDecimal } from '@src/utility/Utils'
import { useTranslation } from "react-i18next"
import { Badge } from 'reactstrap'
import { BeEditTable, IBeColumnTable, ICommandSettings, ITemplateProps, IWrapSettings } from 'be-table-template'
import { defaultNumericConfig } from '@src/domain/constants/constantConfigNumeric'

const ModalOptionsComponent = () => {
  const { t } = useTranslation()

  const {
    dataItemPR,
    dataTableDetailPR,
    handleModalInventory,
    setDataInventory
  } = useContext(PurchaseRequestContext)

  const statusPr: any = {
    1: 'primary',
    0: 'info'
  }

  const styleCus = {
    width: '17px',
    height: '17px',
    display: 'flex',
    justifyContent: 'center',
    borderRadius: '10px',
    alignItems: 'center',
    marginLeft: '10px',
    cursor: 'pointer'
  }

  const wrapSettings: IWrapSettings = { wrapMode: 'Header' }
  const commandSettings: ICommandSettings = {
    confirmDialog: true
  }
  const localConfig = localStorage.getItem('configNumeric')
  const config = localConfig ? JSON.parse(localConfig) : defaultNumericConfig

  const headerColumns: IBeColumnTable[] = [
    {
      field: '',
      headerText: 'NO',
      textAlign: 'center',
      template: (props: any) => {
        return (props.indexRow + 1)
      },
      width: 70,
      minWidth: 70,
      maxWidth: 70,
      fixedType: 'left'
    },
    {
      field: 'productCode',
      headerText: 'productCode',
      editType: 'text',
      width: 150,
      minWidth: 150,
      maxWidth: 250,
      fixedType: 'left'
    },
    {
      field: 'productName',
      headerText: "productName",
      editType: 'text',
      visible: true,
      width: 200,
      minWidth: 200,
      maxWidth: 350,
      fixedType: 'left'
    },
    {
      field: 'origin',
      headerText: "origin",
      editType: 'text',
      visible: true,
      width: 150,
      minWidth: 100,
      maxWidth: 250

    },
    {
      field: 'stockQuantity',
      headerText: "StockQuantity",
      type: 'number',
      editType: 'numeric',
      visible: true,
      textAlign: 'right',
      width: 100,
      minWidth: 100,
      maxWidth: 250,
      template: (e: ITemplateProps) => {
        return (
          <div>
            <div className="d-flex justify-content-end">
              <div>
                {numericFormatted({ value: e.rowData.stockQuantity, type: 'quantity' })}
              </div>
              <div onClick={() => {
                if (e.rowData.productId) {
                  handleModalInventory()
                  setDataInventory(e)
                }
              }} color='light' style={styleCus} className='e-outline b-1'>
                i
              </div>
            </div>
          </div>
        )
      }
    },
    {
      field: 'unitName',
      headerText: "Unit",
      editType: 'text',
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'vendorName',
      editType: 'text',
      headerText: "Vendor",
      visible: true,
      width: 300,
      minWidth: 300,
      maxWidth: 500
    },
    {
      field: 'quantity',
      type: 'number',
      editType: 'numeric',
      headerText: "quantityRequest",
      visible: true,
      haveSum: true,
      textAlign: 'right',
      width: 150,
      minWidth: 150,
      maxWidth: 200
    },
    {
      field: 'quantityApproved',
      type: 'number',
      editType: 'numeric',
      headerText: "QuantityApproved",
      visible: dataItemPR?.status === 1,
      haveSum: true,
      textAlign: 'right',
      width: 150,
      minWidth: 150,
      maxWidth: 200
    },
    {
      field: 'unitPrice',
      editType: 'numeric',
      type: 'number',
      headerText: "UnitPriceExpected",
      visible: true,
      textAlign: 'right',
      width: 200,
      minWidth: 150,
      maxWidth: 400
    },
    {
      field: 'unitPriceExchange',
      type: 'number',
      editType: 'numeric',
      headerText: "UnitPriceExpectedExchange",
      textAlign: 'right',
      visible: dataItemPR.currencyCode !== 'VND',
      width: 300,
      minWidth: 150,
      maxWidth: 600
    },
    {
      field: 'amount',
      editType: 'numeric',
      type: 'number',
      headerText: "AmountExpected",
      visible: true,
      haveSum: true,
      textAlign: 'right',
      width: 200,
      minWidth: 150,
      maxWidth: 400
    },
    {
      field: 'amountExchange',
      type: 'number',
      editType: 'numeric',
      headerText: "AmountExpectedExchange",
      textAlign: 'right',
      haveSum: true,
      visible: dataItemPR.currencyCode !== 'VND',
      width: 300,
      minWidth: 150,
      maxWidth: 600
    },
    {
      field: 'deliveryDate',
      editType: 'date',
      editEnable: true,
      headerText: "DateNeed",
      textAlign: 'center',
      visible: true,
      width: 160,
      minWidth: 160,
      maxWidth: 300,
      template: (props: ITemplateProps) => {
        return (
          <Fragment>
            <span>{formatDate(props.rowData.deliveryDate)}</span>
          </Fragment>
        )
      }
    },
    {
      field: 'priorityLevel',
      headerText: "priorityLevel",
      visible: true,
      textAlign: 'center',
      width: 160,
      minWidth: 160,
      maxWidth: 300,
      template: (props: ITemplateProps) => {
        return (
          <Fragment>
            <Badge className='text-capitalize' color={statusPr[props.rowData.priorityLevel ?? 0]} pill>
              {props.rowData.priorityLevel === 0 ? t("Normal") : t("Urgent")}
            </Badge>
          </Fragment>
        )
      }
    },
    {
      field: 'note',
      headerText: "Note",
      editType: 'text',
      visible: true,
      width: 300,
      minWidth: 200,
      maxWidth: 400
    }
  ]

  return (
    <Fragment>
      <BeEditTable
        key={'parent'}
        dataSource={dataTableDetailPR}
        showBottomToolbar={false}
        showTopToolbar={false}
        haveSum={true}
        columns={headerColumns ?? []}
        gridLines={'Both'}
        commandSettings={commandSettings}
        allowTextWrap={true}
        wrapSettings={wrapSettings}
        t={t}
        format={{
          decimalSeparator: config.decimalSeparatorDisplay,
          thousandSeparator: config.thousandSeparatorDisplay,
          decimalScale: typeDecimal('quantity')
        }}
        addDisable
        editDisable
      />
    </Fragment>
  )
}

export default ModalOptionsComponent
