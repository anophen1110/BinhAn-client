// ** React Imports
import { useContext, useEffect, useState } from 'react'
import { Col, Label, Modal, ModalBody, Row, TabContent, TabPane } from 'reactstrap'

import ModalFooterView from '@components/modal-footer-view'
import ModalHeader from '@components/modal-header'
import { userSubject } from '@src/configs/acl/ability'
import { IFileResponse } from '@src/domain/models/IFileResponse'
import { IFDataPOInvoice } from '@src/domain/models/IPOInvoice'
import { IFDataPurchaseOrderDetail } from '@src/domain/models/IPurchaseOrderDetail'
import RowView from '@src/utility/component/RowView'
import { removeDuplicateArray } from '@src/utility/hooks/removeDuplicateArray'
import { rplNumber } from '@src/utility/hooks/replaceNumberNullOrUndefined'
import { roundCurrencyVND } from '@src/utility/hooks/roundCurrencyVND'
import { sumValue } from '@src/utility/hooks/sumValue'
import { calculateExchange, isObjEmpty, numericFormatted } from '@src/utility/Utils'
import { TabComponent, TabItemDirective, TabItemsDirective } from '@syncfusion/ej2-react-navigations'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import TabAttachFilePermission from '../shared-modal/component/tabAttachFilePermission'
import TabInvoiceView from './components/tabInvoiceInfoView'
import TabOrderDetailView from './components/tabOrderDetailView'
import TabPaid from './components/tabPaid'
import TabPaymentPlanView from './components/tabPaymentPlanView'
import TabTermsView from './components/tabTermsView'
import { funcGetInventoryDetailByListId } from './function/modal'
import { usePurchaseOrder } from './hooks'
import { IContext, PurchaseOrderContext } from './useContext'
import { getOption } from '@src/utility/stores/getOption'

const statusObj: any = {
  3: 'light-danger',
  2: 'light-success',
  1: 'light-warning',
  0: 'light-secondary'
}
const ModalComponentView = () => {
  const { t } = useTranslation()
  const { getRelatedApi, editPurchaseOrderApi } = usePurchaseOrder()
  const { openModalPO, handleModalPO, dataSetPO, windowSize, setDataSetPO, setdataExpectedDelivery } = useContext<IContext>(PurchaseOrderContext)
  const [dataDetail, setDataDetail] = useState<IFDataPurchaseOrderDetail[]>([])
  const [dataInvoice, setDataInvoice] = useState<IFDataPOInvoice[]>([])
  const [dataRefe, setDataRefe] = useState<any[]>([])
  const [dataPayment, setDataPayment] = useState<any[]>([])
  const [listFile, setListFile] = useState<IFileResponse[]>([])
  const [tabIndex, setTabIndex] = useState('0')


  const ApprovedStatus = getOption({ name: 'TRANG_THAI_DUYET' })
  const PaymentStatus = getOption({ name: 'TRANG_THAI_THANH_TOAN' })
  const ReceiptStatus = getOption({ name: 'TRANG_THAI_NHAN_HANG' })

  const currency = dataSetPO.modalView?.currencyCode
  const exchangeRate = dataSetPO.modalView?.exchangeRate ?? 1
  const calculation = dataSetPO.modalView?.calculation
  const getExchange = (value?: any) => {
    return calculateExchange(value, calculation, exchangeRate)
  }

  const handleModalOpened = () => {
    if (!isObjEmpty(dataSetPO.modalView)) {
      setTimeout(() => {
        Object.entries(dataSetPO.modalView).forEach(
          ([name, value]: any) => {
            if (name === 'details') {
              if (value?.length > 0) {
                const listId = removeDuplicateArray(value?.map((a: any) => a.productId))

                const renderAsync = async () => {
                  const inventory = await funcGetInventoryDetailByListId(listId)
                  const newValue = value?.map((item: IFDataPurchaseOrderDetail) => {
                    const stock = inventory.find((b: any) => item.productId === b.productId)?.stockQuantity
                    item.unitPriceQd = getExchange(item.unitPrice)
                    item.amountQd = getExchange(item.amount)
                    item.amountNoTaxQd = getExchange(item.amountNoTax)
                    item.amountNoTaxQd = getExchange(item.amountNoTax)
                    item.amountTaxQd = getExchange(item.amountTax)
                    item.discountAmountQd = roundCurrencyVND(currency, getExchange(item.discountAmount))
                    item.discountAmountDistributionQd = roundCurrencyVND(currency, getExchange(item.discountAmountDistribution))
                    item.totalDiscountAmountQd = roundCurrencyVND(currency, getExchange(item.totalDiscountAmount))
                    item.totalAmountQd = getExchange(item.totalAmount)
                    item.fieldId = item.id
                    return ({
                      ...item,
                      stockQuantity: stock ?? 0
                    })
                  })
                  setDataDetail([...newValue])
                }
                renderAsync()
                const expectedDelivery = value.reduce((a: any, b: any) => {
                  return [...a, ...(b.expectedDelivery?.map((c: any) => ({ ...c, fieldId: c.id })) ?? [])]
                }, [])
                setdataExpectedDelivery(expectedDelivery)
              }
            } else if (name === 'purchaseDiscount') {
              dataSetPO.modalView.purchaseDiscount = sumValue(value?.filter((a: any) => a.status === 2), 'amount', 0)
            } else if (name === 'paymentInfomation') {
              dataSetPO.modalView.paidAmount = sumValue(value.filter((a: any) => (a.type === 1 || a.type === 2 || a.type === 3) && a.status === 2), 'amount', 0)
              dataSetPO.modalView.refundAmount = sumValue(value.filter((a: any) => (a.type === 4 || a.type === 5) && a.status === 2), 'amount', 0)
              setDataPayment([...value])
            } else if (name === 'invoices') {
              setDataInvoice(value)
            }
          }
        )
        dataSetPO.modalView.remainingAmount = dataSetPO.modalView.amountTotal
          - rplNumber(dataSetPO.modalView.paidAmount)
          - rplNumber(dataSetPO.modalView.purchaseDiscount)
          - rplNumber(dataSetPO.modalView.returnAmount)
          + rplNumber(dataSetPO.modalView.refundAmount)
      }, 200)

      setListFile(dataSetPO.modalView.files)
    }
    // if (currency !== 'VND') {
    //   getListExchangeRateToApi({ $currency: currency, $currencyTo: "VND" })
    //     .unwrap()
    //     .then((rs: any) => {
    //       setcalculation(rs?.calculation)
    //     })
    //     .catch(() => {
    //       notificationError(t('getDataError'))
    //     })
    // }
    getRelatedApi(dataSetPO.modalView.id).unwrap()
      .then((rs: any) => {
        if (rs) {
          setDataRefe([...removeDuplicateArray(rs)])
        }
      }
      )
  }

  useEffect(() => {


  }, [openModalPO.modalView])

  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    setDataSetPO((old: any) => ({ ...old, modalView: {} }))
    setTabIndex('0')
    setDataRefe([])
    setListFile([])
  }

  const hanleCancel = () => {
    handleModalPO('modalView')
  }

  const headerText = [
    { text: t("OrderDetail") },
    { text: t("purchaseTerm") },
    { text: t("Payment plan") },
    { text: t("invoiceInformation") },
    { text: t("Payment") },
    { text: t("File attached") }
  ]
  const tabSelected = (args: any) => {
    if (tabIndex !== args.selectedIndex) {
      setTabIndex(args.selectedIndex.toString())
    }
  }

  const listTotal = {
    list: [
      { value: 'amount', label: 'GoodsMoney' },
      { value: 'amount', label: 'GoodsMoneyQd', isQd: true },
      { value: 'amountDiscount', label: 'TotalDiscount', minus: true },
      { value: 'amountDiscount', label: 'TotalDiscountQd', isQd: true, minus: true },
      { value: 'amountTax', label: 'Total tax' },
      { value: 'amountTax', label: 'Total tax exchange', isQd: true },
      { value: 'amountTotal', label: 'Into money' },
      { value: 'amountTotal', label: 'Into money Qd', isQd: true },
      { value: 'paidAmount', label: 'Paid', minus: true },
      { value: 'paidAmount', label: 'PaidQd', isQd: true, minus: true },
      { value: 'remainingAmount', label: 'RemainingAmount' },
      { value: 'remainingAmount', label: 'RemainingAmountQd', isQd: true },
      { value: 'purchaseDiscount', label: 'purchaseDiscount' },
      { value: 'purchaseDiscount', label: 'purchaseDiscountQd', isQd: true },
      { value: 'returnAmount', label: 'Return Order' },
      { value: 'returnAmount', label: 'Return OrderQd', isQd: true },
      { value: 'refundAmount', label: 'Refund' },
      { value: 'refundAmount', label: 'RefundQd', isQd: true }
    ],
    indexBorderQd: [6, 10, 12],
    indexBorder: [3, 5, 6]
  }

  const renderLink = (type: string) => {
    if (type === 'dnm') {
      return '/purchase-request'
    } else if (type === 'hd') {
      return '/purchase-contract'
    } else if (type === 'tlhm') {
      return '/return-order'
    } else if (type === 'gghm') {
      return '/purchase-discount'
    } else if (type === 'dntt') {
      return '/payment-request'
    } else if (type === 'dnnk') {
      return '/import-warehouse'
    } else if (type === 'dntu') {
      return '/advance-request'
    } else {
      return ''
    }
  }

  return (
    <Modal
      isOpen={openModalPO.modalView}
      toggle={hanleCancel}
      className='modal-dialog-centered modal-xl modal-detail'
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop='static'
    >
      <ModalHeader typeModal={'View'} handleModal={hanleCancel} title='Purchase order' />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMax={windowSize.innerHeight - 180}>
        <ModalBody>
          <Row className='m-0'>
            <Col xs={12} md={9} className='p-0' id='col-left'>
              <Row>
                <Col md={8} xs={12} className='pe-0'>
                  <div className="box form-box__border d-flex flex-column p-2 h-100">
                    <h5 className="m-0 form-box__border--title">{t('generalInformation')}</h5>
                    <Row className='gy-1'>
                      <Col lg={12} md={12} xs={12}>
                        <RowView label={t('Vendor')} labelSize='label-medium' data={dataSetPO.modalView?.vendorName} />
                      </Col>
                      <Col lg={12} md={12} xs={12}>
                        <RowView label={t('Address')} labelSize='label-medium' data={dataSetPO.modalView?.vendorAddress} />
                      </Col>
                      <Col lg={6} md={6} xs={12}>
                        <RowView label={t('Currency')} labelSize='label-medium' data={currency} />
                      </Col>
                      <Col lg={6} md={6} xs={12}>
                        <RowView
                          label={t('exchangeRate')}
                          type='exchangeRate'
                          labelSize='label-medium'
                          data={exchangeRate}
                          operator={calculation}
                          originCurrency={'VND'}
                          exchangeCurrency={currency}
                        />
                      </Col>
                      <Col lg={12} md={12} xs={12}>
                        <div
                          className='form-row-inline d-flex label-medium align-items-center'>
                          <Label className="form-label" style={{ marginTop: 0 }} >{t('Reference')}</Label>
                          <div className='text-primary form-input-content text-break'>
                            {
                              dataRefe?.map((a: any, i: number) => {
                                return (
                                  <span key={i} className='cursor-pointer me-50'>
                                    <u onClick={() => window.open(`${renderLink(a.type)}`, a.id)}>
                                      {a.code}
                                    </u>
                                  </span>
                                )
                              })
                            }
                          </div>
                        </div>
                      </Col>
                      <Col lg={6} md={12} xs={12}>
                        <RowView label={t('groupPurchase')} labelSize='label-medium' data={dataSetPO.modalView?.groupEmployeeName} />
                      </Col>
                      <Col lg={6} md={12} xs={12}>
                        <RowView label={t('EmpPurchase')} labelSize='label-medium' data={`${dataSetPO.modalView?.purchaseEmployeeCode} - ${dataSetPO.modalView?.purchaseEmployeeName}`} />
                      </Col>
                      <Col lg={12} md={12} xs={12}>
                        <RowView label={t('Note')} labelSize='label-medium' data={dataSetPO.modalView?.note} />
                      </Col>
                    </Row>
                  </div>
                </Col>
                <Col md={4} xs={12} className='ps-0'>
                  <div className="box form-box__border d-flex flex-column p-2 bs-0 h-100">
                    <Row className='gy-1'>
                      <Col xs={12}>
                        <RowView label={t('Purchase order')} labelSize='label-medium' data={dataSetPO.modalView?.code} />
                      </Col>
                      <Col lg={12} md={12} xs={12}>
                        <RowView label={t('PurchaseType')} labelSize='label-medium' data={dataSetPO.modalView?.purchaseType} />
                      </Col>
                      <Col lg={12} md={12} xs={12}>
                        <RowView label={t('PurchaseDate')} type='datetime' labelSize='label-medium' data={dataSetPO.modalView?.purchaseDate} />
                      </Col>
                      <Col lg={12} md={12} xs={12}>
                        <RowView label={t('Status')} labelSize='label-medium' backgroundColor={statusObj[dataSetPO.modalView.status]} data={ApprovedStatus.find((a: any) => a.value === dataSetPO.modalView?.status)?.label} />
                      </Col>
                    </Row>
                  </div>
                </Col>
                <Col xs={12} className='mt-2'>
                  <div className="box form-box__border d-flex flex-column p-2 h-100">
                    <h5 className="m-0 form-box__border--title">{t('PaymentInformation')}</h5>
                    <Row>
                      <Col lg={4} md={4} xs={12}>
                        <RowView label={t('paymentTerm')} labelSize='label-medium' data={dataSetPO.modalView?.paymentTermName} />
                      </Col>
                      <Col lg={4} md={4} xs={12}>
                        <RowView label={t('paymentStatus')} labelSize='label-medium' backgroundColor={statusObj[dataSetPO.modalView.paymentStatus]} data={PaymentStatus.find((a: any) => a.value === dataSetPO.modalView?.paymentStatus)?.label} />
                      </Col>
                      <Col lg={4} md={4} xs={12}>
                        <RowView label={t('paymentDate')} labelSize='label-medium' type='date' data={dataSetPO.modalView?.paymentDate} />
                      </Col>
                    </Row>
                  </div>
                </Col>
                <Col xs={12} className='mt-2'>
                  <div className="box form-box__border d-flex flex-column p-2 h-100">
                    <h5 className="m-0 form-box__border--title">{t('deliveryInformation')}</h5>
                    <Row>
                      <Col lg={4} md={4} xs={12}>
                        <RowView label={t('ShippingMethod')} labelSize='label-medium' data={dataSetPO.modalView?.shippingMethodName} />
                      </Col>
                      <Col lg={4} md={4} xs={12}>
                        <RowView label={t('receiptStatus')} labelSize='label-medium' backgroundColor={statusObj[dataSetPO.modalView.receiptStatus]} data={ReceiptStatus.find((a: any) => a.value === dataSetPO.modalView?.receiptStatus)?.label} />
                      </Col>
                    </Row>
                  </div>
                </Col>
              </Row>
            </Col>
            <Col xs={12} md={3} className='ps-0' style={{
              overflowY: 'hidden',
              maxHeight: document.getElementById('col-left')?.offsetHeight ?? 0
            }}>
              <div className="box form-box__border d-flex flex-column p-0 pb-1 ms-1" style={{ marginBottom: '2px', height: '100%', overflowY: 'scroll' }}>
                <Row className="m-0">
                  {
                    (exchangeRate === 1 ? listTotal.list.filter((a: any) => !a.isQd) : listTotal.list)?.map((a: any, i: number) => {
                      const is = exchangeRate === 1 ? listTotal.indexBorder.includes(i + 1) : listTotal.indexBorderQd.includes(i + 1)
                      return <Col key={i} lg={12} md={12} xs={12} className={`p-0`}>
                        <div style={{
                          borderBottomWidth: is ? '2px' : '1px',
                          borderBottomStyle: is ? 'solid' : 'dotted'
                        }} className={`bb-1 pt-75 pb-75 d-flex justify-content-between align-items-center ${is ? 'ps-1 pe-1' : 'ms-1 me-1'}`}>
                          <span className='text-primary fw-bold' style={{ fontSize: 13 }}>{t(a.label)}</span>
                          <span>{a.minus ? `-` : ''} {numericFormatted({ value: a.isQd ? getExchange(dataSetPO.modalView[a.value]) : dataSetPO.modalView[a.value], type: a.isQd ? 'exchangeMoney' : 'overseaMoney', currency: a.isQd ? 'VND' : currency })}</span>
                        </div>
                      </Col>
                    })
                  }
                </Row>
              </div>
            </Col>
          </Row>
          {<section className='mt-2'>
            <TabComponent overflowMode='Popup' heightAdjustMode='Auto' animation={{ next: { effect: 'None' }, previous: { effect: 'None' } }} selected={tabSelected}>
              <TabItemsDirective>
                <TabItemDirective header={headerText[0]} />
                <TabItemDirective header={headerText[1]} />
                <TabItemDirective header={headerText[2]} />
                <TabItemDirective header={headerText[3]} />
                <TabItemDirective header={headerText[4]} />
                <TabItemDirective header={headerText[5]} />
              </TabItemsDirective>
            </TabComponent>

            <TabContent activeTab={tabIndex} className='modal-tab-content'>
              <TabPane key={0} tabId={'0'}>
                <TabOrderDetailView data={dataDetail} setData={setDataDetail} />
              </TabPane>
              <TabPane key={1} tabId={'1'}>
                <TabTermsView data={dataSetPO.modalView} />
              </TabPane>
              <TabPane key={2} tabId={'2'}>
                <TabPaymentPlanView table={dataSetPO.modalView.paymentPlan} />
              </TabPane>
              <TabPane key={3} tabId={'3'}>
                <TabInvoiceView data={dataInvoice} setData={setDataInvoice} />
              </TabPane>
              <TabPane key={4} tabId={'4'}>
                <TabPaid data={dataPayment} />
              </TabPane>
              <TabPane key={5} tabId={'5'}>
                <TabAttachFilePermission
                  id={dataSetPO.modalView.id}
                  typeModal={'View'}
                  listFile={listFile}
                  setListFile={setListFile}
                  userSubject={userSubject.PurchaseOrder}
                  editApi={editPurchaseOrderApi}
                />
              </TabPane>
            </TabContent>
          </section>}
        </ModalBody>
      </Scrollbars>
      <div
        className='d-flex justify-content-end p-1'
        style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
      >
        <ModalFooterView
          createdDate={dataSetPO.modalView?.createdDate}
          updatedDate={dataSetPO.modalView?.updatedDate}
          createdByName={dataSetPO.modalView?.createdByName}
          updatedByName={dataSetPO.modalView?.updatedByName}
          handleModal={hanleCancel}
        />
      </div>
    </Modal>
  )
}

export default ModalComponentView