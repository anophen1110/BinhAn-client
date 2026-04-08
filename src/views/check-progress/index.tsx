import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { CheckProgressContext } from './useContext'
import Table from './table'
import { useTranslation } from "react-i18next"
import { ITypeModal } from "@src/domain/models"
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import { usePurchaseType } from '../catalog/purchase-type/hooks'
import { notificationError } from '@components/notifications'

const title = 'CheckProgress'

const CheckProgress = () => {
  const { t } = useTranslation()
  const ability = useAbility(AbilityContext)
  const { getListPurchaseTypeApi } = usePurchaseType()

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
      {ability.can(userAction.OPEN, userSubject.CheckProgress) && <CheckProgressContext.Provider value={{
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
        optionPurchaseType
      }}>
        <div className='app-user-list'>
          <Table />
        </div>
      </CheckProgressContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.CheckProgress) && (
        <NotPermission />
      )}
    </Fragment>
  )
}

export default CheckProgress