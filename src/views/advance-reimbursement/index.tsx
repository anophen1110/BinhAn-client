import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { AdvanceReimbursementContext } from './useContext'
import Table from './table'
import { useTranslation } from "react-i18next"
import { ITypeModal } from "@src/domain/models"
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import ModalComponent from './modal/modal'
import { IFAdvanceReimbursementDetail } from '@src/domain/models/IAdvanceReimbursementDetail'

const title = 'AdvanceReimbursement'

const AdvanceReimbursement = () => {
  const { t } = useTranslation()
  const ability = useAbility(AbilityContext)

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const [windowSize, setWindowSize] = useState(getWindowSize())
  const [openModal, setOpenModal] = useState(false)
  const [dataItem, setDataItem] = useState({})
  const [dataDetail, setDataDetail] = useState<IFAdvanceReimbursementDetail[]>()
  const [typeModal, setTypeModal] = useState<ITypeModal>('')
  const [openModalSub, setOpenModalSub] = useState(false)
  const [typeModalSub, setTypeModalSub] = useState<any>("")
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

  const handleModalSub = () => {
    setOpenModalSub(!openModalSub)
  }
  return (
    <Fragment>
      <Helmet>
        <title>{t(title)}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.AdvanceReimbursement) && <AdvanceReimbursementContext.Provider value={{
        openModal,
        setOpenModal,
        handleModal,
        dataItem,
        setDataItem,
        typeModal,
        setTypeModal,
        dataDetail, 
        setDataDetail,
        handleModalSub,
        openModalSub,
        typeModalSub,
        setTypeModalSub,
        windowSize
      }}>
        <div className='app-user-list'>
          <Table />
          <ModalComponent />
        </div>
      </AdvanceReimbursementContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.AdvanceReimbursement) && (
        <NotPermission />
      )}
    </Fragment>
  )
}

export default AdvanceReimbursement