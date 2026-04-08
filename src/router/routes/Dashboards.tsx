import { lazy } from 'react'
import * as IFRoutes from '../../domain/models/IRouteObject'

const DashboardPage = lazy(() => import('../../views/dashboard'))
const DashboardSeller = lazy(() => import('../../views/dashboard-seller'))
const DashboardTCI = lazy(() => import('../../views/dashboard-tci'))

const DashboardRoutes:IFRoutes.RouteObject[] = [
  {
    path: '/dashboard',
    element: <DashboardPage />
  },
  {
    path: '/dashboard-po',
    element: <DashboardSeller />
  },
  {
    path: '/dashboard-tci',
    element: <DashboardTCI />
  }
]

export default DashboardRoutes
