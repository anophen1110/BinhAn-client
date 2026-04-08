import {Fragment, useEffect, useState} from 'react'
import {Helmet} from "react-helmet"
import {IItem, InboundShipmentContext} from './useContext'
import Table from './table'
import ModalComponent from './modal'
import {useTranslation} from "react-i18next"
import {ITypeModal} from "@src/domain/models"

import * as yup from "yup"
import {useForm} from "react-hook-form"
import {yupResolver} from "@hookform/resolvers/yup"
import TabOrderDetail from "@src/views/inbound-shipment/components/tabOrderDetail"
import TabItemReceipt from "@src/views/inbound-shipment/components/tabItemReceipt"
import {AbilityContext} from "@utils/context/Can"
import {useAbility} from "@casl/react"
import {userAction, userSubject} from "@configs/acl/ability"
import NotPermission from "@components/not-permission"

const title = 'Inbound shipment'

const ReturnPage = () => {
  const { t } = useTranslation()
  const ability = useAbility(AbilityContext)

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const defaultValues: IItem = {
    documentNumber: '',
    date: undefined,
    customsClearanceDate: undefined,
    customsClearanceNo: '',
    expectedDeliveryDate: undefined,
    actualDeliveryDate: undefined,
    externalDocumentNumber: '',
    status: 1,

    vesselNumber: '',
    billOfLading: '',
    bLDate: undefined,
    totalQty: '',
    note: ''
  }

  const formSchema = yup.object().shape({
    documentNumber: yup.string().required()
  })

  const {
    control,
    setValue,
    // watch,
    handleSubmit,
    // setFocus,
    clearErrors,
    formState: { errors }
  } = useForm<IItem>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })

  const [windowSize, setWindowSize] = useState(getWindowSize())
  const [openModal, setOpenModal] = useState(false)
  const [dataItem, setDataItem] = useState({})
  const [typeModal, setTypeModal] = useState<ITypeModal>('')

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
        <title>{t('Order')} - {t(title)}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.InboundShipment) &&  <InboundShipmentContext.Provider value={{
        control,
        setValue,
        handleSubmit,
        errors,
        clearErrors,
        openModal,
        handleModal,
        dataItem,
        setDataItem,
        typeModal,
        setTypeModal,
        windowSize}} >
        <div className='app-user-list'>
          <Table />
          <ModalComponent>
            <TabOrderDetail />
            <TabItemReceipt />
          </ModalComponent>
        </div>
      </InboundShipmentContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.InboundShipment) && (
        <NotPermission />
      )}
    </Fragment>
  )
}
export default ReturnPage