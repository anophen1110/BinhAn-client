// ** React Imports
import { Fragment, useContext } from 'react'
import {getToken} from '@src/infra/api/auth'
// ** Third Party Components
import { Viewer, Worker } from '@react-pdf-viewer/core'
import {
  Modal,
  Button
} from 'reactstrap'
// ** Styles Imports
import { useTranslation } from 'react-i18next'
import ModalHeader from '@components/modal-header'
import { IContext,  RequestAQuoteContext } from '../useContext'
import { BASE_URL } from '@src/domain/constants'
import { printPlugin } from '@react-pdf-viewer/print'
import '@react-pdf-viewer/print/lib/styles/index.css'
//toolbar
import {toolbarPlugin, ToolbarSlot, TransformToolbarSlot } from '@react-pdf-viewer/toolbar'
import Scrollbars from 'react-custom-scrollbars-2'
const ModalViewPDF = () => {
  const { t } = useTranslation()
  // ** Props
  //const defaultLayoutPluginInstance = defaultLayoutPlugin()
  const printPluginInstance = printPlugin()
  const { print } = printPluginInstance

  const toolbarPluginInstance = toolbarPlugin()
  const { renderDefaultToolbar, Toolbar } = toolbarPluginInstance
  
  const transform: TransformToolbarSlot = (slot: ToolbarSlot) => ({
    ...slot,
    // These slots will be empty
    Open: () => <></>,
    ShowProperties: () => <></>,
    ShowPropertiesMenuItem: () => <></>,
    SwitchTheme: () => <></>
  })

  const {
    openModal,
    handleModal,
    windowSize,
    dataItemQuotation,
    setDataItemQuotation
  } = useContext<IContext>(RequestAQuoteContext)

  const handleModalOpened = () => {

  }

  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    setDataItemQuotation({})
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModal('modalPrint')
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color="primary" onClick={print} className="update-btn update-todo-item me-1">
          {t("Print")}
        </Button>
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  return (
    <Fragment>
      <Modal
        isOpen={openModal.modalPrint}
        toggle={() => handleModal('modalPrint')}
        className='modal-dialog-centered modal-xl'
        contentClassName='p-0'
        onOpened={handleModalOpened}
        onClosed={handleModalClosed}
      >
        <ModalHeader
          handleModal={() => handleModal('modalPrint')}
          title={'PrintQuotation'}
          typeModal={'View'}
        />
        <div
          style={{
            alignItems: 'center',
            backgroundColor: '#eeeeee',
            borderBottom: '1px solid rgba(0, 0, 0, 0.1)',
            display: 'flex',
            padding: '0.25rem'
          }}
        >
          <Toolbar>{renderDefaultToolbar(transform)}</Toolbar>
        </div>
        <Scrollbars
          autoHide
          universal
          autoHeight
          autoHeightMin={windowSize.innerHeight - 210}
          autoHeightMax={windowSize.innerHeight - 210}>
          <div>
            <Worker workerUrl="https://unpkg.com/pdfjs-dist@2.4.456/build/pdf.worker.min.js">
              <Viewer
                fileUrl={`${BASE_URL}/api/quotation/print/${dataItemQuotation?.id}`}
                defaultScale={1.5}
                httpHeaders={{Authorization: `Bearer ${getToken()}`}}
                plugins={[toolbarPluginInstance, printPluginInstance]}
              />
            </Worker>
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

export default ModalViewPDF