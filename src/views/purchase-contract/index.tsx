import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { PurchaseContractContext } from './useContext'
import Table from './table'
import ModalComponent from './modal'
import { useTranslation } from "react-i18next"
import { ITypeModal } from "@src/domain/models"


import { connectString } from '@src/utility/context/map-object'

import { usePaymentTerm } from '../catalog/terms-payment/hook'
import { notificationError } from '@components/notifications'
import ModalLiquidation from './sub-modal/modalLiquidation'
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import { ShareModalContext } from '../shared-modal/useContext'

import { useContractType } from '../catalog/contract-type/hooks'
import { useTaxCategory } from '@src/redux/pim/hook/taxCategory.tsx'
import { useProduct } from '@src/redux/pim/hook/product'
import { useContractTerm } from '../catalog/contract-term/hooks'
import { IListOptionFilter } from '@src/domain/models/ITableGrid'
import { getOptionsVendor, getProductPagingData } from '../shared-modal/function/getData'
import { useEmployeeHrm } from '@src/redux/hrm/hooks/employee'
import { getCurrentOrganizationId } from '@utils/Utils'
import ModalCancel from './sub-modal/modalCancel'

const title = 'purchaseContract'

const PurchaseContractPage = () => {
  const { t } = useTranslation()
  const ability = useAbility(AbilityContext)

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }
  const { getProductPagingApi } = useProduct()
  const { getOptionApi: getTaxApi } = useTaxCategory()
  const { getContractTermPagingApi } = useContractTerm()

  const { getListPaymentTermApi } = usePaymentTerm()
  const { getListContractTypeApi } = useContractType()
  const { getListEmployeeApi } = useEmployeeHrm()

  const [windowSize, setWindowSize] = useState(getWindowSize())
  //const [openModal, setOpenModal] = useState(false)
  //const [typeModal, setTypeModal] = useState<ITypeModal>('')
  const [openSubModal, setOpenSubModal] = useState(false)
  const [typeSubModal, setTypeSubModal] = useState<ITypeModal>('')
  const [dataItem, setDataItem] = useState({})
  const [rowInfoDetail, setRowInfoDetail] = useState({})
  const [dataModalDetail, setDataModalDetail] = useState({})
  const [dataTableDetail, setDataTableDetail] = useState<any[]>([])
  const [dataDeleteDetail, setDataDeleteDetail] = useState<any[]>([])
  const [dataAtt, setDataAtt] = useState<any[]>([])
  const [dataDeleteAtt, setDataDeleteAtt] = useState<any[]>([])
  const [valueEditor, setValueEditor] = useState("")
  const [valueEditorUpdate, setValueEditorUpdate] = useState("")
  const [openModalView, setOpenModalView] = useState(false)
  const [tabIndex, setTabIndex] = useState(0)
  const [optionContractType, setOptionContractType] = useState<any[]>([])
  const [optionEmployee, setOptionEmployee] = useState<any>([])
  const [optionPaymentTerm, setOptionPaymentTerm] = useState<any>([])
  const [optionVendor, setOptionVendor] = useState<any[]>([])
  const [optionProduct, setOptionProduct] = useState<any[]>([])
  const [optionTaxCategory, setOptionTaxCategory] = useState<any[]>([])
  const [optionContractTerm, setOptionContractTerm] = useState<any>([])
  const [dataSourceFilter, setDataSourceFilter] = useState<IListOptionFilter[]>([])
  const [dataModal, setDataModal] = useState<any>({
    tableDetail: [], delTableDetail: [], tableER: [], tableRelated: [], listPO: []
  })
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
    if (optionContractType?.length === 0) {
      getListContractTypeApi({ $status: 1 })
        .unwrap()
        .then((rs: any) => {
          setTimeout(() => {
            setOptionContractType(rs)
            setDataSourceFilter((old: IListOptionFilter[]) => [...old, { key: 'contractTypeId', data: rs }])
          }, 100)
        })
        .catch(() => {
        })
    }
  }, [])

  useEffect(() => {
    if (openModalHD) {
      if (optionProduct.length === 0) {
        getProductPagingData(t, getProductPagingApi, setOptionProduct)
      }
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
        getListEmployeeApi({
          $organizationId: getCurrentOrganizationId(),
          $differentStatus: 7
        }).unwrap()
          .then((rs: any) => {
            if (rs) {
              setOptionEmployee(rs)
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
    }
  }, [openModalHD])

  const handleModalHD = (name: string) => {
    setOpenModalHD((old: any) => ({ ...old, [name]: !openModalHD[name] }))
  }
  const handleSubModal = () => {
    setOpenSubModal(!openSubModal)
  }
  const handleModalView = () => {
    setOpenModalView(!openModalView)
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

  return (
    <Fragment>
      <Helmet>
        <title>{t(title)}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.PurchaseContract) && <PurchaseContractContext.Provider value={{
        dataDeleteDetail,
        setDataDeleteDetail,
        rowInfoDetail,
        setRowInfoDetail,
        setDataModalDetail,
        dataModalDetail,
        openSubModal,
        handleSubModal,
        typeModalHD,
        setTypeModalHD,
        typeSubModal,
        setTypeSubModal,
        openModalHD,
        handleModalHD,
        dataItem,
        setDataItem,
        dataTableDetail,
        setDataTableDetail,
        windowSize,
        valueEditor,
        setValueEditor,
        setValueEditorUpdate,
        valueEditorUpdate,
        handleModalView,
        openModalView,
        dataDeleteAtt,
        setDataDeleteAtt,
        dataAtt,
        setDataAtt,
        dataModal,
        setDataModal,
        dataSetHD,
        setDataSetHD,
        tabIndex,
        setTabIndex,
        optionVendor,
        setOptionVendor,
        optionContractType,
        optionEmployee,
        setOptionEmployee,
        optionPaymentTerm,
        optionProduct,
        optionTaxCategory,
        optionContractTerm,
        dataSourceFilter
      }} >
        <div className='app-user-list'>
          <Table />
          <ModalComponent />
          <ModalLiquidation />
          <ModalCancel />
        </div>
      </PurchaseContractContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.PurchaseContract) && (
        <NotPermission />
      )}
      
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
export default PurchaseContractPage