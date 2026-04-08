import { Fragment, useEffect, useState, useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { IImportWarehouseDetail } from '@src/domain/models/IImportWarehouse'
import { notificationError } from '@components/notifications'
import { configNumber, formatDate, numericFormatted, typeDecimal } from '@src/utility/Utils'
import { useProduct } from '@src/redux/pim/hook/product'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { connectString } from '@src/utility/context/map-object'
import { ImportWarehouseContext } from '../useContext'
import { sumValue } from '@src/utility/hooks/sumValue'
import { Button } from 'reactstrap'
import * as Icon from 'becoxy-icons'
import ModalImportComponent from '../sub-modal/modal-import-excel'
import { usePurchaseOrder } from '@src/views/purchase-order/hooks'
import { getProductPagingData } from '@src/views/shared-modal/function/getData'
import { loadOptionProduct } from '@src/views/shared-modal/function/loadOption'
import { GridComponent } from 'es-grid-template'
import { CellChangeArgs, IOnPastedProps, ToolbarItem } from 'es-grid-template/lib/grid-component/type'
import { renderColumnsDetail } from '../columns'
import { onPastedTable } from '@src/views/shared-modal/function/anmi'

const TabDetail = (props: {
  watch:any
  getValues:any
  setValue:any
  windowSize:any
  openModalIW:any
  tableDetail:any
  setTableDetail:any
  optionUnit:any
}) => {
  const { t } = useTranslation()
  const {
    watch,
    getValues,
    setValue,
    windowSize,
    openModalIW,
    tableDetail,
    setTableDetail,
    optionUnit
  } = props

  const {
    dataSetIW
  } = useContext(ImportWarehouseContext)

  const { getExpectedDeliveryByOrderApi } = usePurchaseOrder()
  const { getProductPagingApi, getProductPagingCompareApi } = useProduct()
  const [optionProduct, setOptionProduct] = useState<any[]>([])
  const [optionExpectedDelivery, setOptionExpectedDelivery] = useState<any[]>([])
  const [openModalImport, setOpenModalImport] = useState(false)
  const disableAdd = watch('orderCode') !== '' || watch('status') === 2
  const disableEdit = watch('status') === 2
  const headerColumns = renderColumnsDetail({
    watch,
    optionProduct,
    loadOptionProduct,
    getProductPagingApi,
    windowSize,
    optionUnit,
    optionExpectedDelivery,
    getValues
  })

  useEffect(() => {
    if (watch('orderCode') !== '' && tableDetail.length > 0) {
      const listGuid = tableDetail?.map((x: any) => x.purchaseProductId).toString()
      getExpectedDeliveryByOrderApi({ listGuid }).unwrap()
        .then((rs: any) => {
          if (rs) {
            const options = rs.map((x: any) => ({ ...x, value: x.id, key: formatDate(x.expectedDate), label: formatDate(x.expectedDate) }))
            setOptionExpectedDelivery(options)
          }
        })
    }
  }, [watch('orderCode'), tableDetail])

  useEffect(() => {
    setTimeout(() => {
      if (openModalIW.modal === true && watch('status') !== 2 && (getValues('orderCode') === '' || isNullOrUndefined(getValues('orderCode')))) {
        getProductPagingData(t, getProductPagingApi, setOptionProduct)
      }
    }, 500)
  }, [openModalIW.modal, watch('orderCode')])

  const defaultValue: IImportWarehouseDetail = {
    productId: undefined,
    productCode: '',
    productName: '',
    stockQuantity: 0,
    quantityRequest: 0,
    quantityOrder: 0,
    quantityImported: 0,
    quantityImportRequestPP: 0,
    initialQuantityRequest: 0
  }

  const getTotalQuantity = () => {
    if (tableDetail.length > 0) {
      setValue('totalOrderQuantity', sumValue(tableDetail, 'quantityOrder', 0))
      setValue('totalRequestQuantity', sumValue(tableDetail, 'quantityRequest', 0))
      setValue('totalImportedQuantity', sumValue(tableDetail, 'quantityImported', 0))
    }
  }

  useEffect(() => {
    getTotalQuantity()
    if (tableDetail.length === 0 && getValues('orderCode') !== '') {
      setValue('listPurchaseProductId', '')
    }
  }, [tableDetail])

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
    if (field === 'expectedDeliveryId') {
      rowData.expectedDeliveryId = option?.value
      rowData.expectedDate = option?.expectedDate
    }
    if (field === 'productCode' || field === 'quantityRequest') {
      if (getValues('orderCode') !== '') {
        let quantityRemaining = rowData.quantityOrder - (rowData.quantityImportRequestPP ?? 0)
        if (!isNullOrUndefined(rowData.id)) {
          quantityRemaining = rowData.quantityOrder - rowData.quantityImportRequestPP + rowData.initialQuantityRequest
        }
        if (rowData.quantityRequest > quantityRemaining) {
          rowData.quantityRequest = 0
          if (quantityRemaining === 0) {
            return notificationError(t('Request enough quantity'))
          }
          return notificationError(connectString(t, ['quantityRequest', 'mustLessThanOrEqualTo', `${numericFormatted({ value: quantityRemaining, type: 'quantity' })}`]))
        }
      }
      //lấy lại tổng số lượng các trường trên thông tin chung
      getTotalQuantity()
    }
    handleCallback(rowData, indexRow)
  }

  const onCellPaste = async (props: IOnPastedProps, handleCallback: any) => {
    const newdata: any[] = await onPastedTable(props, {
      getProductPagingCompareApi,
      headerColumns
    })
    const _: any[] = await newdata
    handleCallback(_)
  }


  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      setTableDetail(tableDetail.filter((a: any) => a.rowId !== item.rowId))
      if (getValues('orderCode') !== '') {
        const listPurchaseProductId = `${tableDetail.map((x: any) => `id!=${x.purchaseProductId}`).join(';')}`
        setValue('listPurchaseProductId', listPurchaseProductId)

        // Tham chiếu (không lặp lại)
        const referenceData = tableDetail?.reduce((acc: any[], curr: IImportWarehouseDetail) => {
          if (!acc.find((item: any) => item.purchaseOrderId === curr.purchaseOrderId)) {
            acc.push(curr)
          }
          return acc
        }, [])
        setValue('referenceData', referenceData)
        setValue('orderCode', referenceData.map((x: any) => x.purchaseOrderCode).join(', '))
      }
    }

  }

  const handleImport = () => {
    setOpenModalImport(!openModalImport)
  }
  const dataSourceChange = (val: any) => {
    setTableDetail(val)
  }

  const createInPO = (window.location.pathname === '/purchase-order')

  const toolbarBottomItems: ToolbarItem[] = [
    { key: 'ADD', label: 'Add item', position: 'Bottom', align: 'left' },
    { key: 'INSERT_AFTER', label: 'Insert item after', position: 'Bottom', align: 'left' },
    { key: 'INSERT_BEFORE', label: 'Insert item before', position: 'Bottom', align: 'left' },
    { key: 'DUPLICATE', label: 'Duplicate',  position: 'Bottom', align: 'left' },
    { key: 'DELETE', label: 'Delete all item', position: 'Bottom', align: 'left' },
    { key: 'DELETE_ROWS', label: 'Delete 1 row', position: 'Bottom', align: 'left' },
    {
      template: () => !createInPO && dataSetIW.modal?.status !== 2 && (<Button color='outline-primary' onClick={handleImport} className='d-flex be-button btn btn-outline-primary'>
        <Icon.ImportFile fontSize={14} className='me-50' />
        {t('Import excel')}
      </Button>),
      align: 'right',
      position: 'Top'
    }
  ]

  return (
    <Fragment>
      <GridComponent
        id={'dataCEE'}
        key={'dataCEE'}
        dataSource={tableDetail}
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
        editAble={!disableAdd && !disableEdit}
        showEmptyText={false}
      />
      <ModalImportComponent setTableDetail={setTableDetail} tableDetail={tableDetail} openModalImport={openModalImport} setOpenModalImport={setOpenModalImport} />
    </Fragment>
  )
}

export default TabDetail