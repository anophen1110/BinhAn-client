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
import { calculateExchange, isObjEmpty } from '@src/utility/Utils'
import DateRangePickerInput from '@components/daterangepicker'
import { IRowSelected } from '@src/domain/models/ITableGrid'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import Sidebar from '@components/sidebar'
import { IFDataReturnOrderProduct } from '@src/domain/models/IReturnOrderProduct'
import { IContext, ReturnContext } from '../useContext'
import { convertDateTimeRange } from '@src/utility/Common'
import { isSameProperty } from '@src/utility/hooks/isSameProperty'
import Swal from 'sweetalert2'
import withReactContent from "sweetalert2-react-content"
import { useObject } from '@src/views/object/hook'
const MySwal = withReactContent(Swal)

const SidebarOrder = (props: any) => {
  const {optionCurrency} = useContext<IContext>(ReturnContext)
  const { getObjectPagingApi } = useObject()

  const { t } = useTranslation()
  const {
    control,
    watch,
    openModal,
    typeModal,
    handleModal,
    getValues,
    setValue,
    windowSize,
    optionVendor,
    optionWarehouse,
    loadOptionsVendor,
    handleCallbackVendor,
    tableDetail,
    setTableDetail,
    createROFromPO,
    getExchangeRate
  } = props

  const { postPurchaseProductPagingApi } = usePurchaseOrder()

  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalItem, setTotalItem] = useState<number>(0)
  const [rowsPerPage, setRowsPerPage] = useState(20)
  const [data, setData] = useState([])
  const [dataSelected, setDataSelected] = useState<any[]>([])

  const handleSidebar = () => {
    handleModal('sidebarOrder')
    setCurrentPage(1)
    setDataSelected([])
  }

  useEffect(() => {
    if (getValues('vendorId') && isObjEmpty(createROFromPO)) {

      const rs = getValues('listPurchaseProductId') !== '' ? `${getValues('listPurchaseProductId')};and` : ''
      postPurchaseProductPagingApi({
        Filter: rs,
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
  }, [searchTerm, rowsPerPage, currentPage, watch('dateRange'), watch('vendorId'), watch('currencyId'), watch('warehouseId'), watch('listPurchaseProductId')])
  
  const rowSelected = (args: IRowSelected): void => {

    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected)
    }

    if (!args.selected && !args.rightClick) {
    }
  }

  // if (!isSameProperty(dataSelected, 'purchaseOrderId')) {
  //   return notificationError(t('The products must be in the same order'))
  // } else if (!isSameProperty(dataSelected, 'warehouseCode')) {
  //   return notificationError(t('The warehouse is not consistent'))
  // }  
  const submitData = () => {
    if (isNullOrUndefined(getValues('warehouseCode')) || getValues('warehouseCode') === '') {
      const warehouse = dataSelected.find((a: any) => !isNullOrUndefined(a.warehouseCode))
      if (!isObjEmpty(warehouse)) {
        setValue('warehouseId', warehouse.warehouseId ?? undefined)
        setValue('warehouseCode', warehouse.warehouseCode)
        setValue('warehouseName', warehouse.warehouseName)
      }
    }
    setValue('currencyCode', dataSelected[0].currencyCode)
    setValue("currencyId", dataSelected[0].currencyId)
    setValue('currencyName', dataSelected[0].currencyName)
    if (dataSelected[0].currencyCode === 'VND') {
      setValue('exchangeRate', 1)
      setValue('calculation', '*')
    } else {
      getExchangeRate(dataSelected[0].currencyCode)
    }
    const data = dataSelected?.map((a: any) => {
      const unitPriceReturn = a.unitPrice - ((a.discountAmount ?? 0) / (a.quantity ?? 1))
      const amountNoTax = ((a.quantity ?? 0) - (a.quantityReturned ?? 0)) * unitPriceReturn
      const amountTax = amountNoTax * a.taxRate / 100
      const totalAmount = amountNoTax + amountTax
      return ({
        ...a,
        purchaseProductId: a.id,
        currencyCode: a?.currencyCode,
        unitPrice: unitPriceReturn,
        unitPricePo: unitPriceReturn,
        quantityReturn: a.quantity - a.quantityReturned,
        unitIdPo: a.unitId,
        unitCodePo: a.unitCode,
        amountTax,
        amountNoTax,
        totalAmount,
        unitPriceExchange: calculateExchange(unitPriceReturn, a?.calculation, a?.exchangeRate),
        amountTaxExchange: calculateExchange(amountTax, a?.calculation, a?.exchangeRate),
        amountNoTaxExchange: calculateExchange(amountNoTax, a?.calculation, a?.exchangeRate),
        totalAmountTaxExchange: calculateExchange(totalAmount, a?.calculation, a?.exchangeRate),
        id: null
      })
    })
    setTableDetail((old: any) => [...old, ...data])

    const referenceData = [...tableDetail, ...data]?.reduce((acc: any[], curr: IFDataReturnOrderProduct) => {
      if (!acc.find((item: any) => item.purchaseOrderId === curr.purchaseOrderId)) {
        acc.push(curr)
      }
      return acc
    }, [])

    setValue('referenceData', referenceData)
    setValue('orderCode', referenceData.map((x: any) => x.purchaseOrderCode).join(', '))

    const listPurchaseProductIdDetail = getValues('listPurchaseProductId') !== '' ? `${getValues('listPurchaseProductId')};` : ''
    const listPurchaseProductId = `${listPurchaseProductIdDetail}${data.map((x: any) => `id!=${x.purchaseProductId}`).join(';')}`
    setValue('listPurchaseProductId', listPurchaseProductId)
    handleSidebar()
  }
  const handleSubmit = () => {
    if (dataSelected.length > 0) {
      if (!isSameProperty(dataSelected, 'currencyCode')) {
        return notificationError(t('The currency is out of sync'))
      }

      if (!isSameProperty(dataSelected, 'warehouseCode')) {
        MySwal.fire({
          title: t('Confirm'),
          text: `${t('The warehouse is not consistent')}. ${t('confirmContinueText')}`,
          allowOutsideClick: false,
          showCancelButton: true,
          showConfirmButton: true,
          confirmButtonText: t(`Continue`),
          cancelButtonText: t("Cancel"),
          customClass: {
            confirmButton: "btn btn-primary",
            cancelButton: "btn btn-danger ms-1"
          },
          buttonsStyling: false
        }).then(async (result) => {
          if (result.value) {
            submitData()
          } else if (result.dismiss === MySwal.DismissReason.cancel) {

          }
        })
      } else {
        submitData()
      }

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
      >
        <ModalBody>
          <Row className="gy-50 mt-0">
            <Col lg={6} md={6} xs={12}>
              <AsyncSelectBox
                defaultOptions={optionVendor}
                control={control}
                name="vendorId"
                required={true}
                placeholder={t("Select")}
                loadOptions={(a: any, b: any) => loadOptionsVendor(a, b, getObjectPagingApi, t)}
                label={t("Vendor")}
                inLine={false}
                
                callback={(e: any) => {
                  setCurrentPage(1)
                  handleCallbackVendor(e)
                  if (!e) {
                    if (getValues('orderCode') !== '') {
                      setTableDetail([])
                    }
                    setValue('orderCode', '')
                  }
                }}
                labelSize="label-small"
                isClearable={false}
              />
            </Col>
            <Col lg={6} md={6} xs={12}>
              <SelectBox
                options={optionCurrency}
                control={control}
                name="currencyId"
                required={true}
                inLine={false}
                label={t("Currency")}
                placeholder={t("Select")}
                labelSize="label-small"
                callback={(e: any) => {
                  setValue('currencyName', e?.label)
                  setValue('currencyCode', e?.key)
                  if (e.key === 'VND') {
                    setValue('exchangeRate', 1)
                    setValue('calculation', '*')
                  } else {
                    getExchangeRate(e.key)
                  }
                }}
              />
            </Col>
            <Col lg={6} md={6} xs={12}>
              <SelectBox
                control={control}
                name='warehouseCode'
                label={t('warehouse')}
                required={false}
                labelSize='label-small'
                inLine={false}
                // errors={errors.warehouseCode}
                disabled={false}
                options={optionWarehouse}
                placeholder={t('selectWarehouse')}
                callback={(val: any) => {
                  setValue('warehouseId', val?.id)
                  setValue('warehouseName', val?.name)
                }}
                isClearable={false}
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
          <div className='mt-1 table-edit'>
            <GridTableTemplate
              resource="tablePurchaseProductOrderRO"
              idTable="tablePurchaseProductOrderRO"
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