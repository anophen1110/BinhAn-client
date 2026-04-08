// ** React Imports
import { Dispatch, Fragment, SetStateAction, useEffect, useState } from 'react'
import {
  Modal,
  ModalBody,
  Button,
  Row,
  Col,
  Label
} from 'reactstrap'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import ModalHeader from "@components/modal-header"
import RowView from '@src/utility/component/RowView'
import { usePaymentMethod } from '@src/views/catalog/payment-method/hooks'
import { IFDataPaymentInfomation } from '@src/domain/models/IPaymentInfomation'
import { messageBoxError, notificationSuccess } from '@components/notifications'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { connectString } from '@src/utility/context/map-object'
import { formatDateTime, generateUUID, getCurrentOrganizationId, numericFormatted } from '@src/utility/Utils'
import { usePurchaseOrder } from '@src/views/purchase-order/hooks'
import ModalPaymentAllocation from '../../shared-modal/modalPaymentView/modalPaymentAllocation'
import { removeDuplicateArray } from '@src/utility/hooks/removeDuplicateArray'
import { sumValue } from '@src/utility/hooks/sumValue'
import { useObject } from '@src/views/object/hook'
import { MODULECODE } from '@src/domain/constants'
import { BeEditTable, IBeColumnTable, ICellChangeProps, ICommandClick, ICommandSettings, ITemplateProps, IToolbarItem, IWrapSettings } from 'be-table-template'
import { defaultNumericConfig } from '@src/domain/constants/constantConfigNumeric'
import { Trash2 } from 'becoxy-icons'
import * as yup from 'yup'
import { getOption } from '@src/utility/stores/getOption'
import { getOptionsEmployeeHrm } from '../function/getData'
import { useEmployeeHrm } from '@src/redux/hrm/hooks/employee'

interface IProp {
  openModal: boolean,
  handleModal: () => void,
  dataItem: any,
  setDataItem: Dispatch<SetStateAction<any>>
  windowSize: any
  optionCurrency: any
  type: number
  totalAmountName: string
}
const ModalPayment = (prop: IProp) => {
  const { openModal, handleModal, dataItem, setDataItem, windowSize, optionCurrency, type, totalAmountName } = prop
  const { t } = useTranslation()
  const { getBankByObjectIdApi } = useObject()
  const { getEmployeePagingApi } = useEmployeeHrm()
  
  const { getListPaymentMethodApi } = usePaymentMethod()
  const { editRangePaymentInfomationApi } = usePurchaseOrder()

  const [data, setData] = useState<IFDataPaymentInfomation[]>([])
  const [optionAccBank, setOptionAccBank] = useState<any[]>([])
  const [optionPayMethod, setOptionPayMethod] = useState<any[]>([])
  const [optionEmployee, setOptionEmployee] = useState<any[]>([])
  const [listPRDetail, setListPRDetail] = useState<any[]>([])
  const [listPO, setListPO] = useState<any[]>([])
  const [openModalDetail, setOpenModalDetail] = useState<boolean>(false)
  const [parent, setParent] = useState<IFDataPaymentInfomation>({ recordId: '', recordCode: '', amount: 0, type, status: 2 })

  const defaultValue: IFDataPaymentInfomation = {
    recordId: '',
    recordCode: '',
    amount: 0,
    status: 2,
    fieldId: generateUUID()
  }
  const [defaultV, setDefaultV] = useState<IFDataPaymentInfomation>({ ...defaultValue, type })

  const confirmStatus = getOption({ name: 'TRANG_THAI' })

  useEffect(() => {
    if (openModal && dataItem.vendorId) {
      const render = async () => {
        const rsvendor = await getBankByObjectIdApi(dataItem?.vendorId).unwrap()
          .then((rs: any) => {
            const newrs = rs.map((a: any) => ({ ...a, label: `${a.accountNumber} - ${a.accountName}, NH: ${a.bankShortName ?? ''}, CN: ${a.bankBranch}`, value: a.id }))
            setOptionAccBank(newrs)
            return newrs
          })
        const rsmethod = await getListPaymentMethodApi({ $organizationId: getCurrentOrganizationId(), $status: 1 }).unwrap()
          .then((rs: any) => {
            setOptionPayMethod(rs)
            return rs
          })
        const defAcc = rsvendor?.find((a: any) => a.isDefault)
        const defMed = rsmethod?.find((a: any) => a.key === 'CK')

        setDefaultV({
          ...defaultV,
          accBankReceiveId: dataItem?.accBankReceiveId ?? defAcc?.id,
          accBankReceiveName: dataItem?.accBankReceiveName ?? defAcc?.accountName,
          accBankReceiveNumber: dataItem?.accBankReceiveNumber ?? defAcc?.accountNumber,
          bankCode: dataItem?.bankCode ?? defAcc?.bankCode,
          bankId: dataItem?.bankId ?? defAcc?.bankId,
          bankName: dataItem?.bankName ?? defAcc?.bankName,
          bankBranch: dataItem?.bankBranch ?? defAcc?.bankBranch,
          bankShortName: dataItem?.bankShortName ?? defAcc?.bankShortName,
          paymentMethodId: dataItem?.paymentMethodId ? dataItem.paymentMethodId : defMed?.value,
          paymentMethodName: dataItem?.paymentMethodName ? dataItem.paymentMethodName : defMed?.label,
          paymentMethodCode: dataItem?.paymentMethodCode ? dataItem.paymentMethodCode : defMed?.label
        })
      }

      render()
      setListPRDetail(dataItem?.details?.map((a: any) => ({ ...a, value: a.purchaseOrderId, label: a.purchaseOrderCode })) ?? [])
      setListPO(removeDuplicateArray(dataItem?.details?.map((a: any) => ({ purchaseOrderId: a.purchaseOrderId, purchaseOrderCode: a.purchaseOrderCode }))))
      setData(dataItem?.paymentInfomation?.map((a: any) => ({
        ...a,
        fieldId: a.id,
        rowId: a.id,
        child: a.child?.map((b: any) => ({ ...b, fieldId: b.id, rowId: b.id }))
      })) ?? [])
      dataItem.amountRequest = sumValue(dataItem?.details, totalAmountName, 0)
      dataItem.amountPaid = sumValue(dataItem?.paymentInfomation?.filter((a: any) => a.status === 2), 'amount', 0)
      dataItem.amountRemaining = dataItem.amountRequest - dataItem.amountPaid
    }
  }, [openModal, dataItem])

  useEffect(() => {
    if (openModal) {
      if (optionEmployee?.length === 0) {
        getOptionsEmployeeHrm({ getEmployeePagingApi, setOption: setOptionEmployee, t })
      }
    } else {
      setData([])
    }
  }, [openModal])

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
      field: 'date',
      type: 'datetime',
      editType: 'datetime',
      headerText: 'voucherDate',
      editEnable: true,
      template: (row: ITemplateProps) => formatDateTime(row.rowData.date),
      width: 130,
      minWidth: 130,
      maxWidth: 130
    },
    {
      field: 'paymentMethodId',
      headerText: "Payment method",
      editType: 'customSelect',
      editEnable: true,
      visible: true,
      editSelectSettings: {
        options: optionPayMethod,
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
      // editTypeCondition: (row: IFDataPaymentInfomation) => {
      //   return row.type === 1 ? 'text' : 'select'
      // },
      editType: 'customSelect',
      editEnable: true,
      visible: true,
      editSelectSettings: {
        options: optionAccBank,
        menuWidth: 500,
        fieldKey: 'accountNumber'
      },
      disable: (row: IFDataPaymentInfomation) => {
        return optionPayMethod.find((a: any) => a.value === row.paymentMethodId)?.key === 'TM'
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
        return optionPayMethod.find((a: any) => a.value === row.paymentMethodId)?.key === 'TM' || row.type === 3 || !isNullOrUndefined(row.paymentInfomationId)
      },
      headerText: 'AccReceiveName',
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'bankName',
      editType: 'text',
      editEnable: true,
      disable: (row: IFDataPaymentInfomation) => {
        return optionPayMethod.find((a: any) => a.value === row.paymentMethodId)?.key === 'TM' || row.type === 3 || !isNullOrUndefined(row.paymentInfomationId)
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
      visible: true,
      editSelectSettings: {
        options: optionEmployee,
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
      editType: 'customSelect',
      editEnable: true,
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
          if (row.rowData.amount <= 0) {
            messageBoxError(t, connectString(t, ['requestEnter', 'AmountOfMoney']))
          } else {
            setParent(row.rowData)
            setOpenModalDetail(true)
          }
        }}>
          {t('AllocationToOrderShort')}
        </div>
      },
      width: 120,
      minWidth: 120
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

  const commandClick = (item:  ICommandClick) => {
    if (item.id === 'DELETE') {
      setData(data.filter((a:any) => a.rowId !== item.rowId))
    }
  }

  const onCellChange = (props: ICellChangeProps, handleCallback: any) => {
    const { rowData, indexRow, field, value } = props
    rowData.isChange = true
    if (field === 'paymentMethodId') {
      rowData.paymentMethodName = value.label
      rowData.paymentMethodCode = value.key
      rowData.paymentMethodId = value.value
      if (value.key === 'TM') {
        setDataBank(rowData, defaultV)
      } else {
        setDataBank(rowData, value)
      }
    }
    if (field === 'accBankReceiveNumber') {
      setDataBank(rowData, value)
    }
    if (field === 'employeeId') {
      rowData.employeeId = value.id
      rowData.employeeCode = value.code
      rowData.employeeName = value.name
    }
    handleCallback(rowData, indexRow)
  }

  const formSchema = yup.object().shape({
    amount: yup.number().nullable().min(0, connectString(t, ['AmountOfMoney', 'must>=', '0']))
  })

  const toolbarBottomItems: IToolbarItem[] = [
    { id: 'ADD', title: 'Add item' },
    { id: 'INSERT_AFTER', title: 'Insert item after' },
    { id: 'INSERT_BEFORE', title: 'Insert item before' },
    { id: 'DUPLICATE', title: 'Duplicate' },
    { id: 'DELETE', title: 'Delete all item' }
  ]

  const dataSourceChange = (val: any) => {
    setData(val.newData)
  }

  const handleModalOpened = () => {
  }
  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    setDataItem({})
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModal()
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
    const _data: any[] = [...data]
    const totalAmount = sumValue(_data, 'amount', 0)
    if (totalAmount > dataItem.amountRequest) {
      messageBoxError(t, connectString(t, ['TotalMoneyPaymnet', 'must<=', 'requestAmount']))
      return
    }
    if (_data.length === 0) {
      editRangePaymentInfomationApi({
        Id: dataItem.id,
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
      for (let i: number = 0; i < _data.length; i++) {
        const rowIndex = i + 1
        const row: IFDataPaymentInfomation = _data[i]
        if (isNullOrUndefined(row.date)) {
          messageBoxError(t, connectString(t, ['Row', rowIndex.toString(), ': ', 'requestEnter', 'voucherDate']))
          return
        } else if (row.amount === 0 || isNullOrUndefined(row.amount)) {
          messageBoxError(t, connectString(t, ['Row', rowIndex.toString(), ': ', 'requestEnter', 'AmountOfMoney']))
          return
        }
      }

      if (listPO.length > 1) { //đề nghị có nhiều hơn 1 đơn mua hàng
        for (let i: number = 0; i < _data.length; i++) {
          const rowIndex = i + 1
          const row: IFDataPaymentInfomation = _data[i]
          const child: IFDataPaymentInfomation[] = row.child ?? []
          const sumAmountChild = sumValue(child, 'amount', 0)
          if (sumAmountChild === 0) {
            messageBoxError(t, connectString(t, ['Row', rowIndex.toString(), ': ', 'Record not yet allocated money to the purchase order']))
            return
          } else if (sumAmountChild !== row.amount) {
            messageBoxError(t, connectString(t, ['Row', rowIndex.toString(), ': ', 'Record allocate money to the purchase order incorrect']))
            return
          }
          _data[i] = ({
            ...row,
            vendorId: dataItem.vendorId,
            vendorCode: dataItem.vendorCode,
            vendorName: dataItem.vendorName,
            child: row.child?.map((a: any) => ({
              ...row,
              paymentInfomationId: row.fieldId,
              id: a?.id,
              amount: a.amount,
              recordId: a.recordId,
              recordCode: a.recordCode,
              isChange: a.isChange,
              vendorId: dataItem.vendorId,
              vendorCode: dataItem.vendorCode,
              vendorName: dataItem.vendorName,
              typeRecord: '/purchase-order'
            }))
          })
        }
      } else { //đề nghị có 1 đơn mua hàng
        for (let i: number = 0; i < _data.length; i++) {
          // const rowIndex = i + 1
          const row: IFDataPaymentInfomation = _data[i]
          if (row.isChange === true) {
            const child = row.child?.[0]
            row.child = [
              {
                ...row,
                fieldId: child?.fieldId ?? generateUUID(),
                paymentInfomationId: row.fieldId,
                id: child?.id,
                recordId: listPO[0].purchaseOrderId,
                recordCode: listPO[0].purchaseOrderCode,
                typeRecord: '/purchase-order'
              }
            ]
          }

        }
      }
      const obj: IFDataPaymentInfomation[] = []
      _data.forEach((a: IFDataPaymentInfomation) => {
        obj.push({ ...a, recordId: dataItem?.id, recordCode: dataItem?.code, typeRecord: window.location.pathname })
        obj.push(...a.child ?? [])
      })
      editRangePaymentInfomationApi({
        Id: dataItem.id,
        List: obj?.map((a: any) => ({
          ...a,
          currencyCode: dataItem.currencyCode,
          currencyId: optionCurrency?.find((a: any) => a.code === dataItem.currencyCode)?.id,
          exchangeRate: dataItem.exchangeRate,
          vendorId: dataItem.vendorId,
          vendorCode: dataItem.vendorCode,
          vendorName: dataItem.vendorName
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

  const isPurchaseDiscount = window.location.pathname === '/purchase-discount'
  const isReturnOrder = window.location.pathname === '/return-order'
  const listTotal = {
    list: [
      // { value: 'amountTotal', label: 'totalAmount' },
      { value: 'amountRequest', label: isReturnOrder ? 'ReturnAmount' : isPurchaseDiscount ? 'DiscountAmount' : 'requestAmount' },
      { value: 'amountPaid', label: 'totalAmountPaid' },
      { value: 'amountRemaining', label: 'Remaining' }
    ],
    indexBorder: [2]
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
      <ModalHeader typeModal={'Edit'} handleModal={handleCancel} title='ManagementPayment' />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMax={windowSize.innerHeight - 180}>
        <ModalPaymentAllocation
          data={data}
          setData={setData}
          openModal={openModalDetail}
          setOpenModal={setOpenModalDetail}
          listItemDetail={listPRDetail}
          parent={parent}
          setParent={setParent}
          dataItem={dataItem}
        />
        <ModalBody>
          <div className="box form-box__border d-flex flex-column p-1 pt-0 b-0 h-100">
            <Row className='m-0'>
              <Col lg={6} md={6} xs={12} className='ps-0 ps-0 mt-1'>
                <div className="box form-box__border d-flex flex-column p-0 h-100 pb-1 ms-1">
                  <Row className="m-0 gy-1">
                    <Col xs={12}>
                      <RowView label={t('prNumber')} labelSize='label-medium' data={dataItem?.code} />
                    </Col>
                    <Col xs={12}>
                      <RowView label={t('Vendor')} labelSize='label-medium' data={dataItem?.vendorName} />
                    </Col>
                    <Col lg={12} md={12} xs={12}>
                      <div
                        className='form-row-inline d-flex label-medium align-items-center'>
                        <Label className="form-label" style={{ marginTop: 0 }} >{t('Reference')}</Label>
                        <div className='text-primary form-input-content'>
                          {
                            removeDuplicateArray((dataItem?.details ?? []).map((a:any) => ({purchaseOrderCode: a.purchaseOrderCode, purchaseOrderId: a.purchaseOrderId})))?.map((a: any, i: number) => {
                              return (
                                <span key={i} className='cursor-pointer me-50'>
                                  <u onClick={() => window.open('/purchase-order', a.purchaseOrderId)}>
                                    {a.purchaseOrderCode}
                                  </u>
                                </span>
                              )
                            })
                          }
                        </div>
                      </div>
                    </Col>
                  </Row>
                </div>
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
                            <span>{numericFormatted({ value: dataItem?.[a.value], currency: dataItem?.currencyCode, type: 'overseaMoney' })}</span>
                          </div>
                        </Col>
                      })
                    }
                  </Row>
                </div>
              </Col>
              <Col lg={12} md={12} xs={12} className='mt-2'>
                <BeEditTable
                  key={'parent'}
                  dataSource={data}
                  showBottomToolbar={true}
                  showTopToolbar={false}
                  haveSum={true}
                  toolbarBottomItems={toolbarBottomItems}
                  dataSourceChange={dataSourceChange}
                  onCellChange={onCellChange}
                  defaultValue={defaultV}
                  columns={headerColumns ?? []}
                  gridLines={'Both'}
                  commandSettings={commandSettings}
                  allowTextWrap={true}
                  wrapSettings={wrapSettings}
                  t={t}
                  format={{
                    decimalSeparator: config.decimalSeparatorDisplay,
                    thousandSeparator: config.thousandSeparatorDisplay
                  }}
                  validate={formSchema}
                  commandClick={commandClick}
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