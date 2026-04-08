import GridTableTemplate from "@components/grid-table-template"
import {selectThemeColors} from '@src/utility/Utils'
import React, {Fragment, useContext, useEffect, useState} from 'react'
import {useTranslation} from 'react-i18next'
import Select from 'react-select'
import {
  Button,
  Card,
  CardBody,
  Col, DropdownItem,
  DropdownMenu,
  DropdownToggle,
  Input,
  Row,
  UncontrolledButtonDropdown
} from 'reactstrap'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import {headerColumns} from './columns'
import {PaymentLCContext, IContext} from './useContext'
import BreadCrumbsNotLink from '@components/breadcrumbs-not-link'
import * as Icon from 'becoxy-icons'
import { notificationError, notificationSuccess } from '@components/notifications'
import { usePaymentLC } from "./hooks"
import { useDebounce } from "@src/utility/hooks/useDebounce"
import { getOption } from "@src/utility/stores/getOption"
import {CanPer} from '@utils/context/Can'
import {userAction, userSubject} from "@configs/acl/ability"
import { canContextMenuItems } from "./contextMenu"


// import classnames from 'classnames'
// ** Table Columns


const MySwal = withReactContent(Swal)


const Table = () => {
  const {t} = useTranslation()
  const {getPaymentLCPagingApi, deletePaymentLCApi, checkInit} = usePaymentLC()
  const {handleModal, setDataItem, setTypeModal} = useContext<IContext>(PaymentLCContext)
  // ** States
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)
  const [dataIndex, setDataIndex] = useState<any[]>([])
  const [status, setStatus] = useState<number | null>(null)
  const [totalItem, setTotalItem] = useState<number>(0)

  const [contextMenuClick, setContextMenuClick] = useState<any>({})
  const [listContextShow, setListContextShow] = useState<any>(undefined)
  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const optionStatusActive = getOption({name: 'TRANG_THAI_SU_DUNG'})

  const contextMenuOpen = (args: any): void => {
    if (args.rowInfo.rowData !== undefined) {
      switch (args.rowInfo.rowData.isActive) {
      case 0:
        setListContextShow({list: ['APPROVAL'], type: 'SHOW'})
        setListContextHide({list: ['CANCEL'], type: 'HIDE'})
        break
      case 1:
        setListContextShow({list: ['CANCEL'], type: 'SHOW'})
        setListContextHide({list: ['APPROVAL'], type: 'HIDE'})
        break
      case 2:
        setListContextShow({list: ['APPROVAL'], type: 'SHOW'})
        setListContextHide({list: ['CANCEL'], type: 'HIDE'})
        break
      }
    }
  }

  // ** Effect

  const keyword = useDebounce(searchTerm, 500)
  useEffect(() => {
    dataToRender()
  }, [keyword, currentPage, checkInit, status])

  const dataToRender = () => {
    getPaymentLCPagingApi({
      $skip: (currentPage - 1) * pageSize,
      $top: pageSize,
      $keyword: searchTerm,
      $status: status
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
    if (contextMenuClick.item.id === 'EDIT') {
      setDataItem(contextMenuClick.rowInfo.rowData)
      if (setTypeModal) {
        setTypeModal('Edit')
      }
      handleModal()
    } else if (contextMenuClick.item.id === 'VIEW' || contextMenuClick.item.id === 'DBCLICK') {
      setDataItem(contextMenuClick.rowInfo.rowData)
      if (setTypeModal) {
        setTypeModal('View')
      }
      handleModal()
    } else if (contextMenuClick.item.id === 'DELETE') {
      MySwal.fire({
        title: t('Confirm'),
        text: t('confirmDeleteText'),
        icon: 'warning',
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
          const item:any = dataIndex.find((x:any) => x.code === contextMenuClick.rowInfo.rowData.code)
          if (item) {
            deletePaymentLCApi(item.id).unwrap()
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
          }
        } else if (result.dismiss === MySwal.DismissReason.cancel) {
        }
      })
    }
  }, [contextMenuClick])

  const handleAdd = () => {
    handleModal()
    if (setTypeModal) {
      setTypeModal('Add')
    }
  }


  //view
  return (
    <Fragment>
      <div className='table-toolbar'>
        <Card className='table-bar bar__action'>
          <CardBody>
            <div className='d-flex justify-content-between align-items-center w-100'>
              <div className='bar__action-left'>
                <BreadCrumbsNotLink breadCrumbActive={'Payment LC'} breadCrumbParent={[{title: t('Catalog'), link: '/catalog'}]}/>
              </div>
              <div className='bar__action-right d-flex'>
                <CanPer I={userAction.ADD} a={userSubject.PaymentLC}>
                  <Button color='primary' onClick={handleAdd} className='me-1 d-flex'>
                    <Icon.Plus fontSize={14} className='me-50'/>
                    {t('Add')}
                  </Button>
                </CanPer>
                <UncontrolledButtonDropdown>
                  <DropdownToggle outline color='primary' className='dropdown-no-icon d-flex' caret>
                    <Icon.MoreVertical fontSize={13}/>
                    {t('Act')}
                  </DropdownToggle>
                  <DropdownMenu>
                    <DropdownItem href='/' tag='a'>Option 1</DropdownItem>
                    <DropdownItem href='/' tag='a'>Option 2</DropdownItem>
                    <DropdownItem href='/' tag='a'>Option 3</DropdownItem>
                    <DropdownItem divider></DropdownItem>
                    <DropdownItem href='/' tag='a'>Separated Link</DropdownItem>
                  </DropdownMenu>
                </UncontrolledButtonDropdown>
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
                    placeholder={t('Search')}
                  />
                </Col>

                <Col xs={12} sm={6} md={3} lg={2} className='pt-25 pb-25'>
                  <Select
                    theme={selectThemeColors}
                    className='react-select'
                    classNamePrefix='select'
                    placeholder={t('selectStatus')}
                    options={optionStatusActive}
                    defaultValue={optionStatusActive.find(x => x.value === status)}
                    onChange={(e) => setStatus(e?.value ?? null)}
                    menuPosition='fixed'
                    isClearable={true}
                  />
                </Col>
              </Row>
            </div>
          </CardBody>
        </Card>
      </div>

      <GridTableTemplate
        resource='SalaryProfile'
        idTable='tableSalary'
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
        showContextMenu={true}
        contextMenuItems={canContextMenuItems}
        setContextMenuClick={setContextMenuClick}
        listContextShow={listContextShow}
        listContextHide={listContextHide}
        contextMenuOpen={contextMenuOpen}
      />
    </Fragment>
  )
}

export default Table