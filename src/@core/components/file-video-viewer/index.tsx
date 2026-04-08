import { Viewer, Worker } from '@react-pdf-viewer/core'
import { getFilePlugin } from '@react-pdf-viewer/get-file'
import { toolbarPlugin, ToolbarSlot, TransformToolbarSlot } from '@react-pdf-viewer/toolbar'
import IconXlsx from '@src/assets/images/icons/file-icons/icon-excel.svg'
import IconPdf from '@src/assets/images/icons/file-icons/icon-pdf.svg'
import IconPhoto from '@src/assets/images/icons/file-icons/icon-photo.svg'
import IconVideo from '@src/assets/images/icons/file-icons/icon-video.svg'
import IconDoc from '@src/assets/images/icons/file-icons/icon-word.svg'
import IconJson from '@src/assets/images/icons/file-icons/js.png'
import IconTxt from '@src/assets/images/icons/file-icons/txt.png'
import { CDN_URL_VIEW } from "@src/domain/constants"
import { DocumentEditorContainerComponent, Inject, Toolbar as Toolbar2 } from '@syncfusion/ej2-react-documenteditor'
import { SpreadsheetComponent } from '@syncfusion/ej2-react-spreadsheet'
import { ChevronDown, ChevronUp, Download, RotateCcw, RotateCw, ZoomIn, ZoomOut } from "becoxy-icons"
import classnames from "classnames"
import React, { Fragment, useEffect, useRef, useState } from "react"
import InfiniteScroll from "react-infinite-scroll-component"
import { Modal, ModalBody } from "reactstrap"
import styled from "styled-components"
import { formatShortDate, getTemplate, isVideoFile, updatedArray456 } from "./hooks"
import { IData, Props } from "./type"
import Scrollbars from "react-custom-scrollbars-2"
import VideoReact from '@components/image-video-viewer/lib/video'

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
const imageType = [
  ".jpg",
  ".png",
  ".jpeg" 
]

const fileExtended: any = {
  docx: IconDoc,
  json: IconJson,
  txt: IconTxt,
  pdf: IconPdf,
  xlsx: IconXlsx,
  mp4: IconVideo
}

export const FileAttachmentViewer = <T, >(props: Props<T>) => {

  const {
    total,
    data,
    value,
    header,
    style,
    headerTemplate,
    footerLeftTemplate,
    footerRightTemplate,
    footerCenterTemplate,
    onSelected,
    fetchNextPage,
    openModal,
    handleModal,
    zIndex
  } = props


  const minScale = 1
  const maxScale = 5
  const editorRef: any = useRef(null)
  const spreadsheetRef: any = useRef(null)
  const toolbarPluginInstance = toolbarPlugin()
  const { renderDefaultToolbar, Toolbar } = toolbarPluginInstance
  const getFilePluginInstance = getFilePlugin()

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
      const findItem =  items.find((it) => it.id === value.id  && it.type  !== 'date')
      if (findItem) {
        setCurrentImage(findItem)
        setTimeout(() => {
          const element = document.getElementById(findItem.id  ?? findItem.path)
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

  const renderIconFile = (extended: string) => {
    return (
      <img src={fileExtended[extended]} alt="file-icon" height="35"/>
    )
  }
  
  const getTypeFile = (fileName:any) => {
    let extension = ""
    let foundDot = false

    for (let i = fileName.length - 1; i >= 0; i--) {
      if (fileName[i] === '.') {
        foundDot = true
        break
      }
      extension = fileName[i] + extension
    }

    return foundDot ? extension : ""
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

  const transform: TransformToolbarSlot = (slot: ToolbarSlot) => ({
    ...slot,
    // These slots will be empty
    Open: () => <></>,
    ShowProperties: () => <></>,
    ShowPropertiesMenuItem: () => <></>,
    SwitchTheme: () => <></>
    
  })

  const handleFetchData = (dataFile:any) => {
    const fetchDataDocs = () => {
      fetch(`${CDN_URL_VIEW}/${dataFile?.path}`)
        .then((response) => response.blob())
        .then((blob) => {
          const reader:any = new FileReader()
          reader.onload = () => {
            const base64Data = reader?.result.split(",")[1] // Lấy dữ liệu base64
            editorRef?.current?.documentEditor?.open(base64Data) // Mở tài liệu
          }
          reader.readAsDataURL(blob) // Chuyển file Blob thành Base64
        })
        .catch((error) => console.error("Error loading document:", error))
    }
    const fetchDataExcel = async () => {
      const response = await fetch(`${CDN_URL_VIEW}/${dataFile?.urlExternal ? dataFile?.urlExternal : dataFile?.path}`) // fetch the remote url
      const fileBlob = await response.blob() // convert the excel file to blob
      const file = new File([fileBlob], 'Sample.xlsx') //convert the blob into file

      const spreadsheet = spreadsheetRef.current
      if (spreadsheet) {
        spreadsheet.open({ file }) // open the file into Spreadsheet
      }
    }

    if (dataFile.type === '.xlsx') {
      fetchDataExcel()

    } else if (dataFile.type === '.docx') {
      fetchDataDocs()
    }
  }

  const filterMainData = (currentImage:any) => {
    console.log(currentImage, 'currentImage')
    
    switch (true) {
    case currentImage.type === ".pdf":
      return (
        <Fragment>
          <div
            style={{
              alignItems: 'center',
              backgroundColor: '#eeeeee',
              borderBottom: '1px solid rgba(0, 0, 0, 0.1)',
              display: 'flex',
              padding: '0.25rem'
            }}
          >
        
            <Toolbar>{renderDefaultToolbar(transform)}</Toolbar>
          </div>
          <Scrollbars
            autoHide
            universal
            autoHeight
            autoHeightMin={180}
            autoHeightMax={700}>
            <div>
              <div
                style={{
                  border: '1px solid rgba(0, 0, 0, 0.3)',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%'
                }}
              >
                <div
                  style={{
                    alignItems: 'center',
                    borderBottom: '1px solid rgba(0, 0, 0, 0.1)',
                    display: 'flex',
                    padding: '4px'
                  }}
                >
        
                </div>
                <div
                  style={{
                    flex: 1,
                    overflow: 'hidden'
                  }}
                >
                  <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js">
                    <Viewer
                      fileUrl={`${CDN_URL_VIEW}/${currentImage?.path}`}
                      defaultScale={1}
                      // httpHeaders={{
                      //   Authorization: `Bearer ${getToken()}`
                      // }}
                      plugins={[toolbarPluginInstance, getFilePluginInstance]}
        
                    />
        
                  </Worker>
                </div>
              </div>
            </div>
          </Scrollbars>
        </Fragment>
      )
    case currentImage.type === ".docx":
      handleFetchData(currentImage)
      return (
        <DocumentEditorContainerComponent 
          height='100%'
          ref={editorRef}
          enableToolbar={true}
          //enableWordExport={true}
          //enableEditor={true}
          //enableImage={true}
          //enableImageResizer={true}
          serviceUrl="https://ej2services.syncfusion.com/production/web-services/api/documenteditor/"
          toolbarItems={['New', 'Open', 'Undo', 'Redo', 'Separator', 'Image', 'Table']}>
          <Inject services={[Toolbar2]}></Inject>
        </DocumentEditorContainerComponent>
      )
    case currentImage.type === ".xlsx":
      handleFetchData(currentImage)
      return (
        <div>
          <div style={{height: 750}}>
            <SpreadsheetComponent
              allowOpen={true}
              //   allowSave={true}
              allowEditing={true}
              showFormulaBar={true}
              showSheetTabs={true}
              ref={spreadsheetRef}
              //  saveUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/save'
              openUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/open'
            />
          </div>
        </div>
      )
    //20.2.36
    case imageType.includes(currentImage.type):
      return (
        <div
          className={'d-flex justify-content-center align-items-center h-100 w-100'}
          style={{transform: `translate(0px, 0px) scale(${scale})`}}
          onWheel={handleWheel}>
          <img
            style={{maxWidth: '100%', maxHeight: '100%', transform: `rotate(${rotate}deg)`}}
            src={`${CDN_URL_VIEW}/${currentImage?.path}`}
            alt=""/>
        </div>
      )

    case currentImage.type === ".mp4":
      handleFetchData(currentImage)
      return (
        <div
          className={'d-flex justify-content-center align-items-center h-100 w-100'}
        >
          <div className={'w-100 h-100 p-2'}>
            <VideoReact videoUrl={`${CDN_URL_VIEW}/${currentImage?.path}` } />
          </div>
        </div>
      )
    default:
      break
    }
  }

  const RenderItem: React.FC<any> = ({ file, icon }) => {
    return (
      <Fragment>
        <div 
          className="d-flex align-items-center justify-content-center w-100" 
          style={{width: '100%', aspectRatio: 1, objectFit: 'fill'}}
          onClick={() => handleSelect(file)}>
          <img src={icon} alt="video-icon"  height="35" />
        </div>
        <span style={{color:"white", fontSize:12}}>{file.title}</span>
      </Fragment>
    
    )
  }

  const filterSideData = (file:any) => {
    console.log(file, 'file')
    
    switch (true) {
    case imageType.includes(file.type):
      return (
        <RenderItem 
          file = {file}
          icon = {IconPhoto}
        />
      )
      
    case file.type === ".mp4":
      return (
        <RenderItem 
          file = {file}
          icon = {IconVideo}
        />
      )

    case isVideoFile(file?.url || file?.type || ''):
      return (
        <div
          style={{aspectRatio: 1 / 1, width: '100%', height: '100%', borderRadius: 6, overflow: 'hidden'}}
          onClick={() => handleSelect(file)}
        >
          <span style={{color:"white", fontSize:12}}>{file.title}</span>
        </div>
      )
    default:
      return (
        <>
          <div 
            className="d-flex align-items-center justify-content-center w-100" 
            style={{width: '100%', aspectRatio: 1, objectFit: 'fill'}}
            onClick={() => handleSelect(file)}>
            {renderIconFile(getTypeFile(file.type))}
          </div>
          <span style={{color:"white", fontSize:12}}>{file.title}</span>
        </>
      )
    }
  }

  // @ts-ignore
  return (
    <div className='demo-inline-spacing'>
      <Modal
        isOpen={openModal}
        toggle={handleModal}
        className={'modal-dialog-centered modal-fullscreen'}
        // wrapClassName='aaaaaaaaaaaa'
        // container={document.body}
        zIndex={zIndex}
      >
        <ModalBody>
          <Fragment>
            <div style={{height: '100%', backgroundColor: '#141414', position: 'relative'}} className={''}>
              <div style={{position: 'absolute', top: 0, height: 50, width: '100%', backgroundColor: '#2E2E2E', zIndex: 10, ...style?.headerStyle}}>
                {headerTemplate ? getTemplate(headerTemplate) : header}
              </div>

              <div className={'d-flex h-100'} style={{paddingTop: 50, paddingBottom: 50, ...style?.containerStyle }}>
                <div style={{flex: 1, padding: 20, overflow: "hidden"}}>
                  {filterMainData(currentImage)}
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
                            {filterSideData(item)}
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

        </ModalBody>
      </Modal>
    </div>
  )
}
