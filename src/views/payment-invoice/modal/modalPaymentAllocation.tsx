// ** React Imports
import {  useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { IFDataPaymentInfomation } from '@src/domain/models/IPaymentInfomation'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { configNumber, generateUUID, typeDecimal } from '@src/utility/Utils'
import { IFDataPaymentRequestDetail } from '@src/domain/models/IPaymentRequest'
import { GridComponent } from 'es-grid-template'
import { CellChangeArgs, IOnPastedProps } from 'es-grid-template/lib/grid-component/type'
import { renderColumnsDetail } from '../columns'

interface Props {
  dataTable: any[],
  setDataTable: any,
  listItemDetail: IFDataPaymentRequestDetail[],
  parent: IFDataPaymentInfomation
  typeModal?: string
}

const ModalPaymentAllocation = (prop: Props) => {
  const { listItemDetail, parent, dataTable, setDataTable, typeModal } = prop
  const { t } = useTranslation()
  const headerColumns = renderColumnsDetail({
    listItemDetail,
    dataTable,
    typeModal
  })

  const defaultValue: IFDataPaymentInfomation = {
    recordId: '',
    recordCode: '',
    typeRecord: '/purchase-order',
    type: 1,
    amount: 0,
    status: 2,
    fieldId: generateUUID(),
    rowId: generateUUID()
  }

  useEffect(() => {
    if (listItemDetail) {
      setDataTable(listItemDetail?.filter((a: any) => !isNullOrUndefined(a.purchaseOrderId)).map((a: any) => {
        const item = parent?.child?.find((b: any) => b.recordId === a.purchaseOrderId)
        if (!item) {
          return {
            fieldId: generateUUID(),
            rowId: generateUUID(),
            recordId: a.purchaseOrderId,
            recordCode: a.purchaseOrderCode,
            purchaseDate: a?.purchaseDate,
            requestAmount: a?.requestAmount,
            requestAmountExchange: a?.requestAmountExchange,
            amount: 0,
            status: 2,
            type: 1
          }
        } else {
          return {
            ...item,
            rowId: item.id,
            fieldId: item.id,
            purchaseDate: a?.purchaseDate,
            requestAmount: a?.requestAmount,
            requestAmountExchange: a?.requestAmountExchange
          }
        }
      }))
    }
  }, [listItemDetail])

  const onCellPaste = async (props: IOnPastedProps, handleCallback: any) => {
    const newdata: any[] = props.pasteData ?? []
    handleCallback(newdata)
  }

  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      setDataTable(dataTable.filter((a:any) => a.rowId !== item.rowId))
    }
  }

  const onCellChange = (props: CellChangeArgs<any>, handleCallback: any) => {
    const { rowData, option, indexRow, field } = props
    rowData.isChange = true
    if (field === 'recordId') {
      rowData.recordCode = option.purchaseOrderCode ?? ''
      rowData.purchaseDate = option.purchaseDate
      rowData.requestAmount = option.requestAmount
      rowData.requestAmountExchange = option.requestAmountExchange
      rowData.amount = 0
    }

    handleCallback(rowData, indexRow)
  }

  const dataSourceChange = (val: any) => {
    setDataTable(val)
  }

  return (
    <div>
      <GridComponent
        id={'dataCEE'}
        key={'dataCEE'}
        dataSource={dataTable}
        summary={true}
        minHeight={400}
        onDataChange={dataSourceChange}
        defaultValue={defaultValue}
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
        editAble={typeModal !== 'View'}
        showEmptyText={false}
      />
    </div>
  )
}

export default ModalPaymentAllocation