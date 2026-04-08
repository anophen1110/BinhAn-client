import { Fragment, useEffect, useState } from 'react'
import { isNumberEmptyOrZero, isStringNullOrEmpty } from '@src/utility/hooks/isNullOrUndefined'
import { useProduct } from '@src/redux/pim/hook/product'
import { useTranslation } from 'react-i18next'
import { IFDataPurchaseOrderDetail } from '@src/domain/models/IPurchaseOrderDetail'
import { Button } from 'reactstrap'
import { Control, FieldErrors, UseFormGetValues, UseFormSetValue, UseFormWatch } from 'react-hook-form'
import { IFDataPurchaseOrder } from '@src/domain/models/IPurchaseOrder'
import { sumValue } from '@src/utility/hooks/sumValue'
import { getDataManufacturer, getDataProductSpecialKind, getOptionsObject, getPimProductOriginData, getProductPagingData, getPurchaseOrderDetailData, getSaleOrderDetail, getSaleOrderSOCbx } from '@src/views/shared-modal/function/getData'
import SidebarExpectedDate from '../sub-modal/sidebarExpectedDate'
import { configNumber, isObjEmpty, numberConvertRate, renderLink, roundOversea, roundQuantity, toLowerCase, typeDecimal } from '@src/utility/Utils'
import { handleOnChangeTable2, onPastedTable } from '@src/views/shared-modal/function/anmi'
import { userSubject } from '@src/configs/acl/ability'
import { GridComponent } from 'es-grid-template'
import { CellChangeArgs, IOnPastedProps, ToolbarItem } from 'es-grid-template/lib/grid-component/type'
import { renderColumnsDetail } from '../columns'
import { loadOptionProduct } from '@src/views/shared-modal/function/loadOption'
import { connectString } from '@src/utility/context/map-object'
import * as yup from 'yup'
import ModalImportComponent from '../sub-modal/modal-import-excel'
import ModalAttachFile from '@src/views/shared-modal/component/modal-attach-files'
import { getOption } from '@src/utility/stores/getOption'
import { ImportFile, Plus } from 'becoxy-icons'
import ModalPurchaseItem from '../sub-modal/modalPurchaseItem'
import ModalImportComponentOverview from '../sub-modal/modal-import-excel_2'

export interface IFPropsDetail {
  control: Control<IFDataPurchaseOrder>
  errors: FieldErrors<IFDataPurchaseOrder>
  watch: UseFormWatch<IFDataPurchaseOrder>
  getValues: UseFormGetValues<IFDataPurchaseOrder>
  setValue: UseFormSetValue<IFDataPurchaseOrder>
  isSelectPurchaseContract?: boolean
  openModalPO: any
  optionCurrency: any[]
  optionWarehouse: any[]
  optionTaxCategory: any[]
  optionUnit: any[]
  windowSize: any
  typeModal: string
  isUpdateMass: any
  isUpdateDeliveryInformation: any
  isUpdateImportTax: any
  isUpdateUnitPrice: any
  defaultValueDetail: any
}

const TabOrderDetail = (props: IFPropsDetail) => {
  const { t } = useTranslation()
  const {
    setValue, watch, getValues, isUpdateDeliveryInformation, isUpdateImportTax, isUpdateUnitPrice,
    openModalPO, optionTaxCategory, windowSize, typeModal, optionUnit, defaultValueDetail, isUpdateMass
  } = props

  const createInPI = (window.location.pathname === renderLink(userSubject.PurchaseItem))
  const diffOrder = window.location.href !== renderLink(userSubject.PurchaseOrder)

  const data = watch('details')

  const setData = (d: any[]) => {
    setValue('details', d)
  }

  const [optionOrigin, setOptionOrigin] = useState<any[]>([])
  const [optionManufacturer, setOptionManufacturer] = useState<any[]>([])
  const [optionProduct, setOptionProduct] = useState<any[]>([])
  const [optionCustomer, setoptionCustomer] = useState<any[]>([])
  const [optionSector, setOptionSector] = useState<any[]>([])
  const [selectedItem, setSelectedItem] = useState<any>({})
  const [openSBED, setopenSBED] = useState<boolean>(false)
  const [optionSoNumber, setoptionSoNumber] = useState<any[]>([])
  const [optionPODetail, setOptionPODetail] = useState<any[]>([])
  const [openSubModal, setOpenSubModal] = useState<string>("")
  const [dataSubModal, setDataSubModal] = useState<Object>({})


  const { getProductPagingApi, getProductPagingCompareApi } = useProduct()
  const [openModalImport, setOpenModalImport] = useState(false)
  const [openModalImportUnitPrice, setOpenModalImportUnitPrice] = useState(false)

  const optionClassify = getOption({ name: 'PO_Classify' })
  const headerColumns = renderColumnsDetail({
    optionProduct,
    optionTaxCategory,
    watch,
    isUpdateMass,
    isUpdateDeliveryInformation,
    isUpdateImportTax,
    isUpdateUnitPrice,
    diffOrder,
    getProductPagingApi,
    loadOptionProduct,
    typeModal,
    windowSize,
    optionSector,
    optionSoNumber,
    optionCustomer,
    optionManufacturer,
    optionOrigin,
    optionClassify,
    optionUnit
  })

  useEffect(() => {
    if (openModalPO.modal === true) {
      getPimProductOriginData({ setOption: setOptionOrigin })
      getDataManufacturer({ setOption: setOptionManufacturer })
      getDataProductSpecialKind({ setOption: setOptionSector })
      getProductPagingData(t, getProductPagingApi, setOptionProduct)
      getOptionsObject({ setOption: setoptionCustomer, typeObject: 2 })
      getSaleOrderSOCbx({
        setOption: setoptionSoNumber
      })
      getPurchaseOrderDetailData(t, setOptionPODetail)
    }
  }, [openModalPO.modal])

  useEffect(() => {
    if (optionCustomer.length > 0 && data.length > 0) {
      // push khách hàng vào option KH
      data.forEach(option => {
        if (!isStringNullOrEmpty(option?.customerId) && !optionCustomer.some(x => toLowerCase(x.id) === toLowerCase(option?.customerId))) {
          optionCustomer.unshift({ id: option?.customerId, code: option?.customerCode, name: option?.customerName })
        }
      })
    }
  }, [optionCustomer, data])

  const exchangeRate = watch('exchangeRate') ?? 1
  const calculation = watch('calculation')
  const getExchange = (value: number) => {
    return numberConvertRate(value, calculation, exchangeRate, false, typeDecimal('exchangeMoney'))
  }

  //Kiểm tra column thay đổi dữ liệu
  const isChange = (field: keyof IFDataPurchaseOrderDetail, arr: string[]) => {
    return arr.includes(field) || field === '' as keyof IFDataPurchaseOrderDetail
  }
  const arrChange_amount = ['mass', 'quantity', 'subQuantity', 'unitPrice', '']
  const arrChange_tax = [...arrChange_amount, 'taxCategoryId', '']
  const valueCalculation = (row: IFDataPurchaseOrderDetail, field: keyof IFDataPurchaseOrderDetail) => {
    //tính giá chưa chiết khấu
    if (isChange(field, arrChange_amount)) {
      row.amount = ((!isNumberEmptyOrZero(row.mass) ? row.mass : row.quantity) ?? 0) * (row.unitPrice)
      row.amountQd = getExchange(row.amount)
    }
    const arrChange_discountAmount = [...arrChange_amount, 'discountAmount']
    const arrChange_discountPercent = [...arrChange_amount, 'discountPercent']
    if (isChange(field, arrChange_discountAmount)) {
      if ((row.discountAmount ?? 0) > row.amount) {
        row.discountAmount = row.amount
        row.discountPercent = 0
      } else {
        row.discountPercent = roundOversea((row.discountAmount ?? 0) / row.amount * 100)
      }
    }
    if (isChange(field, arrChange_discountPercent)) {
      if ((row.discountPercent ?? 0) > 0) {
        row.discountAmount = roundOversea(row.amount * (row.discountPercent ?? 0) / 100)
      } else {
        row.discountAmount = 0
      }
    }

    row.discountAmountQd = getExchange(row.discountAmount)

    //tổng tiền chiết khấu
    row.totalDiscountAmount = roundOversea((row?.discountAmount ?? 0) + (row.discountAmountDistribution ?? 0))
    row.totalDiscountAmountQd = getExchange(row.totalDiscountAmount)

    //thành tiền chưa thuế
    row.amountNoTax = roundOversea(row.amount - row.totalDiscountAmount)
    row.amountNoTaxQd = getExchange(row.amountNoTax)

    if (isChange(field, arrChange_tax)) {
      //tính tiền thuế    
      row.amountTax = roundOversea(row.amountNoTax * (row?.taxRate ?? 0) / 100)
      row.amountTaxQd = getExchange(row.amountTax)
    }

    //thành tiền bao gồm thuế
    row.totalAmount = roundOversea(row.amountNoTax + row.amountTax)
    row.totalAmountQd = getExchange(row.totalAmount)
  }


  const onCellChange = async (props: CellChangeArgs<IFDataPurchaseOrderDetail>, handleCallback: any) => {

    //(row.mass ?? row.quantity) nếu có trường khối lựogn thì lấy khối lượng để tính toán thay cho số lượng
    const { indexRow, option } = props
    const rowData: IFDataPurchaseOrderDetail = props.rowData
    // const item: IFDataPurchaseOrderDetail = rowData
    const field: keyof IFDataPurchaseOrderDetail = props.field as keyof IFDataPurchaseOrderDetail

    handleOnChangeTable2(props, handleCallback, {
      headerColumns,
      nameFieldQuantity: 'quantity',
      optionTax: optionTaxCategory,
      optionOrigin,
      optionManufacturer,
      optionSector,
      optionPODetail
    })
    if (isUpdateImportTax) {
      valueCalculation(rowData, field)
      getTotalAmount(data)
      handleCallback(rowData, indexRow)
      return
    }
    if (field === 'productCode') {
      const check_unit = rowData?.optionUnitQdRequest?.find((a: any) => a.value === rowData.unitCode)
      rowData.unitRate = check_unit?.rate
      setTimeout(() => {
        handleCallback(rowData, indexRow)
      }, 200)
    }
    if (field === 'unitCode') {
      //chọn giá theo unitCode
      if (createInPI) {
        rowData.quantity = roundQuantity(rowData.quantity * (rowData.unitRate ?? 0) / (option?.rate ?? 1))
        rowData.quantityRemaining = roundQuantity((rowData.quantityRemaining ?? 0) * (rowData.unitRate ?? 1) / (option?.rate ?? 1))
      }
      const check_unit = rowData?.optionUnitQdRequest?.find((a: any) => a.value === rowData.unitCode)
      rowData.unitRate = check_unit?.rate
      handleCallback(rowData)
    }
    if (field === 'quantity') {
      rowData.mass = rowData.quantity
    }

    if (field === 'soCode') {
      rowData.soId = option?.id
      rowData.saleOrderNumber = option?.saleOrderCode
      rowData.customerCode = option?.customerCode
      rowData.customerName = option?.customerName
      rowData.customerId = option?.customerId
      if (!isStringNullOrEmpty(option?.customerId) && !optionCustomer.some(x => toLowerCase(x.id) === toLowerCase(option?.customerId))) {
        optionCustomer.unshift({ id: option?.customerId, code: option?.customerCode, name: option?.customerName })
      }
      const saleOrderProduct = getValues('optionSaleOrderProduct') ?? []
      if (!isStringNullOrEmpty(option?.id)) {
        if (!saleOrderProduct.some(a => a.orderId === option?.id)) {
          const _ = saleOrderProduct.filter(a => a.orderId !== option.id)
          const x = await getSaleOrderDetail({ orderId: option.id })
          setValue('optionSaleOrderProduct', [..._, ...x])
        }
      } else {
        const _ = saleOrderProduct.filter(a => a.orderId !== option.id)
        setValue('optionSaleOrderProduct', [..._])
      }
    }
    if (field === 'sectorCode') {
      rowData.sectorId = option?.id
      rowData.sectorName = option?.name
      handleCallback(rowData)
    }
    if (field === 'manufacturerCode') {
      rowData.manufacturerId = option?.id
      rowData.manufacturerName = option?.name
      handleCallback(rowData)
    }
    if (field === 'customerId') {
      rowData.customerCode = option?.code
      rowData.customerName = option?.name
      handleCallback(rowData)
    }
    if (field === 'originId') {
      rowData.origin = option?.code
      rowData.originName = option?.name
      handleCallback(rowData)
    }
    if (field === 'decimalField3') {
      if (getValues('textField1') === 'TN' || isNumberEmptyOrZero(getValues('decimalField10'))) {
        setValue('decimalField10', sumValue(data, 'decimalField3', 0))
      }
    }

    valueCalculation(rowData, field)
    getTotalAmount(data)

    setTimeout(() => {
      handleCallback(rowData, indexRow)
    }, 100)
  }

  const parseDDMMYYYY = (value: any) => {
    if (!value) { return undefined }

    if (value instanceof Date && !isNaN(value.getTime())) {
      return value
    }

    if (typeof value === 'string') {
      const parts = value.trim().split('/')
      if (parts.length === 3) {
        const [dd, mm, yyyy] = parts.map(Number)
        if (dd && mm && yyyy) {
          return new Date(yyyy, mm - 1, dd)
        }
      }
    }

    return undefined
  }

  const onCellPaste = async (props: IOnPastedProps, handleCallback: any) => {
    const newdata: any[] = await onPastedTable(props, {
      getProductPagingCompareApi,
      headerColumns,
      optionTax: optionTaxCategory,
      optionCustomer,
      optionManufacturer,
      optionOrigin,
      optionSector,
      socode: {
        optionSoNumber,
        optionSaleOrderProduct: getValues('optionSaleOrderProduct') ?? [],
        setOptionSaleOrderProduct: (val: any) => setValue('optionSaleOrderProduct', val)
      }
    })
    const finalData = newdata
      .map((row: any) => {
        props.pastedColumns.forEach(b => valueCalculation(row, b as keyof IFDataPurchaseOrderDetail)
        )

        const ncc = row.optionProductNcc?.find((x: any) => x.type === 0)

        return {
          ...row,
          statusPurchase: 0,
          deliveryDate: parseDDMMYYYY(row.deliveryDate),
          productCodeNcc: ncc?.vendorProductCode ?? '',
          productNameNcc: ncc?.vendorProductName ?? ''
        }
      })
      .filter(row => Object.values(row).some(Boolean))

    handleCallback(finalData)
  }

  const getTotalAmount = (items: IFDataPurchaseOrderDetail[]) => {
    if (items) {
      setTimeout(() => {
        setValue('amountDiscount', sumValue(items, 'totalDiscountAmount', 0))
        setValue('amountNoTax', sumValue(items, 'amountNoTax', 0))
        setValue('amountTax', sumValue(items, 'amountTax', 0))
        setValue('amount', sumValue(items, 'amount', 0))
        setValue('amountTotal', sumValue(items, 'totalAmount', 0))
      }, 100)
    }
  }
  useEffect(() => {
    if (watch('isChangeTax')) {
      const d = getValues('details')
      d?.forEach(item => {
        valueCalculation(item, 'taxCategoryId')
        getTotalAmount(data)
      })
      setValue('details', [...d])
      setValue('isChangeTax', false)
    }
  }, [watch('isChangeTax')])

  const commandClick = (item: any) => {
    if (item.id === 'EXPECTED_DELIVERY') {
      setSelectedItem(item.rowData)
      setopenSBED(true)
    }
    if (item.id === 'ATTACHFILE') {
      if (item.rowData) {
        const parentId = item.rowData?.id
        const data = {
          parentId,
          productCode: item?.rowData?.productCode,
          productName: item?.rowData?.productName,
          listFile: item.rowData?.file
        }
        setOpenSubModal?.('ATTACH_FILE')
        setDataSubModal?.(data)
      }
    }

    if (item.id === 'DELETE') {
      setData(item?.rows)
    }
  }


  useEffect(() => {
    //tổng tiền chưa chiếu khấu của cả đơn
    getTotalAmount(data)
  }, [data])

  const [openModalPI, setOpenModalPI] = useState(false)
  const toolbarBottomItems: ToolbarItem[] = [
    { key: 'ADD', title: 'Add item', label: 'Add item', position: 'Bottom', align: 'left' },
    { key: 'INSERT_AFTER', title: 'Insert item after', label: 'Insert item after', position: 'Bottom', align: 'left' },
    { key: 'INSERT_BEFORE', title: 'Insert item before', label: 'Insert item before', position: 'Bottom', align: 'left' },
    { key: 'DUPLICATE', title: 'Duplicate', label: 'Duplicate', position: 'Bottom', align: 'left' },
    { key: 'DELETE', title: 'Delete all item', label: 'Delete all item', position: 'Bottom', align: 'left' },
    {
      template: () => <Button color='outline-primary' onClick={() => setOpenModalPI(!openModalPI)} className='d-flex be-button btn btn-outline-primary'>
        <Plus fontSize={14} className='me-50' />
        {t('Add from order list')}
      </Button>,
      align: 'right',
      visible: typeModal !== 'View',
      position: 'Top'
    },
    {
      template: () => <Button color='outline-primary' onClick={handleImport} className='d-flex be-button btn btn-outline-primary'>
        <ImportFile fontSize={14} className='me-50' />
        {t('Import excel')}
      </Button>,
      align: 'right',
      visible: typeModal !== 'View',
      position: 'Top'
    },
    {
      template: () => <Button color='outline-primary' onClick={() => setOpenModalImportUnitPrice(!openModalImportUnitPrice)} className='d-flex be-button btn btn-outline-primary'>
        <ImportFile fontSize={14} className='me-50' />
        {t('Import price')}
      </Button>,
      align: 'right',
      visible: typeModal === 'Edit',
      position: 'Top'
    }
  ]

  const handleImport = () => {
    setOpenModalImport(!openModalImport)
  }

  const dataSourceChange = (val: any) => {
    setData([...(val ?? [])])
  }

  const formSchema = yup.object().shape({
    productCode: yup.string()
      .required(connectString(t, ['requestEnter', 'Product'])),
    unitCode: yup.string()
      .required(connectString(t, ['requestEnter', 'Unit'])),
    quantity: yup.number().nullable().min(0.0000001, connectString(t, ['requestEnter', 'purchaseQuantity'])),
    unitPrice: yup.number().nullable().min(0.0000001, connectString(t, ['requestEnter', 'UnitPrice'])),
    expectedDate: yup.date()
      .required(connectString(t, ['requestEnter', 'ReceiveDateExpected']))
      .typeError(connectString(t, ['requestEnter', 'ReceiveDateExpected']))
  })

  return (
    <Fragment>
      <div className='mt-50'>
        <GridComponent
          key={'dataCEE'}
          dataSource={data}
          summary={true}
          minHeight={400}
          onDataChange={dataSourceChange}
          defaultValue={defaultValueDetail}
          toolbarItems={(isUpdateDeliveryInformation || isUpdateImportTax || isUpdateUnitPrice) ? [] : toolbarBottomItems}
          columns={headerColumns ?? []}
          commandClick={commandClick}
          onCellChange={onCellChange}
          onCellPaste={{
            onPasted: onCellPaste
          }}
          allowResizing
          t={t}
          validate={formSchema}
          format={{
            decimalSeparator: configNumber.decimalSeparatorDisplay,
            thousandSeparator: configNumber.thousandSeparatorDisplay,
            decimalScale: typeDecimal('quantity')
          }}
          showToolbar={false}
          editAble={!(typeModal === 'View' || isUpdateDeliveryInformation)}
          showEmptyText={false}
        />

        {!isObjEmpty(selectedItem) && <SidebarExpectedDate
          parent={selectedItem}
          handleOpenModal={() => setopenSBED(!openSBED)}
          openModal={openSBED}
        />}

        {openSubModal && <ModalAttachFile
          openSubModal={openSubModal}
          setOpenSubModal={setOpenSubModal}
          dataSubModal={dataSubModal}
          setDataDetail={setData}
          dataDetail={data}
          windowSize={windowSize}
        />}

        {openModalPI && <ModalPurchaseItem
          details={data}
          setDetails={setData}
          openModal={openModalPI}
          setOpenModal={setOpenModalPI}
          windowSize={windowSize}
          setValue={setValue}
          getValues={getValues}
        />}

      </div>
      {openModalImport && <ModalImportComponent
        valueCalculation={valueCalculation}
        openModalImport={openModalImport}
        handleModalImport={() => setOpenModalImport(!openModalImport)}
        setDataDetail={setData}
        watchParent={watch}
        windowSize={windowSize}
        optionTaxCategory={optionTaxCategory}
        optiunManufaction={optionManufacturer}
        optiunOrigin={optionOrigin}
      />}
      {openModalImportUnitPrice && <ModalImportComponentOverview
        openModalImport={openModalImportUnitPrice}
        handleModalImport={() => setOpenModalImportUnitPrice(!openModalImportUnitPrice)}
        setDataDetail={(arr: any[]) => {
          const d = getValues('details')
          d?.forEach(item => {
            const _a = arr?.[0]?.json?.find((a:any) => toLowerCase(a?.purchaseRequestDetailId) === toLowerCase(item?.purchaseRequestDetailId) && toLowerCase(a?.purchaseOrderDetailId) === toLowerCase(item?.id))
            item.productId = _a?.productId
            item.productCode = _a?.productCode
            item.productName = _a?.productName
            item.unitCode = _a?.unitCode
            item.unitName = _a?.unitName
            item.unitRate = _a?.unitRate
            item.mass = _a?.mass
            item.unitPrice = _a?.unitPrice
            item.productImage = _a?.productImage
            item.subUnitCode = _a?.subUnitCode
            item.subUnitName = _a?.subUnitName
            item.manufacturerId = _a?.manufacturerId
            item.manufacturerCode = _a?.manufacturerCode
            item.manufacturerName = _a?.manufacturerName
            valueCalculation(item, 'mass')
            getTotalAmount(data)
          })
          setValue('details', [...d])
        }}
        dataDetail={[]}
        windowSize={windowSize}
        N={'sp_Import'}
        S={'po'}
        importClient
        screen={'PurchaseOrder_ImportUnitPrice'}
        exportTemplate={'PurchaseOrder_ImportUnitPrice'}
      />}
    </Fragment>
  )
}

export default TabOrderDetail