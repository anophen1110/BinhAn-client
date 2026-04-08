import { Fragment, useContext, useEffect, useState } from 'react'
import { Button, Col, Row, Form } from 'reactstrap'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { IContext, PurchaseItemContext } from '../useContext'
import { usePriceList } from '../../catalog/price-list/hooks'
import { X } from 'becoxy-icons'
import classNames from 'classnames'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { SelectBox } from '@components/select'
import { useForm } from 'react-hook-form'
import { TextInput } from '@components/input'
import { usePurchaseOrder } from '@src/views/purchase-order/hooks'
import { notificationSuccess } from '@components/notifications'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { connectString } from '@src/utility/context/map-object'
import { rplNumber } from '@src/utility/hooks/replaceNumberNullOrUndefined'
import { useExchangeRate } from '@src/views/catalog/exchange-rate/hooks'
import { generateUUID, isObjEmpty, typeDecimal } from '@src/utility/Utils'

import NumericInputCustom from '@components/input/numeric-input'
import { useCurrency } from '@src/redux/pim/hook/currency'

const ModalChooseVendor = () => {
  const { t } = useTranslation()
  const { getPriceListDetailByItemIdApi } = usePriceList()
  const { getHistoryPurchaseProductApi } = usePurchaseOrder()
  const { getExchangeRatePagingApi } = useExchangeRate()
  const { getListCurrencyApi } = useCurrency()

  // ** Props
  const {
    openSidebarCV, handleModalCV, setDataSidebarCV, dataSidebarCV, windowSize, setDataTableModal, optionVendor, dataTableModal
  } = useContext<IContext>(PurchaseItemContext)

  const [dataSelectedH, setDataSelectedH] = useState<any[]>([])
  const [dataSelectedPL, setDataSelectedPL] = useState<any[]>([])
  const [dataSelected, setDataSelected] = useState<any[]>([])
  const [dataPriceList, setDataPriceList] = useState<any[]>([])
  const [dataPriceListFilter, setDataPriceListFilter] = useState<any[]>([])
  const [dataHistory, setDataHistory] = useState<any[]>([])
  const [optionExchageRate, setOptionExchageRate] = useState<any[]>([])
  const [optionCurrency, setOptionCurrency] = useState<any[]>([])

  interface IFItem {
    vendorName: string,
    chooseVendorId: string,
    chooseVendorCode: string,
    chooseVendorName: string,
    chooseCurrency: string,
    choosePrice: number
    chooseQuantity: number
    chooseAmount: number
    quantityApproved: number
    quantityExchange: number
    chooseServiceFee: number
    unitName: string
    currencyName: string
    currency: string
    priceListDetailId: string
  }

  const formSchema = yup.object().shape({
    chooseVendorId: yup.string().required(connectString(t, ['requestChoose', 'vendor']))
      .typeError(connectString(t, ['requestChoose', 'vendor'])),
    chooseCurrency: yup.string().required(connectString(t, ['requestChoose', 'Currency']))
      .typeError(connectString(t, ['requestChoose', 'Currency'])),
    choosePrice: yup.number().required(connectString(t, ['requestEnter', 'unitPrice']))
      .typeError(connectString(t, ['requestEnter', 'unitPrice'])),
    chooseQuantity: yup.number()
      .max(yup.ref('quantityApproved'), connectString(t, ['quantity', 'must<=', 'quantityApprovedDes']))
      .min(0, connectString(t, ['quantity', 'must>=', '0']))
      .required(connectString(t, ['requestEnter', 'quantity']))
      .typeError(connectString(t, ['requestEnter', 'quantity']))
  })

  const {
    control, handleSubmit, setValue, getValues, reset, clearErrors, watch, formState: { errors }
  } = useForm<IFItem>({
    mode: 'onChange',
    resolver: yupResolver(formSchema)
  })

  useEffect(() => {
    if (openSidebarCV === true && !isObjEmpty(dataSidebarCV)) {
      dataToRender()
      renderData()
    }
  }, [dataSidebarCV, openSidebarCV])

  useEffect(() => {
    if (openSidebarCV === false) {
      resetform()
    }
  }, [openSidebarCV])

  const resetform = () => {
    setDataSidebarCV({})
    reset()
    clearErrors()
    setDataSelected([])
    setDataSelectedH([])
    setDataSelectedPL([])
    setDataHistory([])
    setDataPriceList([])
  }

  const getExchangeRate = () => {
    if (optionExchageRate?.filter((a: any) => a.fromCurrency === dataSidebarCV?.currencyCode).length === 0) {
      const id = optionCurrency?.find((a: any) => a.value === dataSidebarCV?.currencyCode)?.id
      if (!isNullOrUndefined(id) && id !== '') {
        return getExchangeRatePagingApi({
          Filter: `currencyId==${id}`,
          Order: 'createdDate;desc',
          PageNumber: 1,
          PageSize: 100,
          Keyword: ''
        }).unwrap()
          .then((rs: any) => {
            if (rs?.items) {
              setOptionExchageRate(rs.items)
              return rs.items
            } else {
              return []
            }
          })
          .catch(() => {
            return []
          })
      }
    } else {
      return optionExchageRate
    }
  }

  const getHistoryData = (exchangeList: any[]) => {
    getHistoryPurchaseProductApi({
      Id: dataSidebarCV?.productId,
      Pagesize: 15,
      Status: 2,
      VendorId: getValues('chooseVendorId'),
      CurrencyCode: getValues('chooseCurrency')
    }).unwrap()
      .then(async (rs: any) => {
        if (rs) {
          const exchangeUnit = await rs?.map((a: any) => {
            // const unitA = []?.find((u: any) => u.code === a.unitCode)
            // const unitD = []?.find((u: any) => u.code === dataSidebarCV.unitCode)
            // a.unitRate = unitA?.rate / unitD?.rate
            a.priceList = `${a.code} - ${a.name}`
            a.currencyExchange = a?.currencyCode
            return a
          })
          const exchangePrice = await exchangeUnit?.map((a: any) => {
            if (a?.currencyCode === dataSidebarCV?.currencyCode) {
              a.priceExchange = a.unitPrice
              return a
            } else {
              const currency = exchangeList?.find((u: any) => u.toCurrency === a?.currencyCode)
              a.priceExchange = rplNumber(a.unitPrice / currency?.rate)
              a.currencyExchange = dataSidebarCV?.currencyCode
              return a
            }
          })
          setDataHistory(exchangePrice)
        }
      })
  }

  const dataToRender = async () => {
    const exchange: any = await getExchangeRate()
    getPriceListDetailByItemIdApi(dataSidebarCV?.productId)
      .unwrap()
      .then(async (rs: any) => {
        if (rs) {
          const exchangeUnit = await rs?.map((a: any) => {
            a.unitPrice = a.price
            a.qtyE = a.unitRate * a.quantityMin
            a.currencyExchange = a?.currencyCode
            return ({ ...a, priceList: `${a.code} - ${a.name}` })
          })
          const exchangePrice = await exchangeUnit?.map((a: any) => {
            if (a?.currencyCode === dataSidebarCV?.currencyCode) {
              return ({ ...a, priceExchange: a.price })
            } else {
              const currency = exchange?.find((u: any) => u.toCurrency === a?.currencyCode)
              a.priceExchange = isNullOrUndefined(currency?.rate) ? 0 : rplNumber(a.price / currency?.rate)
              a.currencyExchange = dataSidebarCV?.currencyCode
              return ({ ...a, priceList: `${a.code} - ${a.name}` })
            }
          })
          setDataPriceList(exchangePrice)
        }
      })
      .catch()

    getHistoryData(exchange ?? [])
    getListCurrencyApi({ $status: 1 }).unwrap()
      .then((rs: any) => {
        if (rs) {
          const newrs = rs?.map((a: any) => ({ ...a, value: a.key, label: a.key, id: a.value, code: a.key, name: a.label }))
          setTimeout(() => {
            setOptionCurrency(newrs)
          }, 100)
        }
      })
  }

  const renderData = () => {
    console.log(dataHistory)
    console.log(dataPriceListFilter)
    
    setValue('vendorName', dataSidebarCV?.vendorName)
    const unitprice = dataSidebarCV?.choosePrice ?? 0
    const quantity = rplNumber(dataSidebarCV.chooseQuantity) > 0 ? dataSidebarCV?.chooseQuantity : rplNumber(dataSidebarCV?.quantityApproved)
    setValue('chooseVendorId', !isNullOrUndefined(dataSidebarCV?.chooseVendorId) ? dataSidebarCV?.chooseVendorId : dataSidebarCV?.vendorId)
    setValue('chooseVendorCode', !isNullOrUndefined(dataSidebarCV?.chooseVendorCode) ? dataSidebarCV?.chooseVendorCode : dataSidebarCV?.vendorCode)
    setValue('chooseVendorName', !isNullOrUndefined(dataSidebarCV?.chooseVendorName) ? dataSidebarCV?.chooseVendorName : dataSidebarCV?.vendorName)
    setValue('chooseCurrency', dataSidebarCV?.chooseCurrency ? dataSidebarCV?.chooseCurrency : dataSidebarCV?.currencyCode)
    setValue('chooseQuantity', quantity)
    setValue('choosePrice', unitprice)
    setValue('chooseAmount', unitprice * quantity)
    setValue('quantityApproved', dataSidebarCV?.quantityApproved)
    setValue('unitName', dataSidebarCV.unitName)
    setValue('currencyName', optionCurrency?.find((a: any) => a.value === dataSidebarCV?.currencyCode)?.label)
  }

  useEffect(() => {
    if (dataSelected?.length > 0) {
      if (optionVendor?.find((a: any) => a.value === dataSelected[0]?.vendorId)) {
      } else {
        optionVendor?.push({ value: dataSelectedH[0]?.vendorId, label: dataSelected[0]?.vendorName, key: dataSelected[0]?.vendorCode, id: dataSelectedH[0]?.vendorId, name: dataSelected[0]?.vendorName, code: dataSelected[0]?.vendorCode })
      }
      const price = (1 / dataSelected[0]?.unitRate) * dataSelected[0]?.unitPrice
      setValue('chooseVendorId', dataSelected[0]?.vendorId)
      setValue('chooseVendorCode', dataSelected[0]?.vendorCode)
      setValue('chooseVendorName', dataSelected[0]?.vendorName)
      setValue('choosePrice', price)
      setValue('chooseCurrency', dataSelected[0]?.currencyCode)
      setValue('quantityExchange', (1 / dataSelected[0]?.unitRate) * getValues('chooseQuantity'))
      setValue('chooseAmount', (price * getValues('chooseQuantity')))
      clearErrors('chooseVendorId')
    } else if (dataSelected?.length === 0) {
      setValue('choosePrice', 0)
      setValue('chooseAmount', 0)
    }
  }, [dataSelected])

  useEffect(() => {
    if (dataSelectedH?.length > 0) {
      setDataSelectedPL([])
      setDataSelected(dataSelectedH)
    } else {
      if (dataSelectedPL.length === 0) {
        setDataSelected([])
      }
    }
  }, [dataSelectedH])


  useEffect(() => {
    if (dataSelectedPL?.length > 0) {
      setDataSelectedH([])
      setDataSelected(dataSelectedPL)
    } else {
      if (dataSelectedH.length === 0) {
        setDataSelected([])
      }
    }
  }, [dataSelectedPL])

  const formChange = () => {
    setValue('chooseAmount', (getValues('choosePrice') * getValues('chooseQuantity')))
  }

  const handleCancel = () => {
    handleModalCV()
  }

  const onSubmit = () => {
    const item = getValues()
    if (item) {
      if (item.chooseQuantity === dataSidebarCV.quantityApproved) {
        setDataTableModal((old: any) => {
          const newState = old.map((obj: any) => {
            if (obj.fieldId === dataSidebarCV.fieldId) {
              return {
                ...obj,
                purchaseRequestDetailId: dataSidebarCV.purchaseRequestDetailId,
                choosePrice: item?.choosePrice,
                chooseAmount: item?.chooseAmount,
                chooseQuantity: item?.chooseQuantity,
                chooseVendorId: item.chooseVendorId,
                chooseVendorCode: item.chooseVendorCode,
                chooseVendorName: item.chooseVendorName,
                chooseCurrency: item.chooseCurrency,
                priceListDetailId: dataSelectedPL.length > 0 ? dataSelectedPL[0]?.id : undefined,
                priceListName: dataSelectedPL.length > 0 ? dataSelectedPL[0]?.priceListName : undefined
              }
            }
            return obj
          })
          return newState
        })
      } else if (item.chooseQuantity === 0) {
        setDataTableModal((old: any) => {
          const newState = old.map((obj: any) => {
            if (obj.fieldId === dataSidebarCV.fieldId) {
              return {
                ...obj,
                choosePrice: null,
                chooseAmount: null,
                chooseQuantity: null,
                chooseVendorId: null,
                chooseVendorCode: null,
                chooseVendorName: null,
                chooseCurrency: null,
                priceListDetailId: null,
                priceListName: null
              }
            }
            return obj
          })
          return newState
        })
      } else if (item.chooseQuantity < dataSidebarCV.quantityApproved) {
        const row = dataTableModal.find((a: any) => a.fieldId === dataSidebarCV.fieldId)
        const newObj = {
          ...row,
          id: null,
          fieldId: generateUUID(),
          purchaseRequestDetailId: dataSidebarCV.purchaseRequestDetailId,
          quantityApproved: item?.chooseQuantity,
          quantity: item?.chooseQuantity,
          choosePrice: item?.choosePrice,
          chooseAmount: item?.chooseAmount,
          chooseQuantity: item?.chooseQuantity,
          chooseVendorId: item.chooseVendorId,
          chooseVendorCode: item.chooseVendorCode,
          chooseVendorName: item.chooseVendorName,
          chooseCurrency: item.chooseCurrency,
          priceListDetailId: dataSelectedPL.length > 0 ? dataSelectedPL[0]?.id : undefined,
          priceListName: dataSelectedPL.length > 0 ? dataSelectedPL[0]?.priceListName : undefined
        }
        const newD = dataTableModal?.map((a: any) => {
          if (a.fieldId !== row.fieldId) {
            return a
          } else if (a.fieldId === row.fieldId) {
            row.quantityApproved = row.quantityApproved - item?.chooseQuantity
            row.quantity = row.quantity - item?.chooseQuantity
            row.choosePrice = null
            row.chooseAmount = null
            row.chooseQuantity = null
            row.chooseVendorId = null
            row.chooseVendorCode = null
            row.chooseVendorName = null
            row.chooseCurrency = null
            row.priceListDetailId = null
            row.priceListName = null
            return row
          }
        })
        const index = dataTableModal?.indexOf(row) + 1
        setDataTableModal([...newD?.slice(0, index), newObj, ...newD.slice(index)])
      }
      notificationSuccess(t('Selected vendor'))
    }
    setTimeout(() => {
      resetform()
      handleCancel()
    }, 100)
  }

  useEffect(() => {
    setDataPriceListFilter(dataPriceList.filter((a: any) => a.qtyE <= watch('chooseQuantity') && (a.vendorId === watch('chooseVendorId') || isNullOrUndefined(watch('chooseVendorId')) || watch('chooseVendorId') === '') && (a?.currencyCode === watch('chooseCurrency') || isNullOrUndefined(watch('chooseCurrency')) || watch('chooseCurrency') === '')))
  }, [watch('chooseQuantity'), watch('chooseVendorId'), watch('chooseCurrency')])

  return (
    <div
      className={classNames('customizer customizer-1000 po-sidebar d-none d-md-block', {
        open: openSidebarCV
      })}
    >
      <Form id='form-c'
        className='todo-modal'
        onSubmit={handleSubmit(onSubmit)}>
        <div className='position-relative'>
          <div className='customizer-header p-50 position-relative bb-1 d-flex align-items-center'>
            <X onClick={handleCancel} className='cursor-pointer me-1' />
            <h4 className='mb-0'>{dataSidebarCV.product}</h4>
          </div>
          <Scrollbars
            className='customizer-content'
            style={{ height: `calc(${windowSize.innerHeight - 95}px)` }}>
            <div className='modal-body flex-grow-1 pb-sm-0 pb-3'>
              <Row className=''>
                <Col xs={12} md={12}>
                  <SelectBox
                    control={control}
                    name='chooseVendorId'
                    label={t('Vendor')}
                    inLine={false}
                    labelSize='label-medium'
                    options={optionVendor ?? []}
                    placeholder={t('')}
                    errors={errors.chooseVendorId}
                    required={true}

                    callback={(val: any) => {
                      setDataSelectedH([])
                      setDataSelectedPL([])
                      getHistoryData(optionExchageRate)
                      setValue('choosePrice', 0)
                      setValue('chooseAmount', 0)
                      setValue('chooseVendorName', val?.name)
                      setValue('chooseVendorCode', val?.code)
                      setValue('chooseCurrency', dataSidebarCV?.currencyCode)
                    }}
                    isClearable={true}
                  />
                </Col>
                <Col xs={12} md={12}>
                  <TextInput
                    control={control}
                    name='vendorName'
                    label={t('VendorEstimate')}
                    inLine={false}
                    disabled={true}
                    placeholder=''
                    labelSize='label-small'
                    errors={null}
                  />
                </Col>
                <Col xs={12} md={4}>
                  <NumericInputCustom
                    control={control}
                    name='quantityApproved'
                    label={t('quantityApprovedDes')}
                    inLine={false}
                    disabled={true}
                    placeholder=''
                    labelSize='label-small'
                    errors={null}
                    decimalScale={typeDecimal('quantity')}
                  />
                </Col>
                <Col xs={12} md={4}>
                  <TextInput
                    control={control}
                    name='unitName'
                    label={t('Unit')}
                    inLine={false}
                    disabled={true}
                    placeholder=''
                    labelSize='label-small'
                    errors={null}
                  />
                </Col>
                <Col xs={12} md={4}>
                  <SelectBox
                    control={control}
                    name='chooseCurrency'
                    label={t('Currency')}
                    inLine={false}
                    labelSize='label-medium'
                    options={optionCurrency ?? []}
                    placeholder={t('')}
                    disabled={dataSelected.length > 0}
                    errors={errors.chooseCurrency}
                    callback={() => {
                      getHistoryData(optionExchageRate)
                    }}
                    required={true}
                  />
                </Col>
                <Col xs={12} md={4}>
                  <NumericInputCustom
                    control={control}
                    name='chooseQuantity'
                    label={t('quantity')}
                    inLine={false}
                    placeholder=''
                    labelSize='label-small'
                    errors={errors.chooseQuantity}
                    required={true}
                    callback={() => formChange()}
                    decimalScale={typeDecimal('quantity')}
                  />
                </Col>
                <Col xs={12} md={4}>
                  <NumericInputCustom
                    control={control}
                    name='choosePrice'
                    label={t('unitPrice')}
                    errors={errors.choosePrice}
                    required={true}
                    disabled={dataSelected.length > 0}
                    inLine={false}
                    currency={watch('chooseCurrency')}
                    placeholder=''
                    labelSize='label-small'
                    callback={() => formChange()}
                    decimalScale={typeDecimal('unitPriceOversea')}
                  />
                </Col>
                <Col xs={12} md={4}>
                  <NumericInputCustom
                    control={control}
                    name='chooseAmount'
                    currency={watch('chooseCurrency')}
                    label={t('amount')}
                    inLine={false}
                    disabled={true}
                    placeholder=''
                    labelSize='label-small'
                    errors={null}
                    decimalScale={typeDecimal('overseaMoney')}
                  />
                </Col>

              </Row>
              <section className='mt-2'>
                <h5>{t('Price list')}</h5>
                <div className='mb-1 disable-checkAll table-edit'>
                  {/* <DefaultTable
                    height={dataPriceListFilter.length === 0 ? 38 : dataPriceListFilter.length < 8 ? (dataPriceListFilter.length * 38) : 303}
                    resource={'priceList'}
                    idTable={'priceList'}
                    dataTable={dataPriceListFilter}
                    setDataTable={setDataPriceList}
                    columns={vendorPriceListColumn}
                    showContextMenu={true}
                    selectionSettings={{ type: 'Single' }}
                    setDataSelected={setDataSelectedPL}
                    dataSelected={dataSelectedPL}
                    allowPaging={false}
                    inlineEdit={false}
                    allowAdding={false}
                    allowDeleting={false}
                    totalItem={dataPriceListFilter.length}
                    allowResizing
                  /> */}
                </div>
              </section>
              <section className='mt-2'>
                <h5>{t('purchaseHistory')}</h5>
                <div className='mb-1 disable-checkAll table-edit'>
                  {/* <DefaultTable
                    height={dataHistory.length === 0 ? 38 : dataHistory.length < 8 ? (dataHistory.length * 38) : 303}
                    resource={'history'}
                    idTable={'history'}
                    dataTable={dataHistory}
                    setDataTable={setDataHistory}
                    columns={historyColumn}
                    showContextMenu={true}
                    selectionSettings={{ type: 'Single' }}
                    setDataSelected={setDataSelectedH}
                    dataSelected={dataSelectedH}
                    allowPaging={false}
                    inlineEdit={false}
                    allowAdding={false}
                    allowDeleting={false}
                    totalItem={dataHistory.length}
                    allowResizing
                  /> */}
                </div>
              </section>
            </div>
          </Scrollbars>
          <div
            className="d-flex justify-content-end p-1"
            style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}>
            <Fragment>
              <Button color='primary' className='add-todo-item me-1'>
                {t('Select')}
              </Button>
              <Button color='secondary' onClick={handleCancel} outline>
                {t('Close')}
              </Button>
            </Fragment>
          </div>
        </div>
      </Form>
    </div>
  )
}

export default ModalChooseVendor