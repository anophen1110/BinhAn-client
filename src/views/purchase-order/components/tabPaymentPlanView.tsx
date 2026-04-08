import {  Fragment } from 'react'
import { useTranslation } from 'react-i18next'
import { IPaymentPlan } from '@src/domain/models/IPaymentPlan'
import { BeEditTable, IBeColumnTable, ICommandSettings, IWrapSettings } from 'be-table-template'
import { defaultNumericConfig } from '@src/domain/constants/constantConfigNumeric'
import { typeDecimal } from '@src/utility/Utils'

interface IProp {
  table: IPaymentPlan[]
}
const TabPaymentPlanView = (propData: IProp) => {
  const {table} = propData
  const { t } = useTranslation()
  
  const typePayment = [
    {
      value: 1,
      label: t('Advance')
    },
    {
      value: 2,
      label: t('Payment order')
    }
  ]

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
      field: 'date',
      type: 'date',
      editType: 'date',
      headerText: 'Day',
      editEnable: true,
      width: 120,
      minWidth: 120,
      maxWidth: 120
    },
    {
      field: 'typePayment',
      headerText: "TypePayment",
      editType: 'text',
      visible: true,
      editEnable: false,
      template: (row: any) => typePayment.find((a: any) => a.value === row.rowData.typePayment)?.label,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'percent',
      type: 'number',
      editType: 'numeric',
      editEnable: true,
      headerText: 'PaymentPercent',
      width: 120,
      minWidth: 120,
      maxWidth: 120,
      textAlign: 'right'
    },
    {
      field: 'amount',
      type: 'number',
      editType: 'numeric',
      editEnable: true,
      headerText: 'AmountOfMoney',
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      textAlign: 'right'
    },
    {
      field: 'note',
      editType: 'text',
      headerText: 'Note',
      editEnable: true,
      width: 250,
      maxWidth: 400,
      minWidth: 120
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
      <div className='mt-50'>
        <BeEditTable
          key={'dataCEE'}
          dataSource={table?.sort((a: any, b: any) => {
            if (a.date < b.date) { return -1 }
            if (a.date > b.date) { return 1 }
            return 0
          })}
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
      </div >
    </Fragment>
  )
}

export default TabPaymentPlanView