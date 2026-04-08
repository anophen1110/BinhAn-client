import { Scrollbars } from 'react-custom-scrollbars-2'
import { Button, Col, Row } from 'reactstrap'
import { useTranslation } from 'react-i18next'
import { Fragment, useContext, useEffect, useState } from 'react'
import ModalHeader from '@components/modal-header'
import Sidebar from '@components/sidebar'
import { IContext, PurchaseOrderContext } from '../useContext'
import { connectString } from '@src/utility/context/map-object'
import { sumValue } from '@src/utility/hooks/sumValue'
import { IExpectedDelivery } from '@src/domain/models/IExpectedDelivery'
import { configNumber, isObjEmpty, typeDecimal } from '@src/utility/Utils'
import { messageBoxError } from '@components/notifications'
import RowView from '@src/utility/component/RowView'
import moment from 'moment'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { GridComponent } from 'es-grid-template'
import { CellChangeArgs, IOnPastedProps, ToolbarItem } from 'es-grid-template/lib/grid-component/type'
import { renderColumnsSidebarExpectedDate } from '../columns'
import { userSubject } from '@src/configs/acl/ability'

export interface IFProps {
  parent: any
  openModal: boolean
  handleOpenModal: any
  typeModal?: string
}

const SidebarExpectedDate = (props: IFProps) => {
  // ** Props
  const { parent, openModal, handleOpenModal, typeModal } = props
  const { windowSize, setdataExpectedDelivery, dataExpectedDelivery } = useContext<IContext>(PurchaseOrderContext)
  const { t } = useTranslation()
  const [dataTable, setDataTable] = useState<any[]>([])
  const defaultValue = { purchaseProductId: parent.rowId }
  const [dataParent, setDataParent] = useState<any>({})
  const disableEdit = typeModal === 'View' || isObjEmpty(dataParent)
  const headerColumns = renderColumnsSidebarExpectedDate({
    typeModal
  })
  
  const onConfirm = () => {
    if (dataParent.quantity < dataParent.quantityExpected) {
      messageBoxError(t, connectString(t, ['requestEnter', 'QuantityExpectedDes', '<=', 'purchaseQuantity']))
      return
    }

    for (let i: number = 0; i < dataTable.length; i++) {
      const row: IExpectedDelivery = dataTable[i]
      const rowIndex = i + 1
      if (isNullOrUndefined(row.quantityExpected)) {
        messageBoxError(t, connectString(t, ['Row', rowIndex.toString(), ': ', 'requestEnter', 'QuantityExpected']))
        return
      } else if (isNullOrUndefined(row.expectedDate)) {
        messageBoxError(t, connectString(t, ['Row', rowIndex.toString(), ': ', 'requestEnter', 'expectedDate']))
        return
      }
    }
    setdataExpectedDelivery([...(dataExpectedDelivery ?? []).filter((a: any) => a.purchaseProductId !== dataParent.rowId), ...dataTable])
    handleOpenModal()
  }

  const onCellPaste = async (props: IOnPastedProps, handleCallback: any) => {
    const newdata: any[] = props.pasteData ?? []
    handleCallback(newdata)
  }

  const commandClick = (item:any) => {
    if (item.id === 'DELETE') {
      mappingPurchaseProductExpectedQty(dataTable)
      setDataTable(item.rows)
    }
  }

  useEffect(() => {
    mappingPurchaseProductExpectedQty(dataTable ?? [])
  }, [dataTable])

  useEffect(() => {
    setDataParent(parent)
  }, [parent])

  useEffect(() => {
    if (openModal === false) {
      setDataTable([])
    } else {
      const data: any[] = (dataExpectedDelivery ?? []).filter((a: any) => a.purchaseProductId === parent?.rowId)
      setDataTable(data.map((a: any) => ({
        ...a,
        actualQuantityImported: parent.importWarehouseProduct?.find((b: any) => moment(b.expectedDate).format('dd/MM/yyyy') === moment(a.expectedDate).format('dd/MM/yyyy'))?.quantityImported
      })))
    }
  }, [openModal])

  const mappingPurchaseProductExpectedQty = (child: any[]) => {
    const qtyEx = sumValue(child, 'quantityExpected', 0)
    // if (qtyEx > dataParent.quantity) {
    //   messageBoxError(t, connectString(t, ['requestEnter', 'QuantityExpectedDes', '<=', 'purchaseQuantity']))
    // }
    setDataParent({ ...parent, quantityExpected: qtyEx })
  }

  const toolbarBottomItems: ToolbarItem[] = [{ key: 'ADD', title: 'Add item', label: 'Add item', position: 'Bottom', align: 'left' }]

  const onCellChange = (props: CellChangeArgs<any>, handleCallback: any) => {
    const { rowData, indexRow, field } = props
    rowData.isChange = true
    if (field === 'quantityExpected') {
      mappingPurchaseProductExpectedQty(dataTable ?? [])
    }
    handleCallback(rowData, indexRow)
  }

  const dataSourceChange = (val: any) => {
    setDataTable(val)
  }

  return <Sidebar
    open={openModal}
    toggleSidebar={handleOpenModal}
    width={1000}>
    <Scrollbars
      className='customizer-content'
      style={{ height: `calc(${windowSize.innerHeight - 58}px)` }}>
      <ModalHeader typeModal={'View'} handleModal={handleOpenModal} title='ExpectedDelivery' stageId={`${userSubject.PurchaseOrder}_${"SidebarExpectedDelivery"}`} />
      <div className='modal-detail'>
        <div className="box form-box__border d-flex flex-column b-0 p-2 h-100">
          <Row className='gy-1'>
            <Col lg={12} md={12} xs={12}>
              <RowView label={t('Product')} labelSize='label-medium' data={`${dataParent.productCode} - ${dataParent.productName}`} />
            </Col>
            <Col lg={6} md={6} xs={12}>
              <RowView label={t('purchaseQuantity')} labelSize='label-medium' data={dataParent.quantity} />
            </Col>
            <Col lg={6} md={6} xs={12}>
              <RowView label={t('QuantityExpected')} labelSize='label-medium' data={dataParent.quantityExpected ?? 0} />
            </Col>
            <Col xs={12}>
              <GridComponent
                key={'dataCEEss'}
                rowKey={'rowId'}
                dataSource={dataTable}
                summary={true}
                onDataChange={dataSourceChange}
                defaultValue={defaultValue}
                toolbarItems={typeModal !== 'View' ? toolbarBottomItems : []}
                columns={headerColumns}
                commandClick={commandClick}
                onCellChange={onCellChange}
                onCellPaste={{
                  onPasted: onCellPaste
                }}
                allowResizing
                t={t}
                format={{
                  decimalSeparator: configNumber.decimalSeparatorDisplay,
                  thousandSeparator: configNumber.thousandSeparatorDisplay,
                  decimalScale: typeDecimal('quantity')
                }}
                editAble={!disableEdit}
                showEmptyText={false}
              />
            </Col>
          </Row>
        </div>
      </div>
    </Scrollbars>
    <div
      className="d-flex justify-content-end p-1"
      style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}>
      <Fragment>
        {typeModal !== 'View' && <Button color='primary' onClick={onConfirm} className='add-todo-item me-1'>
          {t('Confirm')}
        </Button>}
        <Button color='secondary' onClick={handleOpenModal} outline>
          {t('Close')}
        </Button>
      </Fragment>
    </div>
  </Sidebar>
}


export default SidebarExpectedDate