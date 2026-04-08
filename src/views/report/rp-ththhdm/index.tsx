import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { RpThthhdmContext } from './useContext'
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

//Tình hình thực hiện hợp đồng
const RpThthhdmPage = () => {
  const { t } = useTranslation()
  const title = connectString(t, ['Report', '-', 'THTHHDM'])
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
    reportTypeId: 'B206E591-CCA2-41E4-8582-E4228E7A63D9',
    name: `${t('BCTHTHHDM')} ${formatDate(getFirstDayOfMonth())} - ${formatDate(getLastDayOfMonth())}`
  }

  return (
    <Fragment>
      <Helmet>
        <title>{t(title)}</title>
      </Helmet>
      {ability.can(userAction.EDIT, userSubject.RpTHTHHDM) && <div>
        <RpThthhdmContext.Provider value={{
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
        </RpThthhdmContext.Provider>
      </div>}
      {ability.cannot(userAction.EDIT, userSubject.RpTHTHHDM) && (
        <NotPermission />
      )}
    </Fragment>
  )
}
export default RpThthhdmPage