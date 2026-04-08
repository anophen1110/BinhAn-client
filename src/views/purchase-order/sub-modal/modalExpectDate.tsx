import { Fragment, useContext, useEffect, useState } from 'react'
import { Modal, ModalBody, Button, Row, Col } from 'reactstrap'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import ModalHeader from "@components/modal-header"
import { IContext, PurchaseOrderContext } from '../useContext'
import { usePurchaseOrder } from '../hooks'
import { IExpectedDelivery } from '@src/domain/models/IExpectedDelivery'
import { commandSettingsDefault, configNumber, generateUUID, isObjEmpty } from '@src/utility/Utils'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { messageBoxError, notificationSuccess } from '@components/notifications'
import { connectString } from '@src/utility/context/map-object'
import { sumValue } from '@src/utility/hooks/sumValue'
import moment from 'moment'
import { Trash2 } from 'becoxy-icons'
import { ColumnTable, GridComponent } from 'es-grid-template'
import { CellChangeArgs } from 'es-grid-template/lib/grid-component/type'
import { CommandClick } from 'rc-master-ui/es/table/interface'
import { userSubject } from '@src/configs/acl/ability'

const ModalExpectedDate = () => {
  const { t } = useTranslation()
  // ** Props
  const {
    openModalPO, handleModalPO, windowSize, setDataSetPO, dataSetPO
  } = useContext<IContext>(PurchaseOrderContext)
  const { addRangeExpectedDeliveryApi } = usePurchaseOrder()
  const [dataTable, setDataTable] = useState<any[]>([])
  const [defaultValue, setdefaultValue] = useState<IExpectedDelivery>({})
  const [dataSelected, setDataSelected] = useState<any>({})
  const [dataDetailOrigin, setDataDetailOrigin] = useState<any>([])
  const [dataDetail, setDataDetail] = useState<any>([])
  const [dataImported, setDataImported] = useState<any>([])

  const handleModalOpened = () => {
    if (!isObjEmpty(dataSetPO.modalED)) {
      let list: any[]
      setDataTable(dataSetPO.modalED?.listPurchaseProduct ?? [])
      dataSetPO.modalED?.listPurchaseProduct?.forEach((element: any) => {
        if (element.importWarehouseProduct?.length > 0) {
          list = [...(list ?? []), ...element.importWarehouseProduct]
        }
      })
      setTimeout(() => {
        setDataImported(list)
      }, 100)

      setDataDetailOrigin(dataSetPO.modalED?.items?.map((a: any) => ({
        ...a,
        rowId: a.id,
        actualQuantityImported: list?.find((b: any) => moment(b.expectedDate).format('dd/MM/yyyy') === moment(a.expectedDate).format('dd/MM/yyyy'))?.quantityImported
      })) ?? [])
    }
  }

  useEffect(() => {
    setDataDetail(dataDetailOrigin.filter((a: any) => a.purchaseProductId === dataSelected?.rowId))
    setdefaultValue({ purchaseProductId: dataSelected?.rowId, rowId: generateUUID() })
  }, [dataSelected])

  const commandClick = (item: CommandClick) => {
    const rowDelete = dataDetail[item.index]
    setDataDetailOrigin(dataDetailOrigin.filter((a: any) => a.rowId !== rowDelete.rowId))
    setDataDetail(item.rows)
    mappingPurchaseProductExpectedQty(item.rows ?? [])
  }

  const handleModalClosed = () => {
    setDataSetPO((old: any) => ({ ...old, modalED: {} }))
    setDataDetailOrigin([])
    setDataDetail([])
    setDataSelected({})
  }

  const handleCancel = () => {
    handleModalPO('modalED')
  }
  const submit = () => {
    for (let i: number = 0; i < dataTable.length; i++) {
      const product = dataTable[i]
      const rowIndex = i + 1
      if (product.quantity < product.quantityExpected) {
        setDataSelected(product)
        messageBoxError(t, connectString(t, ['Product', 'row', rowIndex.toString(), ': ', 'QuantityExpectedDes', '<=', 'purchaseQuantity']))
        return
      }
    }

    for (let i: number = 0; i < dataDetailOrigin.length; i++) {
      const row: IExpectedDelivery = dataDetailOrigin[i]
      const product = dataTable.find((a: any) => row.purchaseProductId === a.rowId)
      const listchild: any[] = dataDetailOrigin.filter((a: any) => row.purchaseProductId === a.purchaseProductId).map((a: any) => a.rowId)
      const rowIndex = listchild.indexOf(row.rowId) + 1
      if (isNullOrUndefined(row.quantityExpected)) {
        setDataSelected(product)
        messageBoxError(t, connectString(t, ['Row', rowIndex.toString(), ': ', 'requestEnter', 'QuantityExpected']))
        return
      } else if (isNullOrUndefined(row.expectedDate)) {
        setDataSelected(product)
        messageBoxError(t, connectString(t, ['Row', rowIndex.toString(), ': ', 'requestEnter', 'expectedDate']))
        return
      }
    }

    addRangeExpectedDeliveryApi({
      listGuidPurchaseProduct: dataTable?.map((a: any) => a.id),
      list: dataDetailOrigin?.map((a:any) => ({...a, fieldId: a.rowId})) ?? []
    }).unwrap()
      .then((rs: any) => {
        if (isNullOrUndefined(rs.error) || rs.errors.length === 0) {
          handleCancel()
          notificationSuccess(t('UpdateSuccess'))
        } else {
          notificationSuccess(t('Failure'))
        }
        // }
      })
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color='primary' onClick={submit} className='update-btn update-todo-item me-1'>
          {t('Save')}
        </Button>
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const parentColumns: ColumnTable[] = [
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
      field: 'productName',
      headerText: "Product",
      editType: 'text',
      fixedType: 'left',
      visible: true,
      width: 300,
      maxWidth: 350,
      minWidth: 150
    },
    {
      field: 'unitName',
      headerText: "Unit",
      editType: 'text',
      visible: true,
      width: 100,
      minWidth: 100,
      maxWidth: 100
    },
    {
      field: 'quantity',
      headerText: "purchaseQuantity",
      type: 'number',
      editType: 'numeric',
      visible: true,
      width: 110,
      minWidth: 100,
      maxWidth: 130,
      textAlign: 'right'
    },
    {
      field: 'actualQuantityImported',
      headerText: "QtyImport",
      type: 'number',
      editType: 'numeric',
      visible: true,
      width: 110,
      minWidth: 100,
      maxWidth: 130,
      textAlign: 'right'
    },
    {
      field: 'quantityExpected',
      headerText: "QuantityExpected",
      type: 'number',
      editType: 'numeric',
      visible: true,
      width: 110,
      minWidth: 100,
      maxWidth: 130,
      textAlign: 'right'
    }
  ]
  
  const onParentCellChange = (props: CellChangeArgs<any>, handleCallback: any) => {
    const { rowData, indexRow } = props
    handleCallback(rowData, indexRow)
  }

  const commandItems: any = [{ id: 'DELETE', title: '', icon: <Trash2 fontSize={16} />, tooltip: t("Delete") }]
  const headerColumns: ColumnTable[] = [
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
      field: 'actualQuantityImported',
      headerText: "QtyImport",
      type: 'number',
      editType: 'numeric',
      visible: true,
      width: 110,
      minWidth: 100,
      maxWidth: 130,
      textAlign: 'right'
    },
    {
      field: 'quantityExpected',
      headerText: "QuantityExpected",
      type: 'number',
      editType: 'numeric',
      editEnable: true,
      visible: true,
      width: 110,
      minWidth: 100,
      maxWidth: 130,
      textAlign: 'right'
    },
    {
      field: 'expectedDate',
      headerText: "expectedDate",
      type: 'date',
      editType: 'date',
      editEnable: true,
      visible: true,
      width: 180,
      minWidth: 180,
      maxWidth: 180,
      textAlign: 'center'
    },
    {
      field: 'note',
      headerText: "Note",
      editType: 'text',
      editEnable: true,
      visible: true,
      width: 220,
      minWidth: 300,
      maxWidth: 200
    },
    {
      field: 'command',
      visible: true,
      textAlign: "center",
      fixedType: 'right',
      width: 50,
      minWidth: 50,
      maxWidth: 50,
      commandItems
    }
  ]

  const mappingPurchaseProductExpectedQty = (child: any[]) => {
    setDataTable(dataTable.map((a: any) => {
      if (a.id === child[0]?.purchaseProductId) {
        return { ...a, quantityExpected: sumValue(child, 'quantityExpected', 0) }
      } else {
        return a
      }
    }))
  }
  const onCellChange = (props: CellChangeArgs<any>, handleCallback: any) => {
    const { rowData, indexRow, field, rowsData } = props
    rowData.isChange = true
    if (dataDetailOrigin.some((a: any) => a.rowId === rowData.rowId)) {
      setDataDetailOrigin(dataDetailOrigin.map((a: any) => {
        if (a.rowId === rowData.rowId) {
          return rowData
        } else {
          return a
        }
      }))
    } else {
      setDataDetailOrigin([...dataDetailOrigin, rowData])
    }
    if (field === 'quantityExpected') {
      rowsData[indexRow] = rowData     
      mappingPurchaseProductExpectedQty(rowsData ?? [])
    }
    if (field === 'expectedDate') {
      rowData.actualQuantityImported = dataImported?.find((b: any) => moment(b.importDate).format('dd/MM/yyyy') === moment(rowData.expectedDate).format('dd/MM/yyyy'))?.quantityImport
    }
    handleCallback(rowData, indexRow)
  }

  const toolbarBottomItems: any[] = [{ key: 'ADD', title: 'Add item', label: 'Add item', position: 'Bottom', align: 'left' }]

  const dataParentSourceChange = (val: any) => {
    setDataTable(val)
  }

  const dataSourceChange = (val: any) => {
    setDataDetail(val)
  }

  // const formSchema = yup.object().shape({
  //   quantityExpected: yup.number().nullable().min(0, connectString(t, ['requestEnter', 'QuantityExpected'])),
  //   expectedDate: yup.date().required(connectString(t, ['requestChoose', 'expectedDate'])).typeError(connectString(t, ['requestChoose', 'expectedDate']))
  // })
  
  return (
    <Modal
      isOpen={openModalPO.modalED}
      toggle={handleCancel}
      contentClassName='p-0'
      className='modal-dialog-centered modal-xl modal-tabs'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop={'static'}
      keyboard={false}
    >
      <ModalHeader typeModal={'View'} handleModal={handleCancel} title='ExpectedDelivery' stageId={`${userSubject.PurchaseOrder}_${"ExpectedDelivery"}`} />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMax={windowSize.innerHeight - 280}
        autoHeightMin={windowSize.innerHeight - 280}>
        <ModalBody className='p-1'>
          <Row>
            <Col md={7} xs={12}>
              <div className="box form-box__border d-flex flex-column pt-2 ps-0 pe-0 pb-0">
                <h5 className="m-0 form-box__border--title">{t('Product')}</h5>
                <GridComponent
                  id={'parent'}
                  key={'parent'}
                  dataSource={dataTable}
                  onDataChange={dataParentSourceChange}
                  onCellChange={onParentCellChange}
                  defaultValue={{}}
                  columns={parentColumns}
                  commandSettings={commandSettingsDefault}
                  t={t}
                  rowSelected={(a) => setDataSelected(a.rowData)}
                  format={{
                    decimalSeparator: configNumber.decimalSeparatorDisplay,
                    thousandSeparator: configNumber.thousandSeparatorDisplay
                  }}
                />
              </div>
            </Col>
            <Col md={5} xs={12}>
              <div className="box form-box__border d-flex flex-column pt-2 ps-0 pe-0 pb-0">
                <h5 className="m-0 form-box__border--title">{t('ExpectedDelivery')}</h5>
                <GridComponent
                  id={'child'}
                  key={'child'}
                  showToolbar={false}
                  dataSource={dataDetail}
                  onDataChange={dataSourceChange}
                  onCellChange={onCellChange}
                  defaultValue={defaultValue}
                  columns={headerColumns ?? []}
                  commandSettings={commandSettingsDefault}
                  commandClick={commandClick}
                  t={t}
                  toolbarItems={toolbarBottomItems}
                  editAble={!isObjEmpty(dataSelected)}
                  format={{
                    decimalSeparator: configNumber.decimalSeparatorDisplay,
                    thousandSeparator: configNumber.thousandSeparatorDisplay
                  }}
                  // validate={formSchema}
                  showEmptyText={false}
                />
              </div>
            </Col>
          </Row>
        </ModalBody>
      </Scrollbars>
      <div
        className='d-flex justify-content-end p-1'
        style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
      >
        {renderFooterButtons()}
      </div>
    </Modal>
  )
}

export default ModalExpectedDate