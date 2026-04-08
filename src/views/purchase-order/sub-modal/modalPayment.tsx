// ** React Imports
import { Fragment, useContext, useEffect, useState } from 'react'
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
import { IContext, PurchaseOrderContext } from '../useContext'
import RowView from '@src/utility/component/RowView'
import { usePaymentMethod } from '@src/views/catalog/payment-method/hooks'
import { IFDataPaymentInfomation } from '@src/domain/models/IPaymentInfomation'
import { usePurchaseOrder } from '../hooks'
import { messageBoxError, notificationSuccess } from '@components/notifications'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { connectString } from '@src/utility/context/map-object'
import { sumValue } from '@src/utility/hooks/sumValue'
import { numericFormatted } from '@src/utility/Utils'
import { rplNumber } from '@src/utility/hooks/replaceNumberNullOrUndefined'
import { useObject } from '@src/views/object/hook'
import { getOptionsEmployee } from '@src/views/shared-modal/function/getData'
import { MODULECODE } from '@src/domain/constants'
import { Trash2 } from 'becoxy-icons'
import { BeEditTable, IBeColumnTable, ICellChangeProps, ICommandSettings, ITemplateProps, IToolbarItem, IWrapSettings } from 'be-table-template'
import * as yup from "yup"
import { defaultNumericConfig } from '@src/domain/constants/constantConfigNumeric'
import { typePayment } from '@src/views/payment-invoice/columns'
import { userSubject } from '@src/configs/acl/ability'
import { getOption } from '@src/utility/stores/getOption'

const ModalPayment = () => {
  const { t } = useTranslation()
  // ** Props
  const {
    openModalPO, handleModalPO, dataSetPO, typeModalPO, windowSize, setDataSetPO
  } = useContext<IContext>(PurchaseOrderContext)
  const confirmStatus = getOption({ name: 'TRANG_THAI_DUYET' })
  const { getObjectByCodeApi, getObjectPagingApi } = useObject()
  const { getListPaymentMethodApi } = usePaymentMethod()

  const { editRangePaymentInfomationApi } = usePurchaseOrder()
  const localConfig = localStorage.getItem('configNumeric')
  const config = localConfig ? JSON.parse(localConfig) : defaultNumericConfig
  const [data, setData] = useState<any[]>([])
  const [optionAccBank, setOptionAccBank] = useState<any[]>([])
  const [optionPayMethod, setOptionPayMethod] = useState<any[]>([])
  const [optionEmployee, setOptionEmployee] = useState<any[]>([])
  const defaultValue: IFDataPaymentInfomation = {
    recordId: '',
    recordCode: '',
    type: 1,
    amount: 0,
    status: 2
  }

  const [defaultV, setDefaultV] = useState<IFDataPaymentInfomation>({ ...defaultValue })

  useEffect(() => {
    if (openModalPO.modalPayment && dataSetPO.modalPayment.vendorCode) {
      getObjectByCodeApi(dataSetPO.modalPayment?.vendorCode).unwrap()
        .then((rs: any) => {
          if (rs) {
            const newrs = rs.listBank.map((a: any) => ({ ...a, label: `${a.accountNumber} - ${a.accountName}, NH: ${a.bankShortName ?? ''}, CN: ${a.bankBranch}`, value: a.id }))
            setOptionAccBank(newrs)
            const def = newrs.find((a: any) => a.isDefault)
            if (def) {
              setDefaultV({
                ...defaultV,
                accBankReceiveId: def.id,
                accBankReceiveName: def.accountName,
                accBankReceiveNumber: def.accountNumber,
                bankCode: def.bankCode,
                bankId: def.bankId,
                bankName: def.bankName,
                bankBranch: def.bankBranch,
                bankShortName: def.bankShortName,
                currencyCode: dataSetPO.modalPayment.currencyCode,
                currencyId: dataSetPO.modalPayment.currencyId,
                exchangeRate: dataSetPO.modalPayment.exchangeRate
              })
            }
          }
        })

      const paid = sumValue(dataSetPO.modalPayment.paymentInfomation?.filter((a: any) => a.status === 2 && (a.type === 1 || a.type === 2 || a.type === 3)) ?? [], 'amount', 0)
      const refund = sumValue(dataSetPO.modalPayment.paymentInfomation?.filter((a: any) => a.status === 2 && (a.type === 4 || a.type === 5)) ?? [], 'amount', 0)
      const dicc = sumValue(dataSetPO.modalPayment.purchaseDiscount?.filter((a: any) => a.status === 2), 'amount', 0)
      dataSetPO.modalPayment.purchaseDiscountAmount = dicc
      dataSetPO.modalPayment.paidAmount = paid
      dataSetPO.modalPayment.refundAmount = refund
      dataSetPO.modalPayment.remainingAmount = dataSetPO.modalPayment.amountTotal
        - rplNumber(dataSetPO.modalPayment.paidAmount)
        - rplNumber(dataSetPO.modalPayment.purchaseDiscountAmount)
        - rplNumber(dataSetPO.modalPayment.returnAmount)
        + rplNumber(dataSetPO.modalPayment.refundAmount)
      setData([...dataSetPO.modalPayment.paymentInfomation])
    }
  }, [openModalPO.modalPayment, dataSetPO.modalPayment])

  useEffect(() => {
    if (openModalPO.modalPayment) {
      if (optionPayMethod.length === 0) {
        getListPaymentMethodApi({ $status: 1 }).unwrap()
          .then((rs: any) => {
            setOptionPayMethod(rs)
          })
      }
      if (optionEmployee?.length === 0) {
        getOptionsEmployee(getObjectPagingApi, setOptionEmployee, t)
      }
    } else {
      setData([])
    }
  }, [openModalPO.modalPayment])

  const setDataBank = (item: any, data?: any) => {
    item.accBankReceiveId = data?.id
    item.accBankReceiveName = data?.accountName
    item.accBankReceiveNumber = data?.accountNumber
    item.bankId = data?.bankId
    item.bankCode = data?.bankCode
    item.bankName = data?.bankName
    item.bankShortName = data?.bankShortName
    item.bankBranch = data?.bankBranch
  }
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
      field: 'type',
      headerText: "TypeTicket",
      editType: 'customSelect',
      editEnable: true,
      disable: (row: IFDataPaymentInfomation) => {
        return !isNullOrUndefined(row.paymentInfomationId)
      },
      showTooltip: true,
      visible: true,
      editSelectSettings: {
        options: typePayment,
        menuWidth: 500,
        fieldKey: 'value',
        inputKey: 'label'
      },
      tooltipDescription: (row: any) => typePayment.find((a: any) => a.value === row?.parentType)?.label,
      template: (row: ITemplateProps) => typePayment.find((a: any) => a.value === row.rowData?.parentType)?.label,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    // {
    //   field: 'referenceCode',
    //   headerText: "requestNumber",
    //   editType: 'text',
    //   visible: true,
    //   width: 150,
    //   minWidth: 150,
    //   maxWidth: 250,
    //   template: (props: ITemplateProps) => {
    //     return <u className='text-primary cursor-pointer' onClick={() => window.open(props.rowData.referenceLink, props.rowData.referenceId)}>
    //       {props.rowData.referenceCode}
    //     </u>
    //   }
    // },
    {
      field: 'parentCode',
      headerText: "voucherNumber",
      editType: 'text',
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'date',
      type: 'date',
      editType: 'datetime',
      headerText: 'voucherDate',
      editEnable: true,
      disable: (row: IFDataPaymentInfomation) => {
        return !isNullOrUndefined(row.paymentInfomationId)
      },
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    {
      field: 'paymentMethodId',
      headerText: "Payment method",
      editType: 'customSelect',
      editEnable: true,
      disable: (row: IFDataPaymentInfomation) => {
        return !isNullOrUndefined(row.paymentInfomationId)
      },
      visible: true,
      editSelectSettings: {
        options: optionPayMethod,
        inputKey: 'label',
        menuWidth: 500
      },
      template: (row: ITemplateProps) => row.rowData.paymentMethodName,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'accBankReceiveNumber',
      headerText: "AccReceive",
      editType: (row: IFDataPaymentInfomation) => {
        return row.type === 1 ? 'text' : 'customSelect'
      },
      editEnable: true,
      visible: true,
      editSelectSettings: {
        options: optionAccBank,
        fieldValue: 'accountNumber',
        menuWidth: 500
      },
      disable: (row: IFDataPaymentInfomation) => {
        return optionPayMethod.find((a: any) => a.value === row.paymentMethodId)?.key === 'TM' || !isNullOrUndefined(row.paymentInfomationId)
      },
      template: (row: ITemplateProps) => {
        return row.rowData.accBankReceiveNumber ?? ''
      },
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'accBankReceiveName',
      editType: 'text',
      editEnable: true,
      disable: (row: IFDataPaymentInfomation) => {
        return optionPayMethod.find((a: any) => a.value === row.paymentMethodId)?.key === 'TM' || row.type === 2 || !isNullOrUndefined(row.paymentInfomationId)
      },
      headerText: 'AccReceiveName',
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'bankShortName',
      editType: 'text',
      editEnable: true,
      disable: (row: IFDataPaymentInfomation) => {
        return optionPayMethod.find((a: any) => a.value === row.paymentMethodId)?.key === 'TM' || row.type === 2 || !isNullOrUndefined(row.paymentInfomationId)
      },
      headerText: 'Bank',
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'amount',
      type: 'number',
      editType: 'numeric',
      editEnable: true,
      disable: (row: IFDataPaymentInfomation) => {
        return !isNullOrUndefined(row.paymentInfomationId)
      },
      headerText: 'AmountOfMoney',
      width: 100,
      minWidth: 115,
      maxWidth: 130,
      textAlign: 'right'
    },
    {
      field: 'employeeId',
      headerText: "personInCharge",
      editType: 'customSelect',
      editEnable: true,
      disable: (row: IFDataPaymentInfomation) => {
        return !isNullOrUndefined(row.paymentInfomationId)
      },
      visible: true,
      editSelectSettings: {
        options: optionEmployee,
        fieldValue: 'value',
        menuWidth: 500
      },
      template: (row: ITemplateProps) => {
        return row.rowData.employeeCode ? `${row.rowData.employeeCode} - ${row.rowData.employeeName}` : ''
      },
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'status',
      headerText: "Status",
      editType: 'select',
      editEnable: true,
      disable: (row: IFDataPaymentInfomation) => {
        return !isNullOrUndefined(row.paymentInfomationId)
      },
      visible: true,
      editSelectSettings: {
        options: confirmStatus,
        menuWidth: 200
      },
      template: (row: ITemplateProps) => confirmStatus.find((a: any) => a.value === row.rowData.status)?.label,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'reason',
      editType: 'text',
      headerText: 'ReasonInOutMoney',
      editEnable: true,
      disable: (row: IFDataPaymentInfomation) => {
        return !isNullOrUndefined(row.paymentInfomationId)
      },
      width: 120,
      minWidth: 120
    },
    {
      field: 'command',
      visible: true,
      disable: (row: IFDataPaymentInfomation) => {
        return !isNullOrUndefined(row.paymentInfomationId)
      },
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
      setData(data.filter((a: any) => a.rowId !== item.rowId))
    }
  }

  const onCellChange = (props: ICellChangeProps, handleCallback: any) => {
    const { rowData, indexRow, field, value } = props
    rowData.isChange = true
    if (field === 'employeeId') {
      rowData.employeeId = value.id
      rowData.employeeCode = value.code
      rowData.employeeName = value.name
    }
    if (field === 'accBankReceiveNumber') {
      if (rowData.type !== 1) {
        setDataBank(rowData, value)
      }
    }
    if (field === 'paymentMethodId') {
      rowData.paymentMethodName = value.label
      rowData.paymentMethodId = value.value
      if (rowData.type !== 1) {
        if (value.key === 'TM') {
          setDataBank(rowData, null)
        } else {
          const def = optionAccBank?.find((a: any) => a.isDefault)
          if (def) {
            setDataBank(rowData, def)
          }
        }
      }
    }
    if (field === 'type') {
      if (value.value === 1 || optionPayMethod.find((a: any) => a.value === rowData.paymentMethodId)?.key === 'TM') {
        setDataBank(rowData, null)
      } else {
        const def = optionAccBank?.find((a: any) => a.isDefault)
        if (def) {
          setDataBank(rowData, def)
        }
      }
    }
    handleCallback(rowData, indexRow)
  }

  const dataSourceChange = (val: any) => {
    setData(val.newData)
  }
  const wrapSettings: IWrapSettings = { wrapMode: 'Header' }
  const commandSettings: ICommandSettings = {
    confirmDialog: true
  }
  const toolbarBottomItems: IToolbarItem[] = [
    { id: 'ADD', title: 'Add item' },
    { id: 'INSERT_AFTER', title: 'Insert item after' },
    { id: 'INSERT_BEFORE', title: 'Insert item before' },
    { id: 'DUPLICATE', title: 'Duplicate' },
    { id: 'DELETE', title: 'Delete all item' }
  ]

  const formSchema = yup.object().shape({
    amount: yup.number().nullable().min(0, connectString(t, ['requestEnter', 'AmountOfMoney']))
  })

  const handleModalOpened = () => {
  }
  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    setDataSetPO((old: any) => ({ ...old, modalPayment: {} }))
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModalPO('modalPayment')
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
    if (data.length === 0) {
      editRangePaymentInfomationApi({
        Id: dataSetPO.modalPayment.id,
        List: [],
        moduleCode: MODULECODE.PTC
      })
        .unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            handleCancel()
            notificationSuccess(t('Successful'))
          } else {
            for (let i = 0; i < rs.errors.length; i++) {
              messageBoxError(t, `${t(rs.errors[i].propertyName)} ${t(rs.errors[i].errorMessage)}`)
            }
          }
          // }
        })
    } else {
      for (let i: number = 0; i < data.length; i++) {
        const rowIndex = i + 1
        const row: IFDataPaymentInfomation = data[i]
        if (isNullOrUndefined(row.date)) {
          messageBoxError(t, connectString(t, ['Row', rowIndex.toString(), ': ', 'requestEnter', 'voucherDate']))
          return
        } else if (row.amount === 0 || isNullOrUndefined(row.amount)) {
          messageBoxError(t, connectString(t, ['Row', rowIndex.toString(), ': ', 'requestEnter', 'AmountOfMoney']))
          return
        }
      }
      editRangePaymentInfomationApi({
        Id: dataSetPO.modalPayment.id,
        List: data.map((a: any) => ({
          ...a,
          recordId: dataSetPO.modalPayment?.id,
          recordCode: dataSetPO.modalPayment?.code,
          currencyCode: dataSetPO.modalPayment.currencyCode,
          currencyId: dataSetPO.modalPayment.currencyId,
          exchangeRate: dataSetPO.modalPayment.exchangeRate,
          typeRecord: '/purchase-order',
          vendorId: dataSetPO.modalPayment.vendorId,
          vendorCode: dataSetPO.modalPayment.vendorCode,
          vendorName: dataSetPO.modalPayment.vendorName
        })),
        moduleCode: MODULECODE.PTC
      })
        .unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            handleCancel()
            notificationSuccess(t('Successful'))
          } else {
            for (let i = 0; i < rs.errors.length; i++) {
              messageBoxError(t, `${t(rs.errors[i].propertyName)} ${t(rs.errors[i].errorMessage)}`)
            }
          }
          // }
        })
    }
  }

  const listTotal = {
    list: [
      { value: 'amount', label: 'GoodsMoney' },
      { value: 'amountDiscount', label: 'TotalDiscount', minus: true },
      { value: 'amountNoTax', label: 'amountNoTax' },
      { value: 'amountTax', label: 'amountTax' },
      { value: 'amountTotal', label: 'totalAmountTaxDes' }
    ],
    indexBorder: [4]
  }

  const listPayment = {
    list: [
      { value: 'amountTotal', label: 'totalAmountTaxDes' },
      { value: 'paidAmount', label: 'Paid', minus: true },
      { value: 'purchaseDiscountAmount', label: 'purchaseDiscount', minus: true },
      { value: 'returnAmount', label: 'Return Order' },
      { value: 'refundAmount', label: 'Refund' },
      { value: 'remainingAmount', label: 'RemainingAmount' }
    ],
    indexBorder: [5]
  }

  return (
    <Modal
      isOpen={openModalPO.modalPayment}
      toggle={handleCancel}
      contentClassName='p-0'
      className='modal-dialog-centered modal-xl modal-detail'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop={'static'}
      keyboard={false}
    >
      <ModalHeader typeModal={typeModalPO.process?.value} handleModal={handleCancel} title='ManagementPayment' stageId={`${userSubject.PurchaseOrder}_${"ManagementPayment"}`} />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMax={windowSize.innerHeight - 180}>
        <ModalBody>
          <div className="box form-box__border d-flex flex-column p-1 pt-0 b-0 h-100">
            <Row className='m-0'>
              <Col lg={6} md={6} xs={12}>
                <RowView label={t('Purchase order')} labelSize='label-medium' data={dataSetPO.modalPayment?.code} />
              </Col>
              <Col lg={6} md={6} xs={12}>
                <RowView label={t('Vendor')} labelSize='label-medium' data={dataSetPO.modalPayment?.vendorName} />
              </Col>
              <Col lg={6} md={6} xs={12} className='pe-0 ps-0 mt-1'>
                <div className="box form-box__border d-flex flex-column p-0 h-100 pb-1 ms-1">
                  <Row className="m-0">
                    {
                      listTotal.list?.map((a: any, i: number) => {
                        const is = listTotal.indexBorder.includes(i + 1)
                        return <Col key={i} lg={12} md={12} xs={12} className={`p-0`}>
                          <div style={{
                            borderBottomWidth: is ? '2px' : '1px',
                            borderBottomStyle: is ? 'solid' : 'dotted'
                          }} className={`bb-1 pt-75 pb-75 d-flex justify-content-between align-items-center ${is ? 'ps-1 pe-1' : 'ms-1 me-1'}`}>
                            <span className='text-primary fw-bold' style={{ fontSize: 13 }}>{t(a.label)}</span>
                            <span>{a.minus ? `-` : ''} {numericFormatted({ value: dataSetPO.modalPayment?.[a.value], type: 'overseaMoney', currency: a.isQd ? 'VND' : dataSetPO.modalPayment?.currencyCode })}</span>

                          </div>
                        </Col>
                      })
                    }
                  </Row>
                </div>
              </Col>
              <Col lg={6} md={6} xs={12} className='ps-0 mt-1'>
                <div className="box form-box__border d-flex flex-column p-0 h-100 pb-1">
                  <Row className="m-0">
                    {
                      listPayment.list?.map((a: any, i: number) => {
                        const is = listPayment.indexBorder.includes(i + 1)
                        return <Col key={i} lg={12} md={12} xs={12} className={`p-0`}>
                          <div style={{
                            borderBottomWidth: is ? '2px' : '1px',
                            borderBottomStyle: is ? 'solid' : 'dotted'
                          }} className={`bb-1 pt-75 pb-75 d-flex justify-content-between align-items-center ${is ? 'ps-1 pe-1' : 'ms-1 me-1'}`}>
                            <span className='text-primary fw-bold' style={{ fontSize: 13 }}>{t(a.label)}</span>
                            <span>{a.minus ? `-` : ''} {numericFormatted({ value: dataSetPO.modalPayment?.[a.value], type: 'overseaMoney', currency: a.isQd ? 'VND' : dataSetPO.modalPayment?.currencyCode })}</span>
                          </div>
                        </Col>
                      })
                    }
                  </Row>
                </div>
              </Col>
              <Col lg={12} md={12} xs={12} className='mt-2'>
                <BeEditTable
                  key={'dataCEE'}
                  dataSource={data}
                  showBottomToolbar={true}
                  showTopToolbar={false}
                  dataSourceChange={dataSourceChange}
                  onCellChange={onCellChange}
                  commandClick={commandClick}
                  defaultValue={defaultV}
                  columns={headerColumns ?? []}
                  gridLines={'Both'}
                  commandSettings={commandSettings}
                  allowTextWrap={true}
                  wrapSettings={wrapSettings}
                  t={t}
                  toolbarBottomItems={toolbarBottomItems.filter((a: any) => a.id !== 'DELETE' || data.filter((a: any) => a.paymentInfomationId).length === 0)}
                  validate={formSchema}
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

export default ModalPayment