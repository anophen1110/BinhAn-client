import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { UserContext } from './useContext'
import Table from './table'
import ModalComponent from './modal'
import { useTranslation } from "react-i18next"
import { useAbility } from '@casl/react'
import { AbilityContext } from '@src/utility/context/Can'
import NotPermission from '@components/not-permission'
import { userAction, userSubject } from '@src/configs/acl/ability'

const title = 'User'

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
  const [typeModal, setTypeModal] = useState<string>('')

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
        <title>{t('System')} - {t(title)}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.SystemUser) && <UserContext.Provider value={{ openModal, handleModal, dataItem, setDataItem, typeModal, setTypeModal, windowSize }} >
        <div className='app-user-list'>
          <Table />
          <ModalComponent />
        </div>
      </UserContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.SystemUser) && (
        <NotPermission />
      )}
    </Fragment>
  )
}
export default BankPage