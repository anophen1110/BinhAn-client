import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { GroupUnitContext } from './useContext'
import Table from './table'
import { useTranslation } from "react-i18next"
import { ITypeModal } from "@src/domain/models"
import ModalDetail from './modalDetail'
import {userAction, userSubject} from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import {useAbility} from "@casl/react"
import {AbilityContext} from "@utils/context/Can"

const GroupUnitPage = () => {
  const { t } = useTranslation()

  const ability = useAbility(AbilityContext)

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const [windowSize, setWindowSize] = useState(getWindowSize())
  const [openModalDetail, setOpenModalDetail] = useState(false)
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

  const handleModalDetail = () => {
    setOpenModalDetail(!openModalDetail)
  }

  return (
    <Fragment>
      <Helmet>
        <title>{t('Catalog')} - {t('Group unit')}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.CatalogsGroupUnit) ? (
        <GroupUnitContext.Provider value={{ dataItem, setDataItem, typeModal, setTypeModal, windowSize, openModalDetail, handleModalDetail }} >
          <div className='app-user-list'>
            <Table />
            <ModalDetail />
          </div>
        </GroupUnitContext.Provider>
      ) : (
        <NotPermission />
      )}
      
    </Fragment>
  )
}
export default GroupUnitPage