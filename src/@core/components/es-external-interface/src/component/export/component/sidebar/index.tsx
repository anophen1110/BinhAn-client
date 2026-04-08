// ** Third Party Components
import { ChevronLeft, ChevronRight } from 'becoxy-icons'
import classNames from 'classnames'
import React, { useEffect, useState } from 'react'
import { IFDataProps } from '../type'

const Sidebar = (props: IFDataProps) => {
  // ** Props
  const {
    open,
    children,
    toggleSidebar,
    width,
    keyboard,
    hiddenBackground,
    hiddenFullScreenButton
  } = props
  const [isFullScreen, setIsFullScreen] = useState(false)
  const [flag, setFlag] = useState(open)

  useEffect(() => {
    if (open !== flag) {
      if (open) {
        setFlag(open)
      } else {
        setTimeout(() => {
          setFlag(open)
        }, 50)
      }
    }
  }, [open])

  const handClose = () => {
    setFlag(false)
    setTimeout(() => {
      toggleSidebar()
    }, 400)
  }

  return (
    <div
      tabIndex={0}
      className={classNames({ 'd-none': !open })}
      onKeyDown={(e) => {
        if ((!keyboard) && e.code === 'Escape' && flag) {
          handClose()
          e.stopPropagation()
          e.preventDefault()
        }
      }}>
      <div
        className={classNames('offcanvas-backdrop fade', {
          'd-none': !flag || hiddenBackground,
          show: flag
        })}
        style={{ zIndex: 1056 }}
        onClick={handClose} />
      <div
        className={classNames('customizer d-md-block ', `customizer-${width ?? 600}`, {
          open: flag,
          fullscreen: isFullScreen
        })}
        style={{ zIndex: 1057 }}
      >
        <div
          style={{
            position: 'fixed',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            background: '#FFF',
            filter: 'drop-shadow(0.9px 0.9px 1.5px)',
            height: 50,
            display: 'flex',
            alignItems: 'center',
            borderRadius: '0px 5px 5px 0px',
            cursor: 'pointer',
            zIndex: 9,
            marginLeft: 7
          }}
          className={classNames({ 'd-none': hiddenFullScreenButton })}
          onClick={() => {
            setIsFullScreen(!isFullScreen)
          }}>
          <ChevronLeft className={`${isFullScreen ? 'd-none' : ''}`} fontSize={16} ></ChevronLeft>
          <ChevronRight className={`${!isFullScreen ? 'd-none' : ''}`} fontSize={15} ></ChevronRight>
        </div>
        {children}
      </div >
    </div >
  )
}

export default Sidebar
