import {Fragment, useEffect, useState} from 'react'
import {Helmet} from "react-helmet"
import { PurchaserecommendContext } from './useContext'
import Table from './table'
import ModalComponent from './modal'
import {useTranslation} from "react-i18next"
import {ITypeModal} from "@src/domain/models"
import ModalView from './modalView'
import { useCurrency } from '@src/redux/pim/hook/currency'
import {AbilityContext} from "@utils/context/Can"
import {useAbility} from "@casl/react"
import {userAction, userSubject} from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import { useUnit } from '@src/redux/pim/hook/unit'
import { notificationError } from '@components/notifications'

const title = 'Purchase recommend'

const PriceListPage = () => {
  const ability = useAbility(AbilityContext)
  const { t } = useTranslation()

  const { getListCurrencyApi } = useCurrency()
  const {getUnitPagingApi} = useUnit()

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const [windowSize, setWindowSize] = useState(getWindowSize())
  const [openModal, setOpenModal] = useState(false)
  const [openSubModal, setOpenSubModal] = useState(false)
  const [dataItem, setDataItem] = useState({})
  const [typeModal, setTypeModal] = useState<ITypeModal>('')
  const [typeSubModal, setTypeSubModal] = useState<ITypeModal>('')
  const [dataTableDetail, setDataTableDetail] = useState<any[]>([])
  const [openModalView, setOpenModalView] = useState(false)

  const [optionCurrency, setOptionCurrency] = useState<any[]>([])
  const [optionUnit, setOptionUnit] = useState<any[]>([])
  const [openModalDX, setOpenModalDX] = useState<any>({
    modal: false
  })
  const handleModalDX = (name: string) => {
    setOpenModalDX((old: any) => ({ ...old, [name]: !openModalDX[name] }))
  }
  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize(getWindowSize())
    }
    window.addEventListener('resize', handleWindowResize)
    return () => {
      window.removeEventListener('resize', handleWindowResize)
    }
  }, [])
  const [dataSetDX, setDataSetDX] = useState<any>({
    errorDetail: {},
    modal: {}
  })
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
      
    getUnitPagingApi({
      PageSize: 1000,
      PageNumber: 1,
      Order: 'createdDate;desc',
      Filter: 'status==1'
    })
      .unwrap()
      .then((rs: any) => {
        const newrs = rs?.items?.map((a: any) => ({ ...a, label: `${a.code ? a.code : ""} - ${a.name}`, value: a.code, key: a?.code }))
        setOptionUnit(newrs)
      })
      .catch(() => {
        notificationError(t('getDataError'))
      })
  }, [])
  const [typeModalDX, setTypeModalDX] = useState<any>({
    modal: { }
  })
  const handleModal = () => {
    setOpenModal(!openModal)
  }
  const handleSubModal = () => {
    setOpenSubModal(!openSubModal)
  }
  const handleModalView = () => {
    setOpenModalView(!openModalView)
  }  

  return (
    <Fragment>
      <Helmet>
        <title>{t(title)}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.PurchaseRecommend) &&  <PurchaserecommendContext.Provider value={{openModal,
        typeModalDX,
        setTypeModalDX,
        handleModal,
        dataItem,
        setDataItem,
        typeModal,
        handleModalDX,
        setOpenModalDX,
        openModalDX,
        setDataSetDX,
        dataSetDX,
        setTypeModal,
        windowSize,
        openSubModal,
        handleSubModal,
        typeSubModal,
        setTypeSubModal,
        dataTableDetail,
        setDataTableDetail,
        openModalView,
        handleModalView,      
        optionCurrency,
        optionUnit
      }}>
        <div className='app-user-list'>
          <Table />
          <ModalComponent />
          <ModalView/>
        </div>
      </PurchaserecommendContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.PurchaseRecommend) && (
        <NotPermission />
      )}
    </Fragment>
  )
}
export default PriceListPage