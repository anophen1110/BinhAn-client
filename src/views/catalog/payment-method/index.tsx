import {Fragment, useEffect, useState} from 'react'
import {Helmet} from "react-helmet"
import { PaymentMethodContext } from './useContext'
import Table from './table'
import ModalComponent from './modal'
import {useTranslation} from "react-i18next"
import {ITypeModal} from "@src/domain/models"
import ModalOrderComponent from './modalOrder'
import ModalDetail from './modalDetail'
import {AbilityContext} from "@utils/context/Can"
import {useAbility} from "@casl/react"
import {userAction, userSubject} from "@configs/acl/ability"
import NotPermission from "@components/not-permission"

const title = 'paymentMethod'

const BankPage = () => {
  const { t } = useTranslation()
  const ability = useAbility(AbilityContext)

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const [windowSize, setWindowSize] = useState(getWindowSize())
  const [openModal, setOpenModal] = useState(false)
  const [dataItem, setDataItem] = useState({})
  const [typeModal, setTypeModal] = useState<ITypeModal>('')
  const [openModalOrder, setOpenModalOrder] = useState(false)
  const [openModalDetail, setOpenModalDetail] = useState(false)
  const [optionPaymentMethod, setOptionPaymentMethod] = useState([])
  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize(getWindowSize())
    }
    window.addEventListener('resize', handleWindowResize)
    return () => {
      window.removeEventListener('resize', handleWindowResize)
    }
  }, [])

  const handleModal = () => {
    setOpenModal(!openModal)
  }
  const handleModalOrder = () => {
    setOpenModalOrder(!openModalOrder)
  }
  const handleModalDetail = () => {
    setOpenModalDetail(!openModalDetail)
  }
  return (
    <Fragment>
      <Helmet>
        <title>{t('Catalog')} - {t(title)}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.PaymentMethod) &&  <PaymentMethodContext.Provider value={{ openModal,
        handleModal,
        dataItem,
        setDataItem,
        typeModal,
        setTypeModal,
        windowSize,
        openModalOrder,
        handleModalOrder,
        optionPaymentMethod,
        setOptionPaymentMethod,
        handleModalDetail,
        openModalDetail
      }} >
        <div className='app-user-list'>
          <Table />
          <ModalComponent />
          <ModalDetail />
          <ModalOrderComponent />
        </div>
      </PaymentMethodContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.PaymentMethod) && (
        <NotPermission />
      )}
    </Fragment>
  )
}
export default BankPage