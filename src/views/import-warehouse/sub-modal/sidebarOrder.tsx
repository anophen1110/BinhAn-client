// ** Third Party Components
// import { X } from 'becoxy-icons'
import { Scrollbars } from 'react-custom-scrollbars-2'
import ModalHeader from "@components/modal-header"
import GridTableTemplate from "@components/grid-table-template-2"
import { Button, ModalBody, Row, Col, Label } from 'reactstrap'
import { useTranslation } from 'react-i18next'
import { Fragment, useEffect, useState } from 'react'
import { headerPurchaseProductColumns } from '../columns'
import { AsyncSelectBox, SelectBox } from '@components/select'
import { notificationError } from '@components/notifications'
import { usePurchaseOrder } from '@src/views/purchase-order/hooks'
import { isObjEmpty } from '@src/utility/Utils'
import DateRangePickerInput from '@components/daterangepicker'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { IRowSelected } from '@src/domain/models/ITableGrid'
import Sidebar from '@components/sidebar'
import { convertDateTimeRange, convertDateTimeRangeToString, renderFilter } from '@src/utility/Common'
import { funcGetInventoryDetailByListId } from '@src/views/purchase-order/function/modal'
import { IImportWarehouseDetail } from '@src/domain/models/IImportWarehouse'
import AsyncSelect from "react-select/async"
import Swal from 'sweetalert2'
import withReactContent from "sweetalert2-react-content"
import { sumValue } from '@src/utility/hooks/sumValue'
import { isSameProperty } from '@src/utility/hooks/isSameProperty'
import { loadOptionsVendor } from '@src/views/shared-modal/function/loadOption'
const MySwal = withReactContent(Swal)

const SidebarOrder = (props: any) => {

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
    // loadOptionsVendor,
    handleCallbackVendor,
    tableDetail,
    setTableDetail,
    orderFromPOrder
  } = props

  const { getPurchaseOrderPagingApi, postPurchaseProductPagingApi } = usePurchaseOrder()

  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalItem, setTotalItem] = useState<number>(0)
  const [rowsPerPage, setRowsPerPage] = useState(20)
  const [data, setData] = useState([])
  const [dataSelected, setDataSelected] = useState<any[]>([])
  const [optionOrder, setOptionOrder] = useState<any[]>([])
  const [orderId, setOrderId] = useState<any>(null)

  const handleSidebar = () => {
    handleModal('sidebarOrder')
    setCurrentPage(1)
    setDataSelected([])
  }

  const getPurchaseOrders = () => {
    if (getValues('vendorId')) {
      const listDateRange: any[] = []
      const querySelect: any[] = []
      const listKeyAnd: any[] = ['vendorId', 'status', 'receiptStatus']

      querySelect.unshift({ key: 'vendorId', value: getValues('vendorId'), ope: '==', predicate: ';' })
      querySelect.unshift({ key: 'status', value: 2, ope: '==', predicate: ';' })
      querySelect.unshift({ key: 'receiptStatus', value: 2, ope: '!=', predicate: ';' })
      if (!isNullOrUndefined(getValues('dateRange'))) {
        querySelect.unshift({ key: 'purchaseDate', value: convertDateTimeRangeToString(getValues('dateRange')[0], '>='), ope: '>=', predicate: ';' })
        querySelect.unshift({ key: 'purchaseDate', value: convertDateTimeRangeToString(getValues('dateRange')[1], '<='), ope: '<=', predicate: ';' })
      }

      const str = renderFilter([], querySelect, listKeyAnd, listDateRange)

      getPurchaseOrderPagingApi({
        Filter: str,
        Order: 'purchaseDate;desc',
        PageNumber: 1,
        PageSize: 100,
        Keyword: '',
        IsCombobox: true
      })
        .unwrap()
        .then((rs: any) => {
          setTimeout(() => {
            const data = rs.items?.map((x: any) => ({ ...x, value: x.id, label: x.code, key: x.code }))
            setOptionOrder(data)
          }, 100)
        })
        .catch(() => notificationError(t('getDataError')))
    } else {
      setOptionOrder([])
    }
  }

  let timeOut: any
  const loadOptionsOrder = (a: any, callback: any) => {
    if (getValues('vendorId')) {
      clearTimeout(timeOut)
      timeOut = setTimeout(() => {
        const listDateRange: any[] = []
        const querySelect: any[] = []
        const listKeyAnd: any[] = ['vendorId', 'status', 'receiptStatus', 'purchaseDate']

        querySelect.unshift({ key: 'vendorId', value: getValues('vendorId'), ope: '==', predicate: ';' })
        querySelect.unshift({ key: 'status', value: 2, ope: '==', predicate: ';' })
        querySelect.unshift({ key: 'receiptStatus', value: 2, ope: '!=', predicate: ';' })
        if (!isNullOrUndefined(getValues('dateRange'))) {
          querySelect.unshift({ key: 'purchaseDate', value: convertDateTimeRangeToString(getValues('dateRange')[0], '>='), ope: '>=', predicate: ';' })
          querySelect.unshift({ key: 'purchaseDate', value: convertDateTimeRangeToString(getValues('dateRange')[1], '<='), ope: '<=', predicate: ';' })
        }

        const str = renderFilter([], querySelect, listKeyAnd, listDateRange)
      
        getPurchaseOrderPagingApi({
          Filter: str,
          Order: 'purchaseDate;desc',
          PageNumber: 1,
          PageSize: 100,
          Keyword: a,
          IsCombobox: true
        })
          .unwrap()
          .then((rs: any) => {
            const data = rs.items?.map((x: any) => ({ ...x, value: x.id, label: x.code, key: x.code }))
            callback(data)
          })
          .catch(() => notificationError(t('getDataError')))
      }, 500)
    }
  }

  useEffect(() => {
    if (isObjEmpty(orderFromPOrder)) {
      getPurchaseOrders()
    }
  }, [watch('vendorId'), watch('dateRange')])

  useEffect(() => {
    if (getValues('vendorId') && isObjEmpty(orderFromPOrder)) {
      const listDateRange: any[] = []
      const querySelect: any[] = []
      const listKeyAnd: any[] = []

      if (!isNullOrUndefined(orderId)) {
        querySelect.unshift({ key: 'purchaseOrderId', value: orderId, ope: '==', predicate: ';' })
      }

      const str = renderFilter([], querySelect, listKeyAnd, listDateRange)
      const rs = getValues('listPurchaseProductId') !== '' && str !== '' ? `${getValues('listPurchaseProductId')};${str}` : getValues('listPurchaseProductId') || str
      postPurchaseProductPagingApi({
        Filter: rs,
        Order: '',
        PageNumber: currentPage,
        PageSize: rowsPerPage,
        Keyword: searchTerm,
        Status: 2,
        VendorId: getValues('vendorId'),
        WarehouseId: getValues('warehouseId') ?? undefined,
        StartDate: getValues('dateRange') ? convertDateTimeRange(getValues('dateRange')[0], '>=') : undefined,
        EndDate: getValues('dateRange') ? convertDateTimeRange(getValues('dateRange')[1], '<=') : undefined,
        IsImported: false
      })
        .unwrap()
        .then((rs: any) => {
          setTimeout(() => {
            setData(rs.items)
            setTotalItem(rs.totalCount)
          }, 200)
        })
        .catch(() => notificationError(t('getDataError')))
    } else {
      setData([])
      setTotalItem(0)
    }
  }, [searchTerm, rowsPerPage, currentPage, orderId, watch('dateRange'), watch('vendorId'), watch('warehouseId'), watch('listPurchaseProductId')])

  const rowSelected = (args: IRowSelected): void => {

    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected)
    }

    if (!args.selected && !args.rightClick) {

    }
  }

  const submitData = () => {
    if (isNullOrUndefined(getValues('warehouseCode')) || getValues('warehouseCode') === '') {
      const warehouse = dataSelected.find((a: any) => !isNullOrUndefined(a.warehouseCode))
      if (!isObjEmpty(warehouse)) {
        setValue('warehouseId', warehouse?.warehouseId ?? undefined)
        setValue('warehouseCode', warehouse?.warehouseCode)
        setValue('warehouseName', warehouse?.warehouseName)
      }
    }
    setTableDetail(tableDetail.filter((x: any) => !isNullOrUndefined(x.purchaseProductId)))

    const data = dataSelected?.map((a: any) => ({
      ...a,
      purchaseProductId: a.id,
      quantityOrder: a.quantity,
      quantityRequest: a.quantity - a.quantityImported,
      quantityImportRequest: a.quantityImported,
      quantityImportRequestPP: a.quantityImported,
      quantityImported: 0,
      expectedDate: null,
      id: null
    }))

    if (data.length > 0) {
      const listId = data?.map((a: any) => a.productId)
      const renderAsync = async () => {
        const inventory = await funcGetInventoryDetailByListId(listId)
        const newData = data?.map((a: any) => {
          const stock = inventory?.filter((b: any) => a.productId === b.productId)
          return ({
            ...a,
            stockQuantity: sumValue(stock, 'stockQuantity', 0)
          })
        })
        setTableDetail((old: any) => [...old, ...newData])
      }
      renderAsync()
    }

    //Lọc những phần tử đã có trong chi tiết
    const listPurchaseProductIdDetail = getValues('listPurchaseProductId') !== '' ? `${getValues('listPurchaseProductId')};` : ''
    const listPurchaseProductId = `${listPurchaseProductIdDetail}${data.map((x: any) => `id!=${x.purchaseProductId}`).join(';')}`
    setValue('listPurchaseProductId', listPurchaseProductId)

    //Chọn sản phẩm trong nhiều đơn
    // Tham chiếu (không lặp lại)
    const referenceData = [...tableDetail, ...data]?.reduce((acc: any[], curr: IImportWarehouseDetail) => {
      if (!acc.find((item: any) => item.purchaseOrderId === curr.purchaseOrderId)) {
        acc.push(curr)
      }
      return acc
    }, [])
    setValue('referenceData', referenceData)
    setValue('orderCode', referenceData.map((x: any) => x.purchaseOrderCode).join(', '))

    //Chọn sản phẩm chỉ trong một đơn
    // setValue('referenceData', [{purchaseOrderId: dataSelected[0].purchaseOrderId, purchaseOrderCode: dataSelected[0].purchaseOrderCode}])
    // setValue('orderCode', dataSelected[0].purchaseOrderCode)
    handleSidebar()
  }

  const handleSubmit = () => {
    if (dataSelected.length > 0) {
      // if (!isSameProperty(dataSelected, 'purchaseOrderId')) {
      //   return notificationError(t('The products must be in the same order'))
      // } else 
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
        className='customizer-content'
      >
        <ModalBody>
          <Row className="gy-1 mt-0">
            <Col lg={6} md={6} xs={12}>
              <AsyncSelectBox
                defaultOptions={optionVendor}
                control={control}
                name="vendorId"
                required={true}
                placeholder={t("selectVendor")}
                loadOptions={(a: any, b: any) => loadOptionsVendor(a, b)}
                label={t("Vendor")}
                inLine={false}
                callback={(e: any) => {
                  handleCallbackVendor(e)
                  setOrderId(null)
                  setCurrentPage(1)
                  if (!e) {
                    if (getValues('orderCode') !== '') {
                      setTableDetail([])
                    }
                    setValue('orderCode', '')
                  }
                }}
                labelSize="label-small"
                 
                isClearable={true}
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
            <Col lg={6} md={6} xs={12}>
              <div className='form-group  align label-small'>
                <Label className="form-label form-label">{t('Purchase order')}</Label>
                <div className='form-input-content'>
                  <AsyncSelect
                    value={(!isNullOrUndefined(orderId) && orderId !== '') ? optionOrder.find((val: any) => val.id === orderId) : null}
                    onChange={(val: any) => {
                      if (val?.value !== orderId) {
                        setOrderId((val) ? val.value : null)
                      }
                    }}
                    isClearable={true}
                    classNamePrefix="select"
                    className={`react-select`}
                    menuPosition="fixed"
                    loadOptions={loadOptionsOrder}
                    placeholder={t("selectPurchaseOrder")}
                    cacheOptions
                    defaultOptions={optionOrder}
                  // styles={{ menuPortal: base => ({ ...base, zIndex: themeConfig.selectZIndex }) }}
                  />
                </div>
              </div>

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
                isClearable={true}
              />
            </Col>
          </Row>
          <div className='mt-1 table-edit'>
            <GridTableTemplate
              resource="tablePurchaseProductOrderIW"
              idTable="tablePurchaseProductOrderIW"
              height={windowSize.innerHeight - 430}
              dataTable={data}
              columns={headerPurchaseProductColumns}
              allowFilter={false}
              allowSort={false}
              allowPaging={true}
              allowResizing={true}
              showPagination={true}
              setCurrentPage={setCurrentPage}
              pageSize={rowsPerPage}
              setPageSize={setRowsPerPage}
              totalItem={totalItem}
              dataSelected={dataSelected}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              showToolbar={true}
              showColumnChooser={false}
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
