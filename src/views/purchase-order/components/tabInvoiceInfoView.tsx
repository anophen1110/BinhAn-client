import { Dispatch, Fragment, SetStateAction } from 'react'
import { IFDataPOInvoice } from '@src/domain/models/IPOInvoice'
import { BeEditTable, IBeColumnTable, ICommandSettings, IWrapSettings } from 'be-table-template'
import { useTranslation } from 'react-i18next'
import { defaultNumericConfig } from '@src/domain/constants/constantConfigNumeric'
import { typeDecimal } from '@src/utility/Utils'

export interface IFPropsDetail {
  data: IFDataPOInvoice[]
  setData: Dispatch<SetStateAction<IFDataPOInvoice[]>>
}

const TabInvoiceView = (props: IFPropsDetail) => {
  const {
    data
  } = props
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
      field: 'formNo',
      headerText: "FormNoInvoice",
      editType: 'text',
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    {
      field: 'serial',
      headerText: "Serial",
      editType: 'text',
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    {
      field: 'number',
      headerText: "numberInvoice",
      editType: 'text',
      visible: true,
      width: 150,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'date',
      type: 'date',
      editType: 'date',
      headerText: 'dateInvoice',
      textAlign: 'center', 
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 200
    },
    {
      field: 'note',
      editType: 'text',
      headerText: 'Note',
      visible: true,
      width: 120,
      minWidth: 120
    }
  ]

  const localConfig = localStorage.getItem('configNumeric')
  const config = localConfig ? JSON.parse(localConfig) : defaultNumericConfig
  return (
    <Fragment >
      <div className='mt-50'>
        <BeEditTable
          key={'dataCEE'}
          dataSource={data}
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
      </div>
    </Fragment>
  )
}

export default TabInvoiceView