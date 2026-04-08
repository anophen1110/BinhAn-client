import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { PurchaseItemContext } from './useContext'
import Table from './table'
import { useTranslation } from "react-i18next"
import { ITypeModal } from "@src/domain/models"
import ModalComponent from './modal'
import { PurchaseOrderContext } from '../purchase-order/useContext'
import ModalComponentHD from "@src/views/purchase-contract/modal"
import ModalComponentOrder from "@src/views/purchase-order/modal"
import ModalComponentRecommend from "@src/views/purchase-recommend/modal"
import { PurchaseRequestContext } from '../purchase-request/useContext'
import ModalView from '../purchase-request/modal/modalView'
import { UPLTemplate } from './columns'
import { notificationError } from '@components/notifications'
import ModalChooseVendor from './sub-modal/modalChooseVendor'
import ModalApproval from './modalApproval'
import { useDeliveryMethod } from '../catalog/delivery-method/hooks'
import TableTwo from "@src/views/purchase-item/sub-table/tableTwo"
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import { ShareModalContext } from '../shared-modal/useContext'
import { PurchaserecommendContext } from '../purchase-recommend/useContext'
import { useCurrency } from '../catalog/currency/hooks'
import { PurchaseContractContext } from '../purchase-contract/useContext'
import { connectString } from '@src/utility/context/map-object'
import { getOptionsVendor } from '../shared-modal/function/getData'
import { getCurrentOrganizationId } from '@src/utility/Utils'
import { useTaxCategory } from '@src/redux/pim/hook/taxCategory.tsx'
import { useContractTerm } from '../catalog/contract-term/hooks'
import { usePaymentTerm } from '../catalog/terms-payment/hook'
import { useEmployeeHrm } from '@src/redux/hrm/hooks/employee'
import { useContractType } from '../catalog/contract-type/hooks'

const title = 'purchaseItem'

const PurchaseItem = () => {
  const { t } = useTranslation()
  const ability = useAbility(AbilityContext)
  const { getListDeliveryMethodApi } = useDeliveryMethod()

  const { getListCurrencyApi } = useCurrency()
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
  const [optionDeliveryMethod, setOptionDeliveryMethod] = useState<any[]>([])

  const [optionContractType, setOptionContractType] = useState<any[]>([])
  const [tabIndex, setTabIndex] = useState(0)
  const [optionPaymentTerm, setOptionPaymentTerm] = useState<any>([])
  const [optionVendor, setOptionVendor] = useState<any[]>([])
  const [optionEmployee, setOptionEmployee] = useState<any>([])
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

  const { getListContractTypeApi } = useContractType()
  const { getListPaymentTermApi } = usePaymentTerm()
  const { getEmployeePagingApi } = useEmployeeHrm()
  const { getOptionApi: getTaxApi } = useTaxCategory()
  const { getContractTermPagingApi } = useContractTerm()
  const [openModalViewPR, setOpenModalView] = useState(false)
  const [dataItemPR, setDataItemPR] = useState({})
  const [dataTableDetailPR, setDataTableDetailPR] = useState<any[]>([])
  const [openModalInventoryPO, setOpenModalInventoryPO] = useState(false)
  const [dataInventoryPO, setDataInventoryPO] = useState<any>([])
  const [dataExpectedDelivery, setdataExpectedDelivery] = useState<any[]>([])
  const [optionTaxCategory, setOptionTaxCategory] = useState<any[]>([])
  const [optionContractTerm, setOptionContractTerm] = useState<any>([])
  const [openModalPO, setOpenModalPO] = useState<any>({
    modal: false, modalER: false, sidebarServiceAdd: false, modalView: false, sidebarDetail: false, sidebarRelated: false, sidebarInvoice: false, sidebarPayment: false, modalInventory: false
  })
  const [dataSetPO, setDataSetPO] = useState<any>({
    modal: {}, modalView: {}, sidebar: {}
  })
  const [typeModalPO, setTypeModalPO] = useState<any>({
    modalInventory: {}, modal: {}, sidebarServiceAdd: {}, modalView: {}, sidebarDetail: {}, sidebarRelated: {}, sidebarInvoice: {}, sidebarPayment: {}, currency: ''
  })

  const handleModalPO = (name: string) => {
    setOpenModalPO((old: any) => ({ ...old, [name]: !openModalPO[name] }))
  }
  const [openModalDX, setOpenModalDX] = useState<any>({
    modal: false, modalER: false, sidebarServiceAdd: false, modalView: false, sidebarDetail: false, sidebarRelated: false, sidebarInvoice: false, sidebarPayment: false, modalInventory: false
  })
  const [dataSetDX, setDataSetDX] = useState<any>({
    modal: {}
  })
  const [typeModalDX, setTypeModalDX] = useState<any>({
    modal: {}
  })
  const [optionCurrency, setOptionCurrency] = useState<any[]>([])
  const [dataTableDetail, setDataTableDetail] = useState<any[]>([])
  useEffect(() => {
    getListCurrencyApi({$status: 1}).unwrap()
      .then((rs:any) => {
        if (rs) {
          const newrs = rs.map((a: any) => ({ ...a, value: a.key, key: a.value, label: a.key }))
          setTimeout(() => {            
            setOptionCurrency(newrs)
            
          }, 100)
        }
      })

  }, [])
  const handleModalDX = (name: string) => {
    setOpenModalDX((old: any) => ({ ...old, [name]: !openModalDX[name] }))
  }

  const handleModalViewPR = () => {
    setOpenModalView(!openModalViewPR)
  }
  const handleModalInventoryPO = () => {
    setOpenModalInventoryPO(!openModalInventoryPO)
  }

  useEffect(() => {
    if (openModalPO.modal === true) {
      getListDeliveryMethodApi({ $status: 1 })
        .unwrap()
        .then((rs: any) => {
          if (rs) {
            setTimeout(() => {
              setOptionDeliveryMethod(rs)
            }, 100)
          }
        })
        .catch(() => notificationError(t('getDataError')))
    }
  }, [openModalPO.modal])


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
  const [typeModalHD, setTypeModalHD] = useState<any>({
    modal: { value: '' },
    modalView: { value: '' },
    sidebarDetail: { value: '' },
    process: { value: '' },
    liquidation: { value: '' },
    cancel: { value: '' }
  })
  const [openModalHD, setOpenModalHD] = useState<any>({
    modal: false, modalER: false, modalView: false, sidebarDetail: false, inventory: false, modalAddressVendor: false, process: false, liquidation: false, cancel: false, sidabarPO: false
  })
  const [dataSetHD, setDataSetHD] = useState<any>({
    modal: {}, modalView: {}, sidebarDetail: {}, inventory: {}, addressVendorSelected: {}, process: {}, liquidation: {}, cancel: {}
  })
  const handleModalHD = (name: string) => {
    setOpenModalHD((old: any) => ({ ...old, [name]: !openModalHD[name] }))
  }
  const [dataModal, setDataModal] = useState<any>({
    tableDetail: [], delTableDetail: [], tableER: [], tableRelated: [], listPO: []
  })
  useEffect(() => {
    if (openModalHD) {
      if (optionTaxCategory.length === 0) {
        getTaxApi({ $status: 1 }).unwrap()
          .then((rs: any) => {
            const newrs = rs?.map((a: any) => ({ ...a, id: a.value, name: a.label }))
            if (rs) {
              setTimeout(() => {
                setOptionTaxCategory(newrs)
              }, 10)
            }
            return newrs
          })
          .catch(() => {
            notificationError(connectString(t, ['getDataError', ':', 'List', 'Tax']))
          })
      }
      getOptionsVendor({setOption: setOptionVendor})
  
      if (optionPaymentTerm?.length === 0) {
        getListPaymentTermApi({ $status: 1, $organizationId: getCurrentOrganizationId() })
          .unwrap()
          .then((rs: any) => {
            setTimeout(() => {
              setOptionPaymentTerm(rs)
            }, 100)
          })
          .catch(() => {
          })
      }
      if (optionEmployee?.length === 0) {
        getEmployeePagingApi({
          PageNumber: 1,
          PageSize: 300,
          Filter: `organizationId==${getCurrentOrganizationId()};and`,
          Order: 'name;asc'
        }).unwrap()
          .then((rs: any) => {
            if (rs?.items) {
              setOptionEmployee(rs?.items?.map((a: any) => ({ ...a, value: a.id, label: a.name, key:a.code })))
            }
          })
      }
  
      if (optionContractTerm.length === 0) {
        getContractTermPagingApi({
          Filter: `status==1;type==1;organizationId==${getCurrentOrganizationId()}`,
          Order: 'createdDate;desc',
          PageNumber: 1,
          PageSize: 200,
          Keyword: ''
        })
          .unwrap()
          .then((rs: any) => {
            if (rs?.items) {
              setTimeout(() => {
                setOptionContractTerm(rs.items?.map((a:any) => ({...a, value: a.id, label: a.name})))
              }, 100)
            }
          })
          .catch(() => {
          })
      }
      if (optionContractType?.length === 0) {
        getListContractTypeApi({ $status: 1 })
          .unwrap()
          .then((rs: any) => {
            setTimeout(() => {
              setOptionContractType(rs)
            }, 100)
          })
          .catch(() => {
          })
      }
    }
  }, [openModalHD])
  return (
    <Fragment>
      <Helmet>
        <title>{t(title)}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.PurchaseItem) && <PurchaseItemContext.Provider value={{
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
        openModalPO,
        handleModalPO,
        typeModalPO,
        setTypeModalPO,
        handleModalViewPR,
        setDataItemPR,
        setOpenSidebarCV,
        dataSidebarCV,
        setDataSidebarCV,
        dataSetPO,
        setDataSetPO,
        dataItemAP,
        setDataItemAP,
        openModalAP,
        handleModalAP,
        openModalInventory,
        handleModalInventory,
        setDataModalInventory,
        dataModalInventory,
        dataSetDX,
        setDataSetDX,
        openModalDX,
        handleModalDX,
        typeModalDX,
        setTypeModalDX,
        handleModalHD,
        setDataSetHD,
        setTypeModalHD
      }} >
        <div className='app-user-list'>
          <Table />
          <ModalComponent >
            <TableTwo />
          </ModalComponent>
          <ModalChooseVendor />
          <ModalApproval />
        </div>
        <div className='d-none'>
          <UPLTemplate />
        </div>
      </PurchaseItemContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.PurchaseItem) && (
        <NotPermission />
      )}

      <PurchaseOrderContext.Provider value={{
        openModalPO,
        setOpenModalPO,
        handleModalPO,
        typeModalPO,
        setTypeModalPO,
        windowSize,
        dataSetPO,
        setDataSetPO,
        optionDeliveryMethod,
        setDataInventoryPO,
        dataInventoryPO,
        openModalInventoryPO,
        setOpenModalInventoryPO,
        handleModalInventoryPO,
        setDataSetSM,
        handleOpenModalSM,
        setdataExpectedDelivery,
        dataExpectedDelivery
      }} >
        
        {openModalPO.modal && <div className='app-user-list'>
          <ModalComponentOrder />
        </div>}
      </PurchaseOrderContext.Provider>

      <PurchaseContractContext.Provider value={{
        openModalHD,
        setOpenModalHD,
        handleModalHD,
        typeModalHD,
        setTypeModalHD,
        windowSize,
        dataSetHD,
        setDataSetHD,
        optionVendor,
        setOptionVendor,
        optionEmployee,
        setOptionEmployee,
        optionPaymentTerm,
        optionTaxCategory,
        optionContractTerm,
        optionContractType,
        tabIndex,
        setTabIndex,
        setDataModal,
        dataModal
      }} >
        
        {openModalHD.modal && <div className='app-user-list'>
          <ModalComponentHD />
        </div>}
      </PurchaseContractContext.Provider>
      
      <PurchaserecommendContext.Provider value={{
        openModalDX,
        setOpenModalDX,
        handleModalDX,
        typeModalDX,
        dataTableDetail,
        setTypeModalDX,
        setDataTableDetail,
        windowSize,
        dataSetDX,
        setDataSetDX,
        optionCurrency,
        setDataItem,
        dataItem
      }} >
        {openModalDX.modal && <div className='app-user-list'>
          <ModalComponentRecommend />
        </div>}
      </PurchaserecommendContext.Provider>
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
export default PurchaseItem