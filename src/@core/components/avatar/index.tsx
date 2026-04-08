// ** React Imports
import { forwardRef } from 'react'
import classnames from 'classnames'
import { Badge } from 'reactstrap'
import { CDN_URL_VIEW } from "@src/domain/constants"
import avatarDefault from "@src/assets/images/avatars/avatar-blank.png"

const Avatar = forwardRef((props: any, ref) => {
  // ** Props
  const {
    img,
    size,
    icon,
    status,
    badgeUp,
    content,
    tag: Tag = 'div',
    initials,
    imgWidth,
    className,
    badgeColor,
    badgeText,
    imgHeight,
    imgClassName,
    contentStyles,
    ...rest
  } = props

  let color = 'secondary'

  if (content?.charCodeAt(0) % 5 === 0) {
    color = 'success'
  } else if (content?.charCodeAt(0) % 4 === 0) {
    color = 'danger'
  } else if (content?.charCodeAt(0) % 3 === 0) {
    color = 'info'
  } else if (content?.charCodeAt(0) % 2 === 0) {
    color = 'warning'
  }

  // ** Function to extract initials from content
  const getInitials = (str: string) => {
    const results: any = []
    const wordArray = str.split(' ')
    if (wordArray.length > 0) {
      results.push(wordArray[0][0])
      if (wordArray.length > 1) {
        results.push(wordArray[wordArray.length - 1][0])
      }
    }
    return results.join('')
  }

  return (
    <Tag
      className={classnames('avatar', {
        [className]: className,
        [`bg-${color}`]: color,
        [`avatar-${size}`]: size
      })}
      ref={ref}
      {...rest}
    >
      {img === false || img === undefined ? (
        <span
          className={classnames('avatar-content', {
            'position-relative': badgeUp
          })}
          style={contentStyles}
        >
          {initials ? getInitials(content) : content}

          {icon ? icon : null}
          {badgeUp ? (
            <Badge color={badgeColor ? badgeColor : 'primary'} className='badge-sm badge-up' pill>
              {badgeText ? badgeText : '0'}
            </Badge>
          ) : null}
        </span>
      ) : (
        <img
          className={classnames({
            [imgClassName]: imgClassName
          })}
          alt='avatarImg'
          loading="lazy" 
          height={imgHeight && !size ? imgHeight : 32}
          width={imgWidth && !size ? imgWidth : 32}
          src={(!img || img === '') ? avatarDefault : img.startsWith("http") ? img : `${CDN_URL_VIEW}/${img}`}
        />
      )}
      {status ? (
        <span
          className={classnames({
            [`avatar-status-${status}`]: status,
            [`avatar-status-${size}`]: size
          })}
        ></span>
      ) : null}
    </Tag>
  )
})

export default Avatar