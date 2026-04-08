import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { PurchaseRequestContext } from './useContext'
import Table from './table'
import ModalComponent from './modal/modal'
import { useTranslation } from "react-i18next"
import { ITypeModal } from "@src/domain/models"
import ModalView from './modal//modalView'
import ModalProcess from './modal//modalProcess'
import ModalInventoryComponent from './sub-modal/inventory'
import { ViewPOTemplate } from './columns'
import { notificationError } from '@components/notifications'
import { useCurrency } from '../catalog/currency/hooks'
import { usePurchaseType } from '../catalog/purchase-type/hooks'
import ModalViewPDF from './sub-modal/modalViewPDF'
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import { getBusinessindustryPagingData, getEmployeeHrmData, getOptionsDepartmentHrm, getOptionsEmployeeHr, getOptionsTaxDeclarerationObjectHrm, getOptionsVendor, getWarehousePagingData } from '../shared-modal/function/getData'
import { useDepartmentHrm } from '@src/redux/hrm/hooks/department'
import { getCurrentOrganizationId, loginId } from '@src/utility/Utils'
import { useTaxdeclarationobject } from '@src/redux/hrm/hooks/taxdeclarationobject'
import { useBusinessindustry } from '../catalog/port/hook'
import { useEmployeeHrm } from '@src/redux/hrm/hooks/employee'
import { defaultValuesDetail } from './components/func'

const title = 'Purchase request'

const ReturnPage = () => {
  const { t } = useTranslation()
  const ability = useAbility(AbilityContext)

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const { getBusinessindustryPagingApi } = useBusinessindustry()
  // const { getObjectPagingApi } = useObject()
  const { getListEmployeeApi } = useEmployeeHrm()
  const { getListCurrencyApi } = useCurrency()
  const { getDepartmentHrmPagingApi } = useDepartmentHrm()
  const { getTaxdeclarationobjectPagingApi } = useTaxdeclarationobject()
  const { getListPurchaseTypeApi } = usePurchaseType()

  const [optionVendor, setOptionVendor] = useState<any[]>([])
  const [optionWarehouse, setOptionWarehouse] = useState<any[]>([])
  const [optionPurchaseContent, setOptionPurchaseContent] = useState<any[]>([])
  const [openModalPrint, setOpenModalPrint] = useState(false)
  const [openModalER, setopenModalER] = useState(false)
  const [openModal, setOpenModal] = useState(false)
  const [openModalDup, setOpenModalDup] = useState(false)
  const [openModalPS, setOpenModalPS] = useState(false)
  const [openModalAP, setOpenModalAP] = useState(false)
  const [openModalViewPR, setOpenModalView] = useState(false)
  const [dataItemPR, setDataItemPR] = useState({})
  const [openModalInventory, setOpenModalInventory] = useState(false)
  const [openModalViewPO, setOpenModalViewPO] = useState(false)
  const [dataInventory, setDataInventory] = useState<any>([])
  const [dataViewPO, setDataViewPO] = useState<any>([])
  const [optionCurrency, setOptionCurrency] = useState<any>([])
  const [optionDepartment, setOptionDepartment] = useState<any>([])
  const [optionTaxDeclare, setOptionDeclare] = useState<any>([])
  const [typeModal, setTypeModal] = useState<ITypeModal>('')
  const [dataSubItem, setDataSubItem] = useState({})
  const [windowSize, setWindowSize] = useState(getWindowSize())
  const [dataTableDetailPR, setDataTableDetailPR] = useState<any[]>([defaultValuesDetail])
  const [openSidebar, setOpenSidebar] = useState<boolean>(false)
  const [typeSidebar, setTypeSidebar] = useState<ITypeModal>('')
  const [dataSidebar, setDataSidebar] = useState({})
  const [currencyCode, setCurrencyCode] = useState<string>('')
  const [indexRow, setIndexRow] = useState<any>({})
  const [dataModalER, setDataModalER] = useState<any[]>([])
  const [itemPrint, setItemPrint] = useState<any>(null)

  const [optionEmployee, setOptionEmployee] = useState<any>([])
  const [optionPurchaseRequestType, setOptionPurchaseRequestType] = useState<any[]>([])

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
    if (openModal === true) {
      getOptionsDepartmentHrm({
        api: getDepartmentHrmPagingApi,
        setOption: setOptionDepartment,
        t,
        filter: `organizationId==${getCurrentOrganizationId()}`
      })
      getOptionsTaxDeclarerationObjectHrm({
        api: getTaxdeclarationobjectPagingApi,
        setOption: setOptionDeclare,
        t,
        filter: `organizationId==${getCurrentOrganizationId()};and$status==1;or`,
        order: 'createdDate;desc'
      })
      getOptionsVendor({setOption: setOptionVendor})
      getEmployeeHrmData({ setOption: setOptionEmployee, loginId })
      // getOptionsEmployeeHr(getListEmployeeApi, setOptionEmployee, t)
      getWarehousePagingData(t, setOptionWarehouse)
      if (optionCurrency.length === 0) {
        getListCurrencyApi({ $status: 1 })
          .unwrap()
          .then((rs: any) => {
            if (rs) {
              const newrs = rs?.map((a: any) => ({ ...a, value: a.key, key: a.value, label: a.key, id: a.value, code: a.key, name: a.label }))
              setTimeout(() => {
                setOptionCurrency(newrs)
              }, 100)
            }
          })
          .catch(() => notificationError(t('getDataError')))
      }
      getListPurchaseTypeApi({ $status: 1 })
        .unwrap()
        .then((rs: any) => {
          if (rs) {
            setTimeout(() => {
              setOptionPurchaseRequestType(rs?.filter((a: any) => a?.type === 1))
            }, 100)
          }
        })
        .catch(() => notificationError(t('getDataError')))
      getBusinessindustryPagingData(getBusinessindustryPagingApi, t, setOptionPurchaseContent, 4, 1)
    }
  }, [openModal])

  useEffect(() => {
    if (openModalPS) {
      getOptionsEmployeeHr(getListEmployeeApi, setOptionEmployee, t)
    }
  }, [openModalPS])
  
  const handleModalPrint = () => {
    setOpenModalPrint(!openModalPrint)
  }
  const handleModal = () => {
    setOpenModal(!openModal)
  }

  const handleModalDup = () => {
    setOpenModalDup(!openModalDup)
  }
  const handleModalPS = () => {
    setOpenModalPS(!openModalPS)
  }
  const handleModalAP = () => {
    setOpenModalAP(!openModalAP)
  }

  const handleModalViewPR = () => {
    setOpenModalView(!openModalViewPR)
  }
  const handleSidebar = () => {
    setOpenSidebar(!openSidebar)
  }
  const handleModalInventory = () => {
    setOpenModalInventory(!openModalInventory)
  }
  const handleModalViewPO = () => {
    setOpenModalViewPO(!openModalViewPO)
  }
  const handleModalER = () => {
    setopenModalER(!openModalER)
  }

  return (
    <Fragment>
      <Helmet>
        <title>{t(title)}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.PurchaseRequest) && <PurchaseRequestContext.Provider value={{
        openModal,
        handleModal,
        openModalPS,
        handleModalPS,
        dataItemPR,
        setDataItemPR,
        typeModal,
        setTypeModal,
        windowSize,
        dataSubItem,
        setDataSubItem,
        dataTableDetailPR,
        setDataTableDetailPR,
        openModalViewPR,
        handleModalViewPR,
        typeSidebar,
        setTypeSidebar,
        dataSidebar,
        setDataSidebar,
        indexRow,
        setIndexRow,
        setOpenSidebar,
        setDataInventory,
        dataInventory,
        openModalInventory,
        setOpenModalInventory,
        handleModalInventory,
        optionCurrency,
        setOptionCurrency,
        openModalAP,
        setOpenModalAP,
        handleModalAP,
        handleModalER,
        openModalER,
        setopenModalER,
        dataModalER,
        setDataModalER,
        currencyCode,
        setCurrencyCode,
        openModalDup,
        setOpenModalDup,
        handleModalDup,
        handleSidebar,
        openSidebar,
        handleModalViewPO,
        openModalViewPO,
        setOpenModalViewPO,
        dataViewPO,
        setDataViewPO,
        itemPrint,
        setItemPrint,
        openModalPrint,
        handleModalPrint,
        setOptionEmployee,
        optionTaxDeclare,
        optionEmployee,
        optionVendor,
        optionDepartment,
        optionWarehouse,
        optionPurchaseRequestType,
        optionPurchaseContent
      }} >
        <div className='app-user-list'>
          <Table />
          <ModalComponent />
          <ModalProcess />
          <ModalView />
          <ModalInventoryComponent />
          <ModalViewPDF />
          {false && <ViewPOTemplate />}
        </div>
      </PurchaseRequestContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.PurchaseRequest) && (
        <NotPermission />
      )}
    </Fragment>
  )
}
export default ReturnPage