import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import Table from './table'
import { useTranslation } from "react-i18next"
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import { RpTDTDTTDHDetailContext } from './useContext'
import { connectString } from '@src/utility/context/map-object'

const RpTDTDTTDHDetailPage = () => {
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
        <title>{connectString(t, ['Report', '-', 'TDTDTTDH'])}</title>
      </Helmet>
      {ability.can(userAction.EDIT, userSubject.RpTDTDTTDH) && <div>
        <RpTDTDTTDHDetailContext.Provider value={{
          windowSize,
          dataItem,
          setDataItem
        }} >
          <div className='app-user-list'>
            <Table />
          </div>
        </RpTDTDTTDHDetailContext.Provider>
      </div>}
      {ability.cannot(userAction.EDIT, userSubject.RpTDTDTTDH) && (
        <NotPermission />
      )}
    </Fragment>
  )
}
export default RpTDTDTTDHDetailPage