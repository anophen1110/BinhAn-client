import { Fragment, useContext } from 'react'
import { IContext, ImportWarehouseContext } from '../useContext'
import { BeEditTable, IBeColumnTable, ICommandSettings, IWrapSettings } from 'be-table-template'
import { useTranslation } from 'react-i18next'
import { defaultNumericConfig } from '@src/domain/constants/constantConfigNumeric'
import { typeDecimal } from '@src/utility/Utils'

const TabOrderDetailView = () => {
  const {
    dataSetIW
  } = useContext<IContext>(ImportWarehouseContext)
  const {t} = useTranslation()
  const wrapSettings: IWrapSettings = { wrapMode: 'Header' }
  const commandSettings: ICommandSettings = {
    confirmDialog: true
  }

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
      field: 'purchaseOrderCode',
      headerText: "Purchase order",
      editType: 'text',
      visible: true,
      width: 200,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'stockQuantity',
      headerText: "StockQuantity",
      type: 'number',
      editType: 'numeric',
      visible: true,
      textAlign: 'right',
      width: 150,
      minWidth: 100,
      maxWidth: 250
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
      field: 'quantityOrder',
      headerText: "quantityOrder",
      type: 'number',
      editType: 'numeric',
      haveSum: true,
      editEnable: false,
      visible: true,
      textAlign: 'right',
      width: 150,
      minWidth: 100,
      maxWidth: 300
    },
    {
      field: 'quantityRequest',
      headerText: "quantityRequest",
      type: 'number',
      editType: 'numeric',
      haveSum: true,
      editEnable: true,
      visible: true,
      textAlign: 'right',
      width: 150,
      minWidth: 100,
      maxWidth: 300
    },
    {
      field: 'quantityImported',
      headerText: "quantityImportActual",
      type: 'number',
      editType: 'numeric',
      haveSum: true,
      editEnable: false,
      visible: true,
      textAlign: 'right',
      width: 150,
      minWidth: 100,
      maxWidth: 300
    },
    {
      field: 'expectedDate',
      type: 'date',
      editType: 'date',
      headerText: 'expectedDate',
      textAlign: 'center',
      width: 150,
      minWidth: 150,
      maxWidth: 200
    },
    {
      field: 'note',
      headerText: "Note",
      editType: 'text',
      visible: true,
      width: 250,
      minWidth: 200,
      maxWidth: 500
    }
  ]
  const localConfig = localStorage.getItem('configNumeric')
  const config = localConfig ? JSON.parse(localConfig) : defaultNumericConfig
  return (
    <Fragment>
      <BeEditTable
        key={'dataCEE'}
        dataSource={dataSetIW?.modalView?.listDetail}
        showBottomToolbar={false}
        showTopToolbar={false}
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