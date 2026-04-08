import { Fragment } from 'react'
import { useTranslation } from 'react-i18next'
import { configNumber, typeDecimal } from '@src/utility/Utils'
import { UseFormSetValue, UseFormWatch } from 'react-hook-form'
import { IFAdvanceRequest } from '@src/domain/models/IAdvanceRequest'
import { IFAdvanceRequestInvoice } from '@src/domain/models/IAdvanceRequestInvoice'
import { GridComponent } from 'es-grid-template'
import { CellChangeArgs, IOnPastedProps } from 'es-grid-template/lib/grid-component/type'
import { renderColumnsInvoice } from '../columns'

interface IFPropsDetail {
  watch: UseFormWatch<IFAdvanceRequest>
  setValue: UseFormSetValue<IFAdvanceRequest>
  typeModal: any
  optionCurrency: any[]
}

const TabInvoice = (props: IFPropsDetail) => {
  const { t } = useTranslation()
  const {
    watch,
    setValue,
    optionCurrency
  } = props

  const headerColumns = renderColumnsInvoice({
    optionCurrency,
    watch
  })

  const defaultValues: IFAdvanceRequestInvoice = {
    
  }

  const onCellChange = (props: CellChangeArgs<IFAdvanceRequestInvoice>, handleCallback: any) => {
    const { rowData, option, indexRow, field } = props
    const item = rowData
    if (field === 'currencyCode') {
      item.currencyName = option?.label
    }
    handleCallback(item, indexRow)
  }

  const onCellPaste = async (props: IOnPastedProps, handleCallback: any) => {
    const newdata: any[] = props.pasteData ?? []
    handleCallback(newdata)
  }

  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      setValue('advanceRequestInvoices', item.rows)
    }
  }
  
  const dataSourceChange = (val: any) => {
    setValue('advanceRequestInvoices', val)
  }
  
  return (
    <Fragment>
      <GridComponent
        id={'dataCEE'}
        key={'dataCEE'}
        dataSource={watch('advanceRequestDeductions') ?? [{...defaultValues}]}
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
        editAble={true}
        showEmptyText={false}
      />
    </Fragment>
  )
}

export default TabInvoice