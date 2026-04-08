import { Fragment, useEffect, useState } from 'react'

import { Helmet } from 'react-helmet'
import { ProductContext } from './useContext'
import Table from './table'
import { useTranslation } from 'react-i18next'
import ModalDetail from "./modalDetail"
import TableVariant from './tableVariant'
import {ITypeModal} from "@src/domain/models"

import {userAction, userSubject} from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import {useAbility} from "@casl/react"
import {AbilityContext} from "@utils/context/Can"

const ProductPage = () => {
  const { t } = useTranslation()
  const ability = useAbility(AbilityContext)

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const [openModal, setOpenModal] = useState(false)
  const [openModalVariant, setOpenModalVariant] = useState(false)
  const [typeModal, setTypeModal] = useState<ITypeModal>('')
  const [windowSize, setWindowSize] = useState(getWindowSize())
  const [dataItem, setDataItem] = useState({})
  const [openModalDetail, setOpenModalDetail] = useState(false)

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
  const handleModalVariant = () => {
    setOpenModalVariant(!openModalVariant)
  }
  
  return (
    <Fragment>
      <Helmet>
        <title>{t('Catalog')} - {t("Commodity")}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.CatalogsProduct) ? (
        <ProductContext.Provider value={{
          windowSize,
          openModal,
          handleModal,
          typeModal,
          setTypeModal,
          dataItem,
          setDataItem,
          openModalVariant,
          handleModalVariant,
          openModalDetail,
          setOpenModalDetail,
          handleModalDetail
        }}>
          <div className='todo-application'>
            <Table />
            <ModalDetail />
            <TableVariant />
          </div>
        </ProductContext.Provider>
      ) : (
        <NotPermission />
      )}
      
    </Fragment>
  )
}

export default ProductPage