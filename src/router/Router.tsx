// ** Router imports
import { lazy } from 'react'

// ** Interface route object
import * as IFRouteObject from '../domain/models/IRouteObject'
// ** Router imports
import { useRoutes, Navigate } from 'react-router-dom'
// ** Layouts
import BlankLayout from '../@core/layouts/BlankLayout'
// ** Hooks Imports
import { useLayout } from '@hooks/useLayout'
// ** Utils
import {getHomeRouteForLoggedInUser} from '@utils/Utils'
//import authHelper from '@src/auth/authHelper'
// ** GetRoutes
import { getRoutes } from './routes'
import { useInjection } from '../ioc.react'
import { IAuthRepository } from '../domain/interfaces/IAuthRepository'
// ** Components
const Error = lazy(() => import('../views/pages/misc/Error'))
const Login = lazy(() => import('../views/pages/authentication/Login'))
const NotAuthorized = lazy(() => import('../views/pages/misc/NotAuthorized'))
const Callback = lazy(() => import('../views/pages/authentication/Callback'))


const Router = () => {
  const url = window.localStorage.getItem('redirect')

  const authRepository = useInjection<IAuthRepository>('authRepository')
  // ** Hooks
  const { layout } = useLayout()
  const allRoutes = getRoutes(layout)
  const getHomeRoute = () => {
    // const user = getUserData()
    if (authRepository.isAuthenticated()) {
      return getHomeRouteForLoggedInUser('admin')
    } else {
      if (url) {
        return `/login?redirect=${url}`
      } else {
        return `/login`

      }
    }
  }

  const routes:IFRouteObject.RouteObject[] = [
    {
      path: '/',
      index: true,
      element: <Navigate replace to={getHomeRoute()} />
    },
    {
      path: '/login',
      element: <BlankLayout />,
      children: [{ path: '/login', element: <Login /> }]
    },
    {
      path: '/callback',
      element: <BlankLayout />,
      children: [{ path: '/callback', element: <Callback /> }]
    },
    {
      path: '/auth/not-auth',
      element: <BlankLayout />,
      children: [{ path: '/auth/not-auth', element: <NotAuthorized /> }]
    },
    ...allRoutes,
    {
      path: '*',
      element: <BlankLayout />,
      children: [{ path: '*', element: <Error /> }]
    }
  ]

  return useRoutes(routes)
}

export default Router
