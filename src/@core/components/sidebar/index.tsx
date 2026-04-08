// ** Third Party Components
import { ChevronLeft, ChevronRight } from 'becoxy-icons'
import classNames from 'classnames'
import { useEffect, useState } from 'react'

interface IFDataProps {
  open: boolean
  children: any
  toggleSidebar: any
  width?: string | number
  keyboard?: boolean
  onOpenHandle?: () => void      
  onCloseHandle?: () => void     
}

const Sidebar = (props: IFDataProps) => {
  // ** Props
  const {
    open,
    children,
    toggleSidebar,
    width,
    keyboard,
    onOpenHandle,
    onCloseHandle
  } = props
  const [isFullScreen, setIsFullScreen] = useState(false)

  useEffect(() => {
    if (open) {
      onOpenHandle?.()
    } else {
      onCloseHandle?.()
    }
  }, [open])  // chạy khi giá trị open thay đổi

  return (
    <div
      tabIndex={0}
      onKeyDown={(e) => {
        if ((!keyboard) && e.code === 'Escape' && open) {
          toggleSidebar()
          e.stopPropagation()
          e.preventDefault()
        }
      }}>
      <div
        className={classNames('offcanvas-backdrop fade', {
          'd-none': !open,
          show: open
        })}
        style={{zIndex: 1051}}
        onClick={toggleSidebar} />
      <div
        className={classNames('customizer d-none d-md-block ', `customizer-${width ?? 600}`, {
          open,
          fullscreen: isFullScreen
        })}
      >
        <div style={{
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
        }} onClick={() => {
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
