import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import Table from './table'
import { useTranslation } from "react-i18next"
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import { RpThmhtmhDetailContext } from './useContext'
import { connectString } from '@src/utility/context/map-object'

const RpThmhtmhvnccDetailPage = () => {
  const { t } = useTranslation()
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
        <title>{connectString(t, ['Report', '-', 'THMHTMH'])}</title>
      </Helmet>
      {ability.can(userAction.EDIT, userSubject.RpTHMHTMH) && <div>
        <RpThmhtmhDetailContext.Provider value={{
          windowSize,
          dataItem,
          setDataItem
        }} >
          <div className='app-user-list'>
            <Table />
          </div>
        </RpThmhtmhDetailContext.Provider>
      </div>}
      {ability.cannot(userAction.EDIT, userSubject.RpTHMHTMH) && (
        <NotPermission />
      )}
    </Fragment>
  )
}
export default RpThmhtmhvnccDetailPage