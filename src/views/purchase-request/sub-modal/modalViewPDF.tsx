// ** React Imports
import { Fragment, useContext, useState } from 'react'
import { getToken } from '@src/infra/api/menu'
// ** Third Party Components
import { LocalizationContext, LocalizationMap, Viewer, Worker } from '@react-pdf-viewer/core'
import {
  Modal,
  Button
} from 'reactstrap'
//import { defaultLayoutPlugin } from '@react-pdf-viewer/default-layout'
// ** Styles Imports
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import ModalHeader from '@components/modal-header'
import { BASE_URL } from '@src/domain/constants'
import { printPlugin } from '@react-pdf-viewer/print'
import '@react-pdf-viewer/print/lib/styles/index.css'
import '@react-pdf-viewer/core/lib/styles/index.css'
import '@react-pdf-viewer/toolbar/lib/styles/index.css'

//toolbar
import {toolbarPlugin, ToolbarSlot, TransformToolbarSlot } from '@react-pdf-viewer/toolbar'
import { PurchaseRequestContext } from '../useContext'
import { connectString } from '@src/utility/context/map-object'
import { userSubject } from '@src/configs/acl/ability'

const ModalViewPDF = () => {
  const { t } = useTranslation()

  const lag = window.localStorage.getItem('i18nextLng')
  const lang = lag ? lag : 'vi'
  const locale = require(`@public/assets/data/locales/${lang}.json`)
  
  // ** Props
  const printPluginInstance = printPlugin()
  const { print } = printPluginInstance

  const toolbarPluginInstance = toolbarPlugin()
  const { renderDefaultToolbar, Toolbar } = toolbarPluginInstance
  
  const transform: TransformToolbarSlot = (slot: ToolbarSlot) => ({
    ...slot,
    //Hide
    Open: () => <></>,
    ShowProperties: () => <></>,
    ShowPropertiesMenuItem: () => <></>,
    SwitchTheme: () => <></>,
    //Đang không sử dụng được
    GoToNextPage: () => <></>,
    GoToPreviousPage: () => <></>,
    GoToFirstPage: () => <></>,
    GoToFirstPageMenuItem: () => <></>,
    GoToLastPage: () => <></>,
    GoToLastPageMenuItem: () => <></>
  })

  const [l10n, setL10n] = useState(locale as any as LocalizationMap)
  const localizationContext = { l10n, setL10n }
  
  const {
    openModalPrint,
    handleModalPrint,
    windowSize,
    itemPrint
  } = useContext(PurchaseRequestContext)

  const handleModalOpened = () => {

  }
  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    
  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModalPrint()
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
    <LocalizationContext.Provider value={localizationContext}>
      <Fragment>
        <Modal
          isOpen={openModalPrint}
          toggle={handleModalPrint}
          className='modal-dialog-centered modal-xl'
          contentClassName='p-0'
          onOpened={handleModalOpened}
          onClosed={handleModalClosed}
        >
          <ModalHeader
            handleModal={handleModalPrint}
            title={connectString(t, ['Print', 'Purchase request'])}
            typeModal={'View'}
            stageId={`${userSubject.PurchaseRequest}_${"ViewPDF"}`}
          />
          <div
            className='rpv-core__viewer'
            style={{
              border: '1px solid rgba(0, 0, 0, 0.3)',
              display: 'flex',
              flexDirection: 'column',
              height: '100%'
            }}
          >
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
              autoHeightMax={windowSize.innerHeight - 180}>
              <div     
                style={{
                  flex: 1,
                  overflow: 'hidden'
                }}>
                <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js">
                  <Viewer
                    fileUrl={`${BASE_URL}/api/purchaserequest/print/${itemPrint}`}
                    defaultScale={1.5}
                    httpHeaders={{
                      Authorization: `Bearer ${getToken()}`
                    }}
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
          </div>
        </Modal>
      </Fragment>
    </LocalizationContext.Provider>
  )
}

export default ModalViewPDF