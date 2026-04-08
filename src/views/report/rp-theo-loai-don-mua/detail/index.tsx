import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import Table from './table'
import { useTranslation } from "react-i18next"
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import { RpThmhtldmDetailContext } from './useContext'
import { connectString } from '@src/utility/context/map-object'

const RpMhtldDetailPage = () => {
  const { t } = useTranslation()
  const title = connectString(t, ['Report', '-', 'MHTLD'])
  const ability = useAbility(AbilityContext)
  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const [windowSize, setWindowSize] = useState(getWindowSize())
  const [dataItem, setDataItem] = useState<any>({})
  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize(getWindowSize())
    }
    window.addEventListener('resize', handleWindowResize)
    return () => {
      window.removeEventListener('resize', handleWindowResize)
    }
  }, [])

  return (
    <Fragment>
      <Helmet>
        <title>{t(title)}</title>
      </Helmet>
      {ability.can(userAction.EDIT, userSubject.RpBCTLDM) && <div>
        <RpThmhtldmDetailContext.Provider value={{
          windowSize,
          dataItem,
          setDataItem
        }} >
          <div className='app-user-list'>
            <Table />
          </div>
        </RpThmhtldmDetailContext.Provider>
      </div>}
      {ability.cannot(userAction.EDIT, userSubject.RpBCTLDM) && (
        <NotPermission />
      )}
    </Fragment>
  )
}
export default RpMhtldDetailPage