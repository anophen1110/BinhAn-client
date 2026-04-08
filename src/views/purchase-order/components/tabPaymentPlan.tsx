import { Fragment } from 'react'
import { useTranslation } from 'react-i18next'
import { configNumber, numberConvertRate, roundExchangeMoney, roundOversea, roundRatio, typeDecimal } from '@src/utility/Utils'
import { GridComponent } from 'es-grid-template'
import { CellChangeArgs } from 'es-grid-template/lib/grid-component/type'
import { renderColumnsPaymentPlan } from '../columns'
import { UseFormGetValues, UseFormSetValue, UseFormWatch } from 'react-hook-form'
import { IFDataPurchaseOrder } from '@src/domain/models/IPurchaseOrder'
import { IPaymentPlan } from '@src/domain/models/IPaymentPlan'
import { getOption } from '@src/utility/stores/getOption'
import { sumValue } from '@src/utility/hooks/sumValue'

interface IProp {
  setValue: UseFormSetValue<IFDataPurchaseOrder>
  getValues: UseFormGetValues<IFDataPurchaseOrder>
  watch: UseFormWatch<IFDataPurchaseOrder>
  typeModalPO: any
}

const TabPaymentPlan = (propData: IProp) => {
  const { setValue, getValues, watch, typeModalPO } = propData
  const { t } = useTranslation()

  const typePayment = getOption({ name: 'TypePaymentPlan' })
  const isView = !(typeModalPO === 'Add' || typeModalPO === 'Edit' || typeModalPO === 'Duplicate')

  const headerColumns = renderColumnsPaymentPlan({
    isView,
    typePayment,
    watch
  })

  const onCellChange = (props: CellChangeArgs<IPaymentPlan>, handleCallback: any) => {
    const { rowData, indexRow, field, value } = props
    const data = getValues()
    if (field === 'percent') {
      rowData.amount = rowData.percent === 0 ? 0 : roundOversea(((rowData.percent ?? 0) * (data?.amountTotal ?? 0) / 100))
    }
    if (field === 'amount') {
      rowData.percent = rowData.amount === 0 ? 0 : roundRatio(((rowData.amount ?? 0) / (data?.amountTotal ?? 1) * 100))
    }
    if (field === 'typePayment' && value === 1) { // nếu là loại hoàn tất
      const _remain = data.listPaymentPlan.filter((a, i) => i !== indexRow)
      rowData.amount = data.amountTotal - sumValue(_remain, 'amount', 0)
      rowData.percent = 100 - sumValue(_remain, 'percent', 0)
    }
    rowData.amountQd = roundExchangeMoney(numberConvertRate(rowData.amount, data.calculation, data.exchangeRate, false))
    handleCallback(rowData, indexRow)
  }

  const toolbarBottomItems: any[] = [
    { key: 'ADD', title: 'Add item', position: 'Bottom', align: 'left' },
    { key: 'INSERT_AFTER', title: 'Insert item after', position: 'Bottom', align: 'left' },
    { key: 'INSERT_BEFORE', title: 'Insert item before', position: 'Bottom', align: 'left' },
    { key: 'DUPLICATE', title: 'Duplicate', position: 'Bottom', align: 'left' },
    { key: 'DELETE', title: 'Delete all item', position: 'Bottom', align: 'left' }
  ]

  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      setValue('listPaymentPlan', item.rows)
    }
  }

  return (
    <Fragment>
      <div className='mt-50'>
        <GridComponent
          key={'listPaymentPlan'}
          dataSource={watch('listPaymentPlan')}
          onDataChange={(e) => setValue('listPaymentPlan', e)}
          defaultValue={{}}
          minHeight={400}
          toolbarItems={toolbarBottomItems}
          columns={headerColumns ?? []}
          commandClick={commandClick}
          onCellChange={onCellChange}
          showToolbar={false}
          summary
          allowResizing
          t={t}
          format={{
            decimalSeparator: configNumber.decimalSeparatorDisplay,
            thousandSeparator: configNumber.thousandSeparatorDisplay,
            decimalScale: typeDecimal('quantity')
          }}
          editAble={!isView}
          showEmptyText={false}
        />
      </div>
    </Fragment>
  )
}

export default TabPaymentPlan