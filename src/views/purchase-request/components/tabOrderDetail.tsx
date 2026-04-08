import { Fragment, useEffect, useState, useContext, Dispatch, SetStateAction } from 'react'
import { useProduct } from '@src/redux/pim/hook/product'
import { useTranslation } from 'react-i18next'
import { rplNumber } from '@src/utility/hooks/replaceNumberNullOrUndefined'
import { PurchaseRequestContext } from '../useContext'
import { sumValue } from '@src/utility/hooks/sumValue'
import { getDataManufacturer, getExchangeRate, getProductPagingData, getSaleOrderDetail, getSaleOrderSOCbx } from '@src/views/shared-modal/function/getData'
import { Button } from 'reactstrap'
import * as Icon from 'becoxy-icons'
import ModalImportComponent from '../modal/modal-import-excel'
import { calculateExchange, configNumber, getCurrentOrganizationId, lang, roundOversea, typeDecimal } from '@src/utility/Utils'
import { defaultValuesDetail } from './func'
import { useExchangeRate } from '@src/views/catalog/exchange-rate/hooks'
import { IFDataExchangeRate } from '@src/domain/models/IExchangeRate'
import { handleOnChangeTable2, onPastedTable } from '@src/views/shared-modal/function/anmi'
import { IFDataPurchaseRequestDetail } from '@src/domain/models/IPurchaseRequestDetail'
import { getOption } from '@src/utility/stores/getOption'
import { UseFormGetValues, UseFormSetValue, UseFormWatch } from 'react-hook-form'
import { IFDataPurchaseRequest } from '@src/domain/models/IPurchaseRequest'
import { GridComponent } from 'es-grid-template'
import { CellChangeArgs, IOnPastedProps } from 'es-grid-template/lib/grid-component/type'
import { renderColumnDetail } from '../columns'
import { connectString } from '@src/utility/context/map-object'
import * as yup from 'yup'
import { isStringNullOrEmpty } from '@src/utility/hooks/isNullOrUndefined'
import ModalAttachFile from '@src/views/shared-modal/component/modal-attach-files'
import api from '@src/infra/api'

interface IProps {
  getValues: UseFormGetValues<IFDataPurchaseRequest>
  setValue: UseFormSetValue<IFDataPurchaseRequest>
  watch: UseFormWatch<IFDataPurchaseRequest>
  openModal: any
  dataTableDetailPR: IFDataPurchaseRequestDetail[]
  setDataTableDetailPR: Dispatch<SetStateAction<IFDataPurchaseRequestDetail[]>>
}

const ModalOptionsComponent = (props: IProps) => {
  const { t } = useTranslation()
  const {
    setValue, watch, openModal, dataTableDetailPR, setDataTableDetailPR, getValues } = props

  const { optionCurrency, optionVendor, typeModal, windowSize
  } = useContext(PurchaseRequestContext)

  const [optionManufacturer, setOptionManufacturer] = useState<any[]>([])
  // const [optionProject, setOptionProject] = useState<any[]>([])
  const [optionProduct, setOptionProduct] = useState<any[]>([])
  const [optionSoNumber, setoptionSoNumber] = useState<any[]>([])
  const [openModalImport, setOpenModalImport] = useState(false)
  // const [optionEmployee, setOptionEmployee] = useState<any[]>([])
  const [openSubModal, setOpenSubModal] = useState<string>("")
  const [dataSubModal, setDataSubModal] = useState<Object>({})

  const [dataimport] = useState<any[]>([])
  const handleModalImport = () => {
    setOpenModalImport(!openModalImport)
  }
  const { getProductPagingApi, getProductPagingCompareApi } = useProduct()
  const { getListExchangeRateToApi } = useExchangeRate()
  // const { getEmployeePagingApi } = useEmployeeHrm()

  const optionPriorityLevel = getOption({ name: 'MUC_DO_UU_TIEN' })
  const optionClassify = getOption({ name: 'PO_Classify' })

  useEffect(() => {
    if (openModal === true) {
      getProductPagingData(t, getProductPagingApi, setOptionProduct)
      // getOptionsEmployeeHrm({ getEmployeePagingApi, setOption: setOptionEmployee, t, stringFilter: 'departmentName~=Mua hàng;' })
      getSaleOrderSOCbx({
        setOption: setoptionSoNumber
      })
      getDataManufacturer({ setOption: setOptionManufacturer })
      // getDataView({
      //   setOption: setOptionProject,
      //   viewId: listView.Project,
      //   filter: [
      //     { key: 'organizationId', keyCode: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' },
      //     { key: 'isActive', keyCode: 'isActive', ope: '==', value: 1, predicate: ';' }
      //   ]
      // })
    }
  }, [openModal])


  const onChangeCurrency = async (item: any, code?: string, name?: string) => {
    let exchangeRate: IFDataExchangeRate | undefined = undefined
    if (optionCurrency) {
      exchangeRate = await getExchangeRate(code ?? optionCurrency[0].value, getListExchangeRateToApi)
    }
    item.currencyCode = code ?? optionCurrency?.[0].value
    item.currencyName = name ?? optionCurrency?.[0].label
    item.exchangeRate = exchangeRate?.rate ?? 1
    item.calculation = exchangeRate?.calculation ?? '*'
  }

  useEffect(() => {
    if (optionCurrency && optionCurrency?.length > 0) {
      onChangeCurrency(defaultValuesDetail)
    }
  }, [optionCurrency])

  //hàm này dùng tính lại dữ liệu khi import
  useEffect(() => {
    if (dataimport.length > 0) {
      dataimport.forEach((item: any) => {
        item.amount = rplNumber(item.quantity) * rplNumber(item.unitPrice)
        item.amountExchange = getExchange(item.amount)
      })
      setDataTableDetailPR((old: any) => [...old, ...dataimport])
    }
  }, [dataimport])

  const getTotalAmount = () => {
    if (dataTableDetailPR) {
      setValue('totalAmount', sumValue(dataTableDetailPR, 'amount', 0))
    }
  }

  useEffect(() => {
    getTotalAmount()
  }, [dataTableDetailPR])

  const exchangeRate = watch('exchangeRate') ?? 1
  const calculation = watch('calculation')

  const getExchange = (value?: any) => {
    return calculateExchange(value, calculation, exchangeRate)
  }

  const handleImport = () => {
    setOpenModalImport(!openModalImport)
  }

  useEffect(() => {
    const newrs = optionProduct?.filter((a: any) => a.productType === 'HH')?.map((a: any) => ({ ...a, productName: a.name, productCode: a?.code }))
    setValue('optionSaleOrderProduct', newrs)
  }, [optionProduct])

  const ImportTemplate = () => {
    return typeModal !== 'View' && <Button color='outline-primary' onClick={handleImport} className='d-flex be-button btn btn-outline-primary'>
      <Icon.ImportFile fontSize={14} className='me-50' />
      {t('Import excel')}
    </Button>
  }

  const toolbarTopOptions: any[] = [
    { key: 'ADD', label: 'Add item', position: 'Bottom', align: 'left' },
    { key: 'INSERT_AFTER', label: 'Insert item after', position: 'Bottom', align: 'left' },
    { key: 'INSERT_BEFORE', label: 'Insert item before', position: 'Bottom', align: 'left' },
    { key: 'DUPLICATE', label: 'Duplicate', position: 'Bottom', align: 'left' },
    { key: 'DELETE', label: 'Delete all item', position: 'Bottom', align: 'left' },
    { key: 'DELETE_ROWS', label: 'Delete 1 row', position: 'Bottom', align: 'left' },
    { template: ImportTemplate, align: 'right', position: 'Top' }
  ]

  const formSchema = yup.object().shape({
    productCode: yup.string()
      .required(connectString(t, ['requestEnter', 'Product'])),
    manufacturerCode: yup.string()
      .required(connectString(t, ['requestEnter', 'Manufacturer'])),
    unitCode: yup.string()
      .required(connectString(t, ['requestEnter', 'Unit'])),
    quantityStandard: yup.number().required(connectString(t, ['requestEnter', 'QuantityStandard'])).min(0.00000000000000000000000000001, connectString(t, ['requestEnter', 'QuantityStandard'])),
    quantity: yup.number().required(connectString(t, ['requestEnter', 'Quantity'])).min(0.00000000000000000000000000001, connectString(t, ['requestEnter', 'Quantity'])),
    unitPrice: yup.number().nullable().when(['classify'], {
      is: (classify: any) => classify !== 'R/M',
      then: yup.number().required(connectString(t, ['requestEnter', 'UnitPrice target'])).min(0.00000000000000000000000000001, connectString(t, ['requestEnter', 'UnitPrice target']))
    }),
    deliveryDate: yup.date().required(connectString(t, ['requestEnter', 'DateNeed'])).typeError(connectString(t, ['requestEnter', 'DateNeed'])),
    classify: yup.string().required(connectString(t, ['requestEnter', 'Classify'])),
    purchaseEmployeeId: yup.string().required(connectString(t, ['requestEnter', 'EmployeePurchase']))
  })

  const headerColumnsBE = renderColumnDetail({
    optionClassify,
    optionProduct,
    getProductPagingApi,
    optionVendor,
    optionPriorityLevel,
    optionSoNumber,
    typeModal,
    windowSize,
    optionManufacturer
  })

  const commandClick = (item: any) => {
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
      setDataTableDetailPR(item?.rows)
    }
  }
  
  const onCellChange = async (props: CellChangeArgs<any>, handleCallback: any) => {
    const item: IFDataPurchaseRequestDetail = props.rowData
    const field = props.field as keyof IFDataPurchaseRequestDetail
    const { indexRow, option } = props
    
    handleOnChangeTable2(props, handleCallback, {
      headerColumns: headerColumnsBE,
      nameFieldQuantity: 'quantity'
    })
    if (field === 'productCode') {
      const dataAvailabel: any = await api.reportApi.getDataStore({
        JData: JSON.stringify([
          {
            organizationId: getCurrentOrganizationId(),
            productCode: props.value,
            unitCode: item.unitCode
          }
        ]),
        NameStoreProcedure: '[po].[SP_GET_AvailableStockQuantity]'
      }).then((rs: any) => {
        return rs ?? []
      }).catch(() => {
        return []
      })
      
      const ton_giu_cho = dataAvailabel?.find((a: any) => a.unitCode === item.unitCode)?.quantity ?? 0 //tồn giữ chỗ 
      item.availableStockQuantity = (item.stockQuantity ?? 0) -  ton_giu_cho //tồn đáp ứng
      item.quantity = ((item.quantityStandard ?? 0) - (item.availableStockQuantity ?? 0) < 0) ? 0 : ((item.quantityStandard ?? 0) - (item.availableStockQuantity ?? 0))

      setTimeout(() => {
        handleCallback(item, indexRow)
      }, 200)
    }
    if (field === 'quantityStandard') {
      item.quantity = ((item.quantityStandard ?? 0) - (item.availableStockQuantity ?? 0) < 0) ? 0 : ((item.quantityStandard ?? 0) - (item.availableStockQuantity ?? 0))
    }
    if (field === 'currencyCode') {
      onChangeCurrency(item, option?.value, option?.label)
    }

    if (field === 'socode') {
      item.soId = option?.id
      item.saleOrderNumber = option?.saleOrderCode
      item.customerCode = option?.customerCode
      item.customerName = option?.customerName
      item.customerId = option?.customerId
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
    if (field === 'vendorId') {
      item.vendorId = option?.id
      item.vendorCode = option?.code
      item.vendorName = option?.name
      // item.vendorId = undefined
    }
    if (field === 'sectorCode') {
      item.sectorId = option?.id
      item.sectorName = option?.name
    }
    if (field === 'projectCode') {
      item.projectId = option?.id
      item.projectName = option?.name
    }
    if (field === 'manufacturerCode') {
      item.manufacturerId = option?.id
      item.manufacturerName = option?.name
    }
    if (field === 'purchaseEmployeeId') {
      item.purchaseEmployeeId = option?.value
      item.purchaseEmployeeName = option?.label
      item.purchaseEmployeeCode = option?.key
      item.asignedEmployeeId = option?.value
      item.asignedEmployeeCode = option?.key
      item.asignedEmployeeName = option?.label
    }
    item.amount = roundOversea(rplNumber(item.quantity) * rplNumber(item.unitPrice))
    handleCallback(item, props.indexRow)
  }

  const dataSourceChange = (props: any) => {
    setDataTableDetailPR(props)
  }
  // const parseDDMMYYYY = (value: any) => {
  //   if (!value) { return undefined }

  //   if (value instanceof Date && !isNaN(value.getTime())) {
  //     return value
  //   }

  //   if (typeof value === 'string') {
  //     const parts = value.trim().split('/')
  //     if (parts.length === 3) {
  //       const [dd, mm, yyyy] = parts.map(Number)
  //       if (dd && mm && yyyy) {
  //         return new Date(yyyy, mm - 1, dd)
  //       }
  //     }
  //   }

  //   return undefined
  // }

  const onCellPaste = async (props: IOnPastedProps, handleCallback: any) => {
    const newdata: any[] = await onPastedTable(props, {
      getProductPagingCompareApi,
      headerColumns: headerColumnsBE,
      // optionEmployee,
      optionVendor,
      socode: {
        optionSoNumber,
        optionSaleOrderProduct: getValues('optionSaleOrderProduct') ?? [],
        setOptionSaleOrderProduct: (data: any) => setValue('optionSaleOrderProduct', data)
      }
    })

    const priorityValueSet = new Set(
      (optionPriorityLevel ?? []).map((x: any) => String(x.value).trim()
      )
    )
    const finalData = newdata.map((row: any) => {
      const raw = row.priorityLevel
      const normalized =
        raw === null || raw === undefined ? '' : String(raw).trim()

      const vendorSubject = row.optionProductNcc?.find(
        (x: any) => x.type === 0
      )

      return {
        ...row,
        priorityLevel: priorityValueSet.has(normalized) ? typeof optionPriorityLevel?.[0]?.value === 'number' ? Number(normalized) : normalized : 0,
        statusPurchase: 0,
        productCodeNcc: vendorSubject?.vendorProductCode ?? '',
        productNameNcc: vendorSubject?.vendorProductName ?? ''
      }

    }).filter(row => Object.values(row).some(Boolean))

    handleCallback(finalData)
  }


  return (
    <Fragment>
      <GridComponent
        id={'dataCEE'}
        key={'dataCEE'}
        dataSource={dataTableDetailPR}
        height={windowSize.innerHeight - (typeModal === 'View' ? 430 : 470)}
        summary={true}
        lang={lang}
        editAble={typeModal !== 'View'}
        onDataChange={dataSourceChange}
        defaultValue={defaultValuesDetail}
        toolbarItems={toolbarTopOptions as any}
        showToolbar={false}
        columns={headerColumnsBE}
        commandClick={commandClick}
        onCellChange={onCellChange}
        t={t}
        allowResizing
        onCellPaste={{
          onPasted: onCellPaste
        }}
        validate={formSchema}
        format={{
          decimalSeparator: configNumber.decimalSeparatorDisplay,
          thousandSeparator: configNumber.thousandSeparatorDisplay,
          decimalScale: typeDecimal('quantity')
        }}
        showEmptyText={false}
      />

      {<ModalAttachFile
        openSubModal={openSubModal}
        setOpenSubModal={setOpenSubModal}
        dataSubModal={dataSubModal}
        setDataDetail={setDataTableDetailPR}
        dataDetail={dataTableDetailPR}
        windowSize={windowSize}
      />}
      <ModalImportComponent
        openModalImport={openModalImport}
        handleModalImport={handleModalImport}
        setDataDetail={setDataTableDetailPR}
        dataDetail={dataTableDetailPR}
        watchParent={watch}
        windowSize={windowSize}
      />
    </Fragment>
  )
}

export default ModalOptionsComponent