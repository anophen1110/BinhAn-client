import { Fragment, useState } from 'react'
import { formatDateTime, typeDecimal } from '@src/utility/Utils'
import { useTranslation } from 'react-i18next'
import { IFDataPaymentInfomation } from '@src/domain/models/IPaymentInfomation'
import ModalPaymentAllocationView from './modalPaymentAllocationView'
import { BeEditTable, IBeColumnTable, ICommandSettings, ITemplateProps, IWrapSettings } from 'be-table-template'
import { defaultNumericConfig } from '@src/domain/constants/constantConfigNumeric'
import { typePayment } from '@src/views/payment-invoice/columns'
import { getOption } from '@src/utility/stores/getOption'

interface IProp {
  data: any[],
  listPO: any[],
  listItemDetail: any[],
  dataItem: any
}
const TabPaymentView = (propData: IProp) => {
  const { data, listPO, listItemDetail, dataItem } = propData
  const { t } = useTranslation()
  const [openModalDetail, setOpenModalDetail] = useState<boolean>(false)
  const [parent, setParent] = useState<IFDataPaymentInfomation>({ recordId: '', recordCode: '', amount: 0, type: 2, status: 2 })

  const optionStatus = getOption({name: 'TRANG_THAI_DUYET'})

  const headerColumns: IBeColumnTable[] = [
    {
      field: '',
      headerText: 'NO',
      textAlign: 'center',
      template: (props: any) => {
        return (props.indexRow + 1)
      },
      width: 70,
      minWidth: 70,
      maxWidth: 70,
      fixedType: 'left'
    },
    {
      field: 'code',
      headerText: "voucherNumber",
      editType: 'text',
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'type',
      headerText: "TypeTicket",
      editType: 'text',
      editEnable: false,
      showTooltip: true,
      visible: true,
      classElement: 'width-popup-500',
      tooltipDescription: (row: any) => typePayment.find((a: any) => a.value === row.type)?.label,
      template: (row: ITemplateProps) => typePayment.find((a: any) => a.value === row.rowData.type)?.label,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'date',
      type: 'datetime',
      editType: 'datetime',
      headerText: 'voucherDate',
      editEnable: true,
      template: (row: ITemplateProps) => formatDateTime(row.rowData.date),
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    {
      field: 'paymentMethodName',
      headerText: "Payment method",
      editType: 'text',
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'accBankReceiveNumber',
      headerText: "AccReceive",
      editType: 'text',
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'accBankReceiveName',
      headerText: "AccReceiveName",
      editType: 'text',
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'bankShortName',
      headerText: "Bank",
      editType: 'text',
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'amount',
      type: 'number',
      editType: 'numeric',
      editEnable: true,
      headerText: 'AmountOfMoney',
      width: 100,
      minWidth: 115,
      maxWidth: 130,
      textAlign: 'right'
    },
    {
      field: 'employeeName',
      headerText: "personInCharge",
      editType: 'text',
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'status',
      headerText: "Status",
      editType: 'text',
      visible: true,
      template: (props: ITemplateProps) => optionStatus.find((a: any) => a.value === props.rowData.status)?.label ?? '',
      width: 120,
      minWidth: 120,
      maxWidth: 120
    },
    {
      field: 'reason',
      editType: 'text',
      headerText: 'ReasonInOutMoney',
      editEnable: true,
      width: 120,
      minWidth: 120
    },
    {
      field: '',
      editType: 'text',
      headerText: '',
      visible: listPO.length > 1,
      editEnable: false,
      template: (row: ITemplateProps) => {
        return <div className='cursor-pointer' style={{ color: '#ea5455' }} onClick={() => {
          setParent(row.rowData)
          setOpenModalDetail(true)
        }}>
          {t('AllocationToOrderShort')}
        </div>
      },
      width: 120,
      minWidth: 120
    }
  ]

  const wrapSettings: IWrapSettings = { wrapMode: 'Header' }
  const commandSettings: ICommandSettings = {
    confirmDialog: true
  }
  const localConfig = localStorage.getItem('configNumeric')
  const config = localConfig ? JSON.parse(localConfig) : defaultNumericConfig
  return (
    <Fragment>
      <ModalPaymentAllocationView
        openModal={openModalDetail}
        setOpenModal={setOpenModalDetail}
        parent={parent}
        listPRDetail={listItemDetail}
        dataItem={dataItem}
      />
      <BeEditTable
        key={'dataCEE'}
        dataSource={data.sort((a: any, b: any) => a.type - b.type)}
        showBottomToolbar={true}
        showTopToolbar={false}
        haveSum={true}
        addDisable
        editDisable
        columns={headerColumns ?? []}
        gridLines={'Both'}
        commandSettings={commandSettings}
        allowTextWrap={true}
        wrapSettings={wrapSettings}
        t={t}
        format={{
          decimalSeparator: config.decimalSeparatorDisplay,
          thousandSeparator: config.thousandSeparatorDisplay,
          decimalScale: typeDecimal('quantity')
        }}
      />
    </Fragment>
  )
}

export default TabPaymentView