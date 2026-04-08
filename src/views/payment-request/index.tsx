import {Fragment, useEffect, useState} from 'react'
import {Helmet} from "react-helmet"
import { PaymentRequestContext } from './useContext'
import Table from './table'
import ModalComponent from './modal'
import {useTranslation} from "react-i18next"
import {ITypeModal} from "@src/domain/models"
import { useCurrency } from '@src/redux/pim/hook/currency'
import { usePaymentMethod } from '../catalog/payment-method/hooks' 
import { notificationError } from '@components/notifications'
import {AbilityContext} from "@utils/context/Can"
import {useAbility} from "@casl/react"
import {userAction, userSubject} from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import { getOptionsEmployee, getOptionsVendor } from '../shared-modal/function/getData'
import { useObject } from '../object/hook'
import { PaymentWaitingContext } from '../payment-waiting/useContext'
import ModalDnttComponent from '../payment-waiting/dntt/modal'

const title = 'Payment request'

const PriceListPage = () => {
  const { t } = useTranslation()
  const ability = useAbility(AbilityContext)
  const { getObjectPagingApi } = useObject()
  const { getListCurrencyApi } = useCurrency()
  const { getListPaymentMethodApi } = usePaymentMethod()
  
  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const [windowSize, setWindowSize] = useState(getWindowSize())
  const [openModal, setOpenModal] = useState(false)
  const [dataItem, setDataItem] = useState({})
  const [typeModal, setTypeModal] = useState<ITypeModal>('')
  const [optionCurrency, setOptionCurrency] = useState<any[]>([])
  const [optionPaymentMethod, setOptionPaymentMethod] = useState<any[]>([])
  const [openModalPayment, setOpenModalPayment] = useState(false)
  const [optionVendor, setOptionVendor] = useState<any[]>([])
  const [dataTableModal, setDataTableModal] = useState<Object[] | undefined>([])
  const [optionEmployee, setOptionEmployee] = useState<any>([])
  const [openModalPW, setOpenModalPW] = useState<any>({
    modalDntu: false,
    modalDntt: false,
    modalView: false,
    sidebar: false
  })
  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize(getWindowSize())
    }
    window.addEventListener('resize', handleWindowResize)
    return () => {
      window.removeEventListener('resize', handleWindowResize)
    }
  }, [])

  useEffect(() => {
    getOptionsVendor({setOption: setOptionVendor})
  }, [])

  useEffect(() => {
    if (openModal === true) {
      if (optionEmployee.length === 0) {
        getOptionsEmployee(getObjectPagingApi, setOptionEmployee, t)
      }
      if (optionPaymentMethod) {
        getListPaymentMethodApi({$status: 1}).unwrap()
          .then((rs:any) => {
            if (rs) {
              setOptionPaymentMethod(rs)
            }
          })
          .catch(() => {
            notificationError(t('getDataError'))
          })
      }
      
    }
  }, [openModal])

  useEffect(() => {
    if (optionCurrency.length === 0) {
      getListCurrencyApi({$status: 1}).unwrap()
        .then((rs:any) => {
          if (rs) {
            setOptionCurrency(rs?.map((a:any) => ({...a, id: a.value, code: a.key, name: a.label})))
          }
        })
        .catch(() => {
          notificationError(t('getDataError'))
        })
    }
  }, [])
  const handleModal = () => {
    setOpenModal(!openModal)
  }

  const handleModalPayment = () => {
    setOpenModalPayment(!openModalPayment)
  }
  const [dataSetPW, setDataSetPW] = useState<any>({
    modalDntu: {},
    modalDntt: {},
    modal: {},
    modalView: {},
    sidebar: {}
  })
  const handleModalPW = (name: string) => {
    setOpenModalPW((old: any) => ({ ...old, [name]: !openModalPW[name] }))
  }
  return (
    <Fragment>
      <Helmet>
        <title>{t(title)}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.PaymentRequest) &&  <PaymentRequestContext.Provider value={{openModal,
        handleModal,
        dataItem,
        setDataItem,
        typeModal,
        setTypeModal,
        windowSize,
        optionCurrency,
        optionPaymentMethod,
        optionEmployee,
        setOptionEmployee,
        optionVendor,
        setOptionVendor,
        openModalPayment,
        handleModalPayment,
        dataTableModal,
        setDataTableModal,
        handleModalPW,
        dataSetPW,
        setDataSetPW
      }}>
        <div className='app-user-list'>
          <Table />
          <ModalComponent />
        </div>
      </PaymentRequestContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.PaymentRequest) && (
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
        dataSetPW,
        setDataSetPW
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
export default PriceListPage