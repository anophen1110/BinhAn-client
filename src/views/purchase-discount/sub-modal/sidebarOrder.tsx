// ** Third Party Components
// import { X } from 'becoxy-icons'
import { Scrollbars } from 'react-custom-scrollbars-2'
import ModalHeader from "@components/modal-header"
import GridTableTemplate from "@components/grid-table-template-2"
import { Button, ModalBody, Row, Col } from 'reactstrap'
import { useTranslation } from 'react-i18next'
import { Fragment, useContext, useEffect, useState } from 'react'
import { headerPurchaseProductColumns } from '../columns'
import { AsyncSelectBox, SelectBox } from '@components/select'
import { notificationError } from '@components/notifications'
import { usePurchaseOrder } from '@src/views/purchase-order/hooks'
import DateRangePickerInput from '@components/daterangepicker'
import { IContext, PurchaseDiscountContext } from '../useContext'
import { IRowSelected } from '@src/domain/models/ITableGrid'
import { convertDateTimeRange } from '@src/utility/Common'
import { IFDataPurchaseDiscountProduct } from '@src/domain/models/IPurchaseDiscountProduct'
import Sidebar from '@components/sidebar'
import { isSameProperty } from '@src/utility/hooks/isSameProperty'
import { calculateExchange } from '@src/utility/Utils'
import { loadOptionsVendor } from '@src/views/shared-modal/function/loadOption'

const SidebarOrder = (props: any) => {
  const { optionCurrency} = useContext<IContext>(PurchaseDiscountContext)
  const { t } = useTranslation()
  const {
    control,
    watch,
    openModal,
    typeModal,
    handleModal,
    getValues,
    setValue,
    handleCallbackVendor,
    // setListVendorAddress,
    windowSize,
    optionVendor,
    tableDetail,
    setTableDetail,
    getExchangeRate
  } = props

  const createInPO = (window.location.pathname === '/purchase-order')
  const { postPurchaseProductPagingApi } = usePurchaseOrder()
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalItem, setTotalItem] = useState<number>(0)
  const [rowsPerPage, setRowsPerPage] = useState(20)
  const [data, setData] = useState([])
  const [dataSelected, setDataSelected] = useState<any>([])

  const handleSidebar = () => {
    handleModal('sidebarOrder')
    setCurrentPage(1)
    setDataSelected([])
  }
  useEffect(() => {
    if (getValues('vendorId') && createInPO === false) {
      const filter = getValues('listPurchaseProductId') !== '' ? `${getValues('listPurchaseProductId')};and` : ''
      postPurchaseProductPagingApi({
        Filter: filter,
        Order: '',
        PageNumber: currentPage,
        PageSize: rowsPerPage,
        Keyword: searchTerm,
        Status: 2,
        VendorId: getValues('vendorId'),
        CurrencyId: getValues('currencyId'),
        WarehouseId: getValues('warehouseId'),
        StartDate: getValues('dateRange') ? convertDateTimeRange(getValues('dateRange')[0], '>=') : undefined,
        EndDate: getValues('dateRange') ? convertDateTimeRange(getValues('dateRange')[1], '<=') : undefined,
        IsReturned: false
      })
        .unwrap()
        .then((rs: any) => {
          setTimeout(() => {
            setData(rs.items)
            setTotalItem(rs.totalCount)
          }, 200)
        })
        .catch(() => notificationError(t('getDataError')))
    }
  }, [searchTerm, rowsPerPage, currentPage, watch('dateRange'), watch('vendorId'), watch('currencyId'), watch('listPurchaseProductId')])

  const rowSelected = (args: IRowSelected): void => {

    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected)
    }

    if (!args.selected && !args.rightClick) {
    }
  }

  const handleSubmit = () => {
    if (dataSelected.length > 0) {
      if (!isSameProperty(dataSelected, 'currencyCode')) {
        return notificationError(t('The currency is out of sync'))
      }

      // setValue('purchaseOrderCode', dataSelected[0]?.code)
      // setValue('purchaseOrderId', dataSelected[0]?.id)
      // setValue('employeeId', rs?.purchaseEmployeeId ?? '')
      setValue('currencyId', dataSelected[0]?.currencyId)
      setValue('currencyCode', dataSelected[0]?.currencyCode)
      setValue('currencyName', dataSelected[0]?.currencyName)

      const data = dataSelected.map((a: any) => {
        const amountNoTax = a.amount - a.totalDiscountAmount
        const amountTax = amountNoTax * a.taxRate / 100
        const totalAmount = amountNoTax + amountTax
        const unitPrice = amountNoTax / a.quantity
        return ({
          ...a,
          purchaseProductId: a.id,
          totalAmountPurchaseProduct: a.totalAmount,
          quantityOrder: a.quantity,
          quantity: a.quantity - a.actualQuantityReturned,
          unitPrice,             
          currencyCode: dataSelected[0].currencyCode,
          amountTax,
          amountNoTax,
          totalAmount,
          unitPriceExchange: calculateExchange(unitPrice, a?.calculation, a?.exchangeRate),
          amountTaxExchange: calculateExchange(amountTax, a?.calculation, a?.exchangeRate),
          amountNoTaxExchange: calculateExchange(amountNoTax, a?.calculation, a?.exchangeRate),
          totalAmountTaxExchange: calculateExchange(totalAmount, a?.calculation, a?.exchangeRate),
          id: null
        })
      })
      setTableDetail((old: any) => [...old, ...data])
      
      const referenceData = [...tableDetail, ...data]?.reduce((acc: any[], curr: IFDataPurchaseDiscountProduct) => {
        if (!acc.find((item: any) => item.purchaseOrderId === curr.purchaseOrderId)) {
          acc.push(curr)
        }
        return acc
      }, [])

      setValue('referenceData', referenceData)
      setValue('purchaseOrderCode', referenceData.map((x: any) => x.purchaseOrderCode).join(', '))

      const listPurchaseProductIdDetail = getValues('listPurchaseProductId') !== '' ? `${getValues('listPurchaseProductId')};` : ''
      const listPurchaseProductId = `${listPurchaseProductIdDetail}${data.map((x: any) => `id!=${x.purchaseProductId}`).join(';')}`
      setValue('listPurchaseProductId', listPurchaseProductId)
      handleSidebar()
    }
  }

  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color="primary" type="submit" className="me-1" onClick={handleSubmit}>
          {t('Confirm')}
        </Button>
        <Button color="secondary" outline className="me-1" onClick={handleSidebar}>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const selectedTemplate = () => {
    return (
      <div className='bar__action-right d-flex'>
        <div >
          <span className="text-nowrap m-60 mx-1">
            {t('Selected')} {dataSelected.length}
          </span>
        </div>
      </div>
    )
  }

  const toolbarTemplate: any = [
    {
      template: dataSelected.length > 0 && selectedTemplate,
      align: 'right'
    }
  ]

  return (
    <Sidebar
      open={openModal.sidebarOrder}
      toggleSidebar={handleSidebar}
      // keyboard={true}
      width={1000}>
      <ModalHeader typeModal={typeModal.modal?.value} handleModal={handleSidebar} title='purchaseOrderDetail' style={{ backgroundColor: '#f8f8f8 !important' }} />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMin={windowSize.innerHeight - 120}
        autoHeightMax={windowSize.innerHeight - 120}
        className='customizer-content'
      >
        <ModalBody>
          <Row className="gy-1 mb-1">
            <Col md={12} xs={12}>
              <AsyncSelectBox
                defaultOptions={optionVendor}
                control={control}
                name="vendorId"
                required={true}
                placeholder={t("Select")}
                loadOptions={(a: any, b: any) => loadOptionsVendor(a, b)}
                label={t("Vendor")}
                inLine={false}
                
                callback={(e: any) => {
                  setCurrentPage(1)
                  handleCallbackVendor(e)
                  if (!e) {
                    if (getValues('purchaseOrderCode') !== '') {
                      setTableDetail([])
                    }
                    setValue('purchaseOrderCode', '')
                  }
                }}
                labelSize="label-small"
                isClearable={false}
              />
            </Col>
            <Col xs={12} md={6}>
              <SelectBox
                control={control}
                name='currencyId'
                label={t('Currency')}
                required={true}
                disabled={createInPO}
                inLine={false}
                labelSize={'label-medium'}
                classes='w-100'
                options={optionCurrency}
                placeholder={t('')}
                callback={(e: any) => {
                  setValue('currencyName', e?.label)
                  setValue('currencyCode', e?.key)
                  if (e.key === 'VND') {
                    setValue('exchangeRate', 1)
                    setValue('calculation', '*')
                  } else {
                    if (getExchangeRate) {
                      getExchangeRate(e.key)
                    }
                  }
                }}
              />
            </Col>
            <Col lg={6} md={6} xs={12}>
              <div className='form-group label-small'>
                <div className='form-input-content'>
                  <DateRangePickerInput
                    control={control}
                    name='dateRange'
                    label={t('Time')}
                    inLine={false}
                  />
                </div>

              </div>
            </Col>
          </Row>
          <div className='table-edit'>
            <GridTableTemplate
              resource="tablePurchaseOrderDetailPD"
              idTable="tablePurchaseOrderDetailPD"
              height={windowSize.innerHeight - 420}
              dataTable={data}
              columns={headerPurchaseProductColumns}
              allowFilter={false}
              allowSort={false}
              allowPaging={true}
              allowResizing={true}
              showPagination={true}
              showToolbar={true}
              showColumnChooser={false}
              setCurrentPage={setCurrentPage}
              pageSize={rowsPerPage}
              setPageSize={setRowsPerPage}
              totalItem={totalItem}
              dataSelected={dataSelected}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              rowSelected={rowSelected}
              toolbarTemplate={toolbarTemplate}
              typeSelect='Multiple'
            />
          </div>

        </ModalBody>
      </Scrollbars>
      <div
        className="d-flex justify-content-end p-1 align-align-items-center"
        style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}
      >
        {renderFooterButtons()}
      </div>
    </Sidebar>
  )
}

export default SidebarOrder
