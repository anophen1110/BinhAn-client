import React, {Fragment, useEffect, useState, useContext} from 'react'
import {Button, Card, CardBody, Input, Row, Col} from 'reactstrap'
import * as Icon from 'becoxy-icons'
import { headerColumns} from './columns'
import withReactContent from 'sweetalert2-react-content'
import Swal from 'sweetalert2'
import { useTranslation } from 'react-i18next'
import Select from 'react-select'
import {IContext, EditRequestContext} from './useContext'
import GridTableTemplate from "@components/grid-table-template"
import {isObjEmpty, selectThemeColors} from '@utils/Utils'
import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import {DatePickerComponent} from "@syncfusion/ej2-react-calendars"
import { useEditRequest } from './hooks'
import { useDebounce } from '@src/utility/hooks/useDebounce'
import { notificationError, notificationSuccess } from '@components/notifications'
import { useObject} from '../object/hook'
import { getFirstDayOfMonth } from '@src/utility/hooks/getFirstDayOfMonth'
import { getLastDayOfMonth } from '@src/utility/hooks/getLastDayOfMonth'
import {CanPer} from '@utils/context/Can'
import {userAction, userSubject} from "@configs/acl/ability"
import { canContextMenuItems } from "./contextMenu"
import { getOption } from '@src/utility/stores/getOption'
// import { usePurchaseRequest } from '../purchase-request/hooks'

const MySwal = withReactContent(Swal)

const Table = React.memo(() => {
  const { t } = useTranslation()
  const { checkInit, getEditRequestPagingApi, deleteEditRequestApi, getEditRequestByIdApi } = useEditRequest()
  const { getListObjectApi } = useObject()
  // const { editPurchaseRequestApi, getPurchaseRequestByIdApi } = usePurchaseRequest()

  const {handleModal, setTypeModal, setDataItem} = useContext<IContext>(EditRequestContext)
  
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)
  
  const [contextMenuClick, setContextMenuClick] = useState<any>({})
  // const [toolbarAction, setToolbarAction] = useState<any>({})
  const [searchTerm, setSearchTerm] = useState('')
  const [startDate, setStartDate] = useState(getFirstDayOfMonth())
  const [endDate, setEndDate] = useState(getLastDayOfMonth())
  const [vendor, setVendor] = useState('')
  const [status, setStatus] = useState<number | null>()
  const [optionVendor, setOptionVendor] = useState<any[]>([])
  const [dataIndex, setDataIndex] = useState<any[]>([])
  const [totalItem, setTotalItem] = useState<number>(0)

  const [listContextShow, setListContextShow] = useState<any>(undefined)
  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const optionApprovedStatus = getOption({ name: 'TRANG_THAI_DUYET' })

  const contextMenuOpen = (row: any) => {
    if (row.rowInfo.rowData.status === 2) {
      setListContextHide({list: ['APPROVAL'], type: 'HIDE'})
      setListContextShow({list: ['EDIT', 'VIEW', 'DELETE'], type: 'SHOW'})
    } else {
      setListContextHide({list: [], type: 'HIDE'})
      setListContextShow({list: ['EDIT', 'VIEW', 'APPROVAL', 'DELETE'], type: 'SHOW'})
    }
  }

  useEffect(() => {
    getListObjectApi('1')
      .unwrap()
      .then((rs:any) => setOptionVendor(rs))
      .catch(() => notificationError(t('getDataError')))
  }, [])

  const keyword = useDebounce(searchTerm, 500)
  useEffect(() => {
    dataToRender()
  }, [keyword, currentPage, status, checkInit, startDate, endDate, vendor])

  const dataToRender = () => {
    getEditRequestPagingApi({
      $skip: (currentPage - 1) * pageSize,
      $top: pageSize,
      $keyword: searchTerm,
      $vendorId: vendor,
      $status: status,
      $startDate: startDate,
      $endDate: endDate
    })
      .unwrap()
      .then((rs:any) => {
        setTimeout(() => {
          setDataIndex(rs.items)
        }, 100)
        setTotalItem(rs.total)
      })
      .catch(() => {
      })
  }

  useEffect(() => {
    if (!isObjEmpty(contextMenuClick)) {
      if (contextMenuClick.item.id === 'EDIT') {
        // open modal Edit
        if (setTypeModal) {
          setTypeModal('Edit')
        }
        getEditRequestByIdApi(contextMenuClick.rowInfo.rowData.id)
          .unwrap()
          .then((rs:any) => {
            setDataItem(rs)
            handleModal()
          })
          .catch(() => notificationError(t('getDataError')))
      } else if (contextMenuClick.item.id === 'VIEW' || contextMenuClick.item.id === 'DBCLICK') {
        if (setTypeModal) {
          setTypeModal('View')
        }
        getEditRequestByIdApi(contextMenuClick.rowInfo.rowData.id)
          .unwrap()
          .then((rs:any) => {
            setDataItem(rs)
            handleModal()
          })
          .catch(() => notificationError(t('getDataError')))
      } else if (contextMenuClick.item.id === 'DELETE') {
        MySwal.fire({
          title: t('Confirm'),
          text: t('confirmDeleteText'),
          // icon: 'warning',
          allowOutsideClick: false,
          showCancelButton: true,
          confirmButtonText: t('Delete'),
          cancelButtonText: t('Cancel'),
          customClass: {
            confirmButton: 'btn btn-primary',
            cancelButton: 'btn btn-danger ms-1'
          },
          buttonsStyling: false
        }).then(async (result) => {
          if (result.value) {
            if (contextMenuClick.rowInfo.rowData.status === 0) {
              deleteEditRequestApi(contextMenuClick.rowInfo.rowData.id).unwrap()
                .then((rs:any) => {
                  if (rs.errors.length === 0) {
                    notificationSuccess(t('deleteSuccess'))
                    setPageSize(pageSize - 1)
                  } else {
                    notificationError(t(rs.errors[0].errorMessage))
                  }
                  // handle result here
                })
                .catch(() => {})
            } else {
              notificationError('Không thể xóa đề nghị sửa/hủy đã xác nhận. Vui lòng kiểm tra lại!')
            }
          } else if (result.dismiss === MySwal.DismissReason.cancel) {
          }
        })
      } else if (contextMenuClick.item.id === 'APPROVAL') {
        if (contextMenuClick.rowInfo.rowData.status === 0) {
          MySwal.fire({
            title: t('sendApproval'),
            // icon: 'warning',
            allowOutsideClick: false,
            showCancelButton: true,
            confirmButtonText: t('send'),
            cancelButtonText: t('Cancel'),
            customClass: {
              confirmButton: 'btn btn-primary',
              cancelButton: 'btn btn-danger ms-1'
            },
            buttonsStyling: false
          }).then(async (result) => {
            if (result.value) {
              // getEditRequestByIdApi(contextMenuClick.rowInfo.rowData.id)
              //   .unwrap()
              //   .then((rs:any) => {
              //     const newrs = {...rs}
              //     newrs.status = 1
              //     editEditRequestApi(newrs)
              //       .unwrap()
              //       .then(() => notificationSuccess(t('sendApprovalSuccess')))
              //   })
              //   .catch(() => notificationError(t('getDataError')))
            } else if (result.dismiss === MySwal.DismissReason.cancel) {
            }
          })
        } else if (contextMenuClick.rowInfo.rowData.status === 1) {
          MySwal.fire({
            title: t('approval'),
            // icon: 'warning',
            allowOutsideClick: false,
            showCancelButton: true,
            confirmButtonText: t('Confirm'),
            cancelButtonText: t('Cancel'),
            customClass: {
              confirmButton: 'btn btn-primary',
              cancelButton: 'btn btn-danger ms-1'
            },
            buttonsStyling: false
          }).then(async (result) => {
            if (result.value) {
              // getEditRequestByIdApi(contextMenuClick.rowInfo.rowData.id)
              //   .unwrap()
              //   .then((rs:any) => {
              //     const newrs = {...rs}
              //     newrs.status = 2
              //     editEditRequestApi(newrs)
              //       .unwrap()
              //       .then(() => notificationSuccess(t('approvalSuccess')))
              //     if (contextMenuClick.rowInfo.rowData.type === 0) {
              //       getPurchaseRequestByIdApi(contextMenuClick.rowInfo.rowData.purchaseRequestId)
              //         .unwrap()
              //         .then((rs_1:any) => {
              //           const newrs_1 = {...rs_1}
              //           newrs_1.status = 0
              //           editPurchaseRequestApi(newrs)
              //             .unwrap()
              //             .then(() => notificationSuccess(t('approvalSuccess')))
              //         })
              //         .catch(() => notificationError(t('getDataError')))
              //     } else if (contextMenuClick.rowInfo.rowData.type === 1) {

              //     }
              //   })
              //   .catch(() => notificationError(t('getDataError')))
            } else if (result.dismiss === MySwal.DismissReason.cancel) {
            }
          })
        }
        
      }
    }
  }, [contextMenuClick])

  const handleAdd = () => {
    handleModal()
    if (setTypeModal) {
      setTypeModal('Add')
    }
  }

  return (
    <Fragment>
      <div className='table-toolbar'>
        <Card className='table-bar bar__action'>
          <CardBody>
            <div className='d-flex justify-content-between align-items-center w-100'>
              <div className='bar__action-left'>
                <BreadCrumbsNotLink breadCrumbActive={t('Edit request')}/>
              </div>
              <div className='bar__action-right d-flex'>
                <CanPer I={userAction.ADD} a={userSubject.EditRequest}>
                  <Button color='primary' onClick={handleAdd} className='me-1 d-flex'>
                    <Icon.Plus fontSize={14} className='me-50'/>
                    {t('Add')}
                  </Button>
                </CanPer>
                {/* <UncontrolledButtonDropdown>
                  <DropdownToggle outline color='primary' className='dropdown-no-icon d-flex' caret>
                    <Icon.MoreVertical fontSize={13}/>
                    Thao tác
                  </DropdownToggle>
                  <DropdownMenu>
                    <DropdownItem href='/' tag='a'>Option 1</DropdownItem>
                    <DropdownItem href='/' tag='a'>Option 2</DropdownItem>
                    <DropdownItem href='/' tag='a'>Option 3</DropdownItem>
                    <DropdownItem divider></DropdownItem>
                    <DropdownItem href='/' tag='a'>Separated Link</DropdownItem>
                  </DropdownMenu>
                </UncontrolledButtonDropdown> */}
              </div>

            </div>
          </CardBody>
        </Card>
        <Card className='table-bar bar__query'>
          <CardBody className='pe-0 ps-0'>
            <div className='d-flex justify-content-between align-items-center w-100'>
              <Row className='m-0 gx-1 d-flex flex-wrap justify-content-end align-items-center w-100'>
                <Col xs={12} sm={6} md={3} lg={2} className='pt-25 pb-25'>
                  <Input
                    type='text'
                    value={searchTerm}
                    id='search-permission'
                    className='w-100'
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder = {t('Search')}
                  />
                </Col>

                <Col xs={12} sm={6} md={3} lg={2} className='pt-25 pb-25'>
                  <Select
                    theme={selectThemeColors}
                    className='react-select'
                    classNamePrefix='select'
                    placeholder={t('selectVendor')}
                    options={optionVendor}
                    isClearable={true}
                    defaultValue={optionVendor.find(x => x.value === status)}
                    onChange={(e) => setVendor(e?.value)}
                    menuPosition='fixed'
                  />
                </Col>

                <Col xs={12} sm={6} md={3} lg={2} className='pt-25 pb-25'>
                  <Select
                    theme={selectThemeColors}
                    className='react-select'
                    classNamePrefix='select'
                    placeholder={t('selectStatus')}
                    options={optionApprovedStatus}
                    isClearable={true}
                    defaultValue={optionApprovedStatus.find(x => x.value === status)}
                    onChange={(e) => setStatus(e?.value)}
                    menuPosition='fixed'
                  />
                </Col>

                <Col xs={12} sm={6} md={3} lg={2} className='pt-25 pb-25'>
                  <DatePickerComponent
                    openOnFocus={true}
                    cssClass='sync-datepicker'
                    value={startDate}
                    id='start-picker'
                    className='form-control'
                    placeholder={t('pickStartDate')}
                    onChange={(date: any) => setStartDate(date.target.value)}
                    format='dd-MM-yyyy'
                  />
                </Col>

                <Col xs={12} sm={6} md={3} lg={2} className='pt-25 pb-25'>
                  <DatePickerComponent
                    openOnFocus={true}
                    cssClass='sync-datepicker'
                    value={endDate}
                    id='end-picker'
                    className='form-control'
                    placeholder={t('pickEndDate')}
                    onChange={(date: any) => setEndDate(date.target.value)}
                    format='dd-MM-yyyy'
                  />
                </Col>

              </Row>
            </div>
          </CardBody>
        </Card>
      </div>

      <GridTableTemplate
        resource='edit-request'
        idTable='edit-request'
        // rowHeight={40}
        dataTable={dataIndex}
        columns={headerColumns ?? []}
        showToolbar={false}
        allowFilter={false}
        allowSort={false}
        allowPaging={true}
        setCurrentPage={setCurrentPage}
        pageSize={pageSize}
        setPageSize={setPageSize}
        totalItem={totalItem}
        // setToolbarAction={setToolbarAction}
        // setCommandData={setCommandData}
        showContextMenu={true}
        contextMenuItems={canContextMenuItems}
        setContextMenuClick={setContextMenuClick}
        listContextShow={listContextShow}
        listContextHide={listContextHide}
        contextMenuOpen={contextMenuOpen}
      />
    </Fragment>
  )
})

export default Table