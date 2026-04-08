import React, {Fragment, useEffect, useState} from "react"
import InfiniteScroll from "react-infinite-scroll-component"
import styled from "styled-components"
import classnames from "classnames"
import {ChevronDown, ChevronUp, Download, RotateCcw, RotateCw, ZoomIn, ZoomOut} from "becoxy-icons"
import {IData, Props} from "./type"
import { formatShortDate, getTemplate, isVideoFile, updatedArray456} from "./hooks"
import VideoThumbnail from "./lib/video-thumbnail"
import VideoReact from "./lib/video"

const SidebarImage = styled.div`
  display: flex;
  overflow: auto;
  flex-direction: column-reverse;
  
  &::-webkit-scrollbar {
    width: 0;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #d0d0d0;
    border-radius: 4px;
    width: 0;
  }

  &::-webkit-scrollbar-track {
    background-color: transparent;
  }
  .infinite-scroll-component {
    &.box-list-image {
      overflow: unset !important;
    }
  }
  .box-list-image {
    display: flex;
    flex-direction: column;
    gap: 10px;
    
    padding-left: 10px;
    padding-right: 10px;
    position: relative;
  }
  
  .date-header {
    position: sticky;
    top: -1px;
    background-color: #1F1F1F;
    z-index: 12;
   
    p {
      text-align: center;
      color: #FFFFFF;
      opacity: 0.5;
    }
    &.active {
      p {
        opacity: 1;
      }
     
    }
  }

`

const ViewerPagination = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: .75rem;
  flex-direction: column;
  .pag-btn {
    cursor: pointer;
    width: 35px;
    height: 35px;
    background-color: #080808;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .btn-next {
    
  }


  .btn-prev {
    
  }

`

const ViewerFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  .viewer-toolbar__footer-left {
    flex: 1;

  }

  .viewer-toolbar__footer-right {
    flex: 1;

  }

  .viewer-toolbar__footer-center {
    flex: 1;
    justify-content: center;
    display: flex;
    align-items: center;
    gap: .75rem;
    .toolbar__footer--item {
      cursor: pointer;
      padding: 5px;
      border-radius: 4px;
      :hover {
        background-color: #c4c4c450;
      }
    }
    
  }
`

const ImageItem = styled.div`
  cursor: pointer;
  padding: 2px;
  border-radius: 10px;
  overflow: hidden;
  width: 100%;
  opacity: 0.7;
  border: 2px solid transparent;
   &.active {
     opacity: 1;
     border: 2px solid #FFFFFF;
   }
  img {
    width: 100%;
    aspect-ratio: 1; 
    object-fit: fill;
    border-radius: 8px;
  }
`


export const ImageVideoViewer = <T, >(props: Props<T>) => {

  const {
    total,
    data,
    value,
    header,
    style,
    height = 500,
    headerTemplate,
    footerLeftTemplate,
    footerRightTemplate,
    footerCenterTemplate,
    onSelected,
    fetchNextPage
  } = props


  const minScale = 1
  const maxScale = 5

  const [items, setItems] = useState<IData<T>[]>([])
  const [currentImage, setCurrentImage] = useState<IData<T>>({} as IData<T>)
  const [scale, setScale] = useState<number>(1)
  const [rotate, setRotate] = useState<number>(0)

  useEffect(() => {

    if (data) {
      setItems(updatedArray456(data))
    }

  }, [data])

  useEffect(() => {


    if (items && value) {

      const findItem =  items.find((it) => (it.id === value.id || it.createdDate === value.createdDate) && it.type  !== 'date')

      if (findItem) {
        setCurrentImage(findItem)

        setTimeout(() => {
          const element = document.getElementById(findItem.id  ?? findItem.url)
          element?.scrollIntoView({ behavior: "smooth", block: 'center' })
        }, 200)


      }
    }

  }, [items, value])


  // Hàm lấy dữ liệu mới
  const fetchMoreData = () => {

    if (data?.length >= (total ?? 0)) {
      return
    }

    if (fetchNextPage) {
      fetchNextPage()
    }

  }

  const handleWheel = (event: any) => {

    const newScale = event.deltaY < 0 ? scale * 1.1 : scale / 1.1

    const clampedScale = Math.min(Math.max(newScale, minScale), maxScale)

    setScale(clampedScale)
  }

  const handleDownload = () => {

    const link = document.createElement('a')
    link.href = currentImage?.url || ''
    // link.download = currentImage.fileName || `${(new Date()).getTime().toString()}${currentImage.type}`
    link.download = currentImage.fileName || `${(new Date()).getTime().toString()}`

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleRotateRight = () => {
    setRotate(rotate - 90)
  }

  const handleRotateLeft = () => {
    setRotate(rotate + 90)
  }

  const handleZoomIn = () => {

    const rs  = scale + 1

    if (rs >= maxScale) {
      setScale(maxScale)
    } else {
      setScale(rs)
    }

  }

  const handleZoomOut = () => {
    const rs  = scale - 1

    if (rs <= minScale) {
      setScale(minScale)
    } else {
      setScale(rs)
    }

  }

  const handleNext = (e: any) => {


    const findIndex  =  items.findIndex((it) => it.id  === currentImage.id)

    const nextItem = (items[findIndex + 1] && items[findIndex + 1].type !== 'date') ? items[findIndex + 1] : (items[findIndex + 2] ? items[findIndex + 2] : undefined)

    if (nextItem) {
      setCurrentImage(nextItem)
      const element = document.getElementById(nextItem?.id || '')
      element?.scrollIntoView({ behavior: "smooth", block: 'center' })
    }

    e.preventDefault()
  }

  const handlePrev = (e: any) => {

    const findIndex  =  items.findIndex((it) => it.id  === currentImage.id)

    const prevItem = (items[findIndex - 1] && items[findIndex - 1].type !== 'date') ? items[findIndex - 1] : (items[findIndex - 2] ? items[findIndex - 2] : undefined)

    if (prevItem) {
      setCurrentImage(prevItem)
      const element = document.getElementById(prevItem.id  ?? '')
      element?.scrollIntoView({ behavior: "smooth", block: 'center' })
    }

    e.preventDefault()

  }

  const handleSelect = (item: IData<T>) => {
    setRotate(0)
    setScale(1)
    setCurrentImage({...item})
    onSelected?.(item)
    const element = document.getElementById(item?.id ?? '')
    element?.scrollIntoView({ behavior: "smooth", block: 'center' })
  }

  // @ts-ignore
  return (
    <Fragment>
      <div style={{height, backgroundColor: '#141414', position: 'relative'}} className={''}>

        <div style={{position: 'absolute', top: 0, height: 50, width: '100%', backgroundColor: '#2E2E2E', zIndex: 10, ...style?.headerStyle}}>


          {headerTemplate ? getTemplate(headerTemplate) : header}

        </div>

        <div className={'d-flex h-100'} style={{paddingTop: 50, paddingBottom: 50, ...style?.containerStyle }}>
          <div style={{flex: 1, padding: 20, overflow: "hidden"}}>

            {isVideoFile(currentImage?.url || currentImage?.type || '') ? (
              <div
                className={'d-flex justify-content-center align-items-center h-100 w-100'}

              >

                <div className={'w-100 h-100 p-2'}>
                  <VideoReact videoUrl={currentImage.url} />
                </div>


              </div>
            ) : (
              <div
                className={'d-flex justify-content-center align-items-center h-100 w-100'}
                style={{transform: `translate(0px, 0px) scale(${scale})`}}
                onWheel={handleWheel}>
                <img
                  style={{maxWidth: '100%', maxHeight: '100%', transform: `rotate(${rotate}deg)`}}
                  src={currentImage?.url}
                  alt=""/>
              </div>
            )}


          </div>

          <ViewerPagination style={{width: 50}} className={'viewer-pagination'}>
            {/*<div>*/}

            <div className={'pag-btn btn-next'} onClick={ handlePrev}>
              <ChevronUp color={'#fff'}  />
            </div>

            <div className={'pag-btn btn-prev'} onClick={handleNext}>
              <ChevronDown color={'#fff'} />
            </div>

            {/*</div>*/}
          </ViewerPagination>

          <div style={{
            width: 130,
            backgroundColor: '#1F1F1F',
            display: 'flex',
            height: '100%',
            paddingTop: 10,
            paddingBottom: 10
          }}>


            <SidebarImage
              id="scrollableDiv"
              style={{
                height: '100%',
                backgroundColor: '#1F1F1F'
              }}
            >
              <InfiniteScroll

                dataLength={items.length}
                next={fetchMoreData}
                // hasMore={true}
                hasMore={(data.length ?? 0) < (total ?? 0)}
                inverse={true}
                loader={''}
                className={'box-list-image'}
                scrollableTarget="scrollableDiv"
              >
                {items.map((item, index) => {

                  if (item.type === 'date') {
                    return  (
                      <div
                        className={classnames('date-header', {
                          active: formatShortDate(item.createdDate)  === formatShortDate(currentImage?.createdDate)
                        })}>
                        <p className={'m-0 pt-50 pb-50'}>{formatShortDate(item.createdDate)}</p>
                      </div>
                    )
                  }


                  return (

                    <ImageItem
                      key={index}
                      id={item.id || item.url}
                      className={classnames('', {
                        active: item.id === currentImage.id


                      })}
                    >
                      {isVideoFile(item?.url || item?.type || '') ? (
                        <div

                          style={{aspectRatio: 1 / 1, width: '100%', height: '100%', borderRadius: 6, overflow: 'hidden'}}
                          // onClick={() => {
                          //   setCurrentImage({...item, index})
                          //   const element = document.getElementById(item.id)
                          //   element?.scrollIntoView({ behavior: "smooth", block: 'center' })
                          // }}

                          onClick={() => handleSelect(item)}
                        >
                          <VideoThumbnail
                            videoUrl={item.url}
                          />
                        </div>


                      ) : (
                        <img
                          style={{width: '100%', aspectRatio: 1, objectFit: 'fill'}}
                          src={item.url}
                          onClick={() => handleSelect(item)}
                          alt=""/>
                      )}

                    </ImageItem>


                  )
                })}
              </InfiniteScroll>
            </SidebarImage>

          </div>
        </div>

        <ViewerFooter className={'viewer-toolbar__footer'} style={{position: 'absolute', bottom: 0, height: 50, width: '100%', backgroundColor: '#2E2E2E', zIndex: 10, ...style?.footerStyle}}>

          <div className={'viewer-toolbar__footer-left'} >

            {footerLeftTemplate ? getTemplate(footerLeftTemplate) : (
              <div className=' justify-content-start w-100 footer-left__content' >

                {/*<div className='me-75'>*/}
                {/*  <AvatarDefault*/}
                {/*    imgWidth={36}*/}
                {/*    imgHeight={36}*/}
                {/*    color={'light-secondary'}*/}
                {/*    className='box-shadow-1 cursor-pointer'*/}
                {/*    img={userInfo.avatar}*/}
                {/*  />*/}
                {/*</div>*/}

                {/*<div>*/}
                {/*  <strong className='mb-25' style={{color: '#fff', fontSize: 13}}>{currentImage.createdBy}</strong>*/}
                {/*  <p className='m-0' style={{color: '#fff', fontSize: 12}}>{formatLongDate(currentImage?.createdDate)}</p>*/}
                {/*</div>*/}

              </div>
            )}


          </div>

          <div className={'viewer-toolbar__footer-center'}>
            {footerCenterTemplate ? getTemplate(footerLeftTemplate) : (
              <Fragment>
                <div className={'toolbar__footer--item'} onClick={handleDownload}>
                  <Download color={'#fff'} fontSize={18} />

                </div>

                <hr style={{height: 18, width: 1}}/>

                <div className={'toolbar__footer--item'} onClick={handleRotateRight}>

                  <RotateCcw color={'#fff'} fontSize={20} />

                </div>

                <div className={'toolbar__footer--item'} onClick={handleRotateLeft}>
                  <RotateCw color={'#fff'} fontSize={20} />
                </div>
                <hr style={{height: 18, width: 1}}/>
                <div className={'toolbar__footer--item'} onClick={handleZoomIn}>

                  <ZoomIn  color={'#fff'} fontSize={20} />
                </div>

                <div className={'toolbar__footer--item'} onClick={handleZoomOut}>
                  <ZoomOut color={'#fff'} fontSize={20} />

                </div>
              </Fragment>
            )}


          </div>

          <div className={'viewer-toolbar__footer-right'}>

            {footerRightTemplate ? getTemplate(footerRightTemplate) : ('')}

          </div>

        </ViewerFooter>

      </div>

    </Fragment>

  )
}
