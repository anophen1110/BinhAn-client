import { Dispatch, Fragment, SetStateAction } from 'react'
import { IFDataPOInvoice } from '@src/domain/models/IPOInvoice'
import { useTranslation } from 'react-i18next'
import { configNumber, typeDecimal } from '@src/utility/Utils'
import { GridComponent } from 'es-grid-template'
import { CellChangeArgs, IOnPastedProps, ToolbarItem } from 'es-grid-template/lib/grid-component/type'
import { renderColumnsInvoice } from '../columns'

export interface IFPropsDetail {
  data: IFDataPOInvoice[]
  setData: Dispatch<SetStateAction<IFDataPOInvoice[]>>
}

const TabInvoice = (props: IFPropsDetail) => {
  const {
    data, setData
  } = props
  const { t } = useTranslation()
  const headerColumns = renderColumnsInvoice({

  })

  const defaultValue: IFDataPOInvoice = {
    serial: '',
    number: '',
    note: ''
  }

  const onCellPaste = async (props: IOnPastedProps, handleCallback: any) => {
    const newdata: any[] = props.pasteData ?? []
    handleCallback(newdata)
  }

  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      setData(data.filter((a: any) => a.rowId !== item.rowId))
    }
  }

  const onCellChange = (props: CellChangeArgs<any>, handleCallback: any) => {
    const { rowData, indexRow } = props
    handleCallback(rowData, indexRow)
  }

  const toolbarBottomItems: ToolbarItem[] = [
    { key: 'ADD', title: 'Add item', label: 'Add item', position: 'Bottom', align: 'left' },
    { key: 'INSERT_AFTER', title: 'Insert item after', label: 'Insert item after', position: 'Bottom', align: 'left' },
    { key: 'INSERT_BEFORE', title: 'Insert item before', label: 'Insert item before', position: 'Bottom', align: 'left' },
    { key: 'DUPLICATE', title: 'Duplicate', label: 'Duplicate', position: 'Bottom', align: 'left' },
    { key: 'DELETE', title: 'Delete all item', label: 'Delete all item', position: 'Bottom', align: 'left' }
  ]

  const dataSourceChange = (val: any) => {
    setData(val)
  }

  return (
    <Fragment>
      <div className='mt-50'>
        <GridComponent
          key={'dataCEE'}
          dataSource={data}
          summary={true}
          minHeight={400}
          onDataChange={dataSourceChange}
          defaultValue={defaultValue}
          toolbarItems={toolbarBottomItems}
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
      </div>
    </Fragment>
  )
}

export default TabInvoice