import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { ReportContext } from './useContext'
import Table from './table'
import { useTranslation } from "react-i18next"
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"

const title = 'Report'

const ReportPage = () => {
  const { t } = useTranslation()
  const ability = useAbility(AbilityContext)

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const [windowSize, setWindowSize] = useState(getWindowSize())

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
      {ability.can(userAction.OPEN, userSubject.Report) && <ReportContext.Provider value={{ 
        windowSize
      }}>
        <div className='app-user-list'>
          <Table />
        </div>
      </ReportContext.Provider>}
      {ability.cannot(userAction.OPEN, userSubject.Report) && (
        <NotPermission />
      )}
    </Fragment>
  )
}

export default ReportPage