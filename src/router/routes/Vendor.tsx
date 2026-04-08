import { lazy } from 'react'
import * as IFRoutes from '../../domain/models/IRouteObject'

const VendorPage = lazy(() => import('../../views/vendor'))

const CustomerRouter: IFRoutes.RouteObject[] = [
  {
    path: '/vendor',
    element: <VendorPage />
  }

]

export default CustomerRouter
