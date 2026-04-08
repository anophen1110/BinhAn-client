import {Fragment, useEffect, useState} from 'react'
import {Helmet} from "react-helmet"
import { PriceListContext } from './useContext'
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
import { getOptionsUnit } from '@src/views/shared-modal/function/getData'

const title = 'Price list'

const PriceListPage = () => {
  const ability = useAbility(AbilityContext)
  const { t } = useTranslation()

  const { getListCurrencyApi } = useCurrency()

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
  const [dataDeleteDetail, setDataDeleteDetail] = useState<any[]>([])
  const [openModalView, setOpenModalView] = useState(false)

  const [optionCurrency, setOptionCurrency] = useState<any[]>([])
  const [optionUnit, setOptionUnit] = useState<any[]>([])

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
    getListCurrencyApi({ $status: 1 }).unwrap()
      .then((rs: any) => {
        if (rs) {
          const newrs = rs.map((a: any) => ({ ...a, value: a.key, key: a.key, label: a.key, id: a.value, code: a.key, name: a.label }))
          setTimeout(() => {            
            setOptionCurrency(newrs)
          }, 100)
        }
      })
      
    getOptionsUnit({setOption: setOptionUnit})
  }, [])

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
      {ability.can(userAction.OPEN, userSubject.PriceList) && <PriceListContext.Provider value={{openModal,
        handleModal,
        dataItem,
        setDataItem,
        typeModal,
        setTypeModal,
        windowSize,
        openSubModal,
        handleSubModal,
        typeSubModal,
        setTypeSubModal,
        dataTableDetail,
        setDataTableDetail,
        dataDeleteDetail,
        setDataDeleteDetail,
        openModalView,
        handleModalView,      
        optionCurrency,
        optionUnit
      }}>
        <div className='app-user-list'>
          <Table />
          <ModalComponent />
          <ModalView />
        </div>
      </PriceListContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.PriceList) && (
        <NotPermission />
      )}
    </Fragment>
  )
}

export default PriceListPage