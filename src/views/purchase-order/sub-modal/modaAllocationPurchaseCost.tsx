// ** React Imports
import { Fragment } from 'react'
import {
  Modal,
  ModalBody,
  Button,
  Row,
  Col
} from 'reactstrap'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import ModalHeader from '@components/modal-header'
import { messageBoxError, notificationError, notificationSuccess } from '@components/notifications'
import { sumValue } from '@src/utility/hooks/sumValue'
import { configNumber, isObjEmpty, typeDecimal } from '@src/utility/Utils'
import NumericInputCustom from '@components/input/numeric-input'
import { ColumnTable, GridComponent } from 'es-grid-template'
import SelectTableBox from '@components/select/select-table'
import { useForm } from 'react-hook-form'
import { IFDataPurchaseOrder } from '@src/domain/models/IPurchaseOrder'
import { CheckboxInput } from '@components/input'
import { getOption } from '@src/utility/stores/getOption'
import { setPurchaseCost } from '../function/modal'
import { useDashboard } from '@src/views/dashboard/hook'
import { IFDataPurchaseOrderDetail } from '@src/domain/models/IPurchaseOrderDetail'
import { CellChangeArgs } from 'es-grid-template/lib/grid-component/type'
import { isNumberEmptyOrZero } from '@src/utility/hooks/isNullOrUndefined'
import { userSubject } from '@src/configs/acl/ability'

interface IFPropsModalDiscount {
  data: IFDataPurchaseOrder // details
  setData: any
  windowSize: any
  openModal: boolean
  handleClose: any
}

const ModaAllocationPurchaseCost = (props: IFPropsModalDiscount) => {
  const { t } = useTranslation()
  const { updateActionApi, checkInit } = useDashboard()
  // ** Props
  const {
    data,
    setData,
    windowSize, openModal, handleClose
  } = props

  const optionLoaiPhanbo = getOption({ name: 'LOAI_PHAN_BO_CHI_PHI' })
  const {
    control, setValue, watch, getValues
  } = useForm<IFDataPurchaseOrder>({ mode: 'onChange' })

  const dataDetail = watch('details')

  const setDataDetail = (d: any[]) => {
    setValue('details', d)
  }
  const headerColumns: ColumnTable<IFDataPurchaseOrderDetail>[] = [
    {
      field: '#',
      headerText: 'NO',
      textAlign: 'center',
      width: 70,
      minWidth: 70,
      maxWidth: 70,
      fixedType: 'left'
    },
    {
      field: 'productCode',
      editType: 'text',
      headerText: 'productCode',
      fixedType: 'left',
      editEnable: false,
      isClearable: true,
      headerTooltip: t("productCode") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 450
    },
    {
      field: 'productName',
      headerText: "productName",
      width: 300,
      minWidth: 250,
      maxWidth: 550,
      headerTooltip: t("productName") as string,
      fixedType: 'left'
    },
    {
      field: 'unitName',
      headerText: "Unit",
      width: 150,
      headerTooltip: t("Unit") as string,
      fixedType: 'left'
    },
    
    {
      field: 'quantity',
      type: 'number',
      editType: 'numeric',
      format: {
        decimalScale: typeDecimal('quantity')
      },
      editEnable: false,
      headerText: "purchaseQuantity",
      visible: watch('textField1') === 'PBSL',
      textAlign: 'right',
      width: 160,
      minWidth: 110,
      maxWidth: 200
    }, 
    {
      field: 'mass',
      type: 'number',
      editType: 'numeric',
      format: {
        decimalScale: typeDecimal('quantity')
      },
      editEnable: false,
      headerText: "QuantityCalculationMoney",
      visible: watch('textField1') === 'PBKL',
      textAlign: 'right',
      width: 160,
      minWidth: 110,
      maxWidth: 200
    }, 
    {
      field: 'unitPrice',
      type: 'number',
      editType: 'numeric',
      format: {
        decimalScale: typeDecimal('unitPriceOversea')
      },
      editEnable: false,
      headerText: "UnitPrice",
      visible: watch('textField1') === 'PBGT',
      textAlign: 'right',
      width: 160,
      minWidth: 110,
      maxWidth: 200
    },
    {
      field: 'amount',
      type: 'number',
      editType: 'numeric',
      format: {
        decimalScale: typeDecimal('overseaMoney')
      },
      editEnable: false,
      headerText: "amount",
      visible: watch('textField1') === 'PBGT',
      textAlign: 'right',
      width: 160,
      minWidth: 110,
      maxWidth: 200
    },
    {
      field: 'decimalField3',
      type: 'number',
      editType: 'numeric',
      fixedType: 'right',
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      },
      editEnable: true,
      headerText: "Purchase cost",
      visible: true,
      textAlign: 'right',
      width: 160,
      minWidth: 110,
      maxWidth: 200
    }
  ]
  const handleFormOpened = async () => {
    if (!isObjEmpty(data)) {
      setValue('details', data.details ?? [])
      setValue('listPurchaseCost', data.listPurchaseCost ?? [])
      setValue('boolField1', data.boolField1)
      setValue('textField1', data.textField1)
      setValue('decimalField10', data.decimalField10)
    }
  }

  const handleCancel = () => {
    handleClose()
  }

  const dataSourceChange = (val: any) => {
    setDataDetail(val)
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color="primary" disabled={checkInit === 1} onClick={onSubmit} className="me-1">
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
    const _data = getValues()
    const purchaseCost = _data.decimalField10
    const sum = sumValue(dataDetail, 'decimalField3', 0)

    if (purchaseCost !== sum) {
      messageBoxError(t, 'ErrorAllocationPurchaseCost_1')
      return 1
    }
    updateActionApi({
      Action: 'AllocationPurchaseCost',
      Screen: 'PurchaseOrder',
      JData: JSON.stringify({
        id: data.id,
        boolField1: _data.boolField1,
        decimalField10: _data.decimalField10,
        textField1: _data.textField1,
        details: JSON.stringify(getValues('details').map(a => ({ id: a.id, decimalField3: a.decimalField3 })))
      })
    }).unwrap()
      .then((a: any) => {
        if (a?.errors !== '') {
          notificationError(t('AllocationFail'))
        } else {
          notificationSuccess(t('AllocationSuccess'))
          handleCancel()
        }
      })
  }

  const onCellChange = (props: CellChangeArgs<IFDataPurchaseOrderDetail>, handleCallback: any) => {
    const item: IFDataPurchaseOrderDetail = props.rowData
    const { indexRow, field, rowsData, value } = props
    if (field === 'decimalField3') {
      if (getValues('textField1') === 'TN' || isNumberEmptyOrZero(getValues('decimalField10'))) {
        rowsData[indexRow].decimalField3 = value
        setValue('decimalField10', sumValue(rowsData, 'decimalField3', 0))
      }
    }

    setTimeout(() => {
      handleCallback(item, indexRow)
    }, 100)
  }
  return (
    <Fragment>
      <Modal
        isOpen={openModal}
        toggle={handleCancel}
        className='modal-dialog-centered modal-fullsize'
        onOpened={handleFormOpened}
        onClosed={() => {
          setData()
        }}
        contentClassName='p-0'
        backdrop='static'
        keyboard={false}
      >
        <ModalHeader
          handleModal={handleCancel}
          title={'AllocationPurchaseCost'}
          stageId={`${userSubject.PurchaseOrder}_${"AllocationPurchaseCost"}`}
        />
        <Scrollbars
          autoHide
          universal
          autoHeight
          autoHeightMax={windowSize.innerHeight - (105)}
          autoHeightMin={windowSize.innerHeight - (105)}>
          <ModalBody>
            <div className="">
              <Row className='mt-50'>
                <Col lg={4} md={4} xs={12}>
                  <CheckboxInput
                    control={control}
                    label={''}
                    text={t('GetFromTabPurchaseCost')}
                    inLine={false}
                    labelSize='label-medium'
                    name='boolField1'
                    callback={(a: any) => {
                      if (a) {
                        setValue('decimalField10', sumValue(getValues('listPurchaseCost'), 'amountCost', 0))
                      } else {
                        setValue('decimalField10', data.decimalField10)
                      }
                      setTimeout(() => {
                        setPurchaseCost({
                          data: dataDetail,
                          getValues,
                          setData: setDataDetail
                        })
                      }, 200)
                    }}
                  />
                </Col>
                <Col lg={4} md={4} xs={12}>
                  <NumericInputCustom
                    control={control}
                    name='decimalField10'
                    label={t('TotalPurchaseCost')}
                    labelSize='label-large'
                    inLine={false}
                    decimalScale={typeDecimal('exchangeMoney')}
                    disabled={watch('boolField1')}
                    callback={() => {
                      setPurchaseCost({
                        data: dataDetail,
                        getValues,
                        setData: setDataDetail
                      })
                    }}
                  />
                </Col>
                <Col lg={4} md={4} xs={12}>
                  <SelectTableBox
                    control={control}
                    name="textField1"
                    label={t("TypeAllocation")}
                    labelSize="label-medium"
                    options={optionLoaiPhanbo}
                    inLine={false}
                    isClearable={true}
                    placeholder={t("")}
                    callback={() => {
                      setPurchaseCost({
                        data: dataDetail,
                        getValues,
                        setData: setDataDetail
                      })
                    }}
                  />
                </Col>
              </Row>
            </div>
            <div className='mt-1'>
              <GridComponent
                key={'parent'}
                dataSource={watch('details')}
                editAble={!watch('boolField1')}
                summary={true}
                onDataChange={dataSourceChange}
                onCellChange={onCellChange}
                showToolbar={false}
                columns={headerColumns ?? []}
                allowResizing
                t={t}
                format={{
                  decimalSeparator: configNumber.decimalSeparatorDisplay,
                  thousandSeparator: configNumber.thousandSeparatorDisplay,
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

export default ModaAllocationPurchaseCost