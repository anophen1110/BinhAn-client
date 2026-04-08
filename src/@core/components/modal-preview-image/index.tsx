import { Modal, ModalBody, ModalFooter } from 'reactstrap'
import { Image as ImageIcon, X, ChevronLeft, ChevronRight } from 'becoxy-icons'
import React, { useEffect, useState, useRef } from 'react'
import styled from 'styled-components'
import moment from 'moment'
import { formatDateTime } from '@src/utility/Utils'

// Styled Components
const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #000;
  overflow: hidden;
`

interface ImagePreviewProps {
  scale: number;
  translateX: number;
  translateY: number;
  isDragging: boolean;
}

const ImagePreview = styled.img<ImagePreviewProps>`
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  transform: translate(${(props) => props.translateX}px, ${(props) => props.translateY}px)
    scale(${(props) => props.scale});
  transition: transform ${(props) => (props.isDragging ? '0s' : '0.3s')} ease-out;
  user-select: none;
  cursor: ${(props) => (props.isDragging ? 'grabbing' : 'grab')};
  &:hover {
    opacity: 0.95;
  }
`

const Footer = styled(ModalFooter)`
  background: rgba(0, 0, 0, 0.7);
  color: #fff;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  width: 100%;
  padding: 10px 20px;
  z-index: 1060;
`

const LoadingIndicator = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #fff;
  font-size: 16px;
`

const NavButton = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(0, 0, 0, 0.5);
  border: none;
  color: #fff;
  padding: 15px;
  border-radius: 50%;
  cursor: pointer;
  z-index: 1060;
  &:hover {
    background: rgba(0, 0, 0, 0.8);
  }
`

const PrevButton = styled(NavButton)`
  left: 20px;
`

const NextButton = styled(NavButton)`
  right: 20px;
`

const ThumbnailContainer = styled.div`
  display: flex;
  overflow-x: auto;
  padding: 10px;
  background: rgba(0, 0, 0, 0.7);
  justify-content: center;
  &::-webkit-scrollbar {
    height: 8px;
  }
  &::-webkit-scrollbar-thumb {
    background: #888;
    border-radius: 4px;
  }
`

const Thumbnail = styled.img<{ active: boolean }>`
  width: 60px;
  height: 60px;
  object-fit: cover;
  margin: 0 5px;
  cursor: pointer;
  border: ${(props) => (props.active ? '2px solid #fff' : '1px solid #555')};
  border-radius: 4px;
  opacity: ${(props) => (props.active ? 1 : 0.7)};
  &:hover {
    opacity: 1;
  }
`

interface ImageData {
  urlExternal?: string;
  path?: string;
  createdByName?: string;
  createdDate?: string;
}

interface Props {
  openModal: boolean;
  handleModal: () => void;
  images: ImageData[];
  CDN_URL_VIEW: string
  initialIndex?: number;
}

const ModalPreviewImage = ({ openModal, handleModal, images, CDN_URL_VIEW, initialIndex = 0  }: Props) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const [scale, setScale] = useState(1)
  const [translate, setTranslate] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [startPos, setStartPos] = useState({ x: 0, y: 0 })
  const [pinchStartDistance, setPinchStartDistance] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [swipeStartX, setSwipeStartX] = useState<number | null>(null)
  const activePointers = useRef<Map<number, { x: number; y: number }>>(new Map())
  const imageRef = useRef<HTMLImageElement>(null)
  
  // Reset state khi modal mở hoặc thay đổi ảnh
  useEffect(() => {
    if (openModal) {
      setScale(1)
      setTranslate({ x: 0, y: 0 })
      setIsDragging(false)
      setPinchStartDistance(null)
      setIsLoading(true)
      activePointers.current.clear()
      setCurrentIndex(initialIndex)
    }
  }, [openModal, initialIndex])

  useEffect(() => {
    setScale(1)
    setTranslate({ x: 0, y: 0 })
    setIsDragging(false)
    setPinchStartDistance(null)
    setIsLoading(true)
  }, [currentIndex])

  // Tải trước ảnh kế tiếp và trước đó
  useEffect(() => {
    const preloadImages = [
      images[(currentIndex + 1) % images.length],
      images[(currentIndex - 1 + images.length) % images.length]
    ].filter(Boolean)
    preloadImages.forEach((img) => {
      const image = new Image()
      image.src = `${CDN_URL_VIEW}/${img?.urlExternal ?? img?.path ?? ''}`
    })
  }, [currentIndex, images])

  // Điều hướng bằng bàn phím
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') { handlePrev() }
      if (e.key === 'ArrowRight') { handleNext() }
      if (e.key === 'Escape') { handleModal() }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentIndex])

  // Điều hướng
  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }

  // Xử lý zoom bằng chuột
  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    event.preventDefault()
    const delta = event.deltaY > 0 ? -0.1 : 0.1
    setScale((prev) => Math.min(Math.max(prev + delta, 0.5), 3))
  }

  // Zoom khi nhấp đúp
  const handleDoubleClick = () => {
    setScale(scale === 1 ? 2 : 1)
    setTranslate({ x: 0, y: 0 })
  }

  // Xử lý vuốt và pinch-to-zoom
  const handlePointerDown = (e: React.PointerEvent<HTMLImageElement>) => {
    e.preventDefault();
    (e.currentTarget as HTMLImageElement).setPointerCapture(e.pointerId)
    activePointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    setSwipeStartX(e.clientX)

    if (activePointers.current.size === 1) {
      setIsDragging(true)
      setStartPos({ x: e.clientX - translate.x, y: e.clientY - translate.y })
    } else if (activePointers.current.size === 2) {
      setIsDragging(false)
      const pointers = Array.from(activePointers.current.values())
      const distance = Math.hypot(
        pointers[0].x - pointers[1].x,
        pointers[0].y - pointers[1].y
      )
      setPinchStartDistance(distance)
      setStartPos({ x: distance, y: scale })
    }
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLImageElement>) => {
    e.preventDefault()
    activePointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })

    if (isDragging && activePointers.current.size === 1) {
      const newX = e.clientX - startPos.x
      const newY = e.clientY - startPos.y
      const maxTranslate = 500
      setTranslate({
        x: Math.max(Math.min(newX, maxTranslate), -maxTranslate),
        y: Math.max(Math.min(newY, maxTranslate), -maxTranslate)
      })
    } else if (activePointers.current.size === 2 && pinchStartDistance !== null) {
      const pointers = Array.from(activePointers.current.values())
      const distance = Math.hypot(
        pointers[0].x - pointers[1].x,
        pointers[0].y - pointers[1].y
      )
      const newScale = (startPos.y * distance) / startPos.x
      setScale(Math.min(Math.max(newScale, 0.5), 3))
    }
  }

  const handlePointerUp = (e: React.PointerEvent<HTMLImageElement>) => {
    e.preventDefault();
    (e.currentTarget as HTMLImageElement).releasePointerCapture(e.pointerId)
    activePointers.current.delete(e.pointerId)

    // Xử lý vuốt
    if (swipeStartX !== null && activePointers.current.size === 0) {
      const swipeDistance = e.clientX - swipeStartX
      if (swipeDistance > 100) { handlePrev() } else if (swipeDistance < -100) { handleNext() }
    }

    if (activePointers.current.size === 0) {
      setIsDragging(false)
      setTranslate({ x: 0, y: 0 })
      setPinchStartDistance(null)
      setSwipeStartX(null)
    } else if (activePointers.current.size === 1) {
      setIsDragging(true)
      const remainingPointer = Array.from(activePointers.current.values())[0]
      setStartPos({ x: remainingPointer.x - translate.x, y: remainingPointer.y - translate.y })
    }
  }

  const handlePointerCancel = (e: React.PointerEvent<HTMLImageElement>) => {
    e.preventDefault();
    (e.currentTarget as HTMLImageElement).releasePointerCapture(e.pointerId)
    activePointers.current.delete(e.pointerId)
    setIsDragging(false)
    setTranslate({ x: 0, y: 0 })
    setPinchStartDistance(null)
    setSwipeStartX(null)
  }

  // Định dạng thời gian
  const currentImage = images[currentIndex]
  const currentDate = new Date().getDate()
  const createdDate = currentImage?.createdDate ? new Date(currentImage?.createdDate).getDate() : null
  const time =
    createdDate && currentDate - createdDate === 0 ? `${moment(currentImage?.createdDate).format('HH:mm')} Hôm nay` : createdDate && currentDate - createdDate === 1 ? `${moment(currentImage?.createdDate).format('HH:mm')} Hôm qua` : currentImage?.createdDate ? formatDateTime(currentImage?.createdDate) : ''

  return (
    <Modal
      zIndex={1058}
      isOpen={openModal}
      toggle={handleModal}
      className="modal-dialog-centered modal-fullscreen"
      keyboard
    >
      <div className="modal-header d-flex align-items-center justify-content-between mb-0">
        <div className="d-flex align-items-center">
          <h5 className="modal-title">
            <ImageIcon fontSize={17} className="me-1" />
            Xem ảnh ({currentIndex + 1}/{images.length})
          </h5>
        </div>
        <X
          className="fw-normal mt-25 cursor-pointer"
          fontSize={24}
          onClick={handleModal}
        />
      </div>

      <ModalBody style={{ padding: 0 }}>
        <ImageContainer onWheel={handleWheel}>
          {isLoading && <LoadingIndicator>Đang tải...</LoadingIndicator>}
          <ImagePreview
            ref={imageRef}
            src={currentImage?.path?.startsWith("http") ? currentImage?.path : `${CDN_URL_VIEW}/${currentImage?.urlExternal ?? currentImage?.path ?? ''}`}
            scale={scale}
            translateX={translate.x}
            translateY={translate.y}
            isDragging={isDragging}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
            onDoubleClick={handleDoubleClick}
            onLoad={() => setIsLoading(false)}
            onError={() => setIsLoading(false)}
            alt={currentImage?.createdByName ?? 'Ảnh xem trước'}
          />
          {images.length > 1 && (
            <>
              <PrevButton onClick={handlePrev}>
                <ChevronLeft fontSize={28} />
              </PrevButton>
              <NextButton onClick={handleNext}>
                <ChevronRight fontSize={28} />
              </NextButton>
            </>
          )}
        </ImageContainer>
      </ModalBody>

      <Footer>
        <div className="d-flex flex-column w-100">
          <div className="d-flex justify-content-between mb-1">
            <div>
              <strong>{currentImage?.createdByName ?? ''}</strong>
              <p className="m-0">{time}</p>
            </div>
          </div>
          {images.length > 1 && (
            <ThumbnailContainer>
              {images.map((img, index) => (
                <Thumbnail
                  key={index}
                  src={`${CDN_URL_VIEW}/${img?.urlExternal ?? img?.path ?? ''}`}
                  active={index === currentIndex}
                  onClick={() => setCurrentIndex(index)}
                  alt={`Thumbnail ${index + 1}`}
                />
              ))}
            </ThumbnailContainer>
          )}
        </div>
      </Footer>
    </Modal>
  )
}

export default ModalPreviewImage