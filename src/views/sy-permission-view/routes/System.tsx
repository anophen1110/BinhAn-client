import { lazy } from 'react'
import * as IFRoutes from '../../../domain/models/IRouteObject'

const SystemPermissionIdentityPage = lazy(() => import('../view/permission/identity'))
const SystemPermissionFunctionPage = lazy(() => import('../view/permission/function'))
const SystemPermissionInformationPage = lazy(() => import('../view/permission/information'))

const PermissionViewRoutes:IFRoutes.RouteObject[] = [
  {
    path: '/permission-view/permission-identity',
    element: <SystemPermissionIdentityPage/>
  },
  {
    path: '/permission-view/permission-info',
    element: <SystemPermissionInformationPage/>
  },
  {
    path: '/permission-view/permission-function',
    element: <SystemPermissionFunctionPage/>
  }

]

export default PermissionViewRoutes