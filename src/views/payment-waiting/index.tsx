import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { PaymentWaitingContext } from './useContext'
import Table from './table'
import { useTranslation } from "react-i18next"
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import { useBusinessindustry } from '../catalog/purchased-content/hook'
import { usePurchaseType } from '../catalog/purchase-type/hooks'
import { notificationError } from '@components/notifications'
import ModalViewComponent from './modal/modalView'
import ModalDntuComponent from './dntu/modal'
import ModalDnttComponent from './dntt/modal'

const title = 'POWaiting'

const PaymentWaiting = () => {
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
    modalView: false,
    sidebar: false
  })
  const [dataSetPW, setDataSetPW] = useState<any>({
    modalDntu: {},
    modalDntt: {},
    modal: {},
    modalView: {},
    sidebar: {}
  })
  const [dataItem, setDataItem] = useState({})
  const [listData, setListData] = useState([])
  const [listDatapurchaseOrderCode, setListDatapurchaseOrderCode] = useState()
  const [typeModal, setTypeModal] = useState<any>('')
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
      {ability.can(userAction.OPEN, userSubject.PaymentWaiting) && <PaymentWaitingContext.Provider value={{
        openModal,
        setOpenModal,
        openModalPW,
        setOpenModalPW,
        handleModal,
        handleModalPW,
        dataItem,
        setDataItem,
        listData,
        setListData,
        typeModal,
        setTypeModal,
        windowSize,
        dataTableModal,
        setDataTableModal,
        optionPurchaseType,
        optionPurchaseContent,
        dataSetPW,
        setDataSetPW,
        listDatapurchaseOrderCode,
        setListDatapurchaseOrderCode
      }}>
        <div className='app-user-list'>
          <Table />
          <ModalViewComponent />
          <ModalDntuComponent />
          <ModalDnttComponent 
            dataItem={dataItem}
            handleModalPW={handleModalPW}
            openModalPW={openModalPW}
            setDataItem={setDataItem}
            typeModal={typeModal}
            windowSize={windowSize}
          />
        </div>
      </PaymentWaitingContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.PaymentWaiting) && (
        <NotPermission />
      )}
    </Fragment>
  )
}

export default PaymentWaiting