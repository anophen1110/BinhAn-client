import { Fragment, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { configNumber, typeDecimal } from '@src/utility/Utils'
import { UseFormGetValues, UseFormSetValue, UseFormWatch } from 'react-hook-form'
import { IFDataPurchaseOrder, IReceiptGoods } from '@src/domain/models/IPurchaseOrder'
import { getOption } from '@src/utility/stores/getOption'
import { defaultValueReceiptGoods } from '../function/modal'
import { GridComponent } from 'es-grid-template'
import { CellChangeArgs } from 'es-grid-template/lib/grid-component/type'
import { renderColumnsReceiptGoods } from '../columns'
import { getAdvanceShippingNoteCombobox } from '@src/views/shared-modal/function/getData'
import { isStringNullOrEmpty } from '@src/utility/hooks/isNullOrUndefined'

interface IProp {
  setValue: UseFormSetValue<IFDataPurchaseOrder>
  getValues: UseFormGetValues<IFDataPurchaseOrder>
  watch: UseFormWatch<IFDataPurchaseOrder>
  optionTaxCategory: any[]
  optionVendor: any[]
  optionDeliveryCondition: any[]
  optionShippingMethod: any[]
  optionPort: any[]
  typeModal: string
}
const TabReceiptGoods = (propData: IProp) => {
  const { setValue, watch, optionVendor, optionDeliveryCondition, optionShippingMethod, optionPort, typeModal, getValues } = propData
  const { t } = useTranslation()
  const optionPackingMethod: any[] = getOption({ name: 'PHUONG_THUC_DONG_HANG' })
  const [optionIp, setOptionIp] = useState<any[]>([])
  useEffect(() => {
    const _ = getValues('listReceiptGoods')?.map(a => a.code).filter(a => !isStringNullOrEmpty(a))
    if (_.length > 0) {
      getAdvanceShippingNoteCombobox({
        setOption: setOptionIp,
        filter: _.map(a => ({ key: 'columnText1', keyCode: 'columnText1', ope: '==', predicate: ';', value: a }))
      })
    }
  }, [watch('listReceiptGoods')])

  const headerColumns = renderColumnsReceiptGoods({
    optionVendor,
    optionDeliveryCondition,
    optionShippingMethod,
    optionPort,
    optionPackingMethod,
    optionIp,
    typeModal
  })

  const onCellChange = (props: CellChangeArgs<IReceiptGoods>, handleCallback: any) => {
    const item: IReceiptGoods = props.rowData
    const indexRow = props.indexRow
    const field = props.field
    const value = props.option
    if (field === 'shippingUnitCode') {
      item.shippingUnitId = value?.id
      item.shippingUnitName = value?.name
    }
    handleCallback(item, indexRow)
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
      setValue('listReceiptGoods', item.rows)
    }
  }

  const dataSourceChange = (val: any) => {
    setValue('listReceiptGoods', val)
  }

  return (
    <Fragment>
      <div className='mt-50'>
        <GridComponent
          key={'po-1'}
          dataSource={watch('listReceiptGoods')}
          showToolbar={false}
          minHeight={400}
          summary
          onDataChange={dataSourceChange}
          onCellChange={onCellChange}
          commandClick={commandClick}
          defaultValue={defaultValueReceiptGoods}
          columns={headerColumns ?? []}
          t={t}
          toolbarItems={toolbarBottomItems}
          format={{
            decimalSeparator: configNumber.decimalSeparatorDisplay,
            thousandSeparator: configNumber.thousandSeparatorDisplay,
            decimalScale: typeDecimal('quantity')
          }}
          editAble={typeModal === 'Add' || typeModal === 'Edit' || typeModal === 'Duplicate' || typeModal === 'UpdateDeliveryInformation'}
          showEmptyText={false}
        />
      </div >
    </Fragment>
  )
}

export default TabReceiptGoods