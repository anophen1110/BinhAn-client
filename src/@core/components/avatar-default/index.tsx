// ** React Imports
import { forwardRef } from 'react'

// ** Third Party Components
import classnames from 'classnames'

// ** Reactstrap Imports
import { Badge } from 'reactstrap'

type Props = {
  img?: any
  size?: any
  icon?: any
  color?: string
  status?: any
  badgeUp?: any
  content?: string
  initials?: boolean
  imgWidth?: number | string
  imgHeight?: number | string
  className?: any
  badgeText?: string
  badgeColor?: string
  imgClassName?: any
  contentStyles?: any
  style?: any
}

const AvatarDefault = forwardRef((props: Props, ref: any) => {
  // ** Props
  const {
    img,
    size,
    icon,
    color,
    status,
    badgeUp,
    content,
    initials,
    imgWidth,
    className,
    badgeText,
    imgHeight,
    badgeColor,
    imgClassName,
    contentStyles,
    ...rest
  } = props

  // ** Function to extract initials from content
  const getInitials = (str: any) => {
    const results: any = []
    const wordArray = str?.split(' ')
    wordArray?.forEach((e: any) => {
      results.push(e[0])
    })
    return results.join('')
  }

  return (
    <div
      className={classnames('avatar', {
        [className]: className,
        [`bg-${color}`]: color,
        [`avatar-${size}`]: size
      })}
      ref={ref}
      {...rest}
    >
      {img ? (
        <img
          className={classnames({
            [imgClassName]: imgClassName
          })}
          src={img}
          alt='avatarImg'
          height={imgHeight && !size ? imgHeight : 32}
          width={imgWidth && !size ? imgWidth : 32}
        />

      ) : (
        <span
          className={classnames('avatar-content 123123', {
            'position-relative': badgeUp
          })}
          style={{
            ...contentStyles,
            height: imgHeight ? imgHeight : 32,
            width: imgWidth ? imgWidth : 32
          }}
        >
          {initials ? getInitials(content) : content}

          {icon ? icon : null}
          {badgeUp ? (
            <Badge color={badgeColor ? badgeColor : 'primary'} className='badge-sm badge-up' pill>
              {badgeText ? badgeText : '0'}
            </Badge>
          ) : null}
        </span>
      )}
      {status ? (
        <span
          className={classnames({
            [`avatar-status-${status}`]: status,
            [`avatar-status-${size}`]: size
          })}
        ></span>
      ) : null}
    </div>
  )
})

export default AvatarDefault
