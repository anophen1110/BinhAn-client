import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { ImportWarehousePaymentContext } from './useContext'
import Table from './table'
import { useTranslation } from "react-i18next"
import { ITypeModal } from "@src/domain/models"
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import { useBusinessindustry } from '../catalog/purchased-content/hook'
import { usePurchaseType } from '../catalog/purchase-type/hooks'
import { notificationError } from '@components/notifications'
import { PaymentWaitingContext } from '../payment-waiting/useContext'
import ModalDnttComponent from '../payment-waiting/dntt/modal'

const title = 'ImportWarehousePaymentWaiting'

const ImportWarehousePayment = () => {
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
  const [openModalPW, setOpenModalPW] = useState<any>({
    modalDntu: false,
    modalDntt: false,
    modalView: false
  })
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

  const handleModalPW = (name: string) => {
    setOpenModalPW((old: any) => ({ ...old, [name]: !openModalPW[name] }))
  }

  return (
    <Fragment>
      <Helmet>
        <title>{t(title)}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.ImportWarehousePayment) && <ImportWarehousePaymentContext.Provider value={{
        openModal,
        setOpenModal,
        handleModal,
        dataItem,
        setDataItem,
        typeModal,
        setTypeModal,
        handleModalPW,
        windowSize,
        dataTableModal,
        setDataTableModal,
        optionPurchaseType,
        optionPurchaseContent
      }}>
        <div className='app-user-list'>
          <Table />
        </div>
      </ImportWarehousePaymentContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.ImportWarehousePayment) && (
        <NotPermission />
      )}
      <PaymentWaitingContext.Provider value={{
        openModal,
        setOpenModal,
        openModalPW,
        setOpenModalPW,
        handleModal,
        handleModalPW,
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
        {openModalPW.modalDntt && <div className='app-user-list'>
          <ModalDnttComponent 
            dataItem={dataItem}
            handleModalPW={handleModalPW}
            openModalPW={openModalPW}
            setDataItem={setDataItem}
            typeModal={typeModal}
            windowSize={windowSize}
          />
        </div>}
      </PaymentWaitingContext.Provider>
    </Fragment>
  )
}

export default ImportWarehousePayment