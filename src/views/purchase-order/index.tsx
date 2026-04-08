import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { PurchaseOrderContext } from './useContext'
import Table from './table'
import ModalComponent from './modal'
import { useTranslation } from "react-i18next"
import ModalComponentView from './modalView'
import ModalProcess from './sub-modal/modalProcess'
import ModalViewPDF from './sub-modal/modalViewPDF'
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import ModalExpectedDate from './sub-modal/modalExpectDate'
import ModalPayment from './sub-modal/modalPayment'
import ModalInvoice from './sub-modal/modalInvoice'
import { ShareModalContext } from '../shared-modal/useContext'
import ModalRequestInspection from './sub-modal/modal-request-inspection'
import ModalReturnOrder from './sub-modal/modalReturnOrder'
// import { GuidSidebar } from '@esvndev/es-template-help'

const title = 'Purchase order'
// const stateId = userSubject.PurchaseOrder

const OrderPage = () => {
  const { t } = useTranslation()
  const ability = useAbility(AbilityContext)

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const [windowSize, setWindowSize] = useState(getWindowSize())
  const [dataModalDetail, setDataModalDetail] = useState({})

  const [dataExpectedDelivery, setdataExpectedDelivery] = useState<any[]>([])
  const [openModalPO, setOpenModalPO] = useState<any>({
    modalDiscount: false,
    modalAddress: false,
    sidebarPR: false,
    sidebarPC: false,
    sidebarPI: false,
    modal: false,
    modalER: false,
    sidebarServiceAdd: false,
    modalView: false,
    sidebarDetail: false,
    sidebarRelated: false,
    sidebarInvoice: false,
    sidebarPayment: false,
    modalInventory: false,
    modalPrint: false,
    modalED: false,
    sbED: false,
    modalPayment: false,
    modalInvoice: false,
    requestInspection: false,
    allocationPurchaseCost: false,
    returnOrder: false
  })

  const [dataSetPO, setDataSetPO] = useState<any>({
    errorDetail: {},
    modalInventory: {},
    modal: {},
    sidebarServiceAdd: {},
    modalView: {},
    currency: '',
    vendorCode: '',
    itemPrint: '',
    sbED: {},
    modalED: {},
    modalPayemnt: {},
    allocationPurchaseCost: {},
    modalInvoice: {},
    requestInspection: {},
    returnOrder: {}
  })
  const [typeModalPO, setTypeModalPO] = useState<any>({
    modal: { value: '' },
    sidebarServiceAdd: { value: '' },
    modalView: { value: '' },
    sidebarRelated: { value: '' },
    sidebarInvoice: { value: '' },
    sidebarPayment: { value: '' },
    sbED: { value: '' },
    exportExcel: { value: '' }
  })

  const [dataPurchaseRequest, setDataPurchaseRequest] = useState<any>({})

  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize(getWindowSize())
    }
    window.addEventListener('resize', handleWindowResize)
    return () => {
      window.removeEventListener('resize', handleWindowResize)
    }
  }, [])


  const handleModalPO = (name: string) => {
    setOpenModalPO((old: any) => ({ ...old, [name]: !openModalPO[name] }))
  }

  //sharemodal: inventory
  const [dataInventory, setDataInventory] = useState<any[]>([])
  const [openModalInventory, setOpenModalInventory] = useState<boolean>(false)
  const handleOpenModalInventory = () => { setOpenModalInventory(!openModalInventory) }

  return (
    <Fragment>
      <Helmet>
        <title>{t(title)}</title>
      </Helmet>
      <ShareModalContext.Provider value={{
        handleOpenModalInventory,
        openModalInventory,
        dataInventory,
        setDataInventory,
        windowSize
      }}>
        {ability.can(userAction.OPEN, userSubject.PurchaseOrder) && <PurchaseOrderContext.Provider value={{
          typeModalPO,
          setTypeModalPO,
          dataSetPO,
          setDataSetPO,
          handleModalPO,
          openModalPO,
          setOpenModalPO,
          dataModalDetail,
          setDataModalDetail,
          windowSize,
          handleOpenModalInventory,
          openModalInventory,
          dataInventory,
          setDataInventory,
          dataPurchaseRequest,
          setDataPurchaseRequest,
          setdataExpectedDelivery,
          dataExpectedDelivery
        }} >
          <div className='app-user-list'>
            <Table />
            <ModalProcess />
            <ModalComponent />
            <ModalComponentView />
            <ModalViewPDF />
            <ModalInvoice />
            <ModalExpectedDate />
            <ModalPayment />
            <ModalRequestInspection />
            <ModalReturnOrder />
          </div>
        </PurchaseOrderContext.Provider>}
        {ability.cannot(userAction.OPEN, userSubject.PurchaseOrder) && (
          <NotPermission />
        )}
      </ShareModalContext.Provider>
    </Fragment>
  )
}
export default OrderPage