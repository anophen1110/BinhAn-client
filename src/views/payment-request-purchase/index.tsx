import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { PaymentRequestPurchaseContext } from './useContext'
import Table from './table'
import { useTranslation } from "react-i18next"
import { ITypeModal } from "@src/domain/models"
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import { PaymentWaitingContext } from '../payment-waiting/useContext'
import ModalDnttComponent from '../payment-waiting/dntt/modal'

const title = 'PaymentRequestPurchase'

const PaymentRequestPurchase = () => {
  const { t } = useTranslation()
  const ability = useAbility(AbilityContext)

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const [windowSize, setWindowSize] = useState(getWindowSize())
  const [openModal, setOpenModal] = useState(false)
  const [openModalPW, setOpenModalPW] = useState<any>({
    modalDntu: false,
    modalDntt: false,
    modalView: false,
    sidebar: false
  })
  const [dataSetPW, setDataSetPW] = useState<any>({
    modalDntu: {},
    modalDntt: {},
    modal: {},
    modalView: {},
    sidebar: {}
  })
  const [dataItem, setDataItem] = useState({})
  const [typeModal, setTypeModal] = useState<ITypeModal>('')
  const [dataTableModal, setDataTableModal] = useState<Object[] | undefined>([])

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

  const handleModalPW = (name: string) => {
    setOpenModalPW((old: any) => ({ ...old, [name]: !openModalPW[name] }))
  }

  return (
    <Fragment>
      <Helmet>
        <title>{t(title)}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.PaymentRequestPurchase) && <PaymentRequestPurchaseContext.Provider value={{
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
        handleModalPW,
        dataSetPW,
        setDataSetPW
      }}>
        <div className='app-user-list'>
          <Table />
        </div>
      </PaymentRequestPurchaseContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.PaymentRequestPurchase) && (
        <NotPermission />
      )}
      <PaymentWaitingContext.Provider value={{
        openModal,
        setOpenModal,
        openModalPW,
        setOpenModalPW,
        handleModal,
        handleModalPW,
        dataItem,
        setDataItem,
        typeModal,
        setTypeModal,
        windowSize,
        dataTableModal,
        setDataTableModal,
        dataSetPW,
        setDataSetPW
      }}>
        {openModalPW.modalDntt && <div className='app-user-list'>
          <ModalDnttComponent 
            dataItem={dataItem}
            handleModalPW={handleModalPW}
            openModalPW={openModalPW}
            setDataItem={setDataItem}
            typeModal={typeModal}
            windowSize={windowSize}
          />
        </div>}
      </PaymentWaitingContext.Provider>
    </Fragment>
  )
}

export default PaymentRequestPurchase