import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { PaymentInvoiceContext } from './useContext'
import Table from './table'
import ModalComponent from './modal/modal'
import { useTranslation } from "react-i18next"
import { IType } from "@src/domain/models"
import ModalDetail from './modal/modalDetail'
import {AbilityContext} from "@utils/context/Can"
import {useAbility} from "@casl/react"
import {userAction, userSubject} from "@configs/acl/ability"
import NotPermission from "@components/not-permission"

const title = 'Payment management'

const PaymentInvoicePage = () => {
  const ability = useAbility(AbilityContext)
  const { t } = useTranslation()

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const [windowSize, setWindowSize] = useState(getWindowSize())
  const [openModal, setOpenModal] = useState<any>({
    modal: false,
    modalQuotation: false
  })
  const [dataItem, setDataItem] = useState({})
  const [typeModal, setTypeModal] = useState<IType>('')
  const [openModalDetail, setOpenModalDetail] = useState(false)
  const [activeTabTable, setActiveTabTable] = useState(null)
  const [typeSubModal, setTypeSubModal] = useState('')

  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize(getWindowSize())
    }
    window.addEventListener('resize', handleWindowResize)
    return () => {
      window.removeEventListener('resize', handleWindowResize)
    }
  }, [])

  const handleModal = (name: string) => {
    setOpenModal((old: any) => ({ ...old, [name]: !openModal[name] }))
  }
  const handleModalDetail = () => {
    setOpenModalDetail(!openModalDetail)
  }
  return (
    <Fragment>
      <Helmet>
        <title>{t(title)}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.PaymentInvoice) &&  <PaymentInvoiceContext.Provider value={{
        openModal,
        handleModal,
        dataItem,
        setDataItem,
        typeModal,
        setTypeModal,
        windowSize,
        openModalDetail,
        handleModalDetail,
        activeTabTable,
        setActiveTabTable,
        typeSubModal,
        setTypeSubModal
      }} >
        <div className='app-user-list'>
          <Table />
          <ModalComponent />
          <ModalDetail />
        </div>
      </PaymentInvoiceContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.PaymentInvoice) && (
        <NotPermission />
      )}
    </Fragment>
  )
}
export default PaymentInvoicePage