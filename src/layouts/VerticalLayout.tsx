import { Outlet, useLocation } from 'react-router-dom'
import Layout from '../@core/layouts/VerticalLayout'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getConfigByCodeApi, getTreeMenuApi } from './store'
import { getWorkflowPagingApi } from '@src/views/workflow/store'
import { findItem, getCurrentOrganizationId, getPermissionByUserSubject } from '@src/utility/Utils'
import { get_conf, set_filter } from '@esvndev/es-react-config-setting'
import { isStringNullOrEmpty } from '@src/utility/hooks/isNullOrUndefined'
import { userSubject } from '@src/configs/acl/ability'

const VerticalLayout = (props: any) => {
  const location = useLocation()
  const [windowWidth, setWindowWidth] = useState(window.innerWidth)
  const [menuVisibility, setMenuVisibility] = useState(false)
  const [dataMenu, setDataMenu] = useState<any>([])
  const productCode = process.env.REACT_APP_PRODUCT_CODE
  const dispatch = useDispatch()
  const store = useSelector((state: any) => state.menu?.dataTreeMenu)

  const handleWindowWidth = () => {
    setWindowWidth(window.innerWidth)
  }

  useEffect(() => {
    const x = document.getElementById('dashboard')
    if (x) {
      document.querySelector('.scrollbar-container')?.classList.add('bg_dashboard')
    } else {
      document.querySelector('.scrollbar-container')?.classList.remove('bg_dashboard')
    }
  }, [location])

  useEffect(() => {
    if (window !== undefined) {
      window.addEventListener('resize', handleWindowWidth)
    }
  }, [windowWidth])

  useEffect(() => {
    if (menuVisibility && windowWidth < 992) {
      setMenuVisibility(true)
    }
  }, [location])

  const [countRecord, setCountRecord] = useState({
    count: 0, arr: []
  })
  let currentStr = ''
  const getMenuCountRecord = () => {
    const fullControlRequestAQuote = getPermissionByUserSubject(userSubject.RequestAQuote).fullControl
    const fullControlView = getPermissionByUserSubject(userSubject.PurchaseItem).fullControl
    const fullControlDept = getPermissionByUserSubject(userSubject.PurchaseItem).fullControlDept
    const permissionPurchaseCancelRequest = getPermissionByUserSubject(userSubject.PurchaseRequestCancel)
    const permissionOrderCancelRequest = getPermissionByUserSubject(userSubject.PurchaseOrderCancel)
    set_filter({ 
      permissionFulControlViewPurchaseItem: fullControlView ? 1 : 0, 
      permissionfullControlRequestAQuote: fullControlRequestAQuote ? 1 : 0, 
      permissionTechnicalViewPurchaseItem: fullControlDept ? 1 : 0,
      permissionPurchaseCancelRequest: (permissionPurchaseCancelRequest.fullControl || permissionPurchaseCancelRequest.hasPerApprove) ? 1 : 0,
      permissionOrderCancelRequest: (permissionOrderCancelRequest.fullControl || permissionOrderCancelRequest.hasPerApprove) ? 1 : 0
    })
    const x = get_conf('MENU_COUNT_RECORD')
    if (!isStringNullOrEmpty(x) && x !== currentStr) {
      currentStr = x
      setCountRecord((p) => ({
        count: p.count + 1,
        arr: JSON.parse(x ?? '[]')
      }))
    }
  }

  useEffect(() => {
    getMenuCountRecord()
    const intervalId = setInterval(() => {
      getMenuCountRecord()
    }, 5000)// mỗi 2 giây
    // Dọn dẹp khi component unmount
    return () => clearInterval(intervalId)
  }, []) // [] để đảm bảo chỉ chạy 1 lần sau khi mount

  // ** For ServerSide navigation
  let timeout: any
  useEffect(() => {
    timeout = setTimeout(() => {
      if (store && store.length > 0) {
        const menuData = store.map((item: any) => {
          return {
            ...item,
            count: findItem(countRecord.arr, 'Screen', item.code)?.Count
          }
        })
        setDataMenu(menuData)
      }
    }, 300)
    return () => {
      clearTimeout(timeout)
    }
  }, [store, countRecord.count])

  // Use store
  useEffect(() => {
    // call api use store
    // @ts-ignore
    dispatch(getTreeMenuApi(productCode))
    // @ts-ignore
    dispatch(getConfigByCodeApi({ code: 'FORMAT_NUMERIC' }))
    const organizationId = getCurrentOrganizationId()
    if (organizationId) {
      // @ts-ignore
      dispatch(getWorkflowPagingApi({ Filter: `organizationId==${organizationId};status==1;and$product==${productCode};product==SO;or`, PageNumber: 1, PageSize: 200 }))

    }
  }, [])

  return (
    <Layout menuData={dataMenu} {...props}>
      <Outlet />
    </Layout>

  )
}

export default VerticalLayout
