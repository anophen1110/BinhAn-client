import { Fragment, useEffect, useState } from "react"
import { Helmet } from "react-helmet"
import { useTranslation } from "react-i18next"
import { SupplierReviewsContext } from "./useContext"
import TableTargetSetup from "./table"
import ModalComponent from "./modal/mobal"
import ModalReview from "./modal/modalReview"
import SideSupplierReviews from "./side/side"
import ModalView from "./modal/modalView"
import { useAbility } from '@casl/react'
import { AbilityContext } from '@src/utility/context/Can'
import { userAction, userSubject } from '@src/configs/acl/ability'
import NotPermission from '@components/not-permission'

interface IFListModal {
  modalAdd: boolean
  modalDetail: boolean
  side: boolean
  modalRead: boolean
}
const SupplierReviewsPage = () => {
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
  const [openModalOrder, setOpenModalOrder] = useState<IFListModal>({ modalAdd: false, modalDetail: false, side: false, modalRead: false})
  const [typeModal, setTypeModal] = useState('')
  const [dataItem, setDataItem] = useState({})
  const [dataView, setDataView] = useState({})
  const [dataRoot, setDataRoot] = useState({})
  const [dataDetail, setDataDetail] = useState([])
  const [dataChildren, setDataChildren] = useState([])
  const [openCollectTops, setOpenCollectTops] = useState([])
  const [criteriaGroup, setCriteriaGroup] = useState([])
  const [dataOpenRoot, setDataOpenRoot] =  useState([])

  const handleModalOrder = (name: string, value: any) => {
    setOpenModalOrder((prevState) => ({
      ...prevState,
      [name]: !value
    }))
  }

  return (
    <Fragment>
      <Helmet>
        <title>{t('Supplier reviews')}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.SupplierReviews) && <SupplierReviewsContext.Provider value={{
        windowSize,
        //handleModal,
        handleModalOrder,
        openModal, 
        setOpenModal,
        typeModal,
        setTypeModal,
        dataItem,
        setDataItem,
        openModalOrder,
        setOpenModalOrder,
        dataDetail,
        setDataDetail,
        dataChildren,
        setDataChildren,
        openCollectTops,
        setOpenCollectTops,
        criteriaGroup,
        setCriteriaGroup,
        dataOpenRoot,
        setDataOpenRoot,
        dataRoot,
        setDataRoot,
        dataView,
        setDataView
      }}>
        <TableTargetSetup />
        <ModalComponent />
        <ModalReview />
        <SideSupplierReviews />
        <ModalView />
      </SupplierReviewsContext.Provider>}

      {ability.cannot(userAction.OPEN, userSubject.SupplierReviews) && (
        <NotPermission />
      )}
    </Fragment>
  )
  
}
export default SupplierReviewsPage