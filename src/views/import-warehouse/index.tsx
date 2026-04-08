import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { ImportWarehouseContext } from './useContext'
import Table from './table'
import ModalComponent from './modal'
import { useTranslation } from "react-i18next"
import ModalComponentView from './modalView'
import ModalInventoryComponent from './sub-modal/inventory'
import { UPLTemplate } from './columns'
import ModalProcess from './sub-modal/modalProcess'
import { useUnit } from '@src/redux/pim/hook/unit'
import { useWarehouse } from '@src/redux/pim/hook/warehouse'
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import { notificationError } from '@components/notifications'
import ModalViewPDF from './sub-modal/modalViewPDF'
import { getOptionsVendor } from '../shared-modal/function/getData'
import { ITypeModal } from '@src/domain/models'

const title = 'ImportWarehouseRequest'

const ImportWarehousePage = () => {
  const { t } = useTranslation()

  const { getUnitPagingApi } = useUnit()
  const { getWarehousePagingApi } = useWarehouse()

  const ability = useAbility(AbilityContext)

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const [windowSize, setWindowSize] = useState(getWindowSize())
  const [dataItem, setDataItem] = useState({})
  const [dataAtt, setDataAtt] = useState<any[]>([])
  const [dataDeleteAtt, setDataDeleteAtt] = useState<any[]>([])
  const [isExistOrder, setIsExistOrder] = useState(false)
  const [optionUnit, setOptionUnit] = useState<any[]>([])
  const [optionWarehouse, setOptionWarehouse] = useState<any[]>([])
  const [optionVendor, setOptionVendor] = useState<any[]>([])
  const [dataModalIW, setDataModalIW] = useState<any>({
    tableDetail: [], delTableDetail: []
  })
  const [tableDetail, setTableDetail] = useState<any[]>([])

  const [typeModal, setTypeModal] = useState<ITypeModal>('')
  const [typeModalIW, setTypeModalIW] = useState<any>({
    modal: { value: '' }, modalView: { value: '' }, sidebarDetail: { value: '' }, process: { value: '' }, sidebarReceipt: { value: '' }
  })
  const [openModalIW, setOpenModalIW] = useState<any>({
    modal: false, modalView: false, sidebarDetail: false, inventory: false, process: false, sidebarOrder: false, sidebarReceipt: false
  })
  const [dataSetIW, setDataSetIW] = useState<any>({
    modal: {}, modalView: {}, sidebarDetail: {}, inventory: {}, process: {}, sidebarReceipt: {}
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
    if (optionWarehouse.length === 0) {
      getWarehousePagingApi({
        PageSize: 100,
        PageNumber: 1,
        Order: 'createdDate;desc',
        Filter: 'status==1'
      }).unwrap()
        .then((rs: any) => {
          if (rs?.items) {
            const newrs = rs?.items.map((a: any) => ({ ...a, value: a.code, key: a.id, label: a.name }))
            setTimeout(() => {
              setOptionWarehouse(newrs)
            }, 100)
          }
        })
        .catch(() => notificationError(t('getDataError')))
    }
    getOptionsVendor({setOption: setOptionVendor})
  }, [])

  useEffect(() => {
    if (openModalIW.modal === true) {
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
    }
  }, [openModalIW])

  const handleModalIW = (name: string) => {
    setOpenModalIW((old: any) => ({ ...old, [name]: !openModalIW[name] }))
  }

  return (
    <Fragment>
      <Helmet>
        <title>{t(title)}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.ImportWarehouse) && <ImportWarehouseContext.Provider value={{
        dataItem,
        setDataItem,
        windowSize,
        dataDeleteAtt,
        setDataDeleteAtt,
        dataAtt,
        setDataAtt,
        dataModalIW,
        setDataModalIW,
        typeModal,
        setTypeModal,
        typeModalIW,
        setTypeModalIW,
        handleModalIW,
        openModalIW,
        dataSetIW,
        setDataSetIW,
        isExistOrder,
        setIsExistOrder,
        optionUnit,
        optionWarehouse,
        optionVendor,
        setTableDetail,
        tableDetail

      }} >
        <div className='app-user-list'>
          <Table />
          <ModalProcess />
          <ModalComponent />
          <ModalViewPDF />
          <ModalComponentView />
          <ModalInventoryComponent />

          {false && <UPLTemplate />}
        </div>
      </ImportWarehouseContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.ImportWarehouse) && (
        <NotPermission />
      )}
    </Fragment>
  )
}
export default ImportWarehousePage