import {Fragment, useEffect, useState} from 'react'
import {Helmet} from "react-helmet"
import { GroupVendorContext } from './useContext'
import Table from './table'
import ModalComponent from './modal'
import {useTranslation} from "react-i18next"
import {ITypeModal} from "@src/domain/models"
import ModalDetail from './modalDetail'
import {AbilityContext} from "@utils/context/Can"
import {useAbility} from "@casl/react"
import {userAction, userSubject} from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import ModalImportComponent from './modal-import-excel'

const title = 'Group vendor'

const GroupVendorPage = () => {
  const { t } = useTranslation()
  const ability = useAbility(AbilityContext)

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const [windowSize, setWindowSize] = useState(getWindowSize())
  const [openModalImport, setOpenModalImport] = useState(false)
  const [openModal, setOpenModal] = useState(false)
  const [dataItem, setDataItem] = useState({})
  const [typeModal, setTypeModal] = useState<ITypeModal>('')
  const [openModalDetail, setOpenModalDetail] = useState(false)
  const [optionUnit, setOptionUnit] = useState<any[]>([])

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
  const handleModalDetail = () => {
    setOpenModalDetail(!openModalDetail)
  }
  const handleModalImport = () => {
    setOpenModalImport(!openModalImport)
  }
  return (
    <Fragment>
      <Helmet>
        <title>{t('Catalog')} - {t(title)}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.GroupVendor) &&  <GroupVendorContext.Provider value={{handleModalImport,
        openModalImport,
        handleModalDetail,
        openModalDetail,
        openModal,
        handleModal,
        dataItem,
        setDataItem,
        typeModal,
        setTypeModal,
        windowSize,
        optionUnit,
        setOptionUnit}} >
        <div className='app-user-list'>
          <Table />
          <ModalComponent />
          <ModalDetail/>
          <ModalImportComponent/>
        </div>
      </GroupVendorContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.GroupVendor) && (
        <NotPermission />
      )}
    </Fragment>
  )
}
export default GroupVendorPage