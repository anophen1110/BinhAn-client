import { Fragment, useEffect, useState } from "react"
import { Helmet } from "react-helmet"
import { useTranslation } from "react-i18next"
import { TargetSetupContext } from "./useContext"
import TableTargetSetup from "./table"
import ModalComponent from "./modal/mobal"
import ModalOrderComponent from "./modal/modalOrder"
import ModalDetail from "./modal/modalDetail"
import { useAbility } from '@casl/react'
import { AbilityContext } from '@src/utility/context/Can'
import { userAction, userSubject } from '@src/configs/acl/ability'
import NotPermission from '@components/not-permission'

const TargetSetupPage = () => {
  const { t } = useTranslation()
  const ability = useAbility(AbilityContext)
  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }
  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize(getWindowSize())
    }
    window.addEventListener("resize", handleWindowResize)
    return () => {
      window.removeEventListener("resize", handleWindowResize)
    }
  }, [])
  const [windowSize, setWindowSize] = useState(getWindowSize())
  const [openModal, setOpenModal] = useState(false)
  const [openModalOrder, setOpenModalOrder] = useState(false)
  const [typeModal, setTypeModal] = useState('')
  const [dataItem, setDataItem] = useState({})
  const [openModalDetail, setOpenModalDetail] = useState(false)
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
        <title>{t('Target setup')}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.TargetSetup) && <TargetSetupContext.Provider value={{
        windowSize,
        handleModal,
        handleModalOrder,
        openModal, 
        setOpenModal,
        typeModal,
        setTypeModal,
        dataItem,
        setDataItem,
        openModalOrder,
        setOpenModalOrder,
        openModalDetail,
        handleModalDetail
      }}>
        <TableTargetSetup />
        <ModalComponent />
        <ModalDetail />
        <ModalOrderComponent />
      </TargetSetupContext.Provider>}

      {ability.cannot(userAction.OPEN, userSubject.TargetSetup) && (
        <NotPermission />
      )}

    </Fragment>
  )
  
}
export default TargetSetupPage