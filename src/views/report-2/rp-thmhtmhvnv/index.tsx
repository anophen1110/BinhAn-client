import { Fragment, useEffect, useState } from 'react'
import { Helmet } from "react-helmet"
import { RpThmhtmhvnvContext } from './useContext'
import Table from './table'
import { useTranslation } from "react-i18next"
import { AbilityContext } from "@utils/context/Can"
import { useAbility } from "@casl/react"
import { userAction, userSubject } from "@configs/acl/ability"
import NotPermission from "@components/not-permission"
import { connectString } from '@src/utility/context/map-object'

//Tổng hợp mua hàng theo mặt hàng và nhân viên
const RpThmhtmhvnvPage = () => {
  const { t } = useTranslation()
  const title = connectString(t, ['Report', '-', 'THMHTMHVNV'])
  const ability = useAbility(AbilityContext)
  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }
  const resources = localStorage.getItem('resources')
  const allPermission = resources ? JSON.parse(resources) : []
  const item = allPermission.find((i: any) => i.code === userSubject.RpTHMHTNVMH)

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
      {ability.can(userAction.EDIT, userSubject.RpTHMHTNVMH) && <div>
        <RpThmhtmhvnvContext.Provider value={{
          windowSize,
          dataItem,
          setDataItem,
          itemMenu: item
        }}>
          <div className='app-user-list'>
            <Table />
          </div>
        </RpThmhtmhvnvContext.Provider>
      </div>}
      {ability.cannot(userAction.EDIT, userSubject.RpTHMHTNVMH) && (
        <NotPermission />
      )}
    </Fragment>
  )
}

export default RpThmhtmhvnvPage