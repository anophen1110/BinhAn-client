import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { PurchaseDetailProductionContext } from './useContext'
import Table from './table'
import { useTranslation } from "react-i18next"
import { ITypeModal } from "@src/domain/models"
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"

const title = 'PurchaseDetailProduction'

const PurchaseDetailProduction = () => {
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
      {ability.can(userAction.OPEN, userSubject.PurchaseDetailProduction) && <PurchaseDetailProductionContext.Provider value={{
        openModal,
        setOpenModal,
        handleModal,
        dataItem,
        setDataItem,
        typeModal,
        setTypeModal,
        windowSize,
        dataTableModal,
        setDataTableModal
      }} >
        <div className='app-user-list'>
          <Table />
        </div>
      </PurchaseDetailProductionContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.PurchaseDetailProduction) && (
        <NotPermission />
      )}
    </Fragment>
  )
}

export default PurchaseDetailProduction