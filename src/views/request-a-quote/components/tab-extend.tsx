/* eslint-disable no-unused-vars */
import { IFDataRequestQuoteDetail } from '@src/domain/models/IRequestAQuoteDetail'
import api from '@src/infra/api'
import { cellChangeCurrency, cellChangeProduct, cellChangeUnit } from '@src/views/shared-modal/function/anmi'
import { getOptionUnit } from '@src/views/shared-modal/function/getData'
import { ICommandSettings } from 'be-table-template'
import { ColumnTable, GridComponent } from 'es-grid-template'
import { CellChangeArgs, ContextMenuItem } from 'es-grid-template/lib/grid-component/type'
import { Dispatch, Fragment, SetStateAction, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import * as yup from 'yup'

export interface IFPropsDetail {
  openModal: boolean
  data: IFDataRequestQuoteDetail[]
  setData: Dispatch<SetStateAction<IFDataRequestQuoteDetail[]>>
  typeModal: any
  defaultValue: IFDataRequestQuoteDetail
}

const TableExtend = (props: IFPropsDetail) => {
  const {
    openModal,
    data,
    setData,
    defaultValue
  } = props
  const { t } = useTranslation()
  const config = useSelector((state: any) => state.menu?.configNumber)
  const configNumber = JSON.parse(config.value)

  const [optionUnit, setOptionUnit] = useState<any[]>([])
  const [optionUnitQd, setOptionUnitQd] = useState<any[]>([])

  const formSchema = yup.object().shape({

  })

  useEffect(() => {
    if (openModal) {
      getOptionUnit(setOptionUnit, t)
    }
  }, [openModal])

  const headerColumns: ColumnTable<IFDataRequestQuoteDetail>[] = [
    {
      field: '#',
      headerText: 'STT',
      textAlign: 'center',
      width: 70,
      fixedType: 'left'
    },
    {
      field: 'code',
      editType: 'text',
      headerText: 'TicketNumber', // Quy cách
      fixedType: 'left',
      width: 150
    },
    {
      field: 'employeeName',
      editType: 'text',
      headerText: 'Employee', // Quy cách
      fixedType: 'left',
      width: 200
    },
    {
      field: 'customerName',
      editType: 'text',
      headerText: 'Customer', // Quy cách
      fixedType: 'left',
      width: 200
    },
    {
      field: 'productCode',
      fixedType: 'left',
      headerText: 'productCodeNCC', //mã sp NCC
      width: 200,
      visible: true,
      editEnable: false,
      template: (props: any) => {
        return props.rowData?.productCode ? <>{props.rowData?.productCode}</> : <></>
      },
      editType: 'selectTable'
    },
    {
      field: 'productName',
      headerText: 'productNameNCC', // tên sp NCC
      width: 350,
      fixedType: 'left'
    },
    {
      field: 'productCodeInternal', // mã sp nội bộ
      headerText: 'productCodeInternal',
      width: 250
    },
    {
      field: 'productNameInternal',
      headerText: 'productNameInternal', // tên sp nội bộ 
      width: 350
    },
    {
      field: 'specifications',
      editType: 'text',
      headerText: 'Specifications', // Quy cách
      width: 150
    },
    {
      field: 'originId',
      editType: 'select',
      headerText: 'Origin', // Xuất xứ
      editSelectSettings: {
        options: []
      },
      width: 150,
      template: (props: any) => {
        return props.rowData.origin
      }
    },
    {
      field: 'description',
      editType: 'text',
      headerText: 'Description', // mô tả
      width: 300
    },
    {
      field: 'effectDate', // hiệu lực báo giá
      editType: 'date',
      type: 'date',
      visible: true,
      editEnable: true,
      headerText: 'effectDate',
      textAlign: 'center',
      width: 250
    }
  ]

  const commandSettings: ICommandSettings = {
    client: true,
    confirmDialog: true
  }

  const commandClick = (val: any) => {
    if (val.id === 'DELETE') {
      setData(val.rows)
    }
  }

  const dataSourceChange = (val: any) => {
    setData(val)
  }

  const changeCurrencyBuy = async (item: IFDataRequestQuoteDetail, value: any, handleCallback:any, indexRow:number) => {
    item.currencyName = value?.label
    const rs = await api.exchangeRateApi.getlistToApi({
      $currency: item.currencyBuy, $currencyTo: 'VND'
    }).then((result: any) => {
      return result
    }).catch((ex:any) => {})
    item.exchangeRateBuy = rs?.rate ?? 1
    item.currencyBuy = value?.value
    item.currencyNameBuy = value?.label
    item.calculationBuy = value?.calculation
    item.unitPriceQd = (item.unitPrice ?? 0) * (item.exchangeRateBuy ?? 1)
    handleCallback(item, indexRow)
  }

  const onCellChange = (props: CellChangeArgs<any>, handleCallback: any) => {
    const { rowData, option: value, indexRow, field } = props
    const item: IFDataRequestQuoteDetail = rowData
    if (field === 'productCode') {
      cellChangeProduct(item, value)
    }
    if (field === 'unitCode') {
      cellChangeUnit(item, value)
    }
    if (field === 'typeCode') {
      item.typeName = value?.label
    }
    if (field === 'vendorCode') {
      item.vendorName = value?.name
    }
    if (field === 'employeeCodePo') {
      item.employeeNamePo = value?.name
    }
    if (field === 'customerCode') {
      item.customerName = value?.name
      item.formCode = value?.businessSector
    }
    if (field === 'employeeCodeSo') {
      item.employeeNameSo = value?.name
    }
    if (field === 'materialId') {
      item.material = value?.label
    }
    if (field === 'manufacturerId') {
      item.manufacturerName = value?.label
    }
    if (field === 'currency') {
      cellChangeCurrency(item, value, handleCallback, indexRow)
    }
    if (field === 'currencyBuy') {
      changeCurrencyBuy(item, value, handleCallback, indexRow)
    }
    item.totalAmount = (item.quantity ?? 0) * (item.unitPrice ?? 0)
    item.totalAmountQd = item.totalAmount * (item.exchangeRate ?? 1)

    handleCallback(item, indexRow)
  }

  const contextMenu: ContextMenuItem[] = [{ key: 'INSERT_CHILDREN', label: t('Insert children') }]

  return (
    <Fragment>
      <GridComponent
        id={'RequestQuoteDetail'}
        dataSource={data}
        summary={true}
        editAble={true}
        onDataChange={dataSourceChange}
        commandClick={commandClick}
        onCellChange={onCellChange}
        defaultValue={defaultValue}
        columns={headerColumns}
        showToolbar={false}
        t={t}
        allowResizing
        // onCellPaste={{
        //   onPasted: onCellPaste
        // }}
        rowClassName={(props: any) => {
          if (props.status === 5) {
            return 'text-primary fw-bold'
          } else {
            return ''
          }
        }}
        commandSettings={commandSettings}
        format={{
          decimalSeparator: configNumber.decimalSeparatorDisplay,
          thousandSeparator: ','
        }}
        contextMenuItems={contextMenu}
        expandable={{
          expandIconColumnIndex: 2 // đặt vị trí icon group
        }}
        validate={formSchema}
      />
    </Fragment>
  )
}

export default TableExtend