import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { ReturnContext } from './useContext'
import Table from './table'
import ModalComponent from './modal/modal'
import { useTranslation } from "react-i18next"
import ModalViewComponent from './modal/modalView'
import { useCurrency } from '@src/redux/pim/hook/currency'
import { useWarehouse } from '@src/redux/pim/hook/warehouse'
import ModalDupplicate from './modal/modalDupplicate'
import { notificationError } from '@components/notifications'
import ModalProcess from './modal/modalProcess'
import { useReasonReturn } from "@src/views/catalog/reason-return/hooks"
import { useTaxCategory } from '@src/redux/pim/hook/taxCategory.tsx'
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import { useUnit } from '@src/redux/pim/hook/unit'
import ModalViewPDF from './modal/modalViewPDF'
import ModalImportComponent from './modal/modal-import-excel'
import { getOptionsEmployee, getOptionsVendor } from '../shared-modal/function/getData'
import { useObject } from '../object/hook'

const title = 'Return Order'

const ReturnPage = () => {
  const { t } = useTranslation()
  const ability = useAbility(AbilityContext)

  const { getObjectPagingApi } = useObject()
  const { getListCurrencyApi } = useCurrency()
  const { getWarehousePagingApi } = useWarehouse()
  const { getReasonReturnPagingApi } = useReasonReturn()
  const { getOptionApi: getTaxApi } = useTaxCategory()
  
  const { getUnitPagingApi } = useUnit()

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const [openModalPayment, setOpenModalPayment] = useState(false)
  const [optionCurrency, setOptionCurrency] = useState<any[]>([])
  const [optionWarehouse, setOptionWarehouse] = useState<any[]>([])
  const [optionReasonReturn, setOptionReasonReturn] = useState<any[]>([])
  const [optionUnit, setOptionUnit] = useState<any[]>([])
  const [openModalImport, setOpenModalImport] = useState(false)
  const [windowSize, setWindowSize] = useState(getWindowSize())
  const [openModalDup, setOpenModalDup] = useState(false)
  const [openModalPS, setOpenModalPS] = useState(false)
  const [optionTaxCategory, setOptionTaxCategory] = useState<any>([])
  const [optionEmployee, setOptionEmployee] = useState<any>([])
  const [optionVendor, setOptionVendor] = useState<any[]>([])
  const [dataItem, setDataItem] = useState({})

  const [createROFromPO, setCreateROFromPO] = useState<any>()

  const [openModal, setOpenModal] = useState<any>({
    modal: false, modalView: false, modalAddress: false, sidebarOrder: false, modalER: false
  })

  const [tableDetail, setTableDetail] = useState<any[]>([])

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
    window.addEventListener('resize', handleWindowResize)
    return () => {
      window.removeEventListener('resize', handleWindowResize)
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
      if (optionWarehouse.length === 0) {
        getWarehousePagingApi({
          PageSize: 100,
          PageNumber: 1,
          Order: 'createdDate;desc',
          Filter: 'status==1'
        }).unwrap()
          .then((rs: any) => {
            if (rs?.items) {
              const newrs = rs?.items.map((a: any) => ({ ...a, value: a.code, label: a.name, key: a.code }))
              setOptionWarehouse(newrs)
            }
          })
          .catch(() => notificationError(t('getDataError')))
      }
      if (optionReasonReturn.length === 0) {
        getReasonReturnPagingApi({
          Filter: 'status==1',
          Order: 'createdDate;desc',
          PageNumber: 1,
          PageSize: 100,
          Keyword: ''
        })
          .unwrap()
          .then((rs: any) => {
            if (rs?.items) {
              const newrs = rs?.items.map((a: any) => ({ ...a, value: a.id, label: a.name }))
              setTimeout(() => {
                setOptionReasonReturn(newrs)
              }, 100)
            }
          })
          .catch(() => {
            notificationError(t('getDataError'))
          })
      }
      if (optionTaxCategory.length === 0) {
        getTaxApi({ $status: 1 }).unwrap()
          .then((rs: any) => {
            const newrs = rs?.map((a: any) => ({ ...a, value: a.rate, id: a.value }))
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
      {ability.can(userAction.OPEN, userSubject.VendorReturn) && <ReturnContext.Provider value={{
        windowSize,
        handleModal,
        setOpenModal,
        openModal,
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
        optionWarehouse,
        setOptionWarehouse,
        optionReasonReturn,
        setOptionReasonReturn,
        optionUnit,
        setOptionUnit,
        optionTaxCategory,
        setOptionEmployee,
        optionEmployee,
        optionVendor,
        setOptionVendor,
        createROFromPO,
        setCreateROFromPO,
        openModalDup,
        setOpenModalDup,
        handleModalDup,
        handleModalImport,
        dataItem,
        setDataItem,
        openModalImport,
        handleModalPayment,
        openModalPayment
      }} >
        <div className='app-user-list'>
          <Table />
          <ModalComponent 
            createROFromPO={createROFromPO}
            setCreateROFromPO={setCreateROFromPO}
            dataSet={dataSet}
            handleModal={handleModal}
            openModal={openModal}
            optionCurrency={optionCurrency}
            optionEmployee={optionEmployee}
            optionReasonReturn={optionReasonReturn}
            optionTaxCategory={optionTaxCategory}
            optionUnit={optionUnit}
            optionVendor={optionVendor}
            optionWarehouse={optionWarehouse}
            setDataSet={setDataSet}
            setOptionEmployee={setOptionEmployee}
            setOptionVendor={setOptionVendor}
            setTableDetail={setTableDetail}
            tableDetail={tableDetail}
            typeModal={typeModal}
            windowSize={windowSize}
          />
          <ModalViewPDF />
          <ModalViewComponent />
          <ModalProcess />
          <ModalDupplicate />
          <ModalImportComponent />

        </div>
      </ReturnContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.VendorReturn) && (
        <NotPermission />
      )}
    </Fragment>
  )
}
export default ReturnPage