import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { AdvanceRequestContext } from './useContext'
import Table from './table'
import ModalComponent from './modal'
import { useTranslation } from "react-i18next"
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import { useCurrency } from '@src/redux/pim/hook/currency'
import { notificationError } from '@components/notifications'
import { usePaymentMethod } from '../catalog/payment-method/hooks'
import { ITypeModal } from '@src/domain/models'
import { useObject } from '../object/hook'
import { getOptionsEmployee, getOptionsVendor } from '../shared-modal/function/getData'

const AdvanceRequestPage = () => {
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
  const [dataItem, setDataItem] = useState<any>({})
  const [openModal, setOpenModal] = useState<boolean>(false)
  const [openModalBank, setOpenModalBank] = useState(false)
  const [dataDetail, setDataDetail] = useState<any[]>([])
  const [typeModal, setTypeModal] = useState<ITypeModal>('')
  const [optionCurrency, setOptionCurrency] = useState<any[]>([])
  const [optionPaymentMethod, setOptionPaymentMethod] = useState<any[]>([])
  const [optionVendor, setOptionVendor] = useState<any[]>([])
  const [optionEmployee, setOptionEmployee] = useState<any>([])
  const [openModalPayment, setOpenModalPayment] = useState(false)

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

  const handleModalBank = () => {
    setOpenModalBank(!openModalBank)
  }
  const handleModalPayment = () => {
    setOpenModalPayment(!openModalPayment)
  }
 
  useEffect(() => {
    getListCurrencyApi({ $status: 1 })
      .unwrap()
      .then((rs: any) => {
        if (rs) {
          const newrs = rs?.map((a: any) => ({ ...a, value: a.key, key: a.key, label: a.key, id: a.value, code: a.key, name: a.label }))
          setTimeout(() => {
            setOptionCurrency(newrs)
          }, 100)
        }
      })
      .catch(() => notificationError(t('getDataError')))

    getOptionsVendor({setOption: setOptionVendor})
  }, [])
  
  useEffect(() => {
    if (openModal === true) {
      if (optionEmployee.length === 0) {
        getOptionsEmployee(getObjectPagingApi, setOptionEmployee, t)
      }
      if (optionPaymentMethod.length === 0) {
        getListPaymentMethodApi({ $status: 1 })
          .unwrap()
          .then((rs: any) => {
            setTimeout(() => {
              setOptionPaymentMethod(rs)
            }, 100)
          })
          .catch(() => notificationError(t('getDataError')))
      }
    }

  }, [openModal])


  return (
    <Fragment>
      <Helmet>
        <title>{t('AdvanceRequest')}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.AdvanceRequest) && <div>
        <AdvanceRequestContext.Provider value={{
          windowSize,
          dataItem,
          setDataItem,
          openModal,
          handleModal,
          handleModalBank,
          openModalBank,
          dataDetail,
          setDataDetail,
          typeModal,
          setTypeModal,
          optionCurrency,
          optionPaymentMethod,
          optionVendor,
          setOptionVendor,
          setOptionEmployee,
          optionEmployee,
          handleModalPayment,
          openModalPayment
        }} >
          <div className='app-user-list'>
            <Table />
            <ModalComponent />
          </div>
        </AdvanceRequestContext.Provider>
      </div>}
      {ability.cannot(userAction.OPEN, userSubject.AdvanceRequest) && (
        <NotPermission />
      )}
    </Fragment>
  )
}
export default AdvanceRequestPage