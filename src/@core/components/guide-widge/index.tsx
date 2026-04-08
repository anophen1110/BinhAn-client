import React, {Fragment, useContext, useEffect, useState} from "react"
import styled from "styled-components"

// import guideIcon from '@src/assets/images/icons/guide.png'
// import lightIcon from '@src/assets/images/icons/light.png'
import {ChevronLeft, ChevronRight, X} from "becoxy-icons"
import {Button, Card, Modal, ModalBody} from "reactstrap"
import * as Icon from "becoxy-icons"
import PerfectScrollbar from "react-perfect-scrollbar"
import {ThemeColors} from "@utils/context/ThemeColors"
import classnames from "classnames"

const GuideWidgetStyle = styled.div`

  position: fixed;
  z-index: 1050;
  bottom: 50px;
  right: 25px;
  transform: translateX(110px);
  transition: all .3s ease;
  &.guide-show {
    transform: translateX(0);
    transition: all .3s ease;
  }
  .guide-widget {
    cursor: pointer;
    position: relative;
    display: flex;
    flex-direction: column;
    width: 85px;
  }
  
  
  .close-icon {
    position: absolute;
    top: 0;
    right: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 16px;
    height: 16px;
    background-color: #cb2027;
    border-radius: 50%;
  }
  .guide-widget-content {
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: orangered;
    color: #FFFFFF;
    padding: .25rem;
    font-size: 10px;
    border-radius: 4px;
    margin-top: -5px;
    font-weight: bold;
  }
`

const GuideWidgetIconStyle = styled.div`

  position: fixed;
  z-index: 1050;
  bottom: 120px;
  right: 18px;
  transform: translateX(60px);
  transition: all .3s ease;
  &.guide-widget-icon-show {
    transform: translateX(0px);
    transition: all .3s ease;
  }
  `

const SlideGuide = styled.div`
  display: flex;
  align-items: center;
  
  .slider-container {
    display: flex;
    justify-content: center;
    flex: 1 1 auto;
    column-gap: 4rem;
  }
  .arrow {
    display: flex;
    justify-content: center;
    cursor: pointer;
  }
  
  .arrow-icon {
    border-radius: 50%;
    border: 1px solid #e0e0e0;
    padding: 5px;
  }
  
  .slide-item {
    position: relative;
  }
  
  .arrow-right {
    position: absolute;
    right: -2.75rem;
  }
  .guid-link {
    cursor: pointer;
    color: #eb4619;
    font-size: 10px;
    &:hover {
      text-decoration: underline;
    }
    
  }
`

const GuideDetail = styled.div`
img {
  max-width: 100%;
}
  
`

type Props = {
  data: any[]
  page: string
}

const GuideWidget = (props: Props) => {

  const {data, page} = props
  const {listGuide, handleUpdateGuide} = useContext(ThemeColors)

  // const getWindowSize = () => {
  //   const { innerWidth, innerHeight } = window
  //   return { innerWidth, innerHeight }
  // }

  // const [windowSize, setWindowSize] = useState(getWindowSize())
  const [slidesToShow, setSlidesToShow] = useState<number>(3)
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [openModal, setOpenModal] = useState<boolean>(false)
  const [openModalDetail, setOpenModalDetail] = useState<boolean>(false)

  const [dataDetail, setDataDetail] = useState<any>(null)

  useEffect(() => {
    const { innerWidth } = window
    if (innerWidth > 1280) {
      setSlidesToShow(3)
    } else if (innerWidth > 768) {
      setSlidesToShow(2)
    } else if (innerWidth > 480) {
      setSlidesToShow(1)
    } else {
      setSlidesToShow(1)
    }

    const handleWindowResize = () => {
      const { innerWidth } = window

      if (innerWidth > 1280) {
        setSlidesToShow(3)
      } else if (innerWidth > 768) {
        setSlidesToShow(2)
      } else if (innerWidth > 480) {
        setSlidesToShow(1)
      } else {
        setSlidesToShow(1)
      }
      // setWindowSize(getWindowSize())
    }
    window.addEventListener("resize", handleWindowResize)
    return () => {
      window.removeEventListener("resize", handleWindowResize)
    }
  }, [])


  const toggleModal = () => {
    setOpenModal(!openModal)
  }
  const toggleModalDetail = () => {
    setOpenModalDetail(!openModalDetail)
  }

  const handleClose = () => {
    handleUpdateGuide(page)
  }

  const handleModalOpened = () => {

  }

  const handleModalClosed = () => {

  }

  const handleOpenGuide = () => {
    toggleModal()
  }

  const handleDetail = (val: any) => {
    toggleModalDetail()
    setDataDetail(val)
  }


  const handleShow = () => {
    handleUpdateGuide(page)
  }

  return (
    <Fragment>
      <GuideWidgetStyle
        className={classnames('', {
          'guide-show' : listGuide && listGuide[page]
        })}
      >
        {/*{listGuide && listGuide[page] && (*/}
        <div
          className={'guide-widget'}
          // className={classnames('guide-widget', {
          //   'guide-show' : listGuide && listGuide[page]
          // })}

        >
          <div className={'close-icon'}>
            <X fontSize={14} color={'#fff'} onClick={() => handleClose()}/>
          </div>

          <div onClick={() => handleOpenGuide()}>
            <div className={'px-75'}>
              <img  alt="" style={{maxWidth: 65}}/>
            </div>

            <div className={'guide-widget-content'}>
              <span className={'text-center'}>Hướng dẫn nghiệp vụ</span>
            </div>
          </div>


        </div>


        {/*)}*/}


      </GuideWidgetStyle>

      <GuideWidgetIconStyle
        className={classnames('', {
          'guide-widget-icon-show' : listGuide && !listGuide[page]
        })}
      >
        <div
          className={classnames('', {})}
        >
          <div className={'cursor-pointer'} onClick={() => handleShow()}>
            <img alt="" style={{maxWidth: 65}}/>
          </div>

        </div>
      </GuideWidgetIconStyle>

      <Modal
        isOpen={openModal}
        toggle={toggleModal}
        className='modal-lg-2 modal-dialog-centered'
        contentClassName='p-0'
        onOpened={handleModalOpened}
        onClosed={handleModalClosed}
        backdrop={'static'}
        keyboard={true}
      >
        <div className='modal-header modal-header-style-2 d-flex align-items-center justify-content-between mb-1'>
          <div style={{flex: '1 1 auto'}}>
            <h5 className='m-0 fs-4 fw-bold text-center' style={{}}>
              Bắt đầu sử dụng
            </h5>
          </div>

          <div className='todo-item-action d-flex align-items-center'>
            <X
              className='fw-normal mt-25 cursor-pointer'
              fontSize={16}
              onClick={toggleModal}
            />
          </div>
        </div>
        <ModalBody className={'modal-body-style-2 pb-4'}>
          <p className={'text-center fs-5'}>Xin chào công ty <span style={{color: '#2b7526', fontWeight: 'bold'}}>Eco Việt Nam </span>, dưới đây là hướng dẫn sử dụng luồng quy trình cơ bản nhất mà bạn nên biết khi bạn bắt đầu sử dụng phần mềm</p>

          <SlideGuide className={'py-5'}>

            <div className={'arrow prev'} style={{width: 60}}>
              {currentPage !== 1 && (
                <div className={'arrow-icon'} onClick={() => setCurrentPage(currentPage - 1)}>
                  <ChevronLeft />
                </div>
              ) }


            </div>
            <div className={'slider-container'}>
              {data.slice((currentPage - 1) * slidesToShow, (currentPage) * slidesToShow).map((guide: any, index: number) => {
                // @ts-ignore
                const TagIcon = guide.icon === '' ? '' : Icon[guide.icon]
                return (
                  <div key={index} className={'d-flex align-items-center slide-item'} style={{flex: '1 1 auto', flexBasis: '100% / 3', maxWidth: '33%'}}>
                    <Card className={'m-0 w-100'} key={index} style={{}}>

                      <div className={'p-2 d-flex flex-column align-items-center'}>
                        <div className={'mb-1'}>
                          <TagIcon fontSize={40} />
                        </div>
                        <p className={'fw-bolder'}>{guide.name}</p>
                        <p className={'guid-link m-0'} style={{}}  onClick={() => handleDetail(guide)}>Xem hướng dẫn</p>
                      </div>

                    </Card>

                    {index !== data.slice((currentPage - 1) * slidesToShow, (currentPage) * slidesToShow).length - 1 && (
                      <div className={'arrow-right'}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="30px" height="30px" viewBox="0 0 100 100">
                          <path fill="#3CB35E" d="m50.868 78.016l36.418-26.055a2.516 2.516 0 0 0 1.051-2.043v-.006a2.52 2.52 0 0 0-1.059-2.048L50.86 21.977a2.513 2.513 0 0 0-2.612-.183a2.509 2.509 0 0 0-1.361 2.236v12.183l-32.709-.001a2.514 2.514 0 0 0-2.515 2.516l.001 22.541a2.515 2.515 0 0 0 2.516 2.516h32.706v12.187c0 .94.53 1.803 1.366 2.237a2.512 2.512 0 0 0 2.616-.193"/>
                        </svg>
                      </div>
                    ) }


                  </div>

                )
              })}
            </div>


            <div className={'arrow next'} style={{width: 60}}>
              {currentPage * slidesToShow < data.length && (
                <div className={'arrow-icon'} onClick={() => setCurrentPage(currentPage + 1)}>
                  <ChevronRight />
                </div>
              )}


            </div>
          </SlideGuide>


          <div className={'d-flex justify-content-center mt-2'}>
            {currentPage * slidesToShow < data.length ? (
              <Button color={'primary'} style={{minWidth: 150}} onClick={() => setCurrentPage(currentPage + 1)}>
               Tiếp tục
              </Button>
            ) : (
              <Button color={'primary'} style={{minWidth: 150}}>
                Bắt đầu sử dụng
              </Button>
            )}

          </div>


        </ModalBody>

      </Modal>


      <Modal
        isOpen={openModalDetail}
        toggle={toggleModalDetail}
        className='modal-lg-2 modal-dialog-centered'
        contentClassName='p-0'
        // onOpened={handleModalOpened}
        // onClosed={handleModalClosed}
        backdrop={'static'}
        keyboard={true}
      >
        <div className='modal-header modal-header-style-2 d-flex align-items-center justify-content-between mb-1'>
          <div style={{flex: '1 1 auto'}}>
            <h5 className='m-0 fs-4 fw-bold' style={{}}>
              {dataDetail?.name}
            </h5>
          </div>

          <div className='todo-item-action d-flex align-items-center'>
            <X
              className='fw-normal mt-25 cursor-pointer'
              fontSize={16}
              onClick={toggleModalDetail}
            />
          </div>
        </div>

        <div className={'pb-1'}>
          <PerfectScrollbar style={{maxHeight: window.innerHeight - 180}}>
            <ModalBody className={'modal-body-style-2 '}>
              <GuideDetail className={'guide-content'} dangerouslySetInnerHTML={{__html: dataDetail?.content}}></GuideDetail>
            </ModalBody>
          </PerfectScrollbar>
        </div>

      </Modal>


    </Fragment>
  )
}

export default GuideWidget
