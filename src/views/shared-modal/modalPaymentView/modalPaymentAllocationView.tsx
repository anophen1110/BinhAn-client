// ** React Imports
import { Dispatch, Fragment, SetStateAction, useEffect, useState } from 'react'
import {
  Modal,
  ModalBody,
  Button,
  Row,
  Col
} from 'reactstrap'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import ModalHeader from "@components/modal-header"
import { IFDataPaymentInfomation } from '@src/domain/models/IPaymentInfomation'
import { formatDateTime } from '@src/utility/Utils'

import RowView from '@src/utility/component/RowView'
import { BeEditTable, IBeColumnTable, ICommandSettings, IWrapSettings } from 'be-table-template'
import { defaultNumericConfig } from '@src/domain/constants/constantConfigNumeric'
interface Props {
  parent: IFDataPaymentInfomation
  openModal: boolean
  setOpenModal: Dispatch<SetStateAction<boolean>>,
  listPRDetail: any[],
  dataItem: any
}
const ModalPaymentAllocationView = (prop: Props) => {
  const { parent, openModal, setOpenModal, listPRDetail, dataItem } = prop
  const { t } = useTranslation()
  const [dataTable, setDataTable] = useState<any>([])

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }
  const [windowSize, setWindowSize] = useState(getWindowSize())

  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize(getWindowSize())
    }
    window.addEventListener('resize', handleWindowResize)
    return () => {
      window.removeEventListener('resize', handleWindowResize)
    }
  }, [])

  useEffect(() => {
    if (openModal) {
      setDataTable(parent.child?.map((a: IFDataPaymentInfomation) => {
        const item = listPRDetail.find((b: any) => b.purchaseOrderId === a.recordId)
        return ({
          ...a,
          fieldId: a.id,
          purchaseDate: item?.purchaseDate,
          requestAmount: item?.requestAmount,
          requestAmountExchange: item?.requestAmountExchange
        })
      }) ?? [])
    } else {
      setDataTable([])
    }
  }, [openModal])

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
      field: 'recordCode',
      headerText: "Purchase order",
      editType: 'text',
      editEnable: false,
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'purchaseDate',
      type: 'datetime',
      editType: 'datetime',
      headerText: 'PurchaseDate',
      editEnable: false,
      template: (row: any) => formatDateTime(row.purchaseDate),
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    {
      field: 'requestAmount',
      type: 'number',
      editType: 'numeric',
      editEnable: false,
      headerText: 'requestAmount',
      width: 100,
      minWidth: 115,
      maxWidth: 130,
      textAlign: 'right'
    },
    {
      field: 'requestAmountExchange',
      type: 'number',
      editType: 'numeric',
      editEnable: false,
      headerText: 'requestAmountExchange',
      width: 100,
      minWidth: 115,
      maxWidth: 130,
      textAlign: 'right'
    },
    {
      field: 'amount',
      editType: 'numeric',
      type: 'number',
      editEnable: false,
      haveSum: true,
      headerText: 'PaymentAmount',
      width: 100,
      minWidth: 115,
      maxWidth: 130,
      textAlign: 'right'
    }
  ]

  const handleModalOpened = () => {

  }
  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    setOpenModal(false)
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const wrapSettings: IWrapSettings = { wrapMode: 'Header' }
  const commandSettings: ICommandSettings = {
    confirmDialog: true
  }
  const localConfig = localStorage.getItem('configNumeric')
  const config = localConfig ? JSON.parse(localConfig) : defaultNumericConfig
  return (
    <Modal
      isOpen={openModal}
      toggle={handleCancel}
      contentClassName='p-0'
      className='modal-dialog-centered modal-xl modal-detail'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop={'static'}
      keyboard={false}
    >
      <ModalHeader typeModal={'View'} handleModal={handleCancel} title='AllocationToOrder' />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMax={windowSize.innerHeight - 180}>
        <ModalBody>
          <div className="box form-box__border d-flex flex-column p-1 pt-0 b-0 h-100">
            <Row className='m-0'>
              <Col xs={12}>
                <RowView label='TotalMoneyPaymnet' type='number' inLine data={parent.amount} decimal={dataItem.currencyCode === 'VND' ? 0 : 2} />
              </Col>
              <Col lg={12} md={12} xs={12} className='mt-2'>
                <BeEditTable
                  key={'dataCEE'}
                  dataSource={dataTable}
                  showBottomToolbar={true}
                  showTopToolbar={false}
                  haveSum={true}
                  addDisable
                  editDisable
                  columns={headerColumns ?? []}
                  gridLines={'Both'}
                  commandSettings={commandSettings}
                  allowTextWrap={true}
                  wrapSettings={wrapSettings}
                  t={t}
                  format={{
                    decimalSeparator: config.decimalSeparatorDisplay,
                    thousandSeparator: config.thousandSeparatorDisplay
                  }}
                />
              </Col>
            </Row>
          </div>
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

export default ModalPaymentAllocationView