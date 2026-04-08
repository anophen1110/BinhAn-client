import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import Table from './table'
import { useTranslation } from "react-i18next"
import { PermissionInformationContext } from './useContext'
import {ITypeModal} from "@src/domain/models"
import { useAbility } from '@casl/react'
import { AbilityContext } from '@src/utility/context/Can'
import { userAction, userSubject } from '@src/configs/acl/ability'
import NotPermission from '@components/not-permission'

const title = 'Permission information'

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
        <title>{t('Permissions')} - {t(title)}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.SystemPermissionInformaiton) && <PermissionInformationContext.Provider value={{ openModal, handleModal, dataItem, setDataItem, typeModal, setTypeModal, windowSize }} >
        <div className='todo-application'>
          <Table />
        </div>
      </PermissionInformationContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.SystemPermissionInformaiton) && (
        <NotPermission />
      )}
    </Fragment>
  )
}
export default PermissionFunctionPage