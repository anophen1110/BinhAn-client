// ** React Imports
import { Fragment, useContext } from 'react'
import { Modal, ModalBody, Button } from 'reactstrap'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { IContext, PurchaseTrackContext } from './useContext'
import { messageBoxError, notificationError, notificationSuccess } from '@components/notifications'
import ModalHeader from '@components/modal-header'
import { usePurchaseOrder } from '../purchase-order/hooks'
import classNames from 'classnames'
import { configNumber, typeDecimal } from '@src/utility/Utils'
import { IExpectedDelivery } from '@src/domain/models/IExpectedDelivery'
import { GridComponent } from 'es-grid-template'
import { CellChangeArgs, IOnPastedProps, ToolbarItem } from 'es-grid-template/lib/grid-component/type'
import { renderColumnsDetail } from './columns'
import { userSubject } from '@src/configs/acl/ability'
import { sumValue } from '@src/utility/hooks/sumValue'
import { connectString } from '@src/utility/context/map-object'

const ModalComponent = ({ children }: any) => {
  const { t } = useTranslation()
  const { addRangeExpectedDeliveryApi } = usePurchaseOrder()
  const {
    openModal, handleModal, typeModal, windowSize, dataItem, setDataItem, dataTableModal, setDataTableModal
  } = useContext<IContext>(PurchaseTrackContext)
  const heightModal = windowSize.innerHeight - 180

  const defaultValue: any = {
    purchaseProductId: dataItem[0]?.purchaseProductId,
    productCodeKh: dataItem[0]?.productCodeKh,
    productNameKh: dataItem[0]?.productNameKh,
    productCode: dataItem[0]?.productCode,
    productName: dataItem[0]?.productName
  }

  const headerColumns = renderColumnsDetail({
  })

  const handleModalOpened = () => {
    if (dataItem.length > 0) {
      setDataTableModal(dataItem)
    }
  }

  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    setDataItem({})
    setDataTableModal([])
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModal()
    setDataTableModal([])
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color='primary' onClick={onSubmit} className='update-btn update-todo-item me-1'>
          {t('Save')}
        </Button>
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const onSubmit = () => {
    const obj: any = dataTableModal.map((item: IExpectedDelivery, key: any) => {
      return ({ ...item, displayOrder: key })
    })
    if (sumValue(dataTableModal, 'quantityExpected', 0) > dataTableModal[0].quantity) {
      messageBoxError(t, connectString(t, ['PlannedQuantity', '<=', 'purchaseQuantity']))
      return
    }
    addRangeExpectedDeliveryApi({ listGuidPurchaseProduct: [obj[0]?.purchaseProductId], list: obj ?? [] })
      .unwrap()
      .then((rs: any) => {
        if (rs.errors.length > 0) {
          notificationError(t('editFail'))
        } else {
          notificationSuccess(t('editSuccess'))
          handleCancel()
        }
      })
      .catch()
  }

  const onCellChange = (props: CellChangeArgs<IExpectedDelivery>, handleCallback: any) => {
    const { rowData, indexRow } = props

    const updatedRow = {
      ...rowData,
      isChange: true
    }

    handleCallback(updatedRow, indexRow)
  }

  const onCellPaste = async (props: IOnPastedProps, handleCallback: any) => {
    const newdata: any[] = props.pasteData ?? []
    handleCallback(newdata)
  }

  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {

    }
  }

  const dataSourceChange = (val: any) => {
    setDataTableModal(val)
  }

  const toolbarBottomItems: ToolbarItem[] = [
    { key: 'ADD', title: 'Add item', label: 'Add item', position: 'Bottom', align: 'left' },
    { key: 'INSERT_AFTER', title: 'Insert item after', label: 'Insert item after', position: 'Bottom', align: 'left' },
    { key: 'INSERT_BEFORE', title: 'Insert item before', label: 'Insert item before', position: 'Bottom', align: 'left' },
    { key: 'DUPLICATE', title: 'Duplicate', label: 'Duplicate', position: 'Bottom', align: 'left' },
    { key: 'DELETE', title: 'Delete all item', label: 'Delete all item', position: 'Bottom', align: 'left' }
  ]

  return (
    <Modal
      isOpen={openModal && typeModal === 'Edit'}
      toggle={handleModal}
      className={classNames('modal-dialog-centered modal-xl')}
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop={'static'}
      keyboard={false}
    >
      <ModalHeader typeModal={typeModal?.value} handleModal={handleCancel} title='TrackPurchase' stageId={`${userSubject.PurchaseTrack}_${"UpdateDeliveryDate"}`} />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMax={heightModal}>
        <ModalBody>
          <section>
            <div className='box form-box__border mb-2'>
              <h5 className="m-0 form-box__border--title">{t('UpdateDeliveryDate')}</h5>
              <GridComponent
                key={'dataCEE'}
                dataSource={dataTableModal}
                minHeight={400}
                summary={true}
                onDataChange={dataSourceChange}
                defaultValue={defaultValue}
                toolbarItems={toolbarBottomItems}
                showToolbar={false}
                columns={headerColumns ?? []}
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
                editAble={true}
                showEmptyText={false}
              />
            </div>
            {children}
          </section>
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

export default ModalComponent