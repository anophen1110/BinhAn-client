import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import {SalesStaffContext} from './useContext'
import Table from './table'
import ModalComponent from './modal'
import { useTranslation } from "react-i18next"
import { ITypeModal } from "@src/domain/models"
import { useEmployeeGroup } from '../po-group/hook'
import ModalDetail from './modalDetail'
import {AbilityContext} from "@utils/context/Can"
import {useAbility} from "@casl/react"
import {userAction, userSubject} from "@configs/acl/ability"
import NotPermission from "@components/not-permission"

const title = 'EmployeePurchase'

const SalesStaffPage = () => {
  const { t } = useTranslation()
  const ability = useAbility(AbilityContext)

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }
  const { getListEmployeeGroupApi } = useEmployeeGroup()

  const [windowSize, setWindowSize] = useState(getWindowSize())
  const [openModal, setOpenModal] = useState(false)
  const [openModalDetail, setOpenModalDetail] = useState(false)
  const [dataItem, setDataItem] = useState({})
  const [typeModal, setTypeModal] = useState<ITypeModal>('')
  const [dataTableDetail, setDataTableDetail] = useState<any[]>([])
  const [dataDeleteDetail, setDataDeleteDetail] = useState<any[]>([])
  const [listEmployeeGroup, setListEmployeeGroup] = useState([])
  const [typeSidebar, setTypeSidebar] = useState('')
  const [dataSidebar, setDataSidebar] = useState({})

  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize(getWindowSize())
    }
    window.addEventListener('resize', handleWindowResize)
    return () => {
      window.removeEventListener('resize', handleWindowResize)
    }
  }, [])

  useEffect(() => {
    getListEmployeeGroupApi({ $status: 1 }).unwrap().then((rs: any) => {
      setTimeout(() => {
        setListEmployeeGroup(rs)
      }, 100)
    }).catch((ex:any) => {
      console.log(ex)
    })
  }, [])

  const handleModal = () => {
    setOpenModal(!openModal)
  }

  const handleModalDetail = () => {
    setOpenModalDetail(!openModalDetail)
  }

  return (
    <Fragment>
      <Helmet>
        <title>{t('Catalog')} - {t(title)}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.EmployeePurchase) &&  <SalesStaffContext.Provider value={{
        openModal,
        handleModal,
        dataItem,
        setDataItem,
        typeModal,
        setTypeModal,
        windowSize,
        dataTableDetail,
        setDataTableDetail,
        dataDeleteDetail,
        setDataDeleteDetail,
        listEmployeeGroup,
        openModalDetail,
        handleModalDetail,
        dataSidebar,
        setDataSidebar,
        typeSidebar,
        setTypeSidebar
      }} >
        <div className='app-user-list'>
          <Table />
          <ModalComponent />
          <ModalDetail />
        </div>
      </SalesStaffContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.EmployeePurchase) && (
        <NotPermission />
      )}
    </Fragment>
  )
}
export default SalesStaffPage