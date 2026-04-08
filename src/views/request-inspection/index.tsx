import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { RequestInspectionContext } from './useContext'
import Table from './table'
import { useTranslation } from "react-i18next"
import { ITypeModal } from "@src/domain/models"
import ModalComponent from './modal'
import { UPLTemplate } from './columns'
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import { getWarehousePagingData } from '../shared-modal/function/getData'

const title = 'Request inspection'

const PurchaseTrack = () => {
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
  const [dataTableModal, setDataTableModal] = useState<Object[] | undefined>([])
  const [optionWarehouse, setOptionWarehouse] = useState<any[]>([])

  useEffect(() => {
    getWarehousePagingData(t, setOptionWarehouse)
  }, [])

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
        <title>{t(title)}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.RequestInspection) && <RequestInspectionContext.Provider value={{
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
        optionWarehouse
      }}>
        <div className='app-user-list'>
          <Table />
          <ModalComponent />
        </div>
        <div className='d-none'>
          <UPLTemplate />
        </div>
      </RequestInspectionContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.RequestInspection) && (
        <NotPermission />
      )}
    </Fragment>
  )
}

export default PurchaseTrack