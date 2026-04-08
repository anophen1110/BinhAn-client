import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { RpThongKePDContext } from './useContext'
import Table from './table'
import { useTranslation } from "react-i18next"
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import { connectString } from '@src/utility/context/map-object'

//Sổ chi tiết mua hàng
const RpThongKePDPage = () => {
  const { t } = useTranslation()
  const title = connectString(t, ['Report', '-', 'ThongKePD'])
  const ability = useAbility(AbilityContext)
  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }
  const resources = localStorage.getItem('resources')
  const allPermission = resources ? JSON.parse(resources) : []
  const item = allPermission.find((i: any) => i.code === userSubject.ThongKePD)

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
      {ability.can(userAction.EDIT, userSubject.ThongKePD) && <div>
        <RpThongKePDContext.Provider value={{
          windowSize,
          dataItem,
          setDataItem,
          itemMenu: item
        }}>
          <div className='app-user-list'>
            <Table />
          </div>
        </RpThongKePDContext.Provider>
      </div>}
      {ability.cannot(userAction.EDIT, userSubject.ThongKePD) && (
        <NotPermission />
      )}
    </Fragment>
  )
}

export default RpThongKePDPage