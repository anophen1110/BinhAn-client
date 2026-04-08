import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { RpTDTDTTDHContext } from './useContext'
import Table from './table'
import { useTranslation } from "react-i18next"
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import { connectString } from '@src/utility/context/map-object'

//TỔng hợp theo dõi tiến độ thanh toán đơn hàng
const RpTDTDTTDHPage = () => {
  const { t } = useTranslation()
  const title = connectString(t, ['Report', '-', 'TDTDTTDH'])
  const ability = useAbility(AbilityContext)
  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }
  const resources = localStorage.getItem('resources')
  const allPermission = resources ? JSON.parse(resources) : []
  const item = allPermission.find((i: any) => i.code === userSubject.RpTDTDTTDH)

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
      {ability.can(userAction.EDIT, userSubject.RpTDTDTTDH) && <div>
        <RpTDTDTTDHContext.Provider value={{
          windowSize,
          dataItem,
          setDataItem,
          itemMenu: item
        }}>
          <div className='app-user-list'>
            <Table />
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