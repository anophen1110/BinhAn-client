/* eslint-disable no-unused-vars */
import { defaultNumericConfig } from '@src/domain/constants/constantConfigNumeric'
import { ISelectDefault } from '@src/domain/models'
import { IDefectReport } from '@src/domain/models/IDefectReport'
import { IDefectReportDetail } from '@src/domain/models/IDefectReportDetail'
import api from '@src/infra/api'
import * as Icon from 'becoxy-icons'
import { ColumnTable, GridComponent } from 'es-grid-template'
import { CellChangeArgs } from 'es-grid-template/lib/grid-component/type'
import { Dispatch, Fragment, SetStateAction, useState } from 'react'
import { Control, FieldErrors, UseFormGetValues, UseFormSetValue, UseFormWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { isNullOrUndefined } from 'react-table-edit'
import { Button } from 'reactstrap'
import { statusApprove, statusHanld } from '../columns'
import { columnsSelectTable_OrderCode, columnsSelectTable_ProductKH_NB } from '@src/utility/Utils'
import { loadOptionProductCustomer, loadSaleOrderSOCbx } from '@src/views/shared-modal/function/loadOption'
import { getOptionProductCustomer } from '@src/views/shared-modal/function/getData'

export interface IFPropsDetail {
  control: Control<IDefectReport>
  errors: FieldErrors<IDefectReport>
  watch: UseFormWatch<IDefectReport>
  getValues: UseFormGetValues<IDefectReport>
  setValue: UseFormSetValue<IDefectReport>
  openModal: any
  defaultValue: IDefectReportDetail
  data: IDefectReportDetail[]
  setData: Dispatch<SetStateAction<IDefectReportDetail[]>>
  setTypeSubModal: Dispatch<SetStateAction<string>>
  typeModal: any
  windowSize: any
  dataItem: any
  optionOrder: any[]
  optionUnit: any[]
  listEmployeeGroup: any[]
}

const TableDetail = (props: IFPropsDetail) => {
  const {
    defaultValue,
    data,
    setData,
    typeModal,
    optionOrder,
    optionUnit,
    listEmployeeGroup,
    watch
  } = props
  const { t } = useTranslation()
  const config = useSelector((state: any) => state.menu?.configNumber)
  const configNumber = config?.value ? JSON.parse(config.value) : defaultNumericConfig
  const [optionProduct, setOptionProduct] = useState<any[]>([])

  const [openModalAddProduct, setOpenModalAddProduct] = useState<boolean>(false)
  // const disabledDetail: boolean = typeModal === 'Detail'
  const isReport: ISelectDefault[] = [

    {
      value: 1,
      label: t("Yes")
    },
    {
      value: 0,
      label: t("No")
    }
  ]
  const optionType = [
    {
      value: '0',
      label: t('Commerce') //'Thương mại'
    },
    {
      value: '1',
      label: t('Manufacture') //'Sản xuất'
    }
  ]

  const onCellClick = async (props: any) => {
    if (props.field === 'productCode') {
      getOptionProductCustomer(setOptionProduct, undefined)
    }
  }

  const handleModalAddProduct = () => {
    setOpenModalAddProduct(!openModalAddProduct)
  }

  const commandList: any = (typeModal !== 'Detail' && typeModal !== 'UpdateHandle') ? [{ id: 'DELETE', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: "Xóa" }] : []

  const headerColumns: ColumnTable<any>[] = [
    {
      field: '#',
      headerText: 'STT',
      textAlign: 'center',
      width: 70,
      fixedType: 'left'
    },
    {
      field: 'orderCode', //Số đơn hàng
      headerText: "OrderNumber",
      width: 250,
      visible: true,
      editEnable: !(typeModal === 'Detail' || typeModal === 'UpdateHandle'),
      template: (props) => {
        return props.rowData?.orderCode ? <>{props.rowData?.orderCode}</> : <></>
      },
      editType: 'selectTable',
      editSelectSettings: {
        columns: columnsSelectTable_OrderCode,
        options: optionOrder,
        filterKey: ['code'],
        fieldKey: 'code',
        inputKey: 'code',
        loadOptions: (a: any, b: any) => loadSaleOrderSOCbx(a, b),
        menuWidth: 250,
        defaultValue: (value: any) => {
          return value ? { label: value, value, code: value } : null
        }
      }
    },
    {
      field: 'orderDate', // ngày đặt hàng
      headerText: "orderDate",
      editEnable: false,
      visible: true,
      width: 150,
      editType: 'date',
      type: 'date',
      textAlign: "center"
    },
    {
      field: 'itemFulfillmentCode', //Phiếu xuất kho
      headerText: "ExportVoucher",
      visible: true,
      width: 150,
      editEnable: !(typeModal === 'Detail' || typeModal === 'UpdateHandle'),
      type: 'string'
    },
    {
      field: 'exportDate', // ngày xuất hàng
      headerText: "ExportDate",
      visible: true,
      width: 150,
      editEnable: !(typeModal === 'Detail' || typeModal === 'UpdateHandle'),
      editType: 'date',
      type: 'date',
      textAlign: "center"
    },
    {
      field: 'productCode', // mã SP kh
      headerText: 'Mã SPKH',
      width: 200,
      visible: true,
      editEnable: !(typeModal === 'Detail' || typeModal === 'UpdateHandle'),
      template: (props) => {
        return props.rowData?.productCode ? <>{props.rowData?.productCode}</> : <></>
      },
      editType: 'selectTable',
      editSelectSettings: {
        columns: columnsSelectTable_ProductKH_NB,
        options: optionProduct,
        filterKey: ['code'],
        fieldKey: 'code',
        inputKey: 'code',
        loadOptions: (a: any, callback: any) => loadOptionProductCustomer(a, callback),

        menuWidth: 1000,
        defaultValue: (value: any) => {
          return value ? { label: value, value, code: value } : null
        },
        toolbarItems: [{ id: 'Add', template: () => { return <Button color='primary p-50' className='btn' ><Icon.Plus strokeWidth='4' color='#fff' className='me-25' fontSize={14} />{t('add')}</Button> } }],
        toolbarClick: () => {
          handleModalAddProduct()
        }
      }
    },
    {
      field: 'productName', // tên SPKH
      headerText: "Tên SPKH",
      visible: true,
      width: 150,
      editEnable: !(typeModal === 'Detail' || typeModal === 'UpdateHandle'),
      type: 'string'
    },
    {
      field: 'productCodeInternal', // Mã SPNB
      headerText: "Mã SPNB",
      visible: true,
      width: 150,
      editEnable: !(typeModal === 'Detail' || typeModal === 'UpdateHandle'),
      type: 'string'
    },
    {
      field: 'productNameInternal',
      headerText: "Tên SPNB",
      visible: true,
      width: 150,
      editEnable: !(typeModal === 'Detail' || typeModal === 'UpdateHandle'),
      type: 'string'
    },
    {
      field: 'unitCode', // DVT
      editType: 'select',
      headerText: 'Unit',
      editEnable: !(typeModal === 'Detail' || typeModal === 'UpdateHandle'),
      editSelectSettings: {
        fieldValue: 'key',
        options: optionUnit
        // validateOption: (row: any) => {
        //   return optionUnit.filter((item:any) => item.groupUnitCode === row.unitType)
        // }
      },
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      template: (props: any) => {
        return props.rowData.unitName
      }
    },
    {
      field: 'quantityExport', // SL
      headerText: "QuantityWahouse",
      visible: true,
      width: 150,
      editEnable: !(typeModal === 'Detail' || typeModal === 'UpdateHandle'),
      type: 'number',
      editType: 'numeric',
      textAlign: "right"
    },
    {
      field: 'quantityError', // SL lỗi
      headerText: "Number errors",
      visible: true,
      width: 150,
      editEnable: !(typeModal === 'Detail' || typeModal === 'UpdateHandle'),
      editType: 'numeric',
      type: 'number',
      textAlign: "right"
    },
    {
      field: 'dateArise',
      headerText: "OccurrenceTime", //thời gian phát sinh
      visible: true,
      width: 150,
      editEnable: !(typeModal === 'Detail' || typeModal === 'UpdateHandle'),
      editType: 'date',
      type: 'date'
    },
    {
      field: 'reason',
      headerText: "ReasonReturn", // lý do trả
      visible: true,
      width: 150,
      editEnable: !(typeModal === 'Detail' || typeModal === 'UpdateHandle'),
      type: 'string'
    },
    {
      field: 'isReport',
      headerText: "Báo cáo với khách hàng",
      width: 150,
      editEnable: !(typeModal === 'Detail' || typeModal === 'UpdateHandle'),
      editType: 'select',
      editSelectSettings: {
        options: isReport,
        fieldLabel: 'label'
      },
      template: (props: any) => {
        return isReport.find(x => x.value === props.rowData.isReport)?.label
      },
      textAlign: "center"
    },
    {
      field: 'reportDate',
      headerText: "Deadline report", // thời hạn báo cáo
      visible: true,
      width: 150,
      editEnable: !(typeModal === 'Detail' || typeModal === 'UpdateHandle'),
      editType: 'date',
      type: 'date'
    },
    {
      field: 'orderType',
      editType: 'select',
      headerText: 'orderType', // loại đơn hàng
      editEnable: !(typeModal === 'Detail' || typeModal === 'UpdateHandle'),
      isClearable: true,
      editSelectSettings: {
        options: optionType
      },
      width: 150,
      template: (props: any) => {
        return optionType.find(x => x.value === props.rowData.orderType)?.label
      }
    },
    {
      field: 'survey',
      headerText: "survey", // các số ban hành
      visible: (typeModal === 'Detail' || typeModal === 'UpdateHandle'),
      width: 200,
      editEnable: (typeModal === 'UpdateHandle'),
      type: 'string'
    },
    {
      field: 'cause',
      headerText: "Cause", // nguyên nhân
      editEnable: (typeModal === 'UpdateHandle'),
      visible: (typeModal === 'Detail' || typeModal === 'UpdateHandle'),
      width: 150,
      type: 'string'
    },
    {
      field: 'handle',
      headerText: "Solution", // phương án xử lý
      width: 150,
      type: 'number',
      isSummary: false,
      editEnable: (typeModal === 'UpdateHandle'),
      visible: (typeModal === 'Detail' || typeModal === 'UpdateHandle'),
      editType: 'select',
      editSelectSettings: {
        options: statusHanld,
        fieldValue: 'value',
        fieldLabel: 'label'
      },
      template: (props: any) => {
        return props.value ? <>{statusHanld.find(x => x.value === props.value)?.label}</> : <></>
      }
    },
    {
      field: 'description',
      headerText: "Countermeasures", // đối sách
      visible: (typeModal === 'Detail' || typeModal === 'UpdateHandle'),
      width: 150,
      editEnable: (typeModal === 'UpdateHandle'),
      type: 'string'
    },
    {
      field: 'departmentId',
      headerText: "Responsible Departments", // bộ phận
      editType: 'treeSelect',
      editSelectSettings: {
        options: listEmployeeGroup,
        menuWidth: 300
      },
      editEnable: (typeModal === 'UpdateHandle'),
      visible: (typeModal === 'Detail' || typeModal === 'UpdateHandle'),
      isClearable: true,
      template: (props: any) => {
        return props.rowData.departmentName
      },
      width: 200
    },
    {
      field: 'departmentErrorId',
      headerText: "Responsible Departments Error", // bộ phận
      editType: 'treeSelect',
      editSelectSettings: {
        options: listEmployeeGroup,
        menuWidth: 300
      },
      editEnable: (typeModal === 'UpdateHandle'),
      visible: (typeModal === 'Detail' || typeModal === 'UpdateHandle'),
      isClearable: true,
      template: (props: any) => {
        return props.rowData.departmentErrorName
      },
      width: 200
    },
    {
      field: 'durationDate',
      headerText: "CountermeasuresDeadline", // thời hạn hoàn thành
      visible: (typeModal === 'Detail' || typeModal === 'UpdateHandle'),
      width: 150,
      editEnable: (typeModal === 'UpdateHandle'),
      editType: 'date',
      type: 'date'
    },
    {
      field: 'note',
      headerText: "Note", // ghi chú 
      width: 150,
      editEnable: (typeModal === 'UpdateHandle'),
      visible: (typeModal === 'Detail' || typeModal === 'UpdateHandle'),
      type: 'string'
    },
    {
      field: 'status',
      headerText: "RequestStatus", // trạng thái duyệt
      visible: (typeModal === 'Detail' || typeModal === 'UpdateHandle'),
      width: 150,
      editEnable: (typeModal === 'UpdateHandle'),
      editType: 'select',
      editSelectSettings: {
        options: statusApprove
      },
      template: (props: any) => {
        return statusApprove.find(x => x.value === props.rowData.status)?.label
      }
    },
    {
      field: 'command',
      visible: typeModal !== 'Detail',
      textAlign: "center",
      commandItems: commandList,
      fixedType: 'right',
      width: 50
    }
  ]

  const commandClick = (val: any) => {
    if (val.id === 'DELETE') {
      setData(val.rows)
    }
  }

  const toolbarBottomItems: any[] = [
    { key: 'ADD', title: 'Add item', position: 'Bottom', align: 'left' },
    { key: 'INSERT_AFTER', title: 'Insert item after', position: 'Bottom', align: 'left' },
    { key: 'INSERT_BEFORE', title: 'Insert item before', position: 'Bottom', align: 'left' },
    { key: 'DUPLICATE', title: 'Duplicate', position: 'Bottom', align: 'left' },
    { key: 'DELETE', title: 'Delete all item', position: 'Bottom', align: 'left' }
  ]

  const dataSourceChange = (val: any) => {
    setData(val)
  }

  const onCellChange = async (props: CellChangeArgs<any>, handleCallback: any) => {
    const { rowData, option: value, indexRow, field } = props
    const item: IDefectReportDetail = rowData
    //convert type number
    //
    if (field === 'productCode') {
      item.productName = value?.customerProductName
      item.productId = value?.productId
      item.productCodeInternal = value?.code
      item.productNameInternal = value?.name
      if (!isNullOrUndefined(value?.productId)) {
        const rs = await api.productApi.getProductByIdApi(value?.productId).then((result: any) => {
          return result
        })
          .catch((ex: any) => {
            console.log(ex)
          })
        item.unitType = rs?.unitType
        item.unitCode = rs?.unitCode
        item.unitName = rs?.unitName
      } else {
        item.unitType = undefined
        item.unitCode = undefined
        item.unitName = undefined
      }
    }
    if (field === 'orderCode') {
      item.orderDate = value.orderDate
      // cellChangeOrder(item, value, handleCallback, indexRow)
    }
    if (field === 'departmentId') {
      item.departmentCode = value.key
      item.departmentName = value.label
    }
    if (field === 'departmentErrorId') {
      item.departmentErrorCode = value.key
      item.departmentErrorName = value.label
    }

    handleCallback(item, indexRow)
  }

  return (
    <Fragment>
      <GridComponent
        key={'SaleOrderProductDetail'}
        dataSource={data}
        minHeight={400}
        summary={true}
        showToolbar={false}
        onDataChange={dataSourceChange}
        defaultValue={defaultValue}
        columns={headerColumns}
        commandClick={commandClick}
        editAble={(typeModal !== 'Detail')}
        toolbarItems={typeModal !== 'UpdateHandle' ? toolbarBottomItems : []}
        onCellChange={onCellChange}
        allowResizing
        onCellClick={onCellClick}
        t={t}
        format={{
          decimalSeparator: configNumber.decimalSeparatorDisplay,
          thousandSeparator: configNumber.thousandSeparatorDisplay
        }}
      />
    </Fragment>
  )
}

export default TableDetail