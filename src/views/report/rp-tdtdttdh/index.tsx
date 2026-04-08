import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { RpTDTDTTDHContext } from './useContext'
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

//TỔng hợp theo dõi tiến độ thanh toán đơn hàng
const RpTDTDTTDHPage = () => {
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
    reportTypeId: '5FF4C55D-32FA-49BE-AE54-4C18E8B3052E',
    name: `${t('BCTDTDTTDH')} ${formatDate(getFirstDayOfMonth())} - ${formatDate(getLastDayOfMonth())}`
  }

  return (
    <Fragment>
      <Helmet>
        <title>{connectString(t, ['Report', '-', 'TDTDTTDH'])}</title>
      </Helmet>
      {ability.can(userAction.EDIT, userSubject.RpTDTDTTDH) && <div>
        <RpTDTDTTDHContext.Provider value={{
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
        </RpTDTDTTDHContext.Provider>
      </div>}
      {ability.cannot(userAction.EDIT, userSubject.RpTDTDTTDH) && (
        <NotPermission />
      )}
    </Fragment>
  )
}
export default RpTDTDTTDHPage