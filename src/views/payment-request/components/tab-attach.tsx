import { Fragment } from 'react'
import { useTranslation } from 'react-i18next'
import { typeDecimal } from '@src/utility/Utils'
import { UseFormGetValues, UseFormSetValue, UseFormWatch } from 'react-hook-form'
import { IFAdvanceRequest } from '@src/domain/models/IAdvanceRequest'
import { IFAdvanceRequestAttach } from '@src/domain/models/IAdvanceRequestAttach'
import { useSelector } from 'react-redux'
import { GridComponent } from 'es-grid-template'
import { renderColumnsAttach } from '../columns'
import { CellChangeArgs, IOnPastedProps } from 'es-grid-template/lib/grid-component/type'

interface IFPropsDetail {
  watch: UseFormWatch<IFAdvanceRequest>
  setValue: UseFormSetValue<IFAdvanceRequest>
  getValues: UseFormGetValues<IFAdvanceRequest>
  typeModal: any
}
const TabAttach = (props: IFPropsDetail) => {
  const { t } = useTranslation()
  const config = useSelector((state: any) => state.menu?.configNumber)
  const configNumber = JSON.parse(config?.value)

  const {
    watch,
    setValue,
    getValues
  } = props

  const isImportWarehousePayment = getValues('isCreate') === true

  const defaultValues: IFAdvanceRequestAttach = {
    quantityActualImport: 0,
    quantityOk: 0,
    unitPrice: 0,
    amount: 0,
    amountImport: 0,
    discountAmount: 0,
    taxRate: 0,
    totalAmountOk:0
  }

  const onLoad = (data:any) => {
    const newData = (data ?? []).map((x: any) => ({
      ...x,
      totalAmountOk:  (x.quantityOk ?? 0) * ((((x.unitPrice ?? 0) - (x.discountAmount ?? 0)) / (x.quantity ?? 0)) * (1 + ((x?.taxRate ?? 0) / 100)))
    }));

    (watch('advanceRequestDetails') ?? []).forEach((x: any, index: number) => {
      const total = newData
        .filter((item:IFAdvanceRequestAttach) => item.purchaseOrderCode === x.purchaseOrderCode)
        .reduce((sum:any, item:IFAdvanceRequestAttach) => sum + Number(item.totalAmountOk ?? 0), 0)
      // setValue theo từng chỉ số trong field array
      setValue(`advanceRequestDetails.${index}.amountOk`, total)
      setValue('advanceRequestDetails', watch('advanceRequestDetails'))
    })
  }
  
  const headerColumns = renderColumnsAttach({
    watch,
    isImportWarehousePayment
  })
  
  const onCellChange = (props: CellChangeArgs<IFAdvanceRequestAttach>, handleCallback: any) => {
    const { rowData, indexRow, field } = props
    const item = rowData
    if (field === 'quantityOk' || field === 'unitPrice') {
      rowData.amount = (rowData.quantityOk ?? 0) * (rowData.unitPrice ?? 0)
    }
    handleCallback(item, indexRow)
    if (onLoad) {
      onLoad(props.rowsData)
    }
  }
  
  const onCellPaste = async (props: IOnPastedProps, handleCallback: any) => {
    const newdata: any[] = props.pasteData ?? []
    handleCallback(newdata)
  }
  
  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      setValue('advanceRequestAttachs', item.rows)
      if (onLoad) {
        onLoad(item.rows)
      }
    }
  }
  
  const dataSourceChange = (val: any) => {
    setValue('advanceRequestAttachs', val)
    if (onLoad) {
      onLoad(val)
    }
  }

  return (
    <Fragment>
      <GridComponent
        id={'advanceRequestAttach'}
        key={'advanceRequestAttach'}
        dataSource={watch('advanceRequestAttachs') ?? [{...defaultValues}]}
        summary={true}
        minHeight={400}
        onDataChange={dataSourceChange}
        defaultValue={defaultValues}
        toolbarItems={[]}
        columns={headerColumns ?? []}
        commandClick={commandClick}
        onCellChange={onCellChange}
        onCellPaste={{
          onPasted: onCellPaste
        }}
        allowResizing
        t={t}
        format={{
          decimalSeparator: configNumber.decimalSeparatorDisplay,
          thousandSeparator: configNumber.thousandSeparatorDisplay,
          decimalScale: typeDecimal('quantity')
        }}
        editAble={false}
        showEmptyText={false}
      />
    </Fragment>
  )
}

export default TabAttach