// ** React Imports
import { Dispatch, Fragment, SetStateAction, useEffect, useState } from 'react'
import {
  Modal,
  ModalBody,
  Button,
  Row,
  Col
} from 'reactstrap'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import ModalHeader from "@components/modal-header"
import { IFDataPaymentInfomation } from '@src/domain/models/IPaymentInfomation'
import { messageBoxError } from '@components/notifications'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { connectString } from '@src/utility/context/map-object'
import { formatDateTime, generateUUID } from '@src/utility/Utils'
import { IFDataPaymentRequestDetail } from '@src/domain/models/IPaymentRequest'

import RowView from '@src/utility/component/RowView'
import { sumValue } from '@src/utility/hooks/sumValue'
import { Trash2 } from 'becoxy-icons'
import { BeEditTable, IBeColumnTable, ICellChangeProps, ICommandSettings, ITemplateProps, IToolbarItem, IWrapSettings } from 'be-table-template'
import { defaultNumericConfig } from '@src/domain/constants/constantConfigNumeric'
interface Props {
  listItemDetail: IFDataPaymentRequestDetail[],
  data: IFDataPaymentInfomation[]
  setData: Dispatch<SetStateAction<IFDataPaymentInfomation[]>>
  parent: IFDataPaymentInfomation
  setParent: Dispatch<SetStateAction<IFDataPaymentInfomation>>
  openModal: boolean
  setOpenModal: Dispatch<SetStateAction<boolean>>
  dataItem: any
}
const ModalPaymentAllocation = (prop: Props) => {
  const { listItemDetail, data, setData, parent, openModal, setOpenModal, setParent, dataItem } = prop
  const { t } = useTranslation()

  const [dataTable, setDataTable] = useState<IFDataPaymentInfomation[]>([])
  const defaultValue: IFDataPaymentInfomation = {
    recordId: '',
    recordCode: '',
    type: 1,
    amount: 0,
    status: 2,
    fieldId: generateUUID()
  }
  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }
  const [windowSize, setWindowSize] = useState(getWindowSize())

  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize(getWindowSize())
    }
    window.addEventListener('resize', handleWindowResize)
    return () => {
      window.removeEventListener('resize', handleWindowResize)
    }
  }, [])

  useEffect(() => {
    if (openModal) {
      setDataTable(listItemDetail?.map((a: any) => {
        const item = parent?.child?.find((b: any) => b.recordId === a.purchaseOrderId)
        if (!item) {
          return {
            fieldId: generateUUID(),
            recordId: a.purchaseOrderId,
            recordCode: a.purchaseOrderCode,
            purchaseDate: a?.purchaseDate,
            requestAmount: a?.requestAmount,
            requestAmountExchange: a?.requestAmountExchange,
            amount: 0,
            status: 2,
            type: 1
          }
        } else {
          return {
            ...item,
            fieldId: item.id,
            purchaseDate: a?.purchaseDate,
            requestAmount: a?.requestAmount,
            requestAmountExchange: a?.requestAmountExchange
          }
        }
      }))
    } else {
      setDataTable([])
    }
  }, [openModal])

  const wrapSettings: IWrapSettings = { wrapMode: 'Header' }
  const commandSettings: ICommandSettings = {
    confirmDialog: true
  }
  const localConfig = localStorage.getItem('configNumeric')
  const config = localConfig ? JSON.parse(localConfig) : defaultNumericConfig

  const commandItems: any = [{ id: 'DELETE', title: '', icon: <Trash2 fontSize={16} />, tooltip: t("Delete") }]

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
      field: 'recordId',
      headerText: "Purchase order",
      editType: 'customSelect',
      editEnable: true,
      visible: true,
      editSelectSettings: {
        options: listItemDetail,
        menuWidth: 500,
        validateOption: () => {
          return listItemDetail.filter((a: any) => !dataTable.find((b: any) => b.recordId === a.value))
        }
      },
      classElement: 'width-popup-500',
      template: (row: ITemplateProps) => row.rowData?.recordCode ?? '',
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'purchaseDate',
      editType: 'datetime',
      headerText: 'PurchaseDate',
      editEnable: false,
      template: (row: any) => formatDateTime(row.purchaseDate),
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    {
      field: 'requestAmount',
      type: 'number',
      editType: 'numeric',
      editEnable: false,
      headerText: 'requestAmount',
      width: 100,
      minWidth: 115,
      maxWidth: 130,
      textAlign: 'right'
    },
    {
      field: 'requestAmountExchange',
      type: 'number',
      editType: 'numeric',
      editEnable: false,
      headerText: 'requestAmountExchange',
      width: 100,
      minWidth: 115,
      maxWidth: 130,
      textAlign: 'right'
    },
    {
      field: 'amount',
      editType: 'numeric',
      type: 'number',
      editEnable: true,
      haveSum: true,
      headerText: 'PaymentAmount',
      width: 100,
      minWidth: 115,
      maxWidth: 130,
      textAlign: 'right'
    },
    {
      field: 'command',
      visible: true,
      textAlign: "center",
      fixedType: 'right',
      width: 50,
      minWidth: 50,
      maxWidth: 50,
      commandItems
    }
  ]

  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      setData(data.filter((a:any) => a.rowId !== item.rowId))
    }    
  }

  const onCellChange = (props: ICellChangeProps, handleCallback: any) => {
    const { rowData, indexRow, field, value } = props
    rowData.isChange = true
    if (field === 'recordId') {
      rowData.recordCode = value.purchaseOrderCode ?? ''
      rowData.purchaseDate = value.purchaseDate
      rowData.requestAmount = value.requestAmount
      rowData.requestAmountExchange = value.requestAmountExchange
      rowData.amount = 0
    }
    handleCallback(rowData, indexRow)
  }

  const handleModalOpened = () => {

  }
  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    setParent({ recordId: '', recordCode: '', amount: 0, type: 2, status: 2 })
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    setOpenModal(false)
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color='primary' onClick={submit} className='update-btn update-todo-item me-1'>
          {t('Save')}
        </Button>
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const submit = () => {
    if (dataTable.length === 0) {
      handleCancel()
    } else {
      if (sumValue(dataTable, 'amount', 0) !== parent.amount) {
        messageBoxError(t, connectString(t, ['Allocation', 'money', 'incorrect']))
        return
      }
      for (let i: number = 0; i < dataTable.length; i++) {
        const rowIndex = i + 1
        const row: IFDataPaymentInfomation = dataTable[i]
        if (isNullOrUndefined(row.amount)) {
          messageBoxError(t, connectString(t, ['Row', rowIndex.toString(), ': ', 'requestEnter', 'AmountOfMoney']))
          return
        } else if (row.amount > (row.requestAmount ?? 0)) {
          messageBoxError(t, connectString(t, ['Row', rowIndex.toString(), ': ', 'PaymentAmount', 'must<=', 'requestAmount']))
          return
        }
      }
      const index = data.findIndex((a: any) => a.fieldId === parent.fieldId)

      if (index > -1) {
        parent.child = [...dataTable.filter((a: any) => a.amount > 0).map((a: any) => ({ ...a, paymentInfomationId: parent.fieldId }))]
        data[index] = parent
        setData([...data])
      }
      handleCancel()
    }
  }

  const toolbarBottomItems: IToolbarItem[] = [
    { id: 'ADD', title: 'Add item' },
    { id: 'INSERT_AFTER', title: 'Insert item after' },
    { id: 'INSERT_BEFORE', title: 'Insert item before' },
    { id: 'DUPLICATE', title: 'Duplicate' },
    { id: 'DELETE', title: 'Delete all item' }
  ]

  const dataSourceChange = (val: any) => {
    setDataTable(val.newData)
  }

  return (
    <Modal
      isOpen={openModal}
      toggle={handleCancel}
      contentClassName='p-0'
      className='modal-dialog-centered modal-xl modal-detail'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop={'static'}
      keyboard={false}
    >
      <ModalHeader typeModal={'Edit'} handleModal={handleCancel} title='AllocationToOrder' />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMax={windowSize.innerHeight - 180}>
        <ModalBody>
          <div className="box form-box__border d-flex flex-column p-1 pt-0 b-0 h-100">
            <Row className='m-0'>
              <Col xs={12}>
                <RowView label='TotalMoneyPaymnet' type='number' inLine data={parent.amount} decimal={dataItem.currencyCode === 'VND' ? 0 : 2} />
              </Col>
              <Col lg={12} md={12} xs={12} className='mt-2'>
                <BeEditTable
                  key={'parent'}
                  dataSource={dataTable}
                  showBottomToolbar={true}
                  showTopToolbar={false}
                  haveSum={true}
                  toolbarBottomItems={toolbarBottomItems}
                  dataSourceChange={dataSourceChange}
                  onCellChange={onCellChange}
                  defaultValue={defaultValue}
                  columns={headerColumns ?? []}
                  gridLines={'Both'}
                  commandClick={commandClick}
                  commandSettings={commandSettings}
                  allowTextWrap={true}
                  wrapSettings={wrapSettings}
                  t={t}
                  format={{
                    decimalSeparator: config.decimalSeparatorDisplay,
                    thousandSeparator: config.thousandSeparatorDisplay
                  }}
                />
              </Col>
            </Row>
          </div>
        </ModalBody>
      </Scrollbars>
      <div
        className='d-flex justify-content-end p-1'
        style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
      >
        {renderFooterButtons()}
      </div>
    </Modal>
  )
}

export default ModalPaymentAllocation