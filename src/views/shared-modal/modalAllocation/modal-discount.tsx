// ** React Imports
import { Fragment, useEffect, useState } from 'react'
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
import ModalHeader from '@components/modal-header'
import { Control, UseFormGetValues, UseFormSetValue, UseFormWatch } from 'react-hook-form'
import { messageBoxError } from '@components/notifications'
import { sumValue } from '@src/utility/hooks/sumValue'
import { connectString } from '@src/utility/context/map-object'
import { roundCurrencyVND } from '@src/utility/hooks/roundCurrencyVND'
import { calculateExchange, numericFormatted, typeDecimal } from '@src/utility/Utils'
import NumericInputCustom from '@components/input/numeric-input'
import { defaultNumericConfig } from '@src/domain/constants/constantConfigNumeric'
import { GridComponent } from 'es-grid-template'
import { CellChangeArgs } from 'es-grid-template/lib/grid-component/type'
import SelectTableBox from '@components/select/select-table'
import { getOption } from '@src/utility/stores/getOption'

interface IFPropsModalDiscount {
  watch: UseFormWatch<any>
  setValue: UseFormSetValue<any>
  getValues: UseFormGetValues<any>
  control: Control<any, any>
  data: any[] // listdetail
  setData: any
  windowSize: any
  openModal: boolean
  handleClose: any
}

const ModalDiscount = (props: IFPropsModalDiscount) => {
  const { t } = useTranslation()
  // ** Props
  const {
    data,
    setData,
    watch,
    windowSize,
    setValue,
    getValues,
    control, openModal, handleClose
  } = props
  const [dataTable, setDataTable] = useState<any[]>([])
  const [sumNoDiscount, setSumNoDiscount] = useState<number>(0)

  const localConfig = localStorage.getItem('configNumeric')
  const config = localConfig ? JSON.parse(localConfig) : defaultNumericConfig
  
  const renderColumnsDetail = ({
    watch
  }: {
   watch:any
 }) => {
    const headerColumns: any[] = [
      {
        field: '#',
        headerText: 'NO',
        textAlign: 'center',
        width: 70,
        minWidth: 70,
        maxWidth: 70,
        fixed: 'left'
      },
      {
        field: 'productCode',
        headerText: 'Product',
        visible: true,
        width: 350,
        minWidth: 350,
        maxWidth: 350
      },
      {
        field: 'quantity',
        headerText: 'Quantity',
        type: 'number',
        editType: 'numeric',
        width: 105,
        minWidth: 105,
        maxWidth: 105,
        textAlign: 'right',
        format: {
          decimalScale: typeDecimal('quantity')
        }
      },
      {
        field: 'amount',
        editType: 'numeric',
        type: 'number',
        headerText: 'Into money',
        width: 150,
        minWidth: 150,
        maxWidth: 150,
        textAlign: 'right',
        format: {
          decimalScale: typeDecimal('overseaMoney')
        }
      },
      {
        field: 'allocationRate',
        type: 'number',
        editType: 'numeric',
        headerText: 'AllocationRate(%)',
        editEnable: true,
        width: 120,
        minWidth: 120,
        disable: () => {
          return watch('distributionType') !== 2
        },
        textAlign: 'right',
        format: {
          decimalScale: typeDecimal('ratio')
        }
      },
      {
        field: 'discountAmountDistribution',
        type: 'number',
        editType: 'numeric',
        haveSum: true,
        editEnable: true,
        disable: () => {
          return watch('distributionType') !== 2
        },
        headerText: 'amountDiscountDes',
        width: 150,
        minWidth: 150,
        textAlign: 'right',
        format: {
          decimalScale: typeDecimal('overseaMoney')
        }
      }
    ]
    return headerColumns.map(x => ({ ...x, sorter: false }))
  }
  const headerColumns = renderColumnsDetail({
    watch 
  })
  const handleFormOpened = async () => {
    setDataTable([...data])
    setSumNoDiscount(watch('amountNoTax') + watch('amountDiscount'))
  }

  const handleCancel = () => {
    handleClose()
  }

  useEffect(() => {
    const per = getValues('discountPercent')
    setDiscountMoney(per ?? 0)
  }, [sumNoDiscount])

  const handleAllocaiton = () => {
    const dec = typeDecimal('overseaMoney')
    const sumQuantity = sumValue(dataTable, 'quantity', 0)
    const discountValue = getValues('discountValue') ?? 0
    dataTable.forEach((item: any) => {
      //tính chiết khấu phân bổ
      if (getValues('distributionType') === 0) {
        if (sumNoDiscount !== 0 && discountValue !== 0) {
          item.discountAmountDistribution = discountValue * (item.amount / sumNoDiscount)
          item.allocationRate = (item.amount / sumNoDiscount * 100)
        } else {
          item.discountAmountDistribution = 0
          item.allocationRate = 0
        }
      } else if (getValues('distributionType') === 1) {
        if (sumQuantity !== 0 && discountValue !== 0) {
          item.discountAmountDistribution = discountValue * (item.quantity / sumQuantity)
          item.allocationRate = (item.quantity / sumQuantity * 100)
        } else {
          item.discountAmountDistribution = 0
          item.allocationRate = 0
        }
      }
      item.discountAmountDistribution = Number((roundCurrencyVND(getValues('currencyCode'), item.discountAmountDistribution) ?? 0).toFixed(dec))
      item.discountAmountDistributionQd = calculateExchange(item.discountAmountDistribution, getValues('calculation'), getValues('exchangeRate'))
    })

    //tính tiền thừa vào dòng cuối
    const sumDiscountAmountDistribution = sumValue(dataTable, 'discountAmountDistribution', 0)
    const difference = sumDiscountAmountDistribution - discountValue
    const _data = dataTable.filter((a: any) => a.discountAmountDistribution !== 0)
    const last = _data.pop()
    setDataTable([
      ...dataTable.map((a: any) => {
        if (a.fieldId === last.fieldId) {
          return ({
            ...a,
            discountAmountDistribution: last.discountAmountDistribution - difference,
            discountAmountDistributionQd: calculateExchange(last.discountAmountDistribution - difference, getValues('calculation'), getValues('exchangeRate'))
          })
        } else {
          return a
        }
      })
    ])
  }

  const onCellChange = (props: CellChangeArgs<any>, handleCallback: any) => {
    const { rowData, indexRow, field } = props
    if (field === 'allocationRate') {
      if (sumValue(dataTable, 'allocationRate', 0) > 100) {
        messageBoxError(t, connectString(t, ['AllocationRate(%)', 'must<=', '100%']))
        rowData.discountAmountDistribution = 0
        rowData.allocationRate = 0
      }
      //tính chiết khấu
      if (rowData.allocationRate > 0) {
        rowData.discountAmountDistribution = getValues('discountValue') * rowData.allocationRate / 100
      } else {
        rowData.discountAmountDistribution = 0
      }
    } else if (field === 'discountAmountDistribution') {
      if (getValues('discountValue') > 0) {
        if (rowData.discountAmountDistribution === 0 || rowData.amount === 0) {
          rowData.allocationRate = 0
        } else if (rowData.discountAmountDistribution > getValues('discountValue') || rowData.discountAmountDistribution > rowData.amount) {
          const check = getValues('discountValue') <= rowData.amount
          messageBoxError(t, connectString(t, ['amountDiscountDes', 'must<=', check ? 'TotalDiscountMoney' : 'Into money']))
          rowData.discountAmountDistribution = check ? getValues('discountValue') : rowData.amount
          rowData.allocationRate = rowData.discountAmountDistribution / (check ? getValues('discountValue') : rowData.amount) * 100
        } else {
          rowData.allocationRate = rowData.discountAmountDistribution / getValues('discountValue') * 100
        }
      } else {
        if (rowData.discountAmountDistribution === 0 || rowData.amount === 0) {
          rowData.allocationRate = 0
        } else if (rowData.discountAmountDistribution > rowData.amount) {
          messageBoxError(t, connectString(t, ['amountDiscountDes', 'must<=', 'Into money']))
          rowData.discountAmountDistribution = rowData.amount
          rowData.allocationRate = 100
        } else {
          rowData.allocationRate = rowData.discountAmountDistribution / rowData.amount * 100
        }
      }
    }
    rowData.discountAmountDistribution = roundCurrencyVND(getValues('currencyCode'), rowData.discountAmountDistribution)
    rowData.discountAmountDistributionQd = calculateExchange(rowData.discountAmountDistribution, getValues('calculation'), getValues('exchangeRate'))
    handleCallback(rowData, indexRow)
  }
  const dataSourceChange = (val: any) => {
    setDataTable(val)
  }

  const optionDistribution = getOption({name: 'optionDistribution'})

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color="primary" onClick={onSubmit} className="me-1">
          {t('Confirm')}
        </Button>
        <Button color="secondary" onClick={handleCancel} outline >
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const onSubmit = () => {
    //tổng tiền chưa chiếu khấu của cả đơn
    const calculation = getValues('calculation')
    const exchangeRate = getValues('exchangeRate')
    const sum = sumValue(dataTable, 'discountAmountDistribution', 0)
    for (let i: number = 0; i < dataTable.length; i++) {
      const rowIndex = i + 1
      const row: any = dataTable[i]
      if ((row.amount ?? 0) < (row.discountAmountDistribution ?? 0)) {
        messageBoxError(t, connectString(t, ['Row', rowIndex.toString(), ': ', 'Into money', 'must>=', 'amountDiscountDes']))
        return
      }
    }
    if (getValues('discountValue') > sumNoDiscount) {
      messageBoxError(t, 'The discount amount exceeds the amount of the entire order')
    } else if (getValues('discountValue') > 0 && sum !== getValues('discountValue')) {
      messageBoxError(t, 'AllocationDiscountIncorrect')
    } else {
      dataTable.forEach(item => {
        item.discountAmountQd = calculateExchange(item.discountAmount, calculation, exchangeRate)
        item.discountAmountDistributionQd = calculateExchange(item.discountAmountDistribution, calculation, exchangeRate)
        //tổng tiền chiết khấu
        item.totalDiscountAmount = item.discountAmount + item.discountAmountDistribution
        item.totalDiscountAmountQd = calculateExchange(item.totalDiscountAmount, calculation, exchangeRate)

        //thành tiền chưa thuế
        item.amountNoTax = item.amount - item.totalDiscountAmount
        item.amountNoTaxQd = calculateExchange(item.amountNoTax, calculation, exchangeRate)

        //tính tiền thuế
        if (item.taxRate && item.taxRate > 0) {
          item.amountTax = item.amountNoTax * ((item.taxRate ?? 0) / 100)
        } else {
          item.amountTax = 0
        }

        //thành tiền bao gồm thuế
        item.totalAmount = item.amountNoTax + item.amountTax
        item.totalAmountQd = calculateExchange(item.totalAmount, calculation, exchangeRate)

      })
      setValue('amountDiscount', sumValue(dataTable, 'totalDiscountAmount', 0))
      setValue('amountTotal', (sum + getValues('amountDiscount')))
      setValue('amountTax', sumValue(dataTable, 'amountTax', 0))
      setData([...dataTable])
      handleCancel()
    }
  }

  const setDiscountMoney = (val: number) => {
    if (val) {
      setValue('discountValue', (sumNoDiscount * val / 100))
    } else {
      setValue('discountValue', 0)
    }
  }
  return (
    <Fragment>
      <Modal
        isOpen={openModal}
        toggle={handleCancel}
        className='modal-dialog-centered modal-lg-1'
        onOpened={handleFormOpened}
        contentClassName='p-0'
        backdrop='static'
        keyboard={false}
      >
        <ModalHeader
          handleModal={handleCancel}
          title={'Discount allocation according to total invoice value'}
        />
        <Scrollbars
          autoHide
          universal
          autoHeight
          autoHeightMin={180}
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            <div className="box form-box__border d-flex flex-column h-100">
              <h5 className="form-box__border--title">
                {t("Discount information")}
              </h5>
              <Row className='mt-50'>
                <Col lg={6} md={6} xs={12}>
                  <div className='d-flex justify-content-between'>
                    <Label className='form-label text-primary fw-bold fs-6 fw-bold fs-5'>{t('Into money')}:</Label>
                    <p className='fs-5'>{numericFormatted({value: sumNoDiscount, type: 'overseaMoney', currency: getValues('currencyCode')})}</p>
                  </div>
                </Col>
                <Col lg={6} md={6} xs={12}>
                </Col>
                <Col lg={3} md={3} xs={12}>
                  <NumericInputCustom
                    control={control}
                    name="discountPercent"
                    required={false}
                    min={0}
                    max={100}
                    callback={(val: any) => {
                      setDiscountMoney(val)
                    }}
                    inLine={false}
                    label={t("percentDiscountDes")}
                    disabled={watch('discountType') === 1}
                    labelSize="label-small"
                    decimalScale={typeDecimal('ratio')}
                  />
                </Col>
                <Col lg={3} md={3} xs={12}>
                  <NumericInputCustom
                    control={control}
                    name="discountValue"
                    required={false}
                    inLine={false}
                    label={t("TotalDiscountMoney")}
                    callback={(val: any) => {
                      setValue('discountValue', roundCurrencyVND(getValues('currencyCode'), val))
                      if (val && sumNoDiscount !== 0) {
                        const value = (val / sumNoDiscount * 100)
                        setValue('discountPercent', value)
                      } else {
                        setValue('discountPercent', 0)
                      }
                    }}
                    disabled={watch('discountType') === 0}
                    labelSize="label-small"
                    decimalScale={typeDecimal('overseaMoney')}
                  />
                </Col>
                <Col lg={4} md={4} xs={12}>
                  <SelectTableBox
                    options={optionDistribution}
                    control={control}
                    inLine={false}
                    name="distributionType"
                    placeholder={t("Select")}
                    required={true}
                    label={t("Distribution")}
                    labelSize="label-medium"
                  />
                </Col>
                <Col lg={2} md={2} xs={12} className='d-flex justify-content-end align-items-end'>
                  <Button color="primary" onClick={handleAllocaiton} >
                    {t('Allocation')}
                  </Button>
                </Col>
              </Row>
            </div>
            <div className='mt-1'>
              <GridComponent
                key={'parent'}
                dataSource={dataTable}
                editAble={true}
                summary={true}
                onDataChange={dataSourceChange}
                showToolbar={false}
                columns={headerColumns ?? []}
                onCellChange={onCellChange}
                allowResizing
                t={t}
                format={{
                  decimalSeparator: config.decimalSeparatorDisplay,
                  thousandSeparator: config.thousandSeparatorDisplay,
                  decimalScale: typeDecimal('quantity')
                }}
                showEmptyText={false}
              />
            </div>
          </ModalBody>
        </Scrollbars>
        <div
          className='d-flex justify-content-end p-1'
          style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
        >
          {renderFooterButtons()}
        </div>
      </Modal  >
    </Fragment >
  )
}

export default ModalDiscount