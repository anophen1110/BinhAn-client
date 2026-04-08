import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { PurchasedetailcommerceContext } from './useContext'
import Table from './table'
import { useTranslation } from "react-i18next"
import { ITypeModal } from "@src/domain/models"
import ModalComponent from './modal'
import ModalComponentOrder from "@src/views/purchase-order/modal"
import { PurchaseRequestContext } from '../purchase-request/useContext'
import ModalView from '../purchase-request/modal/modalView'
import { UPLTemplate } from './columns'
import ModalApproval from './modalApproval'
import TableTwo from "@src/views/purchase-item/sub-table/tableTwo"
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import { ShareModalContext } from '../shared-modal/useContext'
import { ImportWarehouseContext } from '../import-warehouse/useContext'
import { PurchaseOrderContext } from '../purchase-order/useContext'
import ModalRequestInspection from '../purchase-order/sub-modal/modal-request-inspection'

const title = 'PurchaseDetail'

const Purchasedetailcommerce = () => {
  const { t } = useTranslation()
  const ability = useAbility(AbilityContext)

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const [windowSize, setWindowSize] = useState(getWindowSize())
  const [openModal, setOpenModal] = useState(false)
  const [openModalInventory, setOpenModalInventory] = useState(false)
  const [openModalUPL, setOpenModalUPL] = useState(false)
  const [openModalAP, setOpenModalAP] = useState(false)
  const [openSidebarCV, setOpenSidebarCV] = useState(false)
  const [dataModalInventory, setDataModalInventory] = useState({})
  const [dataItem, setDataItem] = useState({})
  const [dataItemAP, setDataItemAP] = useState({})
  const [dataSidebarCV, setDataSidebarCV] = useState({})
  const [dataModalUPL, setDataModalUPL] = useState({})
  const [typeModal, setTypeModal] = useState<ITypeModal>('')
  const [typeChooseVendor, setTypeChooseVendor] = useState<string>('0')
  const [dataTableModal, setDataTableModal] = useState<Object[] | undefined>([])
  const [dataAtt, setDataAtt] = useState<any[]>([])
  const [dataDeleteAtt, setDataDeleteAtt] = useState<any[]>([])
  const [isExistOrder, setIsExistOrder] = useState(false)
  const [tableDetail, setTableDetail] = useState<any[]>([])
  const [dataModalIW, setDataModalIW] = useState<any>({
    tableDetail: [], delTableDetail: []
  })
  const [typeModalIW, setTypeModalIW] = useState<any>({
    modal: { value: '' }, modalView: { value: '' }, sidebarDetail: { value: '' }, process: { value: '' }, sidebarReceipt: { value: '' }
  })
  const [openModalIW, setOpenModalIW] = useState<any>({
    modal: false, modalView: false, sidebarDetail: false, inventory: false, process: false, sidebarOrder: false, sidebarReceipt: false
  })
  const [dataSetIW, setDataSetIW] = useState<any>({
    modal: {}, modalView: {}, sidebarDetail: {}, inventory: {}, process: {}, sidebarReceipt: {}
  })

  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize(getWindowSize())
    }
    window.addEventListener('resize', handleWindowResize)
    return () => {
      window.removeEventListener('resize', handleWindowResize)
    }
  }, [])
  const handleModalInventory = () => {
    setOpenModalInventory(!openModalInventory)
  }
  const handleModal = () => {
    setOpenModal(!openModal)
  }
  const handleModalUPL = () => {
    setOpenModalUPL(!openModalUPL)
  }
  const handleModalAP = () => {
    setOpenModalAP(!openModalAP)
  }
  const handleModalCV = () => {
    setOpenSidebarCV(!openSidebarCV)
  }

  const [openModalViewPR, setOpenModalView] = useState(false)
  const [dataItemPR, setDataItemPR] = useState({})
  const [dataTableDetailPR, setDataTableDetailPR] = useState<any[]>([])

  const [openModalPO, setOpenModalPO] = useState<any>({ requestInspection: false })
  const [dataSetPO, setDataSetPO] = useState<any>({
    modal: {}, modalView: {}, sidebar: {}, requestInspection: {}
  })
  const [typeModalPO, setTypeModalPO] = useState<any>({
    modal: { value: '' },
    sidebarServiceAdd: { value: '' },
    modalView: { value: '' },
    sidebarRelated: { value: '' },
    sidebarInvoice: { value: '' },
    sidebarPayment: { value: '' },
    sbED: { value: '' },
    exportExcel: { value: '' },
    requestInspection: { value: '' }
  })
  const handleModalPO = (name: string) => {
    setOpenModalPO((old: any) => ({ ...old, [name]: !openModalPO[name] }))
  }

  const handleModalViewPR = () => {
    setOpenModalView(!openModalViewPR)
  }

  //modal exchange rate
  const [openModalSM, setOpenModalSM] = useState<any>({
    modalER: false
  })
  const [dataSetSM, setDataSetSM] = useState<any>({
    modalER: []
  })
  const handleOpenModalSM = (name: string) => {
    setOpenModalSM((old: any) => ({ ...old, [name]: !openModalSM[name] }))
  }
  const handleModalIW = (name: string) => {
    setOpenModalIW((old: any) => ({ ...old, [name]: !openModalIW[name] }))
  }
  return (
    <Fragment>
      <Helmet>
        <title>{t(title)}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.Purchasedetailcommerce) && <PurchasedetailcommerceContext.Provider value={{
        openModal,
        setOpenModal,
        handleModal,
        dataItem,
        setDataItem,
        typeModal,
        setTypeModal,
        windowSize,
        dataTableModal,
        setDataTableModal,
        openModalUPL,
        dataModalUPL,
        setDataModalUPL,
        handleModalUPL,
        typeChooseVendor,
        setTypeChooseVendor,
        handleModalCV,
        openSidebarCV,
        openModalIW,
        handleModalIW,
        typeModalIW,
        setTypeModalIW,
        handleModalViewPR,
        setDataItemPR,
        setOpenSidebarCV,
        dataSidebarCV,
        setDataSidebarCV,
        dataSetPO,
        setDataSetPO,
        handleModalPO,
        openModalPO,
        setOpenModalPO,
        typeModalPO,
        setTypeModalPO,
        dataItemAP,
        setDataItemAP,
        openModalAP,
        handleModalAP,
        openModalInventory,
        handleModalInventory,
        setDataModalInventory,
        dataModalInventory
      }} >
        <div className='app-user-list'>
          <Table >
            <ModalComponent >
              <TableTwo />
            </ModalComponent>
          </Table>
          <ModalApproval />
        </div>
        <div className='d-none'>
          <UPLTemplate />
        </div>
      </PurchasedetailcommerceContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.Purchasedetailcommerce) && (
        <NotPermission />
      )}
      <ImportWarehouseContext.Provider value={{
        dataItem,
        setDataItem,
        windowSize,
        dataDeleteAtt,
        setDataDeleteAtt,
        dataAtt,
        setDataAtt,
        dataModalIW,
        setDataModalIW,
        typeModalIW,
        setTypeModalIW,
        handleModalIW,
        openModalIW,
        dataSetIW,
        setDataSetIW,
        isExistOrder,
        setIsExistOrder,
        setTableDetail,
        tableDetail
        
      }} ></ImportWarehouseContext.Provider>
      {openModalIW.modal && <div className='app-user-list'>
        <ModalComponentOrder />
      </div>}
      <PurchaseRequestContext.Provider value={{
        dataItemPR,
        setDataItemPR,
        windowSize,
        dataTableDetailPR,
        setDataTableDetailPR,
        openModalViewPR,
        handleModalViewPR,
        optionEmployee: []
      }} >
        <div className='app-user-list'>
          <ModalView />
        </div>
      </PurchaseRequestContext.Provider>
      <PurchaseOrderContext.Provider value={{
        openModalPO,
        setOpenModalPO,
        handleModalPO,
        windowSize,
        dataSetPO,
        setDataSetPO,
        typeModalPO,
        setTypeModalPO
      }}>
        {openModalPO.requestInspection && <div className='app-user-list'>
          <ModalRequestInspection />
        </div>}
      </PurchaseOrderContext.Provider>
      <ShareModalContext.Provider value={{
        windowSize,
        openModalSM,
        handleOpenModalSM,
        dataSetSM,
        setDataSetSM
      }}>
      </ShareModalContext.Provider>
    </Fragment>
  )
}
export default Purchasedetailcommerce