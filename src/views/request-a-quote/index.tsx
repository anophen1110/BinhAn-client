import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { RequestAQuoteContext } from './useContext'
import Table from './table'
import ModalComponent from './modal'
import { useTranslation } from "react-i18next"
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import { useSelector } from 'react-redux'
import { ITypeModal } from '@src/domain/models'
import ModalViewPDF from './modal/modalViewPDF'

const title = 'RequestAQuote'
interface IOpenModal {
  modal: boolean
  modalDetail: boolean
  modalQuotation: boolean
  modalVersion: boolean
  modalSidebar: boolean
  modalPrint: boolean
  modalExtend: boolean
}

const OrderPage = () => {
  const { t } = useTranslation()
  const ability = useAbility(AbilityContext)
  const store = useSelector((state: any) => state.menu?.dataTreeMenu)

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const [windowSize, setWindowSize] = useState(getWindowSize())
 
  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize(getWindowSize())
    }
    window.addEventListener('resize', handleWindowResize)
    return () => {
      window.removeEventListener('resize', handleWindowResize)
    }
  }, [])

  const [openModal, setOpenModal] = useState<any>({
    modal: false,
    modalDetail: false,
    modalSidebar: false,
    modalQuotation: false,
    modalPrint: false,
    modalVersion: false,
    modalExtend: false
  })
  const [typeModal, setTypeModal] = useState<any>('')
  const [typeSubModal, setTypeSubModal] = useState<ITypeModal>('')
  const [dataItem, setDataItem] = useState({})
  const [dataItemQuotation, setDataItemQuotation] = useState({})
  
  const handleModal = (name: keyof IOpenModal, name2?: keyof IOpenModal, typeModal?: string) => {
    if (name2) {
      openModal[name2] = !openModal[name2]
    }
    if (typeModal) {
      setTypeModal(typeModal)
    }
    openModal[name] = !openModal[name]
    setOpenModal((old: any) => ({ ...old }))
  }

  return (
    <Fragment>
      <Helmet>
        <title>{t(title)}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.RequestAQuote) && <RequestAQuoteContext.Provider value={{
        openModal,
        handleModal,
        dataItem,
        setDataItem,
        typeModal,
        setTypeModal,
        windowSize,
        dataItemQuotation,
        setDataItemQuotation,
        typeSubModal,
        setTypeSubModal,
        store
      }} >
        <div className='app-user-list'>
          <Table />
          <ModalComponent />
          <ModalViewPDF />
        </div>
      </RequestAQuoteContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.RequestAQuote) && (
        <NotPermission />
      )}
    </Fragment>
  )
}
export default OrderPage