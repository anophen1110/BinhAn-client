// ** React Imports
import { Fragment, useContext, useState } from 'react'
import {
  Modal,
  ModalBody,
  Row,
  Col,
  TabContent,
  TabPane
} from 'reactstrap'

import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { IContext, PaymentInvoiceContext } from '../useContext'
import ModalHeader from "@components/modal-header"
import ModalFooterView from '@components/modal-footer-view'
import { typePayment } from '../columns'
import RowView from '@src/utility/component/RowView'
import TabAttachFile from '@src/views/shared-modal/component/tabAttachFile'
import { IFileResponse } from '@src/domain/models/IFileResponse'
import { userSubject } from '@src/configs/acl/ability'
import { usePurchaseOrder } from '@src/views/purchase-order/hooks'
import { TabComponent, TabItemDirective, TabItemsDirective } from '@syncfusion/ej2-react-navigations'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { useAdvanceRequest } from '@src/views/advance-request/hooks'
import { usePurchaseDiscount } from '@src/views/purchase-discount/hooks'
import { useReturnOrder } from '@src/views/return-order/hooks'
import ModalPaymentAllocation from './modalPaymentAllocation'
import { getOption } from '@src/utility/stores/getOption'


const ModalDetail = () => {
  // ** Props
  const { t } = useTranslation()
  const {
    openModalDetail,
    handleModalDetail,
    windowSize,
    // typeModal,
    dataItem,
    setDataItem
  } = useContext<IContext>(PaymentInvoiceContext)
  // ** States
  const [labelrecord, setlabelrecord] = useState<string>('')
  const [listFile, setListFile] = useState<IFileResponse[]>([])
  const [activeTab, setActiveTab] = useState<number>(0)
  const [dataTable, setDataTable] = useState<any[]>([])
  const [listDetailRecord, setlistDetailRecord] = useState<any[]>([])
  const { editPaymentInfomationApi } = usePurchaseOrder()
  const { getAdvanceRequestByIdApi } = useAdvanceRequest()
  const { getPurchaseDiscountByIdApi } = usePurchaseDiscount()
  const { getReturnOrderByIdApi } = useReturnOrder()
  const confirmStatus = getOption({ name: 'TRANG_THAI_DUYET' })
  const getDataRecord = (id: string = '') => {
    const type = dataItem.type
    if (type === 2) {
      getAdvanceRequestByIdApi(id)
        .unwrap()
        .then((rs: any) => {
          setlistDetailRecord(rs.advanceRequestDetails?.filter((a: any) => !isNullOrUndefined(a.purchaseOrderId))?.map((a: any) => ({ ...a, value: a.purchaseOrderId, label: a.purchaseOrderCode })) ?? [])
        })
    } else if (type === 3) {
      getAdvanceRequestByIdApi(id)
        .unwrap()
        .then((rs: any) => {
          setlistDetailRecord(rs.advanceRequestDetails?.filter((a: any) => !isNullOrUndefined(a.purchaseOrderId))?.map((a: any) => ({ ...a, value: a.purchaseOrderId, label: a.purchaseOrderCode })) ?? [])
        })
    } else if (type === 4) {
      getPurchaseDiscountByIdApi(id)
        .unwrap()
        .then((rs: any) => {
          setlistDetailRecord(rs.details?.filter((a: any) => !isNullOrUndefined(a.purchaseOrderId))?.map((a: any) => ({ ...a, value: a.purchaseOrderId, label: a.purchaseOrderCode })) ?? [])
        })
    } else if (type === 5) {
      getReturnOrderByIdApi(id)
        .unwrap()
        .then((rs: any) => {
          setlistDetailRecord(rs.details?.filter((a: any) => !isNullOrUndefined(a.purchaseOrderId))?.map((a: any) => ({ ...a, value: a.purchaseOrderId, label: a.purchaseOrderCode })) ?? [])
        })
    }

  }

  // ** Function to run when sidebar opens
  const handleFormOpened = () => {
    setListFile(dataItem.files ?? [])
    const type = dataItem.type
    if (type === 1) {
      setActiveTab(1)
      setlabelrecord('Purchase order')
    } else {
      setActiveTab(0)
      if (type === 2) {
        setlabelrecord('AdvanceRequest')
      } else if (type === 3) {
        setlabelrecord('Payment request')
      } else if (type === 4) {
        setlabelrecord('purchaseDiscount')
      } else if (type === 5) {
        setlabelrecord('Return Order')
      }
    }
    getDataRecord(dataItem.recordId)
    setDataTable(dataItem.child ?? [])
  }
  // ** Function to run when sidebar closes
  const handleModalDetailClosed = () => {
    setDataItem({})
    setActiveTab(0)
  }

  return (
    <Modal
      isOpen={openModalDetail}
      backdrop='static'
      toggle={handleModalDetail}
      className='modal-dialog-centered modal-xl modal-detail'
      contentClassName='p-0'
      onOpened={handleFormOpened}
      onClosed={handleModalDetailClosed}
    >
      <ModalHeader
        handleModal={handleModalDetail}
        typeModal='View'
        title={typePayment.find((a: any) => a.value === dataItem.type)?.label}
      />
      <Scrollbars
        autoHide
        universal
        autoHeight
        autoHeightMin={180}
        autoHeightMax={windowSize.innerHeight - 180}>
        <ModalBody>
          <Row className="m-0 gy-1 mb-1">
            <Col lg={8} md={12} xs={12} className="mb-1 p-0">
              <div className="box form-box__border d-flex flex-column h-100">
                <h5 className="m-0 form-box__border--title">
                  {t("General information")}
                </h5>
                <Row className="m-0 gy-1">
                  <Col lg={6} md={12} xs={12}>
                    <RowView label='TypeTicket' labelSize='label-medium' data={typePayment.find((a: any) => a.value === dataItem.type)?.label} />
                  </Col>
                  <Col lg={12} md={12} xs={12}>
                    <RowView label='Vendor' labelSize='label-medium' data={dataItem.vendorName} />
                  </Col>

                  <Col lg={12} md={12} xs={12}>
                    <RowView label={labelrecord} labelSize='label-medium' data={dataItem.recordCode} path={dataItem.typeRecord} type='link' paraLink={dataItem.recordId} />
                  </Col>

                  <Col lg={6} md={6} xs={6}>
                    <RowView label='PaymentType' labelSize='label-medium' data={dataItem.paymentMethodName} />
                  </Col>

                  <Col lg={6} md={12} xs={12}>
                    <RowView label='personInCharge' labelSize='label-medium' data={dataItem.employeeName} />
                  </Col>

                  <Col lg={6} md={12} xs={12}>
                    <div className='form-row-inline d-flex'>
                      <div className='w-50'>
                        <RowView label='Currency' labelSize='label-medium' data={dataItem.currencyCode} />
                      </div>
                      <div className='w-50 ms-1'>
                        <RowView
                          label={t('exchangeRate')}
                          type='exchangeRate'
                          labelSize='label-medium'
                          data={dataItem.exchangeRate}
                          operator={dataItem.calculation}
                          originCurrency={'VND'}
                          exchangeCurrency={dataItem.currencyCode}
                        />
                      </div>
                    </div>
                  </Col>

                  <Col lg={6} md={12} xs={12}>
                    <RowView label='AmountOfMoney' labelSize='label-medium' data={dataItem.amount} type='number' />
                  </Col>

                  {dataItem.paymentMethodCode !== 'TM' && <Fragment>
                    <Col lg={6} md={12} xs={12}>
                      <RowView label='bankName' labelSize='label-medium' data={dataItem.bankName} />
                    </Col>

                    <Col lg={6} md={12} xs={12}>
                      <RowView label='owner' labelSize='label-medium' data={dataItem.accBankReceiveName} />
                    </Col>

                    <Col lg={6} md={12} xs={12}>
                      <RowView label='AccountNumber' labelSize='label-medium' data={dataItem.accBankReceiveNumber} />
                    </Col>
                  </Fragment>}

                  <Col lg={6} md={12} xs={12}>
                    <RowView label='Status' labelSize='label-medium' data={confirmStatus.find((a: any) => a.value === dataItem.status)?.label} />
                  </Col>

                  <Col lg={12} md={12} xs={12}>
                    <RowView label='ReasonInOutMoney' labelSize='label-medium' data={dataItem.reason} />
                  </Col>
                </Row>
              </div>
            </Col>
            <Col lg={4} md={12} xs={12} className="mb-1 p-0">
              <div className="box form-box__border border-start-0 d-flex flex-column h-100">
                <Row className="m-0 gy-1">
                  <Col lg={12} md={12} xs={12}>
                    <RowView label='voucherNumber' labelSize='label-medium' data={dataItem.code} />
                  </Col>
                  <Col lg={12} md={12} xs={12}>
                    <RowView label='voucherDate' labelSize='label-medium' type='datetime' data={dataItem.date} />
                  </Col>
                </Row>
              </div>
            </Col>
          </Row>
          <section className='mt-2'>
            <TabComponent
              overflowMode='Scrollable'
              heightAdjustMode='Auto'
              animation={{ next: { effect: 'None' }, previous: { effect: 'None' } }}
              selectedItem={activeTab}
              selected={(e) => {
                setActiveTab(e.selectedIndex)
              }}>
              <TabItemsDirective>
                <TabItemDirective headerText={t('AllocationToOrder')} visible={dataItem.type !== 1} />
                <TabItemDirective headerText={t('Attached')} />
              </TabItemsDirective>
            </TabComponent>

            <TabContent activeTab={activeTab} className='modal-tab-content'>
              <TabPane tabId={0} hidden={!(dataItem.type !== 1)}>
                <ModalPaymentAllocation
                  dataTable={dataTable}
                  listItemDetail={listDetailRecord}
                  parent={dataItem}
                  setDataTable={setDataTable}
                  typeModal='View'
                />
              </TabPane>
              <TabPane tabId={1}>
                <TabAttachFile
                  typeModal={'View'}
                  listFile={listFile}
                  setListFile={setListFile}
                  id={dataItem?.id}
                  editApi={editPaymentInfomationApi}
                  userSubject={userSubject.PaymentInvoice}
                />
              </TabPane>
            </TabContent>
          </section>
        </ModalBody>
      </Scrollbars>
      <div
        className="d-flex justify-content-end p-1"
        style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}
      >
        <ModalFooterView
          createdDate={dataItem.createdDate}
          updatedDate={dataItem.updatedDate}
          createdByName={dataItem.createdByName}
          updatedByName={dataItem.updatedByName}
          handleModal={handleModalDetail}
        />
      </div>
    </Modal>
  )
}

export default ModalDetail
