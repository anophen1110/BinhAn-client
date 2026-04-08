import { Fragment, useEffect, useState, useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { IFDataImportWarehouseReceiptProduct } from '@src/domain/models/IImportWarehouseReceiptProduct'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { notificationError } from '@components/notifications'
import { connectString } from '@src/utility/context/map-object'
import { ImportWarehouseContext } from '../useContext'
import { sumValue } from '@src/utility/hooks/sumValue'
import { configNumber, numericFormatted, typeDecimal } from '@src/utility/Utils'
import { loadOptionProduct } from '@src/views/shared-modal/function/loadOption'
import { useProduct } from '@src/redux/pim/hook/product'
import { GridComponent } from 'es-grid-template'
import { CellChangeArgs, IOnPastedProps, ToolbarItem } from 'es-grid-template/lib/grid-component/type'
import { renderColumnsReceiptDetail } from '../columns'

const TabReceiptDetail = (props: {
  optionUnit:any
  setValue:any
  dataSetIW:any
  typeModalIW:any
  tableReceiptDetail:any
  setTableReceiptDetail:any
  setDeleteReceiptDetail:any
  windowSize:any
}) => {
  const { t } = useTranslation()
  const { getProductPagingApi } = useProduct()
  const {
    optionUnit,
    setValue,
    dataSetIW,
    typeModalIW,
    tableReceiptDetail,
    setTableReceiptDetail,
    setDeleteReceiptDetail,
    windowSize
  } = props

  const {
    handleModalIW,
    setDataSetIW
  } = useContext(ImportWarehouseContext)

  const [optionProduct, setOptionProduct] = useState<any[]>([])

  useEffect(() => {
    let data: any
    if (typeModalIW.modal.value === 'Edit') {
      data = dataSetIW.modal
    } else if (typeModalIW.modal.value === 'View') {
      data = dataSetIW.modalView
    }
    if (data?.listDetail) {
      const optionProduct = data?.listDetail?.map((x: any) => ({ ...x, value: x.productId, key: x.productCode, label: `${x.productCode} - ${x.productName}` }))
      setOptionProduct(optionProduct)
    }
  }, [dataSetIW, typeModalIW.modal])

  const defaultValue: IFDataImportWarehouseReceiptProduct = {
    productId: undefined,
    productCode: '',
    productName: '',
    stockQuantity: 0,
    quantityImportRequest: 0,
    quantityRequest: 0,
    quantityImport: 0,
    initialQuantityImport: 0,
    quantityImported: 0
  }

  const headerColumns = renderColumnsReceiptDetail({
    optionProduct,
    loadOptionProduct,
    getProductPagingApi,
    windowSize,
    handleModalIW,
    setDataSetIW,
    optionUnit,
    typeModalIW
  })

  useEffect(() => {
    if (tableReceiptDetail) {
      setValue('totalQuantityImport', sumValue(tableReceiptDetail, 'quantityImport', 0))
    }
  }, [tableReceiptDetail])

  const onCellChange = (props: CellChangeArgs<any>, handleCallback: any) => {
    const { rowData, option, indexRow, field } = props
    if (field === 'productCode') {
      rowData.productId = option.value
      rowData.productName = option.name
      rowData.productCode = option.code
      rowData.productImage = option.image
      rowData.unitPrice = option.price
      rowData.unitCode = option.unitCode
      rowData.unitType = option.unitType
      rowData.origin = option.origin
      rowData.stockQuantity = option.stockQuantity
      const unit = optionUnit?.find((x: any) => x.code === option.unitCode)
      rowData.unitId = unit?.id
      rowData.unitName = unit?.name
      rowData.unitRate = unit?.rate
      rowData.groupUnitId = unit?.groupUnitId
    }
    if (field === 'unitCode') {
      rowData.unitName = option?.name
      rowData.unitId = option?.id
      rowData.unitRate = option?.rate
      rowData.unitCode = option.code
    }

    if (field === 'quantityImport' || field === 'productCode') {
      if (!isNullOrUndefined(rowData.id)) {
        const quantityRemaining = rowData.quantityRequest - rowData.quantityImportRequest + rowData.initialQuantityImport
        if (rowData.quantityImport > quantityRemaining) {
          rowData.quantityImport = 0
          return notificationError(connectString(t, ['quantityImport', 'mustLessThanOrEqualTo', `${numericFormatted({ value: quantityRemaining, type: 'quantity' })}`]))
        }
      } else {
        const quantityRemaining = rowData.quantityRequest - rowData.quantityImportRequest
        if (rowData.quantityImport > quantityRemaining) {
          rowData.quantityImport = 0
          if ((rowData.quantityRequest - rowData.quantityImported === 0)) {
            return notificationError(t('Import enough quantity'))
          }
          if (quantityRemaining === 0) {
            return notificationError(t('Request enough quantity'))
          }
          return notificationError(connectString(t, ['quantityImport', 'mustLessThanOrEqualTo', `${numericFormatted({ value: quantityRemaining, type: 'quantity' })}`]))
        }
      }
      setValue('totalQuantityImport', sumValue(tableReceiptDetail, 'quantityImport', 0))
    }
    handleCallback(rowData, indexRow)
  }

  const onCellPaste = async (props: IOnPastedProps, handleCallback: any) => {
    const newdata: any[] = props.pasteData ?? []
    handleCallback(newdata)
  }

  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      setDeleteReceiptDetail((old: any) => [...old, { id: item?.rowData?.id }])
      setTableReceiptDetail(tableReceiptDetail.filter((a: any) => a.rowId !== item.rowId))
    }

  }
  const dataSourceChange = (val: any) => {
    setTableReceiptDetail(val)
  }

  const toolbarBottomItems: ToolbarItem[] = [
    { key: 'ADD', title: 'Add item', label: 'Add item', position: 'Bottom', align: 'left' },
    { key: 'INSERT_AFTER', title: 'Insert item after', label: 'Insert item after', position: 'Bottom', align: 'left' },
    { key: 'INSERT_BEFORE', title: 'Insert item before', label: 'Insert item before', position: 'Bottom', align: 'left' },
    { key: 'DUPLICATE', title: 'Duplicate', label: 'Duplicate', position: 'Bottom', align: 'left' },
    { key: 'DELETE', title: 'Delete all item', label: 'Delete all item', position: 'Bottom', align: 'left' }
  ]

  return (
    <Fragment>
      <GridComponent
        id={'dataCEE'}
        key={'dataCEE'}
        minHeight={400}
        dataSource={tableReceiptDetail}
        summary={true}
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
        editAble={typeModalIW.sidebarReceipt.value !== 'View'}
        showEmptyText={false}
      />
    </Fragment>
  )
}

export default TabReceiptDetail