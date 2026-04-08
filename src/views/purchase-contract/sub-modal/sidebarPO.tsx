import classnames from 'classnames'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { Button, Col, Row } from 'reactstrap'
import { useTranslation } from 'react-i18next'
import { IContext, PurchaseContractContext } from '../useContext'
import { Dispatch, Fragment, SetStateAction, useContext, useEffect, useState } from 'react'
import { SelectBox } from '@components/select'
import ModalHeader from '@components/modal-header'
import DateRangePickerInput from '@components/daterangepicker'
import GridTableTemplate from '@components/grid-table-template'
import { columnSBPO } from '../columns'
import { isNullOrUndefined, isStringNullOrEmpty } from '@src/utility/hooks/isNullOrUndefined'
import { convertDateTimeRangeToString, renderFilter } from '@src/utility/Common'
import { usePurchaseOrder } from '@src/views/purchase-order/hooks'
import { IFDataPurchaseContractDetail } from '@src/domain/models/IPurchaseContractDetail'
import { removeDuplicateArray } from '@src/utility/hooks/removeDuplicateArray'
import { notificationError } from '@components/notifications'
import { loadOptionsVendor } from '@src/views/shared-modal/function/loadOption'
import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { funcGetInventoryDetailByListId } from '@src/views/purchase-order/function/modal'
import { sumValue } from '@src/utility/hooks/sumValue'
import SelectTableBox from '@components/select/select-table'
import { columnsSelectTable_Code_Name } from '@src/utility/selectTable'
import { connectString } from '@src/utility/context/map-object'
import { generateUUID } from 'react-table-edit'
import { RESOURCECODE } from '@src/domain/constants'
import { userSubject } from '@src/configs/acl/ability'
interface Prop {
  control:any,
  setValue:any,
  watch:any,
  getValues:any,
  dataRefe: any[]
  setDataRefe: Dispatch<SetStateAction<any[]>>
  setDataDetail: Dispatch<SetStateAction<IFDataPurchaseContractDetail[]>>
  optionVendor: any[]
  optionCurrency: any[],
  optionTaxDeclare: any[],
  optionHinhThucMua: any[],
  valueCalculation:any
}

const SidebarPO = (props: Prop) => {
  // ** Props
  const {
    control,
    setValue,
    watch,
    getValues,
    setDataRefe,
    setDataDetail,
    optionVendor,
    optionCurrency,
    // optionTaxDeclare,
    optionHinhThucMua,
    valueCalculation
  } = props

  const { t } = useTranslation()
  const { handleModalHD, openModalHD, windowSize } = useContext<IContext>(PurchaseContractContext)
  const defaultValue: IFDataPurchaseContractDetail = {
    productId: '',
    productCode: '',
    productName: '',
    productCodeNcc: '',
    productNameNcc: '',
    note: "",
    unitRate: 0,
    productUnitRate: 0,
    orderMinimumQuantity: 0,
    orderMaximumQuantity: 0,
    orderMinimumQuantityExchange: 0,
    orderMaximumQuantityExchange: 0,
    contractQuantity: 0,
    mass: 0,
    subQuantity: 0,
    quantity: 0,
    unitPrice: 0,
    unitPriceQd: 0,
    stockQuantity: 0,
    amount: 0,
    amountQd: 0,
    contractDiscountAmountDistribution: 0,
    discountAmountDistribution: 0,
    discountAmountDistributionQd: 0,
    discountPercent: 0,
    discountAmount: 0,
    discountAmountQd: 0,
    totalDiscountAmount: 0,
    totalDiscountAmountQd: 0,
    amountNoTax: 0,
    amountNoTaxQd: 0,
    amountTax: 0,
    amountTaxQd: 0,
    totalAmount: 0,
    totalAmountQd: 0,
    taxRate: 0,
    displayOrder:0,
    allocationRate:0,
    quantityRemaining:0,
    status:0,
    isDiscount: false,
    fieldId: generateUUID()
  }
  const { getPurchaseOrderPagingApi, getPurchaseOrderByIdApi } = usePurchaseOrder()
  
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)
  const [totalItem, setTotalItem] = useState<number>(0)
  const [dataIndex, setDataIndex] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [dataSelected, setDataSelected] = useState<any[]>([])
  const handleCancel = () => {
    handleModalHD('sidebarPO')
  }
  const CheckDuplicates = (data: any, selectedColumns: any) => {
    let rowCounts:any = {}
    let status:any = false
    data.forEach((row:any, index:any) => {
      const key = JSON.stringify(selectedColumns.map((col:any) => row[col])) // Chỉ lấy các cột được chọn để kiểm tra trùng lặp
      if (key !== rowCounts && index > 0) {
        status = true
      } else {
        rowCounts = key
      }
    })
    return status
  }

  const onConfirm = () => {
    if (dataSelected.length > 0) {
      if (!watch('vendorId')) {
        notificationError(connectString(t, ['Vendor', 'isRequired']))
        return
      }
      if (!watch('currencyCode')) {
        notificationError(connectString(t, ['Currency', 'isRequired']))
        return
      }
      if (dataSelected.length > 1) {
        const duplicates = CheckDuplicates(dataSelected, ["purchaseForm"])
        if (duplicates === true) {
          notificationError(t('Request to select the same form of purchase'))
          return
        }
      } 
      const orderIds: any[] = dataSelected.map((a: any) => a.id)
      if (removeDuplicateArray(dataSelected.map((a: any) => a?.currencyCode)).length > 1) {
        notificationError(t('requiredSameCurrency'))
        return
      }
      getPurchaseOrderByIdApi(orderIds.toString())
        .unwrap()
        .then((result: any) => {
          if (result) {
            const rs = orderIds.length === 1 ? [result] : result
            setTimeout(() => {
              const listOrder = rs.map((a: any) => ({ id: a.id, code: a.code }))
              const listCurrency = rs.map((a: any) => a?.currencyCode).filter((a: any) => !isNullOrUndefined(a))
              const listPurchaseEmployee = rs.map((a: any) => a.purchaseEmployeeId).filter((a: any) => !isNullOrUndefined(a))
              const listDiscountType = rs.map((a: any) => a.discountType).filter((a: any) => !isNullOrUndefined(a))
              const listDiscountPercent = rs.map((a: any) => a.discountPercent).filter((a: any) => !isNullOrUndefined(a))
              // const listObjectDeclareTax = rs.map((a: any) => a.objectDeclareTax).filter((a: any) => !isNullOrUndefined(a))
              const listPurchaseForm = rs.map((a: any) => a.purchaseForm).filter((a: any) => !isNullOrUndefined(a))
              const listTypeAllocation = rs.map((a: any) => a.textField1).filter((a: any) => !isNullOrUndefined(a))
              if (removeDuplicateArray(listCurrency).length === 1) {
                setValue('currencyCode', rs[0].currencyCode)
                setValue('currencyId', rs[0].currencyId)
                setValue('currencyName', rs[0].currencyName)
                setValue('exchangeRate', rs[0].exchangeRate)
              }

              if (removeDuplicateArray(listPurchaseEmployee).length === 1) {
                setValue('purchaseEmployeeId', rs[0].purchaseEmployeeId)
                setValue('purchaseEmployeeName', rs[0].purchaseEmployeeName)
                setValue('purchaseEmployeeCode', rs[0].purchaseEmployeeCode)
              }
              if (removeDuplicateArray(listDiscountType).length === 1) {
                setValue('discountType', rs[0].discountType)
              } else {
                setValue('discountType', 4)
              }
              if (removeDuplicateArray(listDiscountPercent).length === 1) {
                setValue('discountPercent', rs[0].discountPercent)
              } else {
                setValue('discountPercent', 0)
              }
              // if (removeDuplicateArray(listObjectDeclareTax).length === 1) {
              //   setValue('objectDeclareTax', rs[0].objectDeclareTax)
              //   setValue('objectDeclareTaxName', rs[0].objectDeclareTaxName)
              // } else {
              //   setValue('objectDeclareTax', undefined)
              //   setValue('objectDeclareTaxName', undefined)
              // }
              if (removeDuplicateArray(listPurchaseForm).length === 1) {
                setValue('purchaseForm', rs[0].purchaseForm)
              } else {
                setValue('purchaseForm', undefined)
              }
              if (removeDuplicateArray(listTypeAllocation).length === 1) {
                setValue('textField1', rs[0].textField1)
                setValue('decimalField10', rs[0].decimalField10)
              } else {
                setValue('purchaseForm', undefined)
              }
              setValue('fromOrder', listOrder)
              setDataRefe(removeDuplicateArray([...listOrder]))
              
              const listDetail = rs.reduce((a: any[], b: any) => {
                return [...a, ...b.details?.map((d: any) => ({ ...d, id: undefined, rowId: generateUUID(), orderDetailId: d.id }))]
              }, [])
              const render = async () => {
                const listDetailProductId = listDetail?.map((x: any) => x.productId)
                const inventory = await funcGetInventoryDetailByListId(listDetailProductId)
                setDataDetail(listDetail?.map((x: any) => {
                  const bill: IFDataPurchaseContractDetail = {...defaultValue, ...x}
                  valueCalculation(bill)
                  const filterArr = inventory.filter((item: any) => item.productId === bill.productId)
                  const totalStockQuantity = sumValue(filterArr, 'stockQuantity', 0)
                  bill.stockQuantity = totalStockQuantity
                  return bill
                }))
                const checkdouble = listDetail.filter((a: any, i: any) => listDetail.findIndex((s: any) => a.purchaseOrderCode === s.purchaseOrderCode) === i)
                setValue('refDocument', checkdouble.map((x: any) => ({ refId: x?.purchaseOrderId, refCode: x?.purchaseOrderCode, refResourceCode: RESOURCECODE.PO })).filter((x: any) => x.refId))
              }
              render()
              handleCancel()
            }, 50)
          }
        })
    } else {
      handleCancel()
    }
  }
  
  useEffect(() => {
    if (!isNullOrUndefined(getValues('vendorId'))) {
      dataToRender()
    }
  }, [searchTerm, currentPage, watch('dateFilter'), watch('vendorId'), watch('currencyCode'), watch('purchaseForm')])

  useEffect(() => {
    if (openModalHD.sidebarPO && dataIndex.length > 0 && dataSelected.length === 0) {
      const refIds = getValues('refDocument')?.map((x: any) => x.refId)
      if (refIds.length > 0) {
        setDataSelected((old: any) => [
          ...old,
          ...dataIndex
            .filter((a: any) => refIds?.includes(a.id))
        ])
      }
    }
  }, [dataSelected, dataIndex, openModalHD.sidebarPO])

  const listKeyAnd: any[] = []
  const listDateRange: any[] = columnSBPO.filter((a:IGridColumns) => a?.typeFilter === 'DateRange').map((a:IGridColumns) => a?.field ?? '')
  const dataToRender = () => {
    const querySelect: any[] = []

    querySelect.unshift({ key: 'isCreatedContract', value: true, ope: '!=', predicate: ';' })
    querySelect.unshift({ key: 'isCreatedByContract', value: true, ope: '!=', predicate: ';' })
    querySelect.unshift({ key: 'status', value: 2, ope: '==', predicate: ';' })
    if (!isStringNullOrEmpty(watch('vendorId'))) {
      querySelect.unshift({ key: 'vendorId', value: watch('vendorId'), ope: '==', predicate: ';' })
    }
    if (!isStringNullOrEmpty(watch('currencyCode'))) {
      querySelect.unshift({ key: 'currencyCode', value: watch('currencyCode'), ope: '==', predicate: ';' })
    }
    // if (!isStringNullOrEmpty(watch('objectDeclareTax'))) {
    //   querySelect.unshift({ key: 'objectDeclareTax', value: watch('objectDeclareTax'), ope: '==', predicate: ';' })
    // }
    if (!isStringNullOrEmpty(watch('purchaseForm'))) {
      querySelect.unshift({ key: 'purchaseForm', value: watch('purchaseForm'), ope: '==', predicate: ';' })
    }
    if (isNullOrUndefined(getValues('dateFilter'))) {
      querySelect.filter((a: any) => a.key !== 'purchaseDate')
    } else {
      querySelect.unshift({ key: 'purchaseDate', value: convertDateTimeRangeToString(getValues('dateFilter')[0], '>='), ope: '>=', predicate: ';' })
      querySelect.unshift({ key: 'purchaseDate', value: convertDateTimeRangeToString(getValues('dateFilter')[1], '<='), ope: '<=', predicate: ';' })
    }
    const str = renderFilter([], querySelect, listKeyAnd, listDateRange)
    getPurchaseOrderPagingApi({
      Filter: str,
      Order: 'purchaseDate;desc',
      PageNumber: currentPage,
      PageSize: pageSize,
      Keyword: searchTerm
    })
      .unwrap()
      .then((rs: any) => {
        setTimeout(() => {
          setDataIndex(rs.items?.map((x: any, i: number) => ({ ...x, index: i, amountAll: x.purchaseForm === 0 ? x?.totalAmount : x?.totalAmount })))
        }, 100)
        setTotalItem(rs.totalCount)
      })
      .catch(() => {
      })
  }

  const render = () => {
    return <div
      className={classnames('customizer sidebar customizer-1000 po-cus d-none d-md-block', {
        open: openModalHD.sidebarPO
      })}
    >
      <Scrollbars
        className='customizer-content'
        style={{ height: `calc(${windowSize.innerHeight - 58}px)` }}>
        <ModalHeader typeModal={'View'} handleModal={handleCancel} title='Purchase order' stageId={`${userSubject.PurchaseContract}_${"SidebarPO"}`} />
        <div className='modal-body flex-grow-1 pb-sm-0 pb-3'>
          <Row className='gy-50'>
            <Col lg={12} md={12} xs={12}>
              <SelectTableBox
                control={control}
                name={"vendorId"}
                label={t("Vendor")}
                loadOptions={(a: any, b: any) => loadOptionsVendor(a, b)}
                required={true}
                columns={columnsSelectTable_Code_Name}
                options={optionVendor ?? []}
                defaultValue={watch('vendorId') ? { value: watch('vendorId'), label: `${watch('vendorCode')} - ${watch('vendorName')}` } : undefined}
                labelSize={'label-medium'}
                inLine={false}
                placeholder={t('')}
                callback={(val: any) => {
                  setValue('taxCode', val?.taxCode)
                  setValue('vendorName', val?.name)
                  setValue('vendorCode', val?.code)
                  setValue('paymentTermId', val?.paymentTermId)
                  setValue('paymentTermName', val?.paymentTermName)
                }}
                isClearable={true}
              />
            </Col>
            <Col lg={6} md={6} xs={12}>
              <SelectBox
                control={control}
                name='currencyCode'
                label={t('Currency')}
                required={true}
                inLine={false}
                labelSize={'label-medium'}
                classes='w-100'
                options={optionCurrency}
                placeholder={t('')}
              />
            </Col>
            <Col lg={6} md={6} xs={12}>
              <DateRangePickerInput
                control={control}
                name='dateFilter'
                label={t('Time')}
                inLine={false}
              />
            </Col>
            {/* <Col lg={6} md={6} xs={12}>
              <SelectTableBox
                control={control}
                name='objectDeclareTax'
                label={t('ObjectDeclareTax')}
                labelSize={'label-medium'}
                required={false}
                options={optionTaxDeclare}
                defaultValue={watch('objectDeclareTax') ? { value: watch('objectDeclareTax'), label: `${watch('contractTypeName')}` } : undefined}
                disabled={false}
                inLine={false}
              />
            </Col> */}
            <Col lg={6} md={6} xs={12}>
              <SelectTableBox
                control={control}
                required={false}
                name='purchaseForm'
                label={t('Form of purchase')}
                options={optionHinhThucMua}
                labelSize={'label-medium'}
                disabled={false}
                inLine={false}
              />
            </Col>
            <Col xs={12}>
              <GridTableTemplate
                resource='purchaseContract'
                idTable='purchaseContract'
                height={windowSize.innerHeight - 450}
                dataTable={dataIndex}
                columns={columnSBPO}
                showToolbar={true}
                allowFilter={false}
                allowSort={false}
                allowPaging={true}
                allowResizing={false}
                showColumnChooser={false}
                setCurrentPage={setCurrentPage}
                pageSize={pageSize}
                setPageSize={setPageSize}
                totalItem={totalItem}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                setDataSelected={setDataSelected}
                dataSelected={dataSelected}
              />
            </Col>
          </Row>
        </div>
      </Scrollbars>
      <div
        className="d-flex justify-content-end p-1"
        style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}>
        <Fragment>
          <Button color='primary' onClick={onConfirm} className='add-todo-item me-1'>
            {t('Confirm')}
          </Button>
          <Button color='secondary' onClick={handleCancel} outline>
            {t('Close')}
          </Button>
        </Fragment>
      </div>
    </div>
  }
  return render()
}

export default SidebarPO