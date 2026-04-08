import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { RpTDDMHContext } from './useContext'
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

//Theo dõi đơn mua hàng
const RpMhtldPage = () => {
  const { t } = useTranslation()
  const title = connectString(t, ['Report', '-', 'TDDMH'])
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
    reportTypeId: '4F3B7FA2-78EC-4321-ABF1-38F6698B0077',
    name: `${t('BCTDDMH')} ${formatDate(getFirstDayOfMonth())} - ${formatDate(getLastDayOfMonth())}`
  }

  return (
    <Fragment>
      <Helmet>
        <title>{t(title)}</title>
      </Helmet>
      {ability.can(userAction.EDIT, userSubject.RpBCTDDMH) && <div>
        <RpTDDMHContext.Provider value={{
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
        </RpTDDMHContext.Provider>
      </div>}
      {ability.cannot(userAction.EDIT, userSubject.RpBCTDDMH) && (
        <NotPermission />
      )}
    </Fragment>
  )
}
export default RpMhtldPage