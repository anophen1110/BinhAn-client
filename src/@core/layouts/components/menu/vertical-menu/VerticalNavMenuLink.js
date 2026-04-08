// ** React Imports
import { NavLink } from 'react-router-dom'

// ** Third Party Components
import classnames from 'classnames'
import { useTranslation } from 'react-i18next'

// ** Reactstrap Imports
import { Badge } from 'reactstrap'
import IconCustom from "@components/icon"
import { isNumberEmptyOrZero } from '@src/utility/hooks/isNullOrUndefined'

const VerticalNavMenuLink = ({ item, activeItem }) => {
  // ** Conditional Link Tag, if item has newTab or externalLink props use <a> tag else use NavLink
  const LinkTag = item.externalLink ? 'a' : NavLink
  // ** Hooks
  const { t } = useTranslation()  
  return (
    <li
      className={classnames({
        'nav-item': !item.children,
        disabled: item.disabled,
        active: item.navLink === activeItem,
        'position-relative': true,
        'd-flex justify-content-between me-75': !isNumberEmptyOrZero(item?.count)
      })}
    >
      <LinkTag
        className={`d-flex align-items-center`}
        target={item.newTab ? '_blank' : undefined}
        /*eslint-disable */
        {...(item.externalLink === true
          ? {
            href: item.navLink || '/'
          }
          : {
            to: item.navLink || '/',
            className: ({ isActive }) => {
              if (isActive && !item.disabled) {
                return `d-flex align-items-center active ${!isNumberEmptyOrZero(item?.count) ? 'pe-0 me-0' : ''}`
              } else {
                return `d-flex align-items-center ${!isNumberEmptyOrZero(item?.count) ? 'pe-0 me-0' : ''}`
              }
            }
          })}
        onClick={e => {
          if (item.navLink.length === 0 || item.navLink === '#' || item.navLink === null || item.disabled === true) {
            e.preventDefault()
          }
        }}
      >
        {/*{item.icon}*/}
        {/*<IconTag fontSize={17}/>*/}
        <IconCustom typeIcon={item.typeIcon} iconName={item.resAttributes && item.resAttributes.VLAYOUT_ICON ? item.resAttributes.VLAYOUT_ICON : ''} fontSize={17}/>
        <span className='menu-item text-truncate' style={{
          marginRight: (item?.count ?? '').toString().replace(/\D/g, '').length * 5
        }}>{t(item.title)}</span>

        {item.badge && item.badgeText ? (
          <Badge className='ms-auto me-1' color={item.badge} pill>
            {item.badgeText}
          </Badge>
        ) : null}
      </LinkTag>
      <div className='wrap-icon-count-menu'>
        {!isNumberEmptyOrZero(item?.count) && <span className='icon-count-menu' pill>
            {item?.count}
        </span>}
      </div>
    </li>
  )
}

export default VerticalNavMenuLink
