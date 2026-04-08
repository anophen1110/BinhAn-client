import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { PaymentRequestTaxContext } from './useContext'
import Table from './table'
import { useTranslation } from "react-i18next"
import { ITypeModal } from "@src/domain/models"
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import { PaymentWaitingContext } from '../payment-waiting/useContext'
import ModalDnttComponent from '../payment-waiting/dntt/modal'

const title = 'PaymentRequestTax'

const PaymentRequestTax = () => {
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
      {ability.can(userAction.OPEN, userSubject.PaymentRequestTax) && <PaymentRequestTaxContext.Provider value={{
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
        handleModalPW
      }}>
        <div className='app-user-list'>
          <Table />
        </div>
      </PaymentRequestTaxContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.PaymentRequestTax) && (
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
        setDataTableModal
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

export default PaymentRequestTax