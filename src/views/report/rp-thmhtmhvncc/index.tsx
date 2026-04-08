import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { RpThmhtmhvnccContext } from './useContext'
import Table from './table'
import { useTranslation } from "react-i18next"
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import ModalComponent from './modal/modal'
import { IParamenterReport } from '@src/domain/models/IReport'
import { getFirstDayOfMonth } from '@src/utility/hooks/getFirstDayOfMonth'
import { getLastDayOfMonth } from '@src/utility/hooks/getLastDayOfMonth'
import { connectString } from '@src/utility/context/map-object'
import { formatDate } from '@src/utility/Utils'

//TỔng hợp mua hàng theo mặt hàng và nhà cung cấp
const RpThmhtmhvnccPage = () => {
  const { t } = useTranslation()
  const ability = useAbility(AbilityContext)
  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const [windowSize, setWindowSize] = useState(getWindowSize())
  const [dataItem, setDataItem] = useState<any>({})
  const [openModal, setOpenModal] = useState<boolean>(false)
  const [typeModal, setTypeModal] = useState<any>('')
  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize(getWindowSize())
    }
    window.addEventListener('resize', handleWindowResize)
    return () => {
      window.removeEventListener('resize', handleWindowResize)
    }
  }, [])

  const handleOpenModal = () => {
    setOpenModal(!openModal)
  }

  const defaultValues: IParamenterReport = {
    fromDate: getFirstDayOfMonth(),
    toDate: getLastDayOfMonth(),
    reportTypeId: '26C67E53-656F-44B8-A7FF-8DD0A850D6E4',
    name: `${t('BCTHMHTMHVNCC')} ${formatDate(getFirstDayOfMonth())} - ${formatDate(getLastDayOfMonth())}`
  }

  return (
    <Fragment>
      <Helmet>
        <title>{connectString(t, ['Report', '-', 'THMHTMHVNCC'])}</title>
      </Helmet>
      {ability.can(userAction.EDIT, userSubject.RpTHMHTMHVNCC) && <div>
        <RpThmhtmhvnccContext.Provider value={{
          windowSize,
          dataItem,
          setDataItem,
          openModal,
          handleOpenModal,
          defaultValues,
          typeModal,
          setTypeModal
        }} >
          <div className='app-user-list'>
            <Table />
            <ModalComponent />
          </div>
        </RpThmhtmhvnccContext.Provider>
      </div>}
      {ability.cannot(userAction.EDIT, userSubject.RpTHMHTMHVNCC) && (
        <NotPermission />
      )}
    </Fragment>
  )
}
export default RpThmhtmhvnccPage