import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { ErrorTicketContext } from './useContext'
import Table from './table'
import { useTranslation } from "react-i18next"
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import ModalView from './modal/modalView'
import ModalComponent from './modal/modal'

const title = 'ErrorTicket'
interface IOpenModal {
  modal: boolean
  modalDetail: boolean
  modalSidebar: boolean
  modalImport: boolean
}

const ErrorTicket = () => {
  const { t } = useTranslation()
  const ability = useAbility(AbilityContext)

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const [windowSize, setWindowSize] = useState(getWindowSize())
  const [openModal, setOpenModal] = useState<any>({
    modal: false,
    modalDetail: false,
    modalImport: false,
    modalSidebar: false
  })
  const [dataItem, setDataItem] = useState({})
  const [typeModal, setTypeModal] = useState<any>('')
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
      {ability.can(userAction.OPEN, userSubject.ErrorTicket) && <ErrorTicketContext.Provider value={{
        openModal,
        setOpenModal,
        handleModal,
        dataItem,
        setDataItem,
        typeModal,
        setTypeModal,
        windowSize,
        dataTableModal,
        setDataTableModal
      }}>
        <div className='app-user-list'>
          <Table />
          <ModalComponent />
          <ModalView />
        </div>
      </ErrorTicketContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.ErrorTicket) && (
        <NotPermission />
      )}
    </Fragment>
  )
}

export default ErrorTicket