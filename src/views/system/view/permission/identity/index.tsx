import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import Table from './table'
import { useTranslation } from "react-i18next"
import { PermissionIdentityContext } from './useContext'
import { useAbility } from '@casl/react'
import { AbilityContext } from '@src/utility/context/Can'
import { userAction, userSubject } from '@src/configs/acl/ability'
import NotPermission from '@components/not-permission'

const title = 'Permissions by identity'

const PermissionFunctionPage = () => {
  const ability = useAbility(AbilityContext)
  const { t } = useTranslation()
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
      {ability.can(userAction.OPEN, userSubject.SystemPermissionIdentity) && <PermissionIdentityContext.Provider value={{ openModal, handleModal, dataItem, setDataItem, typeModal, setTypeModal, windowSize }} >
        <div className='todo-application'>
          <Table />
        </div>
      </PermissionIdentityContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.SystemPermissionIdentity) && (
        <NotPermission />
      )}
    </Fragment>
  )
}
export default PermissionFunctionPage