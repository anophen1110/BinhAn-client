import React, {Fragment, useEffect, useState, useContext} from 'react'
import {Button, Card, CardBody, Input, Row, Col, UncontrolledButtonDropdown, DropdownMenu, DropdownItem, DropdownToggle} from 'reactstrap'
import * as Icon from 'becoxy-icons'
import { headerColumns} from './columns'
import withReactContent from 'sweetalert2-react-content'
import Swal from 'sweetalert2'
import { useTranslation } from 'react-i18next'
import Select from 'react-select'
import {IContext, IDataTable, InboundShipmentContext} from './useContext'
import GridTableTemplate from "@components/grid-table-template"
import {isObjEmpty, selectThemeColors} from '@utils/Utils'
import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import {DatePickerComponent} from "@syncfusion/ej2-react-calendars"
import {CanPer} from '@utils/context/Can'
import {userAction, userSubject} from "@configs/acl/ability"
import { canContextMenuItems } from "./contextMenu"
const MySwal = withReactContent(Swal)

const data: IDataTable[] = [
  {
    documentNumber: 'YCN22031111',
    date: '12/01/2022',
    customsClearanceNo: 'HQ221129-00001',
    expectedDeliveryDate: '12/12/2022',
    actualDeliveryDate: '12/12/2022',
    externalDocumentNumber: '',
    status: 1
  },
  {
    documentNumber: 'YCN22031111',
    date: '12/01/2022',
    customsClearanceNo: 'HQ221129-00001',
    expectedDeliveryDate: '12/12/2022',
    actualDeliveryDate: '12/12/2022',
    externalDocumentNumber: '',
    status: 1
  },
  {
    documentNumber: 'YCN22031111',
    date: '12/01/2022',
    customsClearanceNo: 'HQ221129-00001',
    expectedDeliveryDate: '12/12/2022',
    actualDeliveryDate: '12/12/2022',
    externalDocumentNumber: '',
    status: 1
  }
]

const dataDetail = {

}
const Table = React.memo(() => {
  const { t } = useTranslation()
  const {handleModal, setTypeModal, setDataItem} = useContext<IContext>(InboundShipmentContext)

  
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)
  
  const [contextMenuClick, setContextMenuClick] = useState<any>({})
  // const [toolbarAction, setToolbarAction] = useState<any>({})
  const [searchTerm, setSearchTerm] = useState('')
  const [startDate, setStartDate] = useState(undefined)
  const [endDate, setEndDate] = useState(undefined)

  const [listContextShow, setListContextShow] = useState<any>(undefined)
  const [listContextHide, setListContextHide] = useState<any>(undefined)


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

  // const contextMenuItems : ContextMenuItemModel[] = [
  //   {id: 'EDIT', text: 'Edit', target: '.e-content', iconCss: 'e-edit e-icons'},
  //   {id: 'DeleteRecord', text: 'Delete', target: '.e-content', iconCss: 'e-delete e-icons'}
  // ]

  useEffect(() => {
    dataToRender()
  }, [searchTerm, currentPage])

  const dataToRender = () => {

  }

  useEffect(() => {
    if (!isObjEmpty(contextMenuClick)) {
      if (contextMenuClick.item.id === 'EDIT') {
        // open modal Edit
        if (setTypeModal) {
          setTypeModal('Edit')
        }
        setDataItem(contextMenuClick.rowInfo.rowData)
        handleModal()
      }

      if (contextMenuClick.item.id === 'DetailRecord') {
        setDataItem(dataDetail)
      }

      if (contextMenuClick.item.id === 'DELETE') {
        MySwal.fire({
          title: t('Confirm'),
          text: t('DBạn có muốn xoá bản ghi này không ?'),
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
            // call api delete
          } else if (result.dismiss === MySwal.DismissReason.cancel) {
          }
        })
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
                <BreadCrumbsNotLink breadCrumbActive={'Inbound shipment'}/>
              </div>
              <div className='bar__action-right d-flex'>
                <CanPer I={userAction.ADD} a={userSubject.InboundShipment}>
                  <Button color='primary' onClick={handleAdd} className='me-1 d-flex'>
                    <Icon.Plus fontSize={14} className='me-50'/>
                  Add
                  </Button>
                </CanPer>
                <UncontrolledButtonDropdown>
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
                    placeholder = {t('Search')}
                  />
                </Col>

                <Col xs={12} sm={6} md={3} lg={2} className='pt-25 pb-25'>
                  <Select
                    theme={selectThemeColors}
                    className='react-select'
                    classNamePrefix='select'
                    placeholder={t('SelectStatus')}
                    menuPosition='fixed'
                    isClearable={true}
                  />
                </Col>

                <Col xs={12} sm={6} md={3} lg={2} className='pt-25 pb-25'>
                  <DatePickerComponent
                    openOnFocus={true}
                    cssClass='sync-datepicker'
                    value={startDate}
                    id='start-picker'
                    className='form-control'
                    placeholder='Chọn ngày bắt đầu...'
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
                    placeholder='Chọn ngày kết thúc'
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
        resource='SalaryProfile'
        idTable='tableSalary'
        // rowHeight={40}
        dataTable={data}
        columns={headerColumns ?? []}
        showToolbar={false}
        allowFilter={false}
        allowSort={false}
        allowPaging={true}
        setCurrentPage={setCurrentPage}
        pageSize={pageSize}
        setPageSize={setPageSize}
        totalItem={data.length}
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