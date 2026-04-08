import {Fragment, useEffect, useState} from 'react'
import {Helmet} from "react-helmet"
import { IncotermsContext } from './useContext'
import Table from './table'
import ModalComponent from './modal'
import {useTranslation} from "react-i18next"
import {ITypeModal} from "@src/domain/models"
import {AbilityContext} from "@utils/context/Can"
import {useAbility} from "@casl/react"
import {userAction, userSubject} from "@configs/acl/ability"
import NotPermission from "@components/not-permission"

const title = 'Incoterm'

const IncotermPage = () => {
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
  return (
    <Fragment>
      <Helmet>
        <title>{t('Catalog')} - {t(title)}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.Incoterm) &&  <IncotermsContext.Provider value={{ openModal, handleModal, dataItem, setDataItem, typeModal, setTypeModal, windowSize}} >
        <div className='app-user-list'>
          <Table />
          <ModalComponent />
        </div>
      </IncotermsContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.Incoterm) && (
        <NotPermission />
      )}
    </Fragment>
  )
}
export default IncotermPage