import { Fragment, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { configNumber, handleCaculater, typeDecimal } from '@src/utility/Utils'
import { UseFormSetValue, UseFormWatch } from 'react-hook-form'
import { IFAdvanceRequestDetail } from '@src/domain/models/IAdvanceRequestDetail'
import { IFAdvanceRequest } from '@src/domain/models/IAdvanceRequest'
import { GridComponent } from 'es-grid-template'
import { CellChangeArgs, IOnPastedProps } from 'es-grid-template/lib/grid-component/type'
import { renderColumnsDetail } from '../columns'
import { IFDataBusinessindustry } from '@src/domain/models/IBusinessindustry'
import { IFDataObjectBank } from '@src/domain/models/IObjectBank'
import { generateUUID, isNullOrUndefined } from 'react-table-edit'
import { getOption } from '@src/utility/stores/getOption'
import { getListExchangeRate } from '@src/views/shared-modal/function/getData'
import { useExchangeRate } from '@src/views/catalog/exchange-rate/hooks'
import ModalAttachFile from '@src/views/shared-modal/component/modal-attach-files'

interface IFPropsDetail {
  watch: UseFormWatch<IFAdvanceRequest>
  setValue: UseFormSetValue<IFAdvanceRequest>
  typeModal: any
  optionDocumentType: any[]
  optionVendor: any[],
  optionBank: any[],
  windowSize: any
}
const TabDetail = (props: IFPropsDetail) => {
  const { t } = useTranslation()
  const { getListExchangeRateApi } = useExchangeRate()

  const {
    watch,
    setValue,
    typeModal,
    optionDocumentType,
    optionVendor,
    windowSize
  } = props
  const optionRequestType = getOption({ name: 'OPTION_TYPE_REQUEST' })
  const data = watch('advanceRequestDetails')
  const setData = (d: any[]) => {
    setValue('advanceRequestDetails', d)
  }
  const isImportWarehousePayment = watch('isCreate') === true
  const isPaymentRequestPurchase = watch('type') === 4
  const isPaymentRequestTax = watch('type') === 3
  const isPaymentbefore = watch('type') === 1
  const isPayment = watch('type') === 2
  const ispurchaseForm = watch('purchaseForm')
  const [openSubModal, setOpenSubModal] = useState<string>("")
  const [dataSubModal, setDataSubModal] = useState<Object>({})
  const [optionCurrency, setOptionCurrency] = useState<any[]>([])

  useEffect(() => {
    getListExchangeRate('VND', getListExchangeRateApi, setOptionCurrency)

  }, [])
  // const isImport = watch('purchaseForm') === 1
  const headerColumns = renderColumnsDetail({
    watch,
    isPaymentRequestPurchase,
    isImportWarehousePayment,
    isPaymentRequestTax,
    isPaymentbefore,
    isPayment,
    ispurchaseForm,
    optionRequestType,
    optionCurrency,
    optionVendor,
    typeModal
  })

  const defaultValues: IFAdvanceRequestDetail = {
    rowId: generateUUID(),
    amount: 0,
    amountPayment: 0,
    amountOk: 0,
    requestAmount: 0,
    advanceAmount: 0,
    requestedAmount: 0,
    requestPercent: 0,
    requestType: 1,
    amountExchange: 0,
    requestAmountExchange: 0,
    advanceAmountExchange: 0,
    requestedAmountExchange: 0,
    exchangeRate: 0,
    status: 0
  }

  useEffect(() => {
    onLoad(data)
  }, [data])

  const onLoad = (data: any) => {
    setValue('totalAmountRequest', data.reduce(function (accumulator: any, currentValue: any) {
      return (
        Number(accumulator ?? 0) +
        Number((isPaymentRequestTax ? currentValue.amount : currentValue.requestAmount) ?? 0) +
        Number(currentValue.decimalField1 ?? 0)
      )
    }, 0))
  }

  const changeVoucherType = (item: IFAdvanceRequestDetail, option: IFDataBusinessindustry) => {
    item.voucherTypeId = option?.value ?? undefined
    item.voucherTypeCode = option?.key ?? undefined
    item.voucherTypeName = option?.label ?? undefined
  }

  const changeVendorBank = (item: IFAdvanceRequestDetail, option: IFDataObjectBank) => {
    item.vendorBankName = option.name ?? undefined
    item.vendorBankOwner = option.accountName ?? undefined
    item.vendorBankNumber = option.accountNumber ?? undefined
  }
  const changeVendorBankNumber = (item: IFAdvanceRequestDetail, option: IFDataObjectBank) => {
    item.vendorBankId = option.id
    item.vendorBankName = option.name
    item.vendorBankOwner = option.accountName
  }
  const onCellChange = (props: CellChangeArgs<IFAdvanceRequestDetail>, handleCallback: any) => {
    const { rowData, option, indexRow, field } = props
    const item = rowData
    if (field === 'voucherTypeCode') {
      changeVoucherType(item, option as IFDataBusinessindustry)
    }
    if (field === 'vendorBankId') {
      changeVendorBank(item, option as IFDataObjectBank)
    }
    if (field === 'vendorBankNumber') {
      changeVendorBankNumber(item, option as IFDataObjectBank)
    }
    if (field === 'requestPercent') {
      if (item.requestPercent < 0) {
        item.requestPercent = 0
      } else if (item.requestPercent > 100) {
        item.requestPercent = 100
      }
    }
    if (field === 'requestPercent' || field === 'requestType' || field === 'advanceAmount') {
      if (item.requestType === 0) {
        if (watch('type') === 0) {
          item.requestAmount = handleCaculater(item.amount * (item.requestPercent / 100) || 0, watch('currencyCode'))
        } else {
          item.requestAmount = handleCaculater(item.amountPayment * (item.requestPercent / 100) || 0, watch('currencyCode'))
        }
      } else if (item.requestType === 1) {
        item.requestPercent = 0
        item.requestAmount = 0
      }
    }
    handleCallback(item, indexRow)
  }

  const onCellPaste = async (props: IOnPastedProps, handleCallback: any) => {
    let newData: any[] = props.pasteData ?? []
    const column: string[] = props.pastedColumns ?? []
    if (column.includes('voucherTypeCode')) {
      newData = newData.map((a: any) => {
        const option = optionDocumentType?.find((b: any) => b?.key === a?.voucherTypeCode)
        if (!isNullOrUndefined(option)) {
          changeVoucherType(a, option as IFDataBusinessindustry)
          return a
        } else {
          a.voucherTypeName = undefined
          return a
        }
      })
    }
    handleCallback(newData)
  }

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
      setValue('advanceRequestDetails', item.rows)
    }
  }

  const dataSourceChange = (val: any) => {
    setValue('advanceRequestDetails', val)
  }

  return (
    <Fragment>
      <div className='mt-50'>
        <GridComponent
          key={'advanceRequestDetails'}
          id={'dataCEE'}
          dataSource={watch('advanceRequestDetails') ?? [{ ...defaultValues }]}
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
          editAble={typeModal !== 'View'}
          showEmptyText={false}
        />
        {<ModalAttachFile
          openSubModal={openSubModal}
          setOpenSubModal={setOpenSubModal}
          dataSubModal={dataSubModal}
          setDataDetail={setData}
          dataDetail={data}
          windowSize={windowSize}
        />}
      </div>
    </Fragment>
  )
}

export default TabDetail