// ** React Imports
import { Fragment, useContext, useState } from 'react'
// ** Third Party Components
import {
  Button,
  Modal
} from 'reactstrap'
// ** Styles Imports
import ModalHeader from '@components/modal-header'
import '@react-pdf-viewer/print/lib/styles/index.css'
import * as Icon from 'becoxy-icons'
import { ColumnTable, GridComponent } from 'es-grid-template'
import { useTranslation } from 'react-i18next'
import { IContext, RequestAQuoteContext } from '../useContext'
import Scrollbars from 'react-custom-scrollbars-2'
//toolbar
const ModalVersion = (props:any) => {
  const { t } = useTranslation()
  // ** Props
  const {
    openModal,
    handleModal,
    windowSize,
    setDataItem
  } = useContext<IContext>(RequestAQuoteContext)

  const {dataTicket, setDataTicket} = props

  const [data, setData] = useState<any>()

  const handleModalOpened = () => {
    setData(dataTicket)
  }
  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    setDataTicket({})
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModalClosed()
    setData([])
    setDataTicket([])
    handleModal('modalVersion')
  }

  const commandClick = (val: any) => {
    if (val.id === 'VIEW') {
      setDataItem(val.rowData)
      handleModal('modalDetail')
    }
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
  const commandItems: any[] = [{ id: 'VIEW', title: '', icon: <Icon.Eye fontSize={16} />, tooltip: "Xem" }]
  const headerColumns: ColumnTable<any>[] = [
    {
      field: '#',
      headerText: 'STT',
      textAlign: 'center',
      width: 70,
      minWidth: 70,
      maxWidth: 70,
      fixedType: 'left'
    },
    {
      field: 'version',
      type: 'string',
      headerText: 'Version',
      width: 80
    },
    {
      field: 'createdDate',
      type: 'date',
      headerText: 'Created Date',
      textAlign:'center',
      width: 200
    },
    {
      field: 'command',
      headerText: 'Xem',
      visible: true,
      width: 50,
      textAlign: 'center',
      fixedType: 'right',
      commandItems
    }
  ]

  return (
    <Fragment>
      <Modal
        isOpen={openModal.modalVersion}
        toggle={() => handleModal('modalVersion')}
        className='modal-dialog-centered modal-lg'
        contentClassName='p-0'
        onOpened={handleModalOpened}
        onClosed={handleModalClosed}
      >
        <ModalHeader
          handleModal={() => handleModal('modalVersion')}
          title={'Version'}
          typeModal={'View'}
        />
        <Scrollbars
          autoHide
          universal
          autoHeight
          autoHeightMax={windowSize.innerHeight - 210}
        >
          <div className='p-1'>
            <GridComponent
              key={'version'}
              dataSource={data}
              columns={headerColumns}
              commandClick={commandClick}
              editAble={false}
              t={t}
            />
          </div>
        </Scrollbars>
        <div
          className='d-flex justify-content-end p-1'
          style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
        >
          {renderFooterButtons()}
        </div>
      </Modal>
    </Fragment>
  )
}

export default ModalVersion