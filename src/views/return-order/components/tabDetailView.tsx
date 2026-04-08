import { Fragment} from 'react'
import { useTranslation } from 'react-i18next'
import { BeEditTable, IBeColumnTable, ICommandSettings, IWrapSettings } from 'be-table-template'
import { defaultNumericConfig } from '@src/domain/constants/constantConfigNumeric'
import { typeDecimal } from '@src/utility/Utils'

const TabDetailView = (props: any) => {
  const {
    dataItem
  } = props
  const {t} = useTranslation()
  const localConfig = localStorage.getItem('configNumeric')
  const config = localConfig ? JSON.parse(localConfig) : defaultNumericConfig
  const columnsDetail: IBeColumnTable[] = [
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
      editType: 'text',
      headerText: 'productCode',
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
      maxWidth: 450,
      fixedType: 'left'
    },
    {
      field: 'purchaseOrderCode',
      headerText: "Purchase order",
      editType: 'text',
      visible: true,
      width: 200,
      minWidth: 150,
      maxWidth: 350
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
      field: 'quantityReturn',
      headerText: "quantityReturn",
      type: 'number',
      editType: 'numeric',
      // haveSum: true,
      editEnable: true,
      visible: true,
      textAlign: 'right',
      width: 150,
      minWidth: 100,
      maxWidth: 300
    },
    {
      field: 'unitPrice',
      type: 'number',
      editType: 'numeric',
      editEnable: true,
      headerText: "returnUnitPrice",
      textAlign: 'right',
      visible: true,
      width: 150,
      minWidth: 100,
      maxWidth: 400
    },
    {
      field: 'unitPriceExchange',
      type: 'number',
      editType: 'numeric',
      headerText: "returnUnitPriceExchange",
      textAlign: 'right',
      visible: dataItem.currencyCode !== 'VND',
      width: 300,
      minWidth: 150,
      maxWidth: 600
    },
    {
      field: 'amountNoTax',
      type: 'number',
      editType: 'numeric',
      headerText: "amountNoTaxDes",
      textAlign: 'right',
      haveSum: true,
      visible: true,
      width: 200,
      minWidth: 200,
      maxWidth: 400
    },
    {
      field: 'amountNoTaxExchange',
      type: 'number',
      editType: 'numeric',
      headerText: "totalAmountNoTaxExchange",
      textAlign: 'right',
      haveSum: true,
      visible: dataItem.currencyCode !== 'VND',
      width: 300,
      minWidth: 150,
      maxWidth: 600
    },
    {
      field: 'tax',
      headerText: "tax",
      editType: 'text',
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'amountTax',
      type: 'number',
      editType: 'numeric',
      headerText: "amountTax",
      textAlign: 'right',
      haveSum: true,
      visible: true,
      width: 200,
      minWidth: 150,
      maxWidth: 400
    },
    {
      field: 'amountTaxExchange',
      type: 'number',
      editType: 'numeric',
      headerText: "amountTaxExchange",
      textAlign: 'right',
      haveSum: true,
      visible:dataItem.currencyCode !== 'VND',
      width: 300,
      minWidth: 150,
      maxWidth: 600
    },
    {
      field: 'totalAmount',
      type: 'number',
      editType: 'numeric',
      headerText: "totalAmountTaxDes",
      textAlign: 'right',
      haveSum: true,
      visible: true,
      width: 200,
      minWidth: 200,
      maxWidth: 500
    },
    {
      field: 'totalAmountTaxExchange',
      type: 'number',
      editType: 'numeric',
      headerText: "totalAmountTaxExchange",
      textAlign: 'right',
      haveSum: true,
      visible: dataItem.currencyCode !== 'VND',
      width: 300,
      minWidth: 250,
      maxWidth: 600
    },
    {
      field: 'reasonReturnName',
      headerText: "Reason return",
      editType: 'text',
      editEnable: true,
      visible: true,
      width: 300,
      minWidth: 300,
      maxWidth: 600
    }
    // {
    //   field: 'note',
    //   headerText: "Note",
    //   editType: 'text',  
    //   editEnable: true,
    //   visible: true,
    //   width: 250,
    //   minWidth: 200,
    //   maxWidth: 400
    // },
  ]
  const wrapSettings: IWrapSettings = { wrapMode: 'Header' }
  const commandSettings: ICommandSettings = {
    confirmDialog: true
  }
  return (
    <Fragment>
      <BeEditTable
        key={'dataCEE'}
        dataSource={dataItem?.details}
        showBottomToolbar={false}
        showTopToolbar={false}
        haveSum={true}
        addDisable
        editDisable
        columns={columnsDetail}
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
      />
    </Fragment>
  )
}

export default TabDetailView