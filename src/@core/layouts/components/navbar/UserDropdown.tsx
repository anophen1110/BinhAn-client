// ** React Imports
import { Link } from 'react-router-dom'
import { Fragment, useEffect, useState } from 'react'
import Oidc from 'oidc-client'
// ** Custom Components
// import Avatar from '@components/avatar'

// ** Utils
import { isUserLoggedIn, deleteAllCookie } from '@utils/Utils'

// ** Store & Actions
// import { useDispatch } from 'react-redux'
// import { handleLogout } from '@store/authentication'

// ** Third Party Components
import * as Icon from 'becoxy-icons'

// ** Reactstrap Imports
import { UncontrolledDropdown, DropdownMenu, DropdownToggle, DropdownItem } from 'reactstrap'

import { useInjection } from '@src/ioc.react'
import { IAuthRepository } from '@src/domain/interfaces/IAuthRepository'

// ** Default Avatar Image
// import defaultAvatar from '@src/assets/images/portrait/small/avatar-s-11.jpg'
import AvatarDefault from "@components/avatar-default"
import config from "@configs/appsettings"
import { DEFAULT_AVATAR } from "@src/domain/constants"
import { useTranslation } from 'react-i18next'
import {SettingApp} from '@esvndev/es-react-config-setting'
const UserDropdown = () => {
  const { t } = useTranslation()
  // ** Store Vars
  // const dispatch = useDispatch()
  const authRepository = useInjection<IAuthRepository>('authRepository')
  // ** State
  const [userData, setUserData] = useState<any>(null)
  const [userLogin, setUserLogin] = useState<any>(null)
  const [viewset, setViewset] = useState<boolean>(false)

  //** ComponentDidMount
  useEffect(() => {
    if (isUserLoggedIn() !== null) {
      const data = localStorage.getItem('userData')
      // @ts-ignore
      setUserData(JSON.parse(data))
      const dataLogin = localStorage.getItem('userLogin')
      // @ts-ignore
      setUserLogin(JSON.parse(dataLogin))
    }
  }, [])

  //** Vars
  const userAvatar = (userLogin === null || userLogin === "") ? DEFAULT_AVATAR : (`${process.env.REACT_APP_CDN_URL_VIEW}/${userLogin?.image}`)
  
  const handlerLogout = () => {
    const mgr = new Oidc.UserManager(config.sso)

    mgr
      .signoutRedirect()
      .then(function () {
        authRepository.clearSession()
        window.history.replaceState(
          {},
          window.document.title,
          window.location.origin + window.location.pathname
        )
        window.location.href = '/'
      })
      .catch(function (e) {
        // eslint-disable-next-line no-console
        console.error(e)
      })

    deleteAllCookie()
  }

  return (
    <Fragment>
      <UncontrolledDropdown tag='li' className='dropdown-user nav-item'>
        <DropdownToggle href='/' tag='a' className='nav-link dropdown-user-link' onClick={e => e.preventDefault()}>
          <div className='user-nav d-sm-flex d-none'>
            <span className='user-name fw-bold mb-25'>{(userData && userData.profile.name) || ''}</span>
            <span className='user-status'>{(userData && userData.profile.tenant) || ''}</span>
          </div>
          <AvatarDefault
            img={userAvatar}
            initials={true}
            content={(userData && userData.profile.name)} 
            color={'light-primary'}
            imgHeight={40} 
            imgWidth={40} 
            status='online' 
            style={{ background: 'none' }} />
        </DropdownToggle>
        <DropdownMenu end>
          <DropdownItem tag={Link} to='/pages/profile'>
            <Icon.User fontSize={14} className='me-75' />
            <span className='align-middle'>{t('Profile')}</span>
          </DropdownItem>
          {/*<DropdownItem tag={Link} to='/apps/email'>*/}
          {/*  <Icon.Mail fontSize={14} className='me-75'/>*/}
          {/*  <span className='align-middle'>Inbox</span>*/}
          {/*</DropdownItem>*/}
          {/*<DropdownItem tag={Link} to='/apps/todo'>*/}
          {/*  <Icon.CheckSquare fontSize={14} className='me-75'/>*/}
          {/*  <span className='align-middle'>Tasks</span>*/}
          {/*</DropdownItem>*/}
          {/*<DropdownItem tag={Link} to='/apps/chat'>*/}
          {/*  <Icon.MessageSquare fontSize={14} className='me-75'/>*/}
          {/*  <span className='align-middle'>Chats</span>*/}
          {/*</DropdownItem>*/}
          {/*<DropdownItem divider/>*/}
          <DropdownItem  onClick={() => { setViewset(true) }}>
            <Icon.Settings fontSize={14} className='me-75' />
            <span className='align-middle'>{t('Settings')}</span>
          </DropdownItem>
          {/*<DropdownItem tag={Link} to='/pages/pricing'>*/}
          {/*  <Icon.CreditCard fontSize={14} className='me-75'/>*/}
          {/*  <span className='align-middle'>Pricing</span>*/}
          {/*</DropdownItem>*/}
          <DropdownItem tag={Link} to='/pages/faq'>
            <Icon.HelpCircle fontSize={14} className='me-75' />
            <span className='align-middle'>FAQ</span>
          </DropdownItem>
          <DropdownItem onClick={handlerLogout}>
            <Icon.Power fontSize={14} className='me-75' />
            <span className='align-middle'>{t('Logout')}</span>
          </DropdownItem>
        </DropdownMenu>
      </UncontrolledDropdown>
      <SettingApp isOpen={viewset} eventClose={() => { setViewset(!viewset) }} />
    </Fragment>
  )
}

export default UserDropdown
