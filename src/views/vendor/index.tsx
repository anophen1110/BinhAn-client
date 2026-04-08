import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { VendorContext } from './useContext'
import Table from './table'
import ModalComponent from './modal'
import { useTranslation } from "react-i18next"
import SidebarAddress from "./sub-modal/sidebarAddress"
import SidebarContact from './sub-modal/sidebarContact'
import ModalViewComponent from './modalView'
import ModalAddressComponent from './modalAddress'
import ModalContactComponent from './modalContact'
import SidebarBank from './sub-modal/sidebarBank'
import ModalBankComponent from './modalBank'
import ModalImportComponent from './modal-import-excel'
import { useAbility } from '@casl/react'
import { AbilityContext } from '@src/utility/context/Can'
import { userAction, userSubject } from '@src/configs/acl/ability'
import NotPermission from '@components/not-permission'
import { IFDataObjectBank } from '@src/domain/models/IObjectBank'
import { IFDataObjectAddress } from '@src/domain/models/IObjectAddress'
import { IFDataObjectContact } from '@src/domain/models/IObjectContact'

const title = 'Manage Vendor'

const CustomerPage = () => {
  const { t } = useTranslation()
  const ability = useAbility(AbilityContext)
  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const [windowSize, setWindowSize] = useState(getWindowSize())
  const [typeCustomer, setTypeCustomer] = useState(1)
  const [openModalImport, setOpenModalImport] = useState(false)
  const [dataItem, setDataItem] = useState({})
  const [objectBankData, setObjectBankData] = useState<IFDataObjectBank[]>([])
  const [objectAddressData, setObjectAddressData] = useState<IFDataObjectAddress[]>([])
  const [objectContactData, setObjectContactData] = useState<IFDataObjectContact[]>([])
  const [objectId, setObjectId] = useState<string>()
  const [objectName, setObjectName] = useState<any>()

  const [openModal, setOpenModal] = useState<any>({
    modal: false, modalView: false, sbAddress: false, sbContact: false, sbBank: false, modalAddress: false, modalContact: false, modalBank: false
  })

  const [dataSet, setDataSet] = useState<any>({
    modal: {}, modalView: {}, sbAddress: {}, sbContact: {}, sbBank: {}, modalAddress: {}, modalContact: {}, modalBank: {}
  })
  const [typeModal, setTypeModal] = useState<any>({
    modal: '', sbAddress: '', sbContact: '', sbBạn: ''
  })

  const handleModalImport = () => {
    setOpenModalImport(!openModalImport)
  }


  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize(getWindowSize())
    }
    window.addEventListener('resize', handleWindowResize)
    return () => {
      window.removeEventListener('resize', handleWindowResize)
    }
  }, [])

  const handleModal = (name: string) => {
    setOpenModal((old: any) => ({ ...old, [name]: !openModal[name] }))
  }

  return (
    <Fragment>
      <Helmet>
        <title>{t(title)}</title>
      </Helmet>
      {ability.can(userAction.OPEN, userSubject.Vendor) && <VendorContext.Provider value={{
        openModalImport,
        windowSize,
        handleModal,
        setOpenModal,
        dataItem,
        setDataItem,
        openModal,
        dataSet,
        setDataSet,
        typeModal,
        setTypeModal,
        typeCustomer,
        setTypeCustomer,
        handleModalImport,
        objectBankData,
        setObjectBankData,
        objectContactData,
        setObjectContactData,
        objectAddressData,
        setObjectAddressData,
        objectId,
        setObjectId,
        objectName,
        setObjectName

      }} >
        <div className='app-user-list'>
          <Table />
          <ModalComponent />
          <ModalAddressComponent />
          <ModalContactComponent />
          <ModalBankComponent />
          <ModalViewComponent />
          <ModalImportComponent />
          <SidebarAddress />
          <SidebarContact />
          <SidebarBank />
        </div>
      </VendorContext.Provider>}

      {ability.cannot(userAction.OPEN, userSubject.Vendor) && (
        <NotPermission />
      )}
    </Fragment>
  )
}
export default CustomerPage