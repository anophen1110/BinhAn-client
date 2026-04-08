import {Fragment, useEffect, useState} from 'react'
import {Helmet} from "react-helmet"
import { ContractTypeContext } from './useContext'
import Table from './table'
import ModalComponent from './modal'
import {useTranslation} from "react-i18next"
import {ITypeModal} from "@src/domain/models"
import ModalDetail from './modalDetail'
import {AbilityContext} from "@utils/context/Can"
import {useAbility} from "@casl/react"
import {userAction, userSubject} from "@configs/acl/ability"
import NotPermission from "@components/not-permission"

const title = 'contractType'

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
  const [typeModal, setTypeModal] = useState<ITypeModal>('')
  const [openModalOrder, setOpenModalOrder] = useState(false)
  const [openModalDetail, setOpenModalDetail] = useState(false)
  const [optionContractType, setOptionContractType] = useState([])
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
  const handleModalOrder = () => {
    setOpenModalOrder(!openModalOrder)
  }
  const handleModalDetail = () => {
    setOpenModalDetail(!openModalDetail)
  }
  return (
    <Fragment>
      <Helmet>
        <title>{t('Catalog')} - {t(title)}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.ContractType) &&  <ContractTypeContext.Provider value={{ openModal,
        handleModal,
        dataItem,
        setDataItem,
        typeModal,
        setTypeModal,
        windowSize,
        openModalOrder,
        handleModalOrder,
        optionContractType,
        setOptionContractType,
        handleModalDetail,
        openModalDetail
      }} >
        <div className='app-user-list'>
          <Table />
          <ModalComponent />
          <ModalDetail/>
        </div>
      </ContractTypeContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.ContractType) && (
        <NotPermission />
      )}
    </Fragment>
  )
}
export default BankPage