import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { PurchaseOrderHistoryContext } from './useContext'
import Table from './table'
import { useTranslation } from "react-i18next"
import { ITypeModal } from "@src/domain/models"
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import { useBusinessindustry } from '../catalog/purchased-content/hook'
import { notificationError } from '@components/notifications'
import { usePurchaseType } from '../catalog/purchase-type/hooks'

const title = 'Order history'

const PurchaseOrderHistory = () => {
  const { t } = useTranslation()
  const ability = useAbility(AbilityContext)

  const { getListPurchaseTypeApi } = usePurchaseType()
  const { getListBusinessindustryApi } = useBusinessindustry()

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const [windowSize, setWindowSize] = useState(getWindowSize())
  const [openModal, setOpenModal] = useState(false)
  const [dataItem, setDataItem] = useState({})
  const [typeModal, setTypeModal] = useState<ITypeModal>('')
  const [dataTableModal, setDataTableModal] = useState<Object[] | undefined>([])
  const [optionPurchaseType, setOptionPurchaseType] = useState<any[]>([])
  const [optionPurchaseContent, setOptionPurchaseContent] = useState<any[]>([])

  useEffect(() => {
    getListPurchaseTypeApi({ $status: 1 })
      .unwrap()
      .then((rs: any) => {
        if (rs) {
          setTimeout(() => {
            const newrs = rs?.filter((a: any) => a?.type === 1) ?? []
            setOptionPurchaseType(newrs)
          }, 100)
        }
      })
      .catch(() => notificationError(t('getDataError')))

    getListBusinessindustryApi({ $status: 1, $type: 4 }).unwrap()
      .then((rs: any) => {
        setTimeout(() => {
          setOptionPurchaseContent(rs)
        }, 100)
      })
      .catch(() => notificationError(t('getDataError')))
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
      {ability.can(userAction.OPEN, userSubject.PurchaseOrderHistory) && <PurchaseOrderHistoryContext.Provider value={{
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
        optionPurchaseType,
        optionPurchaseContent
      }}>
        <div className='app-user-list'>
          <Table />
        </div>
      </PurchaseOrderHistoryContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.PurchaseOrderHistory) && (
        <NotPermission />
      )}
    </Fragment>
  )
}

export default PurchaseOrderHistory