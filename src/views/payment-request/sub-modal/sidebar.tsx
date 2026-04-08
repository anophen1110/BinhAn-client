import GridTableTemplate from "@components/grid-table-template-2"
import ModalHeader from "@components/modal-header"
import Sidebar from "@components/sidebar"
import { IRowSelected } from "@src/domain/models/ITableGrid"
import { Fragment, useEffect, useState } from "react"
import Scrollbars from "react-custom-scrollbars-2"
import { useTranslation } from "react-i18next"
import { Button, Col, ModalBody, Row } from "reactstrap"
import { paymentRequestPurchaseSideBar, paymentRequestTaxSideBar } from "../columns"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { notificationError } from "@components/notifications"
import { usePurchaseOrder } from "@src/views/purchase-order/hooks"
import SelectTableBox from "@components/select/select-table"
import { columnsSelectTable_Code_Name } from "@src/utility/selectTable"
import { loadOptionsVendor } from "@src/views/shared-modal/function/loadOption"
import { useObject } from "@src/views/object/hook"
import { generateUUID } from "react-table-edit"
import { SelectBox } from "@components/select"
import { useExchangeRate } from "@src/views/catalog/exchange-rate/hooks"
import { connectString } from "@src/utility/context/map-object"
import { userSubject } from "@src/configs/acl/ability"
import DateRangePickerInput from "@components/daterangepicker"
import { RESOURCECODE } from "@src/domain/constants"
import { removeDuplicateArray } from "@src/utility/hooks/removeDuplicateArray"
import moment from "moment"
import { getCurrentOrganizationId } from "@src/utility/Utils"

const SidebarComponent = (props: any) => {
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
    setOptionBank,
    setOptionAccountNumber
  } = props

  const { getListPurchaseOrderApi } = usePurchaseOrder()
  const { getObjectByIdApi } = useObject()

  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalItem, setTotalItem] = useState<number>(0)
  const [rowsPerPage, setRowsPerPage] = useState(20)
  const [data, setData] = useState([])
  const [dataSelected, setDataSelected] = useState<any[]>([])
  const [optionVendor, setOptionVendor] = useState<any[]>([])
  const [defaultBank, setDefaultBank] = useState<any>({})
  const [optionCurrency, setOptionCurrency] = useState<any[]>([])
  const { getListExchangeRateApi } = useExchangeRate()


  const handleSidebar = () => {
    handleModal('sidebar')
    setCurrentPage(1)
    setDataSelected([])
  }

  const getData = () => {
    getListPurchaseOrderApi({
      TypeScreen: 'PaymentRequestPurchase',
      OrganizationId: getCurrentOrganizationId()
    }).unwrap()
      .then((rs: any) => {
        const seenIds: string[] = []
        const result: any[] = []
        for (const item of rs) {
          const id = item.vendorId
          if (id && !seenIds.includes(id)) {
            seenIds.push(id)
            result.push({
              value: id,
              key: item.vendorCode,
              label: item.vendorName,
              id,
              code: item.vendorCode,
              name: item.vendorName
            })
          }
        }
        setOptionVendor(result)
      })
      .catch(() => notificationError(t('getDataError')))
  }


  useEffect(() => {
    // if (isObjEmpty(orderFromPOrder)) {
    //tiền tệ
    getListExchangeRate('VND')
    getData()
    // }
  }, [watch('dateRange')])

  const getListExchangeRate = (currency: string) => {
    getListExchangeRateApi({
      $status: 1,
      $currencyTo: currency
    }).unwrap()
      .then((rs: any) => {
        const newrs = rs?.map((a: any) => ({ ...a, value: a.fromCurrency, key: a.fromCurrency, label: a.fromCurrency, code: a.fromCurrency, name: a.fromCurrencyName }))
        setOptionCurrency(newrs ?? [])
      })
  }
  let timeout: any
  const dateFilter = watch('dateFilter')
  const vendorId = watch('vendorId')
  useEffect(() => {
    timeout = setTimeout(() => {
      const purchaseForm = getValues('purchaseForm')
      const objectDeclareTax = getValues('objectDeclareTax')
      const currencyCode = getValues('currencyCode')
      const startDate = dateFilter?.[0]
      const endDate = dateFilter?.[1]
      const type = getValues('type')
      if (!isNullOrUndefined(vendorId) && !isNullOrUndefined(purchaseForm)) {
        getListPurchaseOrderApi({
          VendorId: vendorId,
          OrganizationId: getCurrentOrganizationId(),
          TypeScreen: 'PaymentRequestPurchase',
          PageSize: rowsPerPage,
          Keyword: searchTerm,
          TypeCheck: type,
          ObjectDeclareTax: objectDeclareTax ?? '',
          Currency: currencyCode ?? '',
          StartDate: startDate ? moment(startDate).startOf('day').toDate() : undefined,
          EndDate: endDate ? moment(endDate).endOf('day').toDate() : undefined
        })
          .unwrap()
          .then((rs: any) => {
            setTimeout(() => {
              setData(rs || [])
              setTotalItem(rs.length || 0)
            }, 200)
          })
          .catch(() => notificationError(t('getDataError')))

        getObjectByIdApi(vendorId)
          .unwrap()
          .then((rs: any) => {
            const defaultBank = rs.listBank?.find((x: any) => x.default === true)
            setDefaultBank(defaultBank)
            setOptionAccountNumber(rs.listBank?.filter((x: any) => x.status === 1).map((e: any) => ({ ...e, value: e.accountNumber, label: `${e.accountNumber}`, key: e.accountNumber })))
            setOptionBank(rs.listBank?.filter((x: any) => x.status === 1).map((e: any) => ({ ...e, value: e.id, label: `${e.name}`, key: e.bankCode, accountNumber: e.accountNumber })))
          }).catch(() => notificationError(t('getDataError')))
      }
    }, 200)
    return () => {
      clearTimeout(timeout)
    }
  }, [searchTerm, rowsPerPage, currentPage, vendorId, watch('purchaseForm'), watch('currencyCode'), watch('objectDeclareTax'), watch('purchaseOrderCode'), dateFilter])


  const rowSelected = (args: IRowSelected): void => {
    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected)
    }

    if (!args.selected && !args.rightClick) {
      setDataSelected([])
    }
  }

  const handleSubmit = () => {
    if (watch('vendorId') === undefined || watch('vendorId') === null) {
      notificationError(connectString(t, ['Shipping unit', 'isRequired']))
    }
    if (dataSelected.length > 0) {
      const updatedData = dataSelected.map(item => ({
        ...item,
        rowId: generateUUID(),
        purchaseOrderId: item.id,
        purchaseOrderCode: item.code,
        billNumber: item.billOfLadingNumber,
        textField4: item.customsDeclarationNumber,
        declarationDate: item.date,
        vendorBankId: defaultBank?.id ?? undefined,
        vendorBankName: defaultBank?.name ?? undefined,
        vendorBankNumber: defaultBank?.accountNumber ?? undefined,
        vendorBankOwner: defaultBank?.accountName ?? undefined,
        amount: item.amountCost,
        requestAmount: item.amountCost,
        textField1: item.costName,
        amountPayment: item.amountCost,
        requestType: 1,
        decimalField2: item.amount,
        textField5: item.tax,
        decimalField3: item.taxRate
      }))
      const listRef = updatedData.map((x: any) => ({ refId: x?.purchaseOrderId, refCode: x?.purchaseOrderCode, refResourceCode: RESOURCECODE.PO }))
      setValue('refDocument', removeDuplicateArray(listRef))

      const total = updatedData.reduce((sum, item) => sum + item.amountCost, 0)
      setValue('totalAmountRequest', total)
      setValue('advanceRequestDetails', updatedData)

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
        <div>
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
      open={openModal.sidebar}
      toggleSidebar={handleSidebar}
      width={1000}>
      <ModalHeader typeModal={typeModal} handleModal={handleSidebar} title='purchaseOrderDetail' style={{ backgroundColor: '#f8f8f8 !important' }} stageId={`${userSubject.PaymentRequest}_${"Sidebar"}`} />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMin={windowSize.innerHeight - 120}
        autoHeightMax={windowSize.innerHeight - 120}
        className='customizer-content'
      >
        <ModalBody>
          <div className='modal-body flex-grow-1 pb-sm-0 pb-3'>
            <Row className='gy-50'>
              <Col lg={12} md={12} xs={12}>
                <SelectTableBox
                  control={control}
                  name='vendorId'
                  label={t('Shipping unit')}
                  columns={columnsSelectTable_Code_Name}
                  required={true}
                  labelSize='label-medium'
                  options={optionVendor}
                  showFooter
                  loadOptions={(a: any, b: any) => loadOptionsVendor(a, b)}
                  placeholder={t('')}
                  isClearable={false}
                  callback={(val: any) => {
                    setValue('vendorCode', val?.key)
                    setValue('vendorName', val?.label)
                  }}
                  nameView='vendorName'
                  userSubject={userSubject.Vendor}
                // isMulti
                />
              </Col>
              <Col lg={6} md={6} xs={12}>
                <DateRangePickerInput
                  control={control}
                  name='dateFilter'
                  label={t('Time')}
                  labelSize='label-medium'
                />
              </Col>
              <Col lg={6} md={6} xs={12}>
                <SelectBox
                  control={control}
                  name='currencyCode'
                  label={t('Currency')}
                  options={optionCurrency}
                  labelSize='label-medium'
                  isClearable={false}
                  required={false}
                />
              </Col>
            </Row>
          </div>


          <div className='mt-1 table-edit'>
            <GridTableTemplate
              resource="tablePurchaseProductOrderIW"
              idTable="tablePurchaseProductOrderIW"
              height={windowSize.innerHeight - 430}
              dataTable={data}
              columns={watch('type') === 3 ? paymentRequestTaxSideBar : paymentRequestPurchaseSideBar}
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

export default SidebarComponent