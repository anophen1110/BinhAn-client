import { Fragment, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { typeDecimal } from '@src/utility/Utils'
import * as yup from 'yup'
import { UseFormSetValue, UseFormWatch } from 'react-hook-form'
import { IFAdvanceRequestDetail } from '@src/domain/models/IAdvanceRequestDetail'
import { IFAdvanceRequest } from '@src/domain/models/IAdvanceRequest'
import { GridComponent } from 'es-grid-template'
import { useSelector } from 'react-redux'
import { CellChangeArgs, IOnPastedProps } from 'es-grid-template/lib/grid-component/type'
import { renderColumnDetail } from '../columns'
import { getOption } from "@src/utility/stores/getOption"
import { IFDataObjectBank } from '@src/domain/models/IObjectBank'
import { IFDataPaymentMethod } from '@src/domain/models/IPaymentMethod'
import { generateUUID, isNullOrUndefined } from 'react-table-edit'
import { loadOptionsObject } from '@src/views/shared-modal/function/loadOption'
import { getOptionsObject } from '@src/views/shared-modal/function/getData'
import { IFDataObject } from '@src/domain/models/IObject'
import { useObject } from '@src/views/object/hook'
import { notificationError } from '@components/notifications'

interface IFPropsDetail {
  watch: UseFormWatch<IFAdvanceRequest>
  setValue: UseFormSetValue<IFAdvanceRequest>
  typeModal: any,
  windowSize: any,
  optionPaymentMethod:any[],
  optionBank: any[],
  optionObject: any[],
  setOptionObject: any
  validate: any
}

const TabDetail = (props: IFPropsDetail) => {
  const { t } = useTranslation()
  const config = useSelector((state: any) => state.menu?.configNumber)
  const configNumber = JSON.parse(config?.value)
  const {
    watch,
    setValue,
    typeModal,
    windowSize,
    optionPaymentMethod,
    optionBank,
    optionObject,
    setOptionObject,
    validate
  } = props
  const { getBankByObjectIdApi } = useObject()

  const defaultValues: IFAdvanceRequestDetail = {
    rowId: generateUUID(),
    amount: 0,
    amountPayment:0,
    amountOk: 0,
    requestAmount: 0,
    advanceAmount: 0,
    requestedAmount: 0,
    requestPercent: 0,
    amountExchange: 0,
    requestAmountExchange: 0,
    advanceAmountExchange: 0,
    requestedAmountExchange: 0,
    exchangeRate: 0,
    status: 0,
    typeObject: 0
  }
  const optionType = getOption({ name: 'LOAI_DE_NGHI' })
  const optionTypeObject = getOption({ name: 'LOAI_DOI_TUONG' })
  const optionCompletion = getOption({ name: 'TRANG_THAI_HOAN_UNG' })
  const [optionAccountNumber, setOptionAccountNumber] = useState<any[]>([])

  const Schema = yup.object().shape(validate)
  const headerColumns = renderColumnDetail({
    typeModal,
    watch,
    optionBank,
    optionAccountNumber,
    optionPaymentMethod,
    optionType,
    optionTypeObject,
    optionObject,
    loadOptionsObject,
    optionCompletion
  })

  useEffect(() => {
    if (typeModal === 'Add') {
      const defaultPM = optionPaymentMethod.find((item: any) => item.key === 'CK')
      const details = watch('advanceRequestDetails') ?? []

      const updatedDetails = details.map((item: any) => ({
        ...item,
        paymentMethodId: defaultPM?.value ?? undefined,
        paymentMethodCode: defaultPM?.key ?? '',
        paymentMethodName: defaultPM?.label ?? '',
        requestAmount: 0
      }))

      setValue('advanceRequestDetails', updatedDetails)
    }
  }, [typeModal, optionPaymentMethod])

  const onLoad = (data:any) => {
    setValue('totalAmountRequest', data.reduce(function (accumulator: any, currentValue: IFAdvanceRequestDetail) { return (Number(accumulator ?? 0) + Number(currentValue.requestAmount ?? 0)) }, 0))
  }

  const changeObject = (item: IFAdvanceRequestDetail, option: IFDataObject) => {
    item.objectId = option.id
    item.objectName = option.name
    getBankByObjectIdApi(option.id as string)
      .unwrap()
      .then((rs: any) => {
        setOptionAccountNumber(rs?.filter((x: any) => x.status === 1).map((e: any) => ({ ...e, value: e.accountNumber, label: `${e.accountNumber}`, key: e.accountNumber })))
      }).catch(() => notificationError(t('getDataError')))
  }

  const changeVendorBank = (item: IFAdvanceRequestDetail, option: any) => {
    item.vendorBankId = option.value
    item.vendorBankCode = option.key
    item.vendorBankName = option.label
  }

  const changeVendorBankNumber = (item: IFAdvanceRequestDetail, option: IFDataObjectBank) => {
    item.vendorBankId = option.bankId
    item.vendorBankName = option.bankName
    item.vendorBankOwner = option.accountName
  }

  const changePaymentMethod = (item: IFAdvanceRequestDetail, option: IFDataPaymentMethod) => {
    item.paymentMethodId = option.value
    item.paymentMethodCode = option.key
    item.paymentMethodName = option.label
  }

  const onCellChange = (props: CellChangeArgs<any>, handleCallback: any) => {
    const item: IFAdvanceRequestDetail = props.rowData
    const field = props.field as keyof IFAdvanceRequestDetail
    const value = props?.option
    if (field === 'objectCode') {
      changeObject(item, value as IFDataObject)
    }
    if (field === 'vendorBankCode') {
      changeVendorBank(item, value as IFDataObjectBank)
    }
    if (field === 'vendorBankNumber') {
      changeVendorBankNumber(item, value as IFDataObjectBank)
    }
    if (field === 'paymentMethodCode') {
      changePaymentMethod(item, value as IFDataPaymentMethod)
    }
    if (field === 'typeObject') {
      item.objectId = undefined
      item.objectCode = ''
      item.objectName = ''
      getOptionsObject({ setOption: setOptionObject, typeObject: item.typeObject })
    }
    if (field === 'requestType' && item.requestType === 1) {
      item.requestPercent = 0
      item.requestAmount = 0
    }
    if (field === 'requestPercent' && item.requestType === 0) {
      item.requestAmount = item.amount * (item.requestPercent / 100)
    }
    // if (field === 'amount') {
    //   item.amountVariance = (item.amountAdvance ?? 0) - (item.amount ?? 0)
    // }
    handleCallback(item, props.indexRow)
    if (onLoad) {
      onLoad(watch('advanceRequestDetails'))
    }
  }

  const onCellPaste = async (props: IOnPastedProps, handleCallback: any) => {
    let newData: any[] = props.pasteData ?? []
    const column: string[] = props.pastedColumns ?? []
    if (column.includes('vendorBankId')) {
      newData = newData.map((a: any) => {
        const option = optionBank?.find((b: any) => b?.value === a?.vendorBankId)
        if (!isNullOrUndefined(option)) {
          changeVendorBank(a, option as IFDataObjectBank)
          return a
        } else {
          a.vendorBankId = undefined
          return a
        }
      })
    }
    if (column.includes('paymentMethodId')) {
      newData = newData.map((a: any) => {
        const option = optionPaymentMethod?.find((b: any) => b?.value === a?.paymentMethodId)
        if (!isNullOrUndefined(option)) {
          changePaymentMethod(a, option as IFDataPaymentMethod)
          return a
        } else {
          a.paymentMethodId = undefined
          return a
        }
      })
    }
    handleCallback(newData)
  }
  
  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      setValue('advanceRequestDetails', item.rows)
      onLoad(item.rows)
    }
  }
  
  const dataSourceChange = (val: any) => {
    setValue('advanceRequestDetails', val)
    if (onLoad) {
      onLoad(val)
    }
  }
  
  return (
    <Fragment>
      <GridComponent
        key={'advanceRequestDetails'}
        dataSource={watch('advanceRequestDetails') ?? [{ ...defaultValues }]}
        minHeight={400}
        height={windowSize?.innerHeight - (typeModal === 'View' ? 490 : 530)}
        summary={true}
        editAble={typeModal !== 'View'}
        onDataChange={dataSourceChange}
        defaultValue={defaultValues}
        showToolbar={false}
        columns={headerColumns}
        commandClick={commandClick}
        onCellChange={onCellChange}
        t={t}
        allowResizing
        onCellPaste={{
          onPasted: onCellPaste
        }}
        format={{
          decimalSeparator: configNumber.decimalSeparatorDisplay,
          thousandSeparator: configNumber.thousandSeparatorDisplay,
          decimalScale: typeDecimal('quantity')
        }}
        showEmptyText={false}
      />
    </Fragment>
  )
}

export default TabDetail