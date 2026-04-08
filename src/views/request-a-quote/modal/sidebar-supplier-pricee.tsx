/* eslint-disable no-unused-vars */
import ModalHeader from '@components/modal-header'
import { messageBoxError } from '@components/notifications'
import Sidebar from '@components/sidebar'
import { IFDataRequestQuote, IFDataSupplierPrice } from '@src/domain/models/IRequestAQuote'
import { sumValue } from '@src/utility/hooks/sumValue'
import { useExchangeRate } from '@src/views/catalog/exchange-rate/hooks'
import * as Icon from 'becoxy-icons'
import { GridComponent } from 'es-grid-template'
import { CellChangeArgs, ColumnTable } from 'es-grid-template/lib/grid-component/type'
import { Fragment, useContext, useEffect, useState } from 'react'
import { UseFormGetValues, UseFormSetValue, UseFormWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { notificationError } from 'react-table-edit'
import { Button, Col, Label, Row } from 'reactstrap'
import { IContext, RequestAQuoteContext } from '../useContext'
import { connectString } from '@src/utility/context/map-object'
import { loadOptionVendor } from '@src/views/shared-modal/function/loadOption'
import { columnsSelectTable_Vendor, lang, localeLanguage } from '@src/utility/Utils'
import { IOnPastedProps } from 'be-table-template'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'

export interface IFProps {
  parent: any
  openModal: boolean
  handleModal: any
  typeModal?: string
  optionVendor?: any
  optionCurrency?: any
  setValue: UseFormSetValue<IFDataRequestQuote>
  watch: UseFormWatch<IFDataRequestQuote>
  getValues: UseFormGetValues<IFDataRequestQuote>
  setData: any
  dataDetail: any
  setDataItemDetail: any
}

const SidebarSupplierPrice = (props: IFProps) => {
  const config = useSelector((state: any) => state.menu?.configNumber)
  const configNumber = JSON.parse(config.value)
  const { getListExchangeRateToApi } = useExchangeRate()

  // ** Props
  const {
    parent,
    openModal,
    handleModal,
    typeModal,
    optionVendor,
    optionCurrency,
    setValue,
    watch,
    getValues,
    setData,
    dataDetail,
    setDataItemDetail
  } = props
  const { windowSize } = useContext<IContext>(RequestAQuoteContext)
  const { t } = useTranslation()
  const defaultValue: IFDataSupplierPrice = {
    requestQuoteDetailId: parent?.id ?? parent.rowId,
    unitPrice: 0,
    unitPriceQd: 0,
    isDefault: false,
    organizationId: parent.organizationId
  }
  const [dataTable, setDataTable] = useState<any[]>([])
  const [dataParent, setDataParent] = useState<any>([])

  //#region onsubmit
  const onConfirm = () => {
    if (dataParent?.quantity < dataParent?.quantityExpected) {
      messageBoxError(t, connectString(t, ['requestEnter', 'Expected number', 'must<=', 'Quantity']))
      return
    }

    for (let i: number = 0; i < dataTable.length; i++) {
      const row: IFDataSupplierPrice = dataTable[i]
      const rowIndex = i + 1
      if (row.unitPrice === 0) {
        messageBoxError(t, connectString(t, ['Row', rowIndex.toString(), ': ', 'requestEnter', 'QuantityExpected']))
        return
      }
      //  else if (isNullOrUndefined(row.deliveryDate)) {
      //   messageBoxError(t, connectString(t, ['Row', ': ', 'requestEnter', 'SupplierPrice'])) // rowIndex.toString(),
      //   return
      // }
    }

    const dataSupplierPrice = [...(getValues('listSupplierPrice') ?? []).filter((a: any) => a?.requestQuoteDetailId !== dataParent?.id), ...dataTable]
    setValue('listSupplierPrice', dataSupplierPrice)
    const defaultData = dataTable.find(x => x.isDefault)
    const newDataDetails = dataDetail?.map((e: any, i: number) => {
      if (e?.id === defaultData?.requestQuoteDetailId) {
        e.unitPrice = defaultData.unitPrice
        e.currencyBuy = defaultData.currencyCode
        e.exchangeRateBuy = defaultData.exchangeRate
        e.unitPriceQd = defaultData.unitPriceQd
        e.vendorCode = defaultData.vendorCode
        // e.vendorId = defaultData.vendorId
        e.vendorName = defaultData.vendorName
      }
      setDataItemDetail(e, i, 'exchangeRateBuy')
      return e
    }) ?? []
    setData(newDataDetails)
    handleModal('modalSidebar')
  }

  //#region useEffect
  useEffect(() => {
    setDataParent(parent)
  }, [parent])

  useEffect(() => {
    if (openModal === false) {
      setDataTable([])
    } else {
      setDataTable((getValues('listSupplierPrice') ?? []).filter((a: any) => a?.requestQuoteDetailId === parent?.id))
    }
  }, [openModal])

  const commandList: any = [{ id: 'DELETE', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: "Xóa" }]
  const headerColumns: ColumnTable<any>[] = [
    {
      field: '#',
      headerText: 'STT',
      textAlign: 'center',
      template: (props: any) => {
        return (props.indexRow + 1)
      },
      width: 50,
      fixedType: 'left'
    },
    {
      field: 'isDefault',
      type: 'checkbox',
      headerText: '',
      editType: 'checkbox',
      editEnable: true,
      width: 50,
      textAlign: 'center',
      allowFiltering: false
      // allowSorter: false
    },
    {
      field: 'vendorCode',
      headerText: 'Vendor', // ncc
      width: 250,
      isClearable: true,
      editEnable: true,
      template: (props) => {
        return props.rowData?.vendorName
      },
      editType: 'selectTable',
      editSelectSettings: {
        columns: columnsSelectTable_Vendor,
        options: optionVendor,
        inputKey: 'label',
        filterKey: ['code', 'label'],
        fieldValue: 'code',
        loadOptions: loadOptionVendor,
        menuWidth: 600,
        defaultValue: (value: any) => {
          return value ? { label: value, value, code: value } : null
        }
      }
    },
    {
      field: 'currencyCode',
      editType: 'select',
      headerText: 'currencyBuy', // tiền tệ mua vào
      editEnable: true,
      editSelectSettings: {
        options: optionCurrency
      },
      width: 150
    },
    {
      field: 'exchangeRate',
      headerText: 'ExchangeRate', // tỷ giá mau vào
      editType: 'numeric',
      editEnable: true,
      type: 'number',
      format: {
        decimalScale: configNumber.exchangeMoney
      },
      isSummary: false,
      width: 130,
      textAlign: 'right'
    },
    {
      field: 'unitPrice',
      headerText: 'UnitPriceNCC', //'Đơn giá NCC
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: configNumber.exchangeMoney
      },
      editEnable: true,
      width: 130,
      textAlign: 'right'
    },
    {
      field: 'unitPriceQd',
      headerText: 'UnitPriceNCCQĐ', //'Đơn giá NCC
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: configNumber.exchangeMoney
      },
      editEnable: true,
      width: 130,
      textAlign: 'right'
    },
    {
      field: 'command',
      visible: !(typeModal === 'View'),
      textAlign: "center",
      fixedType: 'right',
      width: 50,
      commandItems: commandList
    }
  ]

  const commandClick = (val: any) => {
    if (val.id === 'DELETE') {
      setDataTable(val.rows)
    }
  }

  const mappingPurchaseProductExpectedQty = (child: any[]) => {
    const qtyEx = sumValue(child, 'quantityExpected', 0)
    setDataParent({ ...parent, quantityExpected: qtyEx })
  }
  //#region onCellChange
  const onCellChange = (props: CellChangeArgs<any>, handleCallback: any) => {
    const { rowData, value: val, option: value, indexRow, field, rowsData } = props
    const item = rowData

    if (field === 'currencyCode') {
      getListExchangeRateToApi({ $currency: item.currencyCode, $currencyTo: 'VND' })
        .unwrap()
        .then((rs: any) => {
          item.currencyName = value.label
          item.calculation = rs.calculation
          item.exchangeRate = rs.rate
          item.unitPriceQd = (item.unitPrice ?? 0) * (rs.rate ?? 0)
          handleCallback(item, indexRow)

        })
        .catch(() => {
          notificationError(t('GetFail'))
        })

    } else if (field === 'isDefault') {
      const newData = rowsData.map((r, index) => ({
        ...r,
        isDefault: index === indexRow ? val : false
      }))
      setDataTable(newData)

    } else {
      if (field === 'vendorCode') {
        item.vendorName = value.label
        item.vendorId = value.value
      }

      if (field === 'unitPrice' || field === 'exchangeRate') {
        item.unitPriceQd = (item.unitPrice ?? 0) * (item.exchangeRate ?? 1)
      }
      handleCallback(item, indexRow)
    }

  }
  //#region dataSourceChange
  const dataSourceChange = (val: any) => {
    mappingPurchaseProductExpectedQty(val ?? [])
    setDataTable(val ?? [])
  }
  const toolbarBottomItems: any[] = [
    { key: 'ADD', label: 'Add item', title: 'Add item', position: 'Bottom', align: 'left' },
    { key: 'INSERT_AFTER', label: 'Insert item after', title: 'Insert item after', position: 'Bottom', align: 'left' },
    { key: 'INSERT_BEFORE', label: 'Insert item before', title: 'Insert item before', position: 'Bottom', align: 'left' },
    { key: 'DUPLICATE', label: 'Duplicate', title: 'Duplicate', position: 'Bottom', align: 'left' },
    { key: 'DELETE', label: 'Delete all item', title: 'Delete all item', position: 'Bottom', align: 'left' }
  ]

  const onCellPaste = async (props: IOnPastedProps, handleCallback: any) => {
    let newData: any[] = props.pasteData ?? []
    const column: string[] = props.pastedColumns ?? []

    if (column.includes('vendorCode')) {
      newData = newData.map((a: any) => {
        const option = optionVendor?.find((b: any) => b?.value === a?.vendorCode)
        if (!isNullOrUndefined(option)) {
          a.vendorName = option.label
          a.vendorId = option.value
          return a
        } else {
          a.vendorCode = undefined
          return a
        }
      })
    }

    if (column.includes('currencyCode')) {
      newData = newData.map((a: any) => {
        const option = optionCurrency?.find((b: any) => b?.value === a?.currencyCode)
        if (!isNullOrUndefined(option)) {
          getListExchangeRateToApi({ $currency: a.currencyCode, $currencyTo: 'VND' })
            .unwrap()
            .then((rs: any) => {
              a.currencyName = option.label
              a.calculation = rs.calculation
              a.exchangeRate = rs.rate
              a.unitPriceQd = (a.unitPrice ?? 0) * (rs.rate ?? 0)
            })
            .catch(() => {
              notificationError(t('GetFail'))
            })
          return a
        } else {
          a.currencyCode = undefined
          return a
        }
      })
    }

    newData = newData.map((a: any) => {
      a.unitPriceQd = (a.unitPrice ?? 0) * (a.exchangeRate ?? 0)
      return a
    })

    handleCallback(newData)
  }

  return <Sidebar
    open={openModal}
    toggleSidebar={() => handleModal('modalSidebar')}
    width={1000}>
    <div
      className='customizer-content'
      style={{ height: `calc(${windowSize.innerHeight - 58}px)` }}>
      <ModalHeader
        typeModal={'View'}
        handleModal={() => handleModal('modalSidebar')}
        title='UpdateProductPriceNCC'
      />
      <div className='modal-dataDetail'>
        <div className="box form-box__border d-flex flex-column b-0 p-2 h-100">
          <Row className='gy-1'>
            <Col md={12} xs={12}>
              <Row className="h-100">
                <Col lg={12} md={12} xs={12} className="p-0">
                  <div className="box form-box__border d-flex flex-column p-0 pt-2 ps-0 pe-0 pb-0">
                    <h5 className="m-0 form-box__border--title">
                      {t("General information")}
                    </h5>
                    <Row className="m-0 gy-1 mb-2">
                      <Col lg={6} md={12} xs={12}>
                        <div className='d-flex form-row-inline label-medium'>
                          <Label className='form-label'>{t('ProductCodeNB')}</Label>
                          <div className='form-input-content'>
                            <p>{parent.productCodeInternal}</p>
                          </div>
                        </div>
                      </Col>
                      <Col lg={6} md={6} xs={12}>
                        <div className='d-flex form-row-inline label-medium'>
                          <Label className='form-label'>{t('ProductNameNBDes')}</Label>
                          <div className='form-input-content'>
                            <p>{parent.productNameInternal}</p>
                          </div>
                        </div>
                      </Col>
                      <Col md={12} xs={12}>
                        <GridComponent
                          key={'supplierPrice'}
                          dataSource={dataTable}
                          editAble={typeModal !== 'View'}
                          onDataChange={dataSourceChange}
                          commandClick={commandClick}
                          onCellChange={onCellChange}
                          onCellPaste={{
                            onPasted: onCellPaste
                          }}
                          columns={headerColumns}
                          toolbarItems={toolbarBottomItems}
                          defaultValue={defaultValue}
                          allowResizing
                          showToolbar={false}
                          height={windowSize.innerHeight - 320}
                          t={t}
                          format={{
                            decimalSeparator: configNumber.decimalSeparatorDisplay,
                            thousandSeparator: configNumber.thousandSeparatorDisplay
                          }}
                          lang={lang}
                          locale={localeLanguage?.gridTable?.table}
                          showDefaultContext={false}
                        />
                      </Col>
                    </Row>
                  </div>
                </Col>
              </Row>
            </Col>
          </Row>
        </div>
      </div>
    </div>
    <div
      className="d-flex justify-content-end p-1"
      style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}>
      <Fragment>
        {typeModal !== 'View' && <Button color='primary' onClick={onConfirm} className='add-todo-item me-1'>
          {t('Confirm')}
        </Button>}
        <Button color='secondary' onClick={() => handleModal('modalSidebar')} outline>
          {t('Close')}
        </Button>
      </Fragment>
    </div>
  </Sidebar>
}


export default SidebarSupplierPrice