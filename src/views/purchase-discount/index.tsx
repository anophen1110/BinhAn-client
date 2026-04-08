import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { PurchaseDiscountContext } from './useContext'
import Table from './table'
import ModalComponent from './modal/modal'
import { useTranslation } from "react-i18next"
import ModalViewComponent from './modal/modalView'
import { useCurrency } from '@src/redux/pim/hook/currency'
import ModalDupplicate from './modal/modalDupplicate'
import { notificationError } from '@components/notifications'
import ModalProcess from './modal/modalProcess'
import { useTaxCategory } from '@src/redux/pim/hook/taxCategory.tsx'
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import { useUnit } from '@src/redux/pim/hook/unit'
import ModalViewPDF from './modal/modalViewPDF'
import ModalImportComponent from './sub-modal/modal-import-excel'
import { getOptionsEmployee, getOptionsVendor } from '../shared-modal/function/getData'
import { useObject } from '../object/hook'

const title = 'purchaseDiscount'

const ReturnPage = () => {
  const { t } = useTranslation()
  const ability = useAbility(AbilityContext)

  const { getObjectPagingApi } = useObject()
  const { getListCurrencyApi } = useCurrency()
  const { getOptionApi: getTaxApi } = useTaxCategory()

  const { getUnitPagingApi } = useUnit()

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const [optionCurrency, setOptionCurrency] = useState<any[]>([])
  const [optionUnit, setOptionUnit] = useState<any[]>([])
  const [windowSize, setWindowSize] = useState(getWindowSize())
  const [openModalDup, setOpenModalDup] = useState(false)
  const [openModalPS, setOpenModalPS] = useState(false)
  const [optionTaxCategory, setOptionTaxCategory] = useState<any>([])
  const [optionEmployee, setOptionEmployee] = useState<any>([])
  const [optionVendor, setOptionVendor] = useState<any[]>([])
  const [openModalPayment, setOpenModalPayment] = useState(false)
  const [dataItem, setDataItem] = useState({})
  const [openModal, setOpenModal] = useState<any>({
    modal: false, modalView: false, modalAddress: false, sidebarOrder: false, modalER: false
  })
  const [dataModalPO, setDataModalPO] = useState<any>({
    tableDetail: [], delTableDetail: [], tableER: [], tableSA: [], delTableSA: []
  })

  const [tableDetail, setTableDetail] = useState<any[]>([])
  const [deleteDetail, setDeleteDetail] = useState<any[]>([])
  const [openModalImport, setOpenModalImport] = useState(false)

  const [dataSet, setDataSet] = useState<any>({
    modal: {}, modalView: {}, sidebarDetail: {}, address: {}, modalER: []
  })
  const [typeModal, setTypeModal] = useState<any>({
    modal: { value: '' }, sidebarDetail: { value: '' }
  })

  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize(getWindowSize())
    }
    window.addEventListener("resize", handleWindowResize)
    return () => {
      window.removeEventListener("resize", handleWindowResize)
    }
  }, [])

  useEffect(() => {
    getOptionsVendor({setOption: setOptionVendor})
    if (optionCurrency.length === 0) {
      getListCurrencyApi({ $status: 1 }).unwrap()
        .then((rs: any) => {
          if (rs) {
            const newrs = rs.map((a: any) => ({ ...a, label: a.key ?? '' }))
            setOptionCurrency(newrs)
          }
        })
    }
  }, [])

  useEffect(() => {
    if (openModal.modal === true) {
      if (optionEmployee.length === 0) {
        getOptionsEmployee(getObjectPagingApi, setOptionEmployee, t)
      }

      if (optionUnit.length === 0) {
        getUnitPagingApi({
          PageSize: 1000,
          PageNumber: 1,
          Order: 'createdDate;desc',
          Filter: 'status==1'
        })
          .unwrap()
          .then((rs: any) => {
            const newrs = rs?.items?.map((a: any) => ({ ...a, label: `${a.code ? a.code : ""} - ${a.name}`, value: a.code, key: a?.code }))
            setOptionUnit(newrs)
          })
          .catch(() => {
            notificationError(t('getDataError'))
          })

      }
      if (optionTaxCategory.length === 0) {
        getTaxApi({ $status: 1 }).unwrap()
          .then((rs: any) => {
            const newrs = rs?.map((a: any) => ({ ...a, id: a.value, value: a.rate }))
            if (rs) {
              setTimeout(() => {
                setOptionTaxCategory(newrs)
              }, 100)
            }
            return newrs
          })
          .catch(() => {
            notificationError(t('getDataError'))
          })
      }
    }
  }, [openModal.modal])

  const handleModal = (name: string) => {
    setOpenModal((old: any) => ({ ...old, [name]: !openModal[name] }))
  }

  const handleModalPS = () => {
    setOpenModalPS(!openModalPS)
  }

  const handleModalDup = () => {
    setOpenModalDup(!openModalDup)
  }

  const handleModalImport = () => {
    setOpenModalImport(!openModalImport)
  }

  const handleModalPayment = () => {
    setOpenModalPayment(!openModalPayment)
  }

  return (
    <Fragment>
      <Helmet>
        <title>{t(title)}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.PurchaseDiscount) && <PurchaseDiscountContext.Provider value={{
        windowSize,
        handleModal,
        setOpenModal,
        openModal,
        deleteDetail,
        setDeleteDetail,
        tableDetail,
        setTableDetail,
        dataSet,
        setDataSet,
        typeModal,
        setTypeModal,
        optionCurrency,
        setOptionCurrency,
        openModalPS,
        handleModalPS,
        optionUnit,
        setOptionUnit,
        optionTaxCategory,
        setOptionTaxCategory,
        setOptionEmployee,
        optionEmployee,
        optionVendor,
        setOptionVendor,
        openModalDup,
        setOpenModalDup,
        handleModalDup,
        dataModalPO,
        setDataModalPO,
        dataItem,
        setDataItem,
        handleModalImport,
        openModalImport,
        openModalPayment,
        handleModalPayment
      }} >
        <div className='app-user-list'>
          <Table />
          <ModalComponent />
          <ModalViewComponent />
          <ModalViewPDF />
          <ModalProcess />
          <ModalDupplicate />
          <ModalImportComponent />
        </div>
      </PurchaseDiscountContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.PurchaseDiscount) && (
        <NotPermission />
      )}
    </Fragment>
  )
}
export default ReturnPage