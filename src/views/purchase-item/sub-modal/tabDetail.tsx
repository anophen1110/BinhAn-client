/* eslint-disable indent */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable multiline-ternary */
import { userSubject } from '@src/configs/acl/ability'
import { defaultNumericConfig } from '@src/domain/constants/constantConfigNumeric'
import { IFDataFulfillmentRequest } from '@src/domain/models/IFulfillmentRequest'
import { IProductItemList } from '@src/domain/models/IProductItemList'
import api from '@src/infra/api'
import { columnsSelectTable_Area } from '@src/utility/selectTable'
import {  typeDecimal} from '@src/utility/Utils'
import * as Icon from 'becoxy-icons'
import { GridComponent } from 'es-grid-template'
import { CellChangeArgs } from 'es-grid-template/lib/grid-component/type'
import { Dispatch, Fragment, SetStateAction, useEffect, useState } from 'react'
import { UseFormWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'

export interface IFPropsDetail {
  data: IProductItemList[]
  setData: Dispatch<SetStateAction<IProductItemList[]>>
  dataTableDelete: IProductItemList[]
  setDataTableDelete: Dispatch<SetStateAction<IProductItemList[]>>
  watch: UseFormWatch<IFDataFulfillmentRequest>
  defaultValuesDetail: any
  typeModalIR: any
  dataSetIR: any
  openModalIR: any
  windowSize: any
}

const commandList: any = [
  {
    id: 'DELETE',
    title: '',
    icon: <Icon.Trash2 fontSize={17} />,
    tooltip: 'Xóa'
  }
]

const TabDetail = (props: IFPropsDetail) => {
  const { typeModalIR, openModalIR } = props
  const { t } = useTranslation()

  const [listArea, setListArea] = useState<any[]>([])
  const [optionAreaImport, setOptionAreaImport] = useState<any[]>([])
  const config = useSelector((state: any) => state.menu?.configNumber)
  const configNumber = config?.value
    ? JSON.parse(config.value)
    : defaultNumericConfig

  const { data, setData, watch } = props

  useEffect(() => {
    if (openModalIR?.modal === true) {

      api.areaApi
        .getAreaPagingApi({
          //Filter: `warehouseId==${warehouseId};and`,
          Filter: '',
          Order: 'createdDate;desc',
          PageNumber: 1,
          PageSize: 100,
          Keyword: ''
        })
        .then((rs: any) => {
          // const news = rs.items.map((a: any) => ({ ...a, value: a.id, label: a.name, key: a.code }))
          const news = rs.items
            .filter((a: any) => a.status === 1)
            .map((a: any) => ({
              ...a,
              value: a.id,
              label: a.name,
              key: a.code
            }))
          setListArea(news)
          setOptionAreaImport(news)
        })
        .catch((ex: any) => {
          console.log(ex)
        })
    }
  }, [openModalIR?.modal])

  //#region headerColumns
  const headerColumns: any[] = [
    {
      field: '#',
      headerText: 'STT',
      textAlign: 'center',
      width: 70,
      minWidth: 70,
      maxWidth: 70,
      fixedType: 'left'
    },
    {
      field: 'productCode',
      tooltipDescription: 'ProductCode',
      fixedType: 'left',
      headerText: 'productCode',
      width: 200,
      maxWidth: 1000,
      minWidth: 200,
      visible: true,
      isClearable: true,
      editEnable: false,
      editType: 'text'
    },
    {
      field: 'productName',
      headerText: 'productName',
      fixedType: 'left',
      headerTextAlign: 'left',
      width: 300,
      maxWidth: 1000,
      minWidth: 200,
      allowFiltering: true
    },
    {
      field: 'unitName',
      editType: 'text',
      headerText: 'Unit',
      headerTextAlign: 'left',
      editEnable: false,
      isClearable: true,
      width: 130,
      minWidth: 130,
      maxWidth: 1000
    },
    {
      field: 'warehouseAreaCode',
      editType: 'selectTable',
      editSelectSettings: {
        columns: columnsSelectTable_Area,
        options: listArea,
        menuWidth: 500,
        filterKey: ['key'],
        fieldKey: 'key',
        inputKey: 'key',
        filterOption: (input: any, option: any) =>
          (option?.label ?? '').toLowerCase().includes(input.toLowerCase()) ||
          (option?.key ?? '').toLowerCase().includes(input.toLowerCase()),
        validateOption: () => {
          return listArea.filter(
            (x: any) => x.warehouseId === watch('warehouseId')
          )
        }
      },
      template: (props: any) => {
        return <>{props?.rowData?.warehouseAreaCode ?? ''}</>
      },
      headerText: 'Warehouse area export',
      isClearable: true,
      headerTextAlign: 'left',
      editEnable: true,
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 1000

    },
    {
      field: 'toWarehouseAreaCode',
      editType: 'selectTable',
      editSelectSettings: {
        options: optionAreaImport,
        columns: columnsSelectTable_Area,
        menuWidth: 500,
        filterKey: ['key'],
        fieldKey: 'key',
        inputKey: 'key',
        filterOption: (input: any, option: any) =>
          (option?.label ?? '').toLowerCase().includes(input.toLowerCase()) ||
          (option?.key ?? '').toLowerCase().includes(input.toLowerCase()),
        validateOption: () => {
          return optionAreaImport.filter(
            (x: any) => x.warehouseId === watch('toWarehouseId')
          )
        }
      },
      template: (props: any) => {
        return <>{props?.rowData?.toWarehouseAreaCode ?? ''}</>
      },
      headerText: 'Warehouse area import',
      headerTextAlign: 'left',
      editEnable: true,
      visible:
        watch('type') === 10 || watch('type') === 11 || watch('type') === 12,
      width: 150,
      minWidth: 150,
      maxWidth: 1000
    },
    {
      field: 'quantity',
      editType: 'numeric',
      type: 'number',
      haveSum: true,
      textAlign: 'right',
      headerTextAlign: 'right',
      headerText: 'Quantity',
      format: {
        decimalScale: typeDecimal('quantity')
      },
      editEnable: true,
      width: 130,
      minWidth: 130,
      maxWidth: 1000
    },
    {
      field: 'orderCode',
      editType: 'text',
      headerText: 'OrderNumber/Project',
      editEnable: false,
      visible: true,
      width: 160
    },
    {
      field: 'poNumber',
      editType: 'text',
      headerText: 'PurchaseOrderCode',
      editEnable: true,
      visible: true,
      width: 160
    },
    {
      field: 'purchaseRequestCode',
      editType: 'text',
      headerText: 'PurchaseRequestCode',
      editEnable: false,
      visible: true,
      width: 160
    },
    {
      field: 'specificationCode1',
      editType: 'text',
      headerText: 'Specification',
      editEnable: false,
      headerTooltip: t("Specification") as string,
      width: 170,
      minWidth: 110,
      maxWidth: 200
    },
    {
      field: 'lotNumber',
      editType: 'text',
      headerText: 'LotNumber',
      editEnable: true,
      width: 170,
      minWidth: 110,
      maxWidth: 200
    },
    {
      field: 'note',
      editType: 'text',
      headerText: 'Note',
      editEnable: true,
      headerTextAlign: 'left',
      width: 220,
      minWidth: 220,
      maxWidth: 1000
    },
    {
      field: 'note1',
      editType: 'text',
      headerText: 'Note1',
      editEnable: true,
      width: 200
    },
    {
      field: 'note2',
      editType: 'text',
      headerText: 'Note2',
      editEnable: true,
      width: 200
    },
    {
      field: 'command',
      visible: typeModalIR?.modal !== 'View',
      textAlign: 'center',
      fixedType: 'right',
      headerTextAlign: 'center',
      width: 40,
      minWidth: 40,
      maxWidth: 40,
      commandItems: commandList
    }
  ]


  const toolbarBottomItems: any[] = [
    {
      key: 'ADD',
      title: 'Add item',
      label: 'Add item',
      position: 'Bottom',
      align: 'left'
    },
    {
      key: 'INSERT_AFTER',
      title: 'Insert item after',
      label: 'Insert item after',
      position: 'Bottom',
      align: 'left'
    },
    {
      key: 'INSERT_BEFORE',
      title: 'Insert item before',
      label: 'Insert item before',
      position: 'Bottom',
      align: 'left'
    },
    {
      key: 'DUPLICATE',
      title: 'Duplicate',
      label: 'Duplicate',
      position: 'Bottom',
      align: 'left'
    },
    {
      key: 'DELETE',
      title: 'Delete all item',
      label: 'Delete all item',
      position: 'Bottom',
      align: 'left'
    }
  ]
  const dataSourceChange = (props: any) => {
    setData(props)
  }

  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      setData(data.filter((a: any) => a.rowId !== item.rowId))
    }
  }
  const onCellChange = (props: CellChangeArgs<any>, handleCallback: any) => {
    const { rowData, option: value, indexRow, field } = props
    const item: IProductItemList = rowData
    
    if (field === 'customerProductCode') {
      item.customerProductCode = value?.customerProductCode
      item.customerProductName = value?.customerProductName
    }
    if (field === 'importProductCode') {
      item.importProductCode = value?.code
      item.importProductName = value?.name
      item.importProductId = value?.id
    }
    if (field === 'unitCode') {
      item.unitName = value?.unitConvertName
      item.unitRate = value?.rate
      item.calQuantity = value?.calculation
      if (item.calQuantity === '*') {
        item.subQuantity = item.quantity * item.unitRate
      } else {
        item.subQuantity = item.quantity / item.unitRate
      }
      item.amount = (item?.quantity ?? 0) * (item?.unitPrice ?? 0)
    }
    if (field === 'locationCode') {
      item.locationId = value?.id
      item.locationCode = value?.code
      item.locationName = value?.label
    }
    if (field === 'quantity') {
      if (item.calQuantity === '*') {
        item.subQuantity = item.quantity * item.unitRate
      } else {
        item.subQuantity = item.quantity / item.unitRate
      }
      item.amount = (item?.quantity ?? 0) * (item?.unitPrice ?? 0)
    }
    if (field === 'unitPrice') {
      item.amount = (item?.quantity ?? 0) * (item?.unitPrice ?? 0)
    }

    if (field === 'columnText5') {
      item.columnText6 = value?.key
      item.columnText7 = value?.label
    }
    if (field === 'orderCode') {
      item.orderId = value?.id
      item.orderCode = value?.code
    }
    if (field === 'workOrderCode') {
      item.workOrderId = value?.value
      item.workOrderCode = value?.code
      item.productItemId = value?.productId
      item.productItemCode = value?.productCode
      item.productItemName = value?.productName
    }
    if (field === 'productItemCode') {
      item.productItemName = value?.name
      item.productItemCode = value?.code
      item.productItemId = value?.id
    }
    if (field === 'warehouseAreaCode') {
      item.warehouseAreaId = value?.id
      item.warehouseAreaCode = value?.code
      item.warehouseAreaName = value?.name
    }
    if (field === 'toWarehouseAreaCode') {
      item.toWarehouseAreaId = value?.id
      item.toWarehouseAreaCode = value?.code
      item.toWarehouseAreaName = value?.name
    }
    if (
      headerColumns.filter((a) => a.editEnable).some((a) => a.field === field)
    ) {
      handleCallback(item, indexRow)
    }
  }

  return (
    <Fragment>
      <GridComponent
        key={userSubject.fulfillmentRequest}
        dataSource={data}
        summary={true}
        onDataChange={dataSourceChange}
        toolbarItems={toolbarBottomItems}
        columns={headerColumns ?? []}
        commandClick={commandClick}
        onCellChange={onCellChange}
        showToolbar={true}
        wrapSettings={{
          wrapMode: 'Header'
        }}
        allowResizing
        t={t}
        format={{
          decimalSeparator: configNumber.decimalSeparatorDisplay,
          thousandSeparator: configNumber.thousandSeparatorDisplay
        }}
        editAble={true}
        showEmptyText={false}
      />
    </Fragment>
  )
}

export default TabDetail
