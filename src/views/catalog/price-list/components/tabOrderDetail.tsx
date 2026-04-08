import { Fragment, useState, useEffect } from 'react'
import { useProduct } from '@src/redux/pim/hook/product'
import { IFDataPriceListDetail } from '@src/domain/models/IPriceList'
import { useTranslation } from 'react-i18next'
import { getProductPagingData } from '@src/views/shared-modal/function/getData'
import { loadOptionProduct } from '@src/views/shared-modal/function/loadOption'
import ModalImportComponent from '../modal-import-excel'
import { Button } from 'reactstrap'
import * as Icon from 'becoxy-icons'
import { configNumber, generateUUID, typeDecimal } from '@src/utility/Utils'
import { GridComponent } from 'es-grid-template'
import { CellChangeArgs, IOnPastedProps, ToolbarItem } from 'es-grid-template/lib/grid-component/type'
import { renderColumnsDetail } from '../columns'


interface IProps {
  openModal: boolean | undefined
  typeModal: string
  dataTableDetail: any
  setDataTableDetail: any
  setDataDeleteDetail: any
  optionUnit: any[]
  validate?: any
}

const ModalOptionsComponent = (props: IProps) => {
  const { t } = useTranslation()

  const {
    openModal,
    typeModal,
    dataTableDetail,
    setDataTableDetail,
    setDataDeleteDetail,
    optionUnit,
    validate
  } = props

  const { getProductPagingApi } = useProduct()

  const [optionProduct, setOptionProduct] = useState<any[]>([])
  const [openModalImport, setOpenModalImport] = useState(false)
  const headerColumns = renderColumnsDetail({
    optionProduct,
    loadOptionProduct,
    getProductPagingApi,
    typeModal
  })

  useEffect(() => {
    if (openModal === true) {
      getProductPagingData(t, getProductPagingApi, setOptionProduct)

      if (!dataTableDetail || dataTableDetail.length === 0) {
        setDataTableDetail([{ ...defaultValue, rowId: generateUUID() }])
      }
    }
  }, [openModal])

  const defaultValue: IFDataPriceListDetail = {
    stockQuantity: 0,
    quantityMin: 0,
    price: 0,
    ratio: 1,
    isMoq: false,
    unitPriceBuy: 0,
    productId: undefined,
    productCode: '',
    productName: ''
  }
  const valueCalculation = (row: any, field: keyof any) => {
    //tính  tỷ giá
    if (field === 'unitPriceBuy' || field === 'ratio' || field === 'taxImportPercent' || field === 'taxTTDBPercent' || field === 'taxBVMTPercent' || field === 'taxOtherPercent1' || field === 'taxOtherPercent2' || field === 'shippingCostsPercent') {
      row.price = (row.unitPriceBuy ?? 0) * (1 + ((row.taxImportPercent ?? 0) / 100)) * (1 + ((row.taxTTDBPercent ?? 0) / 100)) * (1 + ((row.taxBVMTPercent ?? 0) / 100)) * (1 + ((row.taxOtherPercent1 ?? 0) / 100)) * (1 + ((row.taxOtherPercent2 ?? 0) / 100))  * (1 + ((row.shippingCostsPercent ?? 0) / 100)) * (row.ratio ?? 0)
    }
  
  }

  const onCellChange = (props: CellChangeArgs<any>, handleCallback: any) => {
    const { rowData, option, indexRow, field } = props
    if (field === 'productCode') {
      rowData.productId = option.value
      rowData.productName = option.name
      rowData.productCode = option.code
      rowData.productImage = option.image
      rowData.unitPrice = option.price
      rowData.unitId = option.unitId
      rowData.unitType = option.unitType
      rowData.origin = option.origin
      rowData.stockQuantity = option.stockQuantity
      rowData.taxCategoryId = option.taxCategoryId
      const unit = optionUnit?.find((x: any) => x.id === option.unitId)
      rowData.unitCode = unit?.code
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
    if (field === 'unitPriceBuy' || field === 'ratio' || field === 'taxImportPercent' || field === 'taxTTDBPercent' || field === 'taxBVMTPercent' || field === 'taxOtherPercent1' || field === 'taxOtherPercent2' || field === 'shippingCostsPercent') {
      rowData.price = (rowData.unitPriceBuy ?? 0) * (1 + ((rowData.taxImportPercent ?? 0) / 100)) * (1 + ((rowData.taxTTDBPercent ?? 0) / 100)) * (1 + ((rowData.taxBVMTPercent ?? 0) / 100)) * (1 + ((rowData.taxOtherPercent1 ?? 0) / 100)) * (1 + ((rowData.taxOtherPercent2 ?? 0) / 100)) * (1 + ((rowData.shippingCostsPercent ?? 0) / 100)) * (rowData.ratio ?? 0)
    }
    handleCallback(rowData, indexRow)
  }

  const onCellPaste = async (props: IOnPastedProps, handleCallback: any) => {
    const _: any[] = await props.pasteData.map((a: any) => {
      props.pastedColumns.forEach(b => {
        valueCalculation(a, b as keyof IFDataPriceListDetail)
      })
      return a
    })
    handleCallback(_)
  }

  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      setDataDeleteDetail((old: any) => [...old, { id: item.rowData?.id }])
      setDataTableDetail(dataTableDetail.filter((a:any) => a.rowId !== item.rowId))
    }
  }

  const handleImport = () => {
    setOpenModalImport(!openModalImport)
  }

  const toolbarBottomItems: ToolbarItem[] = [
    { key: 'ADD', title: 'Add item', label: 'Add item', position: 'Bottom', align: 'left' },
    { key: 'INSERT_AFTER', title: 'Insert item after', label: 'Insert item after', position: 'Bottom', align: 'left' },
    { key: 'INSERT_BEFORE', title: 'Insert item before', label: 'Insert item before', position: 'Bottom', align: 'left' },
    { key: 'DUPLICATE', title: 'Duplicate', label: 'Duplicate', position: 'Bottom', align: 'left' },
    { key: 'DELETE', title: 'Delete all item', label: 'Delete all item', position: 'Bottom', align: 'left' },
    {
      template: () => <Button color='outline-primary' onClick={handleImport} className='d-flex be-button btn btn-outline-primary'>
        <Icon.ImportFile fontSize={14} className='me-50' />
        {t('Import excel')}
      </Button>,
      align: 'right',
      position: 'Top',
      visible: typeModal !== 'View'
    }
  ]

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
        validate={validate}
        summary={false}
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
        editAble={typeModal !== 'View'}
        showEmptyText={false}
      />
      <ModalImportComponent dataimport={dataTableDetail} setdataimport={setDataTableDetail} openModalImport={openModalImport} setOpenModalImport={setOpenModalImport} />
    </Fragment>
  )
}

export default ModalOptionsComponent