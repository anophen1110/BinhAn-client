import { Fragment, useContext} from 'react'
import { IContext, PurchaserecommendContext } from '../useContext'
import { BeEditTable, IBeColumnTable, ICommandSettings, IWrapSettings } from 'be-table-template'
import { useTranslation } from 'react-i18next'
import { defaultNumericConfig } from '@src/domain/constants/constantConfigNumeric'
import { typeDecimal } from '@src/utility/Utils'

const TabOrderDetailView = () => {
  const { 
    dataItem
  } = useContext<IContext>(PurchaserecommendContext)
  const {t} = useTranslation()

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
    // {
    //   field: 'currencyName',
    //   headerText: "Currency",
    //   visible: true,
    //   width: 120,
    //   minWidth: 100,
    //   maxWidth: 150, 
    //   headerTemplate
    // },
    {
      field: 'unitName',
      headerText: "Unit",
      editType: "text",
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'quantityMin',
      headerText: "quantityMin",
      type: 'number',
      editType: 'numeric',
      visible: true,
      width: 120,
      maxWidth: 200,
      minWidth: 100,
      textAlign: 'right'
    },
    {
      field: 'price',
      headerText: "unitPrice",
      type: 'number',
      editType: 'numeric',
      visible: true,
      width: 150,
      maxWidth: 300,
      minWidth: 100,
      textAlign: 'right'
    },
    {
      field: 'note',
      headerText: "Note",
      editType: 'text',
      visible: true,
      width: 200,
      maxWidth: 550,
      minWidth: 150
    }
  ]

  const wrapSettings: IWrapSettings = { wrapMode: 'Header' }
  const commandSettings: ICommandSettings = {
    confirmDialog: true
  }
  const localConfig = localStorage.getItem('configNumeric')
  const config = localConfig ? JSON.parse(localConfig) : defaultNumericConfig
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
      />
    </Fragment>
  )
}

export default TabOrderDetailView