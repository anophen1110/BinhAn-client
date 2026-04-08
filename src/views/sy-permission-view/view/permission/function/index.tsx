import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import Table from './table'
import { useTranslation } from "react-i18next"
import { PermissionFunctionContext } from './useContext'
import ModalAddIdentity from './modal-add-identity'
import { useAbility } from '@casl/react'
import { AbilityContext } from '@src/utility/context/Can'
import { userAction, userSubject } from '@src/configs/acl/ability'
import NotPermission from '@components/not-permission'

const title = 'Permissions by function'

const PermissionFunctionPage = () => {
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
        <title>{t('Permissions')} - {t(title)}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.PermissionViewFunction) && 
      <PermissionFunctionContext.Provider
        value={{ 
          openModal, 
          handleModal, 
          dataItem, 
          setDataItem,
          typeModal, 
          setTypeModal,
          windowSize 
        }} >
        <div className='todo-application'>
          <Table />
          <ModalAddIdentity/>
        </div>
      </PermissionFunctionContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.PermissionViewFunction) && (
        <NotPermission />
      )}
    </Fragment>
  )
}
export default PermissionFunctionPage