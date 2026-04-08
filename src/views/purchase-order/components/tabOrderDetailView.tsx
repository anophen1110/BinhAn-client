import { Dispatch, SetStateAction, useContext, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { IFDataPurchaseOrderDetail } from '@src/domain/models/IPurchaseOrderDetail'
import { IContext, PurchaseOrderContext } from '../useContext'
import classNames from 'classnames'
import { Label } from 'reactstrap'
import SidebarExpectedDate from '../sub-modal/sidebarExpectedDate'
import { isObjEmpty, numericFormatted, typeDecimal } from '@src/utility/Utils'
import { BeEditTable, IBeColumnTable, ICommandSettings, IWrapSettings } from 'be-table-template'
import { Clock } from 'becoxy-icons'
import { defaultNumericConfig } from '@src/domain/constants/constantConfigNumeric'

export interface IFPropsDetail {
  data: IFDataPurchaseOrderDetail[]
  setData: Dispatch<SetStateAction<IFDataPurchaseOrderDetail[]>>
}

const TabOrderDetailView = (props: IFPropsDetail) => {
  const { t } = useTranslation()
  const {
    data
  } = props
  const { dataSetPO
  } = useContext<IContext>(PurchaseOrderContext)
  const [openSBED, setopenSBED] = useState<boolean>(false)
  const [selectedItem, setSelectedItem] = useState<any>({})
  const commandClick = (item: any) => {
    if (item.id === 'EXPECTED_DELIVERY') {
      setSelectedItem(item.rowData)
      setopenSBED(true)
    }
  }
  const optionTypeDiscounts = [
    { value: 0, label: t('No discount') },
    { value: 1, label: t('By item') },
    { value: 2, label: t('According to % of invoice') },
    { value: 3, label: t('According to the amount on the total bill') },
    { value: 4, label: t('According to item and total order amount') }
  ]
  const commandItems: any = [{ id: 'EXPECTED_DELIVERY', title: '', icon: <Clock fontSize={16} />, tooltip: t("ExpectedDelivery") }]
  const headerColumns: IBeColumnTable[] = [
    {
      field: '',
      headerText: 'NO',
      textAlign: 'center',
      template: (props: any) => {
        return (props.indexRow + 1)
      },
      width: 70,
      minWidth: 70,
      maxWidth: 70,
      fixedType: 'left'
    },
    {
      field: 'productCode',
      editType: 'text',
      headerText: 'productCode',
      width: 150,
      minWidth: 150,
      maxWidth: 250,
      fixedType: 'left'
    },
    {
      field: 'productName',
      headerText: "productName",
      editType: 'text',
      visible: true,
      width: 200,
      minWidth: 200,
      maxWidth: 350,
      fixedType: 'left'
    },
    {
      field: 'origin',
      headerText: "origin",
      editType: 'text',
      visible: true,
      width: 150,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'warehouseName',
      headerText: "Warehouse",
      editType: 'text',
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'stockQuantity',
      headerText: "StockQuantity",
      type: 'number',
      editType: 'numeric',
      visible: true,
      textAlign: 'right',
      width: 120,
      minWidth: 120,
      maxWidth: 250
    },
    {
      field: 'unitCode',
      headerText: "Unit",
      editType: 'text',
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'quantity',
      type: 'number',
      editType: 'numeric',
      headerText: "purchaseQuantity",
      visible: true,
      haveSum: true,
      textAlign: 'right',
      width: 150,
      minWidth: 150,
      maxWidth: 200
    },
    {
      field: 'unitPrice',
      type: 'number',
      editType: 'numeric',
      headerText: 'UnitPrice',
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      textAlign: 'right'
    },
    { //thành tiền
      field: 'amount',
      type: 'number',
      editType: 'numeric',
      headerText: 'Into money',
      textAlign: 'right',
      haveSum: true,
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    { //thành tiền
      field: 'amountQd',
      type: 'number',
      editType: 'numeric',
      headerText: 'Into money Qd',
      textAlign: 'right',
      haveSum: true,
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      visible: dataSetPO.modalView.currencyCode !== 'VND'
    },
    { // % chiết khấu
      field: 'discountPercent',
      type: 'number',
      editType: 'numeric',
      headerText: 'percentDiscount',
      width: 110,
      minWidth: 110,
      textAlign: 'center',
      visible: dataSetPO.modalView.discountType !== 0 && dataSetPO.modalView.discountType !== 3
    },
    { // chiết khấu
      field: 'discountAmount',
      type: 'number',
      editType: 'numeric',
      haveSum: true,
      headerText: 'amountDiscount',
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      textAlign: 'right',
      visible: dataSetPO.modalView.discountType !== 0 && dataSetPO.modalView.discountType !== 3
    },
    { // chiết khấu
      field: 'discountAmountQd',
      type: 'number',
      editType: 'numeric',
      haveSum: true,
      headerText: 'amountDiscountExchange',
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      textAlign: 'right',
      visible: dataSetPO.modalView.discountType !== 0 && dataSetPO.modalView.discountType !== 3 && dataSetPO.modalView.currencyCode !== 'VND'
    },
    { //chiết khấu phân bổ
      field: 'discountAmountDistribution',
      type: 'number',
      editType: 'numeric',
      haveSum: true,
      headerText: 'DiscountAmountDistribution',
      visible: dataSetPO.modalView.discountType === 3 || dataSetPO.modalView.discountType === 4,
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      textAlign: 'right'
    },
    { //chiết khấu phân bổ
      field: 'discountAmountDistribution',
      type: 'number',
      editType: 'numeric',
      haveSum: true,
      headerText: 'DiscountAmountDistribution',
      visible: (dataSetPO.modalView.discountType === 3 || dataSetPO.modalView.discountType === 4) && dataSetPO.modalView.currencyCode !== 'VND',
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      textAlign: 'right'
    },
    { //tổng chiết khấu
      field: 'totalDiscountAmount',
      type: 'number',
      editType: 'numeric',
      headerText: 'TotalAmountDiscount',
      haveSum: true,
      visible: dataSetPO.modalView.discountType === 4,
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      textAlign: 'right'
    },
    { //tổng chiết khấu
      field: 'totalDiscountAmountQd',
      type: 'number',
      editType: 'numeric',
      headerText: 'TotalAmountDiscountQd',
      haveSum: true,
      visible: dataSetPO.modalView.discountType === 4 && dataSetPO.modalView.currencyCode !== 'VND',
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      textAlign: 'right'
    },
    { // thành tiền chưa thuế
      field: 'amountNoTax',
      type: 'number',
      editType: 'numeric',
      headerText: 'amountNoTax',
      haveSum: true,
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      textAlign: 'right',
      visible: dataSetPO.modalView.discountType !== 0
    },
    { // thành tiền chưa thuế
      field: 'amountNoTaxQd',
      type: 'number',
      editType: 'numeric',
      headerText: 'amountNoTaxExchange',
      haveSum: true,
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      textAlign: 'right',
      visible: dataSetPO.modalView.discountType !== 0 && dataSetPO.modalView.currencyCode !== 'VND'
    },
    {
      field: 'tax',
      headerText: "Tax",
      editType: 'text',
      visible: true,
      width: 120,
      minWidth: 120,
      maxWidth: 120
    },
    { // tiền thuế
      field: 'amountTax',
      type: 'number',
      editType: 'numeric',
      haveSum: true,
      headerText: 'amountTax',
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      textAlign: 'right'
    },
    { // tiền thuế
      field: 'amountTaxQd',
      type: 'number',
      editType: 'numeric',
      haveSum: true,
      headerText: 'amountTaxExchange',
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      textAlign: 'right',
      visible: dataSetPO.modalView.currencyCode !== 'VND'
    },
    { //tổng tiền
      field: 'totalAmount',
      type: 'number',
      editType: 'numeric',
      haveSum: true,
      headerText: 'totalAmountTax',
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      textAlign: 'right'
    },
    { //tổng tiền
      field: 'totalAmountQd',
      type: 'number',
      editType: 'numeric',
      haveSum: true,
      headerText: 'totalAmountTaxQd',
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      textAlign: 'right',
      visible: dataSetPO.modalView.currencyCode !== 'VND'
    },
    {
      field: 'expectedDate',
      type: 'date',
      editType: 'date',
      headerText: 'expectedDate',
      textAlign: 'center',
      width: 150,
      minWidth: 150,
      maxWidth: 200
    },
    {
      field: 'fieldId',
      headerText: 'fieldId',
      visible: false
    },
    {
      field: 'note',
      editType: 'text',
      headerText: 'Note',
      width: 120,
      minWidth: 120
    },
    {
      field: 'command',
      visible: true,
      textAlign: "center",
      fixedType: 'right',
      width: 70,
      minWidth: 70,
      maxWidth: 70,
      commandItems
    }
  ]

  const rightToolbarTemplate = () => {
    return (
      <>
        <div style={{ minWidth: '320px' }}>
          <div className={'align form-row-inline d-flex align-items-center label-small'}>
            <Label className="form-label mt-0" style={{ fontWeight: '500' }} >{t('Discount')}</Label>
            <div className={'form-input-content d-flex align-items-center'}>
              <div>{optionTypeDiscounts.find((x: any) => x.value === dataSetPO.modalView?.discountType)?.label}</div>
              <div style={{ fontWeight: '500' }} className={classNames({ 'd-none': dataSetPO.modalView.discountType !== 2 })}> : {numericFormatted({ value: dataSetPO.modalView?.discountPercent ?? 0, type: 'ratio' })}%</div>
            </div>
          </div>
        </div >
      </>
    )
  }
  const toolbarTopOptions: any = [
    {
      template: rightToolbarTemplate,
      align: 'right'
    }
  ]
  const wrapSettings: IWrapSettings = { wrapMode: 'Header' }
  const commandSettings: ICommandSettings = {
    confirmDialog: true
  }
  const localConfig = localStorage.getItem('configNumeric')
  const config = localConfig ? JSON.parse(localConfig) : defaultNumericConfig
  return (
    <div className='mt-50'>
      <BeEditTable
        key={'dataCEE'}
        dataSource={data}
        showBottomToolbar={false}
        showTopToolbar={true}
        toolbarOptions={toolbarTopOptions}
        addDisable
        editDisable
        columns={headerColumns ?? []}
        gridLines={'Both'}
        commandSettings={commandSettings}
        allowTextWrap={true}
        wrapSettings={wrapSettings}
        commandClick={commandClick}
        t={t}
        format={{
          decimalSeparator: config.decimalSeparatorDisplay,
          thousandSeparator: config.thousandSeparatorDisplay,
          decimalScale: typeDecimal('quantity')
        }}
      />
      {!isObjEmpty(selectedItem) && <SidebarExpectedDate
        parent={selectedItem}
        handleOpenModal={() => setopenSBED(!openSBED)}
        openModal={openSBED}
        typeModal='View'
      />}
    </div>
  )
}

export default TabOrderDetailView