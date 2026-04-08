import { Fragment, useEffect, useState } from "react"
import { salesGroupContext } from "./useContext"
import Table from './table'
import ModalComponent from "./modal"
import { Helmet } from "react-helmet"
import { useTranslation } from "react-i18next"
import { ITypeModal } from "@src/domain/models"
import ModalDetail from "./modalDetail"
import {AbilityContext} from "@utils/context/Can"
import {useAbility} from "@casl/react"
import {userAction, userSubject} from "@configs/acl/ability"
import NotPermission from "@components/not-permission"

const CriteriaGroup = () => {
  const ability = useAbility(AbilityContext)

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const { t } = useTranslation()
  const [openModal, setOpenModal] = useState(false)
  const [openModalDetail, setOpenModalDetail] = useState(false)
  const [dataItem, setDataItem] = useState({})
  const [typeModal, setTypeModal] = useState<ITypeModal>('')
  const [windowSize, setWindowSize] = useState(getWindowSize())


  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize(getWindowSize())
    }
    window.addEventListener("resize", handleWindowResize)
    return () => {
      window.removeEventListener("resize", handleWindowResize)
    }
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
        <title>{t('Catalog')} - {t("groupTarget")}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.GroupPurchase) &&  <salesGroupContext.Provider value={{
        openModal,
        windowSize,
        handleModal,
        dataItem,
        setDataItem,
        typeModal,
        setTypeModal,
        openModalDetail,
        handleModalDetail
      }} >
        <div className="app-user-list">
          <Table />
          <ModalComponent />
          <ModalDetail />
        </div>
      </salesGroupContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.GroupPurchase) && (
        <NotPermission />
      )}
    </Fragment>
  )

}
export default CriteriaGroup