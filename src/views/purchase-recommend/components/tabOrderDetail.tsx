import { Fragment, useState, useEffect } from 'react'
import { useProduct } from '@src/redux/pim/hook/product'
import { IFDataPurchaserecommendDetail } from '@src/domain/models/IPurchaseRecommends'
import { useTranslation } from 'react-i18next'
import { getOptionsVendor, getProductPagingData } from '@src/views/shared-modal/function/getData'
import { loadOptionProduct } from '@src/views/shared-modal/function/loadOption'
import ModalImportComponent from '../modal-import-excel'
import { configNumber, typeDecimal } from '@src/utility/Utils'
import { GridComponent } from 'es-grid-template'
import { CellChangeArgs, IOnPastedProps } from 'es-grid-template/lib/grid-component/type'
import { renderColumnsDetail } from '../columns'

const ModalOptionsComponent = (props: {
  openModal:any
  typeModalDX:any
  dataTableDetail:any
  setDataTableDetail:any
  setDataDeleteDetail:any
  optionUnit:any
  windowSize:any
}) => {
  const { t } = useTranslation()

  const {
    openModal,
    typeModalDX,
    dataTableDetail,
    setDataTableDetail,
    setDataDeleteDetail,
    optionUnit,
    windowSize
  } = props

  const { getProductPagingApi } = useProduct()
  const [optionProduct, setOptionProduct] = useState<any[]>([])
  const [optionVendor, setOptionVendor] = useState<any[]>([])
  const [openModalImport, setOpenModalImport] = useState(false)
  const headerColumns = renderColumnsDetail({
    optionProduct,
    loadOptionProduct,
    getProductPagingApi,
    windowSize,
    optionUnit,
    typeModalDX,
    optionVendor
  })

  useEffect(() => {
    if (openModal === true) {
      getProductPagingData(t, getProductPagingApi, setOptionProduct)
      //nhà cung cấp
      getOptionsVendor({setOption: setOptionVendor})
    }
  }, [openModal])

  const defaultValue: IFDataPurchaserecommendDetail = {
    quantityRecommende: 0,
    unitPrice1: 0,
    checkbox1: false,
    checkbox2: false,
    checkbox3: false,
    unitPrice2: 0,
    unitPrice3: 0
  }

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
      rowData.taxCategoryId = option.taxCategoryId
      const unit = optionUnit?.find((x: any) => x.code === option.unitCode)
      rowData.unitId = unit?.id
      rowData.unitName = unit?.name
      rowData.unitRate = unit?.rate
      rowData.groupUnitId = unit?.groupUnitId
    }
    if (field === 'checkbox1') {
      rowData.checkbox1 = true
      rowData.checkbox2 = false
      rowData.checkbox3 = false
    }
    if (field === 'checkbox2') {
      rowData.checkbox2 = true
      rowData.checkbox1 = false
      rowData.checkbox3 = false
    }
    if (field === 'checkbox3') {
      rowData.checkbox3 = true
      rowData.checkbox1 = false
      rowData.checkbox2 = false
    }
    if (field === 'vendorId1') {
      rowData.vendorName1 = option?.name
      rowData.vendorId1 = option?.id
    }
    if (field === 'vendorId2') {
      rowData.vendorName2 = option?.name
      rowData.vendorId2 = option?.id
    }
    if (field === 'vendorId3') {
      rowData.vendorName3 = option?.name
      rowData.vendorId3 = option?.id
    }
    if (field === 'unitCode') {
      rowData.unitName = option?.name
      rowData.unitId = option?.id
      rowData.unitRate = option?.rate
      rowData.unitCode = option.code
    }
    if (field === 'unitPriceBuy' || field === 'ratio' || field === 'vatImport' || field === 'vatTransport') {
      rowData.price = ((rowData.unitPriceBuy ?? 0) * (rowData.ratio ?? 0)) + ((rowData.unitPriceBuy ?? 0) * (((rowData.vatImport ?? 0) / 100) + ((rowData.vatTransport ?? 0) / 100)))
    }
    handleCallback(rowData, indexRow)
  }

  const onCellPaste = async (props: IOnPastedProps, handleCallback: any) => {
    const newdata: any[] = props.pasteData ?? []
    handleCallback(newdata)
  }

  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      setDataDeleteDetail((old: any) => [...old, { id: item.rowData?.id }])
      setDataTableDetail(dataTableDetail.filter((a: any) => a.rowId !== item.rowId))
    }
  }

  const dataSourceChange = (val: any) => {
    setDataTableDetail(val)
  }
  return (
    <Fragment>
      <GridComponent
        id={'dataCEE'}
        key={'dataCEE'}
        minHeight={400}
        dataSource={dataTableDetail}
        rowKey={'rowId'}
        summary={true}
        onDataChange={dataSourceChange}
        defaultValue={defaultValue}
        showToolbar={false}
        toolbarItems={[]}
        columns={headerColumns ?? []}
        commandClick={commandClick}
        showDefaultContext={false}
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
        editAble={typeModalDX.modal?.value !== 'View'}
        showEmptyText={false}
      />
      <ModalImportComponent dataimport={dataTableDetail} setdataimport={setDataTableDetail} openModalImport={openModalImport} setOpenModalImport={setOpenModalImport} />
    </Fragment>
  )
}

export default ModalOptionsComponent