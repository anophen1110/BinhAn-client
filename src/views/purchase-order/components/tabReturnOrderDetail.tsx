import { Fragment } from 'react'
import { useTranslation } from 'react-i18next'
import { Control, FieldErrors, UseFormGetValues, UseFormSetValue, UseFormWatch } from 'react-hook-form'
import { configNumber, typeDecimal } from '@src/utility/Utils'
import { GridComponent } from 'es-grid-template'
import { CellChangeArgs } from 'es-grid-template/lib/grid-component/type'
import { IFDataPurchaseOrderDetail } from '@src/domain/models/IPurchaseOrderDetail'
import { IFDataPurchaseOrder } from '@src/domain/models/IPurchaseOrder'
import { renderColumnReturnOrder } from '../columns'

export interface IFPropsDetail {
  control: Control<IFDataPurchaseOrder>
  errors: FieldErrors<IFDataPurchaseOrder>
  watch: UseFormWatch<IFDataPurchaseOrder>
  getValues: UseFormGetValues<IFDataPurchaseOrder>
  setValue: UseFormSetValue<IFDataPurchaseOrder>
  openModalPO: any
  windowSize: any
  typeModal: string
  validate: any
}

const TabReturnOrderDetail = (props: IFPropsDetail) => {
  const { t } = useTranslation()
  const { setValue, watch, validate } = props


  const rawData = watch('details')

  const setData = (d: any[]) => {
    setValue('details', d)
  }

  const headerColumns = renderColumnReturnOrder({})

  const onCellChange = (props: CellChangeArgs<IFDataPurchaseOrderDetail>, handleCallback: any) => {
    const { option, indexRow } = props
    const rowData: IFDataPurchaseOrderDetail = props.rowData
    const field: keyof IFDataPurchaseOrderDetail = props.field as keyof IFDataPurchaseOrderDetail

    if (field === 'warehouseCode') {
      rowData.warehouseId = option.id
      rowData.warehouseName = option.name
    }

    setTimeout(() => {
      handleCallback(rowData, indexRow)
    }, 100)
  }

  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      setData(item.rows)
    }
  }

  const dataSourceChange = (val: any) => {
    setData(val)
  }

  return (
    <Fragment>
      <div className='mt-50'>
        <GridComponent
          key={'dataCEE'}
          dataSource={rawData}
          minHeight={400}
          onDataChange={dataSourceChange}
          defaultValue={{}}
          columns={headerColumns ?? []}
          commandClick={commandClick}
          onCellChange={onCellChange}
          allowResizing
          t={t}
          validate={validate}
          format={{
            decimalSeparator: configNumber.decimalSeparatorDisplay,
            thousandSeparator: configNumber.thousandSeparatorDisplay,
            decimalScale: typeDecimal('quantity')
          }}
          editAble={true}
          showEmptyText={false}
        />
      </div>
    </Fragment>
  )
}

export default TabReturnOrderDetail