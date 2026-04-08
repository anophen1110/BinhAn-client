import Avatar from '@components/avatar'
import DateTimePickerInput from '@components/datetimepicker'
import GridTableTemplate from '@components/grid-table-template'
import ModalHeader from '@components/modal-header'
import SelectTableBox from '@components/select/select-table'
import Sidebar from '@components/sidebar'
import { defaultColumnsCustomer } from '@src/utility/columns-listbox'
import { Fragment, useState } from 'react'
import Scrollbars from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { Button, Col, ModalBody, Row } from 'reactstrap'
import { sidebarColumns } from '../columns'
import { loadOptionsObject } from '@src/views/shared-modal/function/loadOption'

interface IProps {
  openModalEmployee: any
  windowSize: any
  handleModal: any
  watch: any
  getValues: any
  setValue: any
  dataDetail: any
  setDataDetail: any
  dataItem: any
  optionCustomer: any
  control: any
  optionOrder: any[]
}

const SideComponent = (props: IProps) => {
  const { t } = useTranslation()
  const {
    openModalEmployee,
    windowSize,
    handleModal,
    optionCustomer,
    control,
    optionOrder
    // watch
    // getValues,
    // setValue,
    // dataDetail,
    // setDataDetail
  } = props

  // const { organizationId } = useOrganization()

  // const [data, setData] = useState([])
  // const [searchTerm, setSearchTerm] = useState('')
  const [rowsPerPage, setRowsPerPage] = useState(20)
  // const [currentPage, setCurrentPage] = useState(1)
  // const [totalItem, setTotalItem] = useState(0)
  const [queryFilter, setQueryFilter] = useState([])
  const [queryOrder, setQueryOrder] = useState('')
  // const [dataSelected, setDataSelected] = useState<IEmployee[]>([])

  // useEffect(() => {
  //   if (openModalEmployee === true) {
  //     renderDataEmployee()
  //   }
  // }, [watch('startDate'), watch('details'), openModalEmployee, searchTerm, rowsPerPage, currentPage, queryFilter, queryOrder])

  // const renderDataEmployee = () => {
  //   const listDate = ['']
  //   const listKeyOr = ['']
  //   const dictionaryOr: any = {}
  //   const dictionaryAnd: any = {
  //     isLocked: [
  //       { key: "organizationId", ope: "==", predicate: ";", value: organizationId }
  //       // { key: "status", ope: "!=", predicate: ";", value: 7 }
  //     ]
  //   }
  //   queryFilter.filter((x: any) => listKeyOr.includes(x.key)).forEach((item: any) => {
  //     if (dictionaryOr[item.key]) {
  //       dictionaryOr[item.key].push({ ...item })
  //     } else {
  //       dictionaryOr[item.key] = [{ ...item }]
  //     }
  //   })
  //   queryFilter.filter((x: any) => !listKeyOr.includes(x.key)).forEach((item: any) => {
  //     if (dictionaryAnd[item.key]) {
  //       dictionaryAnd[item.key].push({ ...item })
  //     } else {
  //       dictionaryAnd[item.key] = [{ ...item }]
  //     }
  //   })

  //   const filter = `${expressionAnd(dictionaryAnd, dictionaryOr, listDate)}${expressionOr(dictionaryOr)}`
  //   const listEmployeeCode = getValues('details')?.length > 0 ? `$${getValues('details').map((x: any) => `code!=${x.employeeCode}`).join(';')};and` : ''
  //   const rs = `${filter}${listEmployeeCode}`
  //   postEmployeePagingApi({
  //     Keyword: searchTerm,
  //     Filter: rs,
  //     Date: watch('startDate') ? watch('startDate') : undefined,
  //     Order: queryOrder === '' ? 'code;asc' : queryOrder,
  //     PageNumber: currentPage,
  //     PageSize: rowsPerPage
  //   }).unwrap()
  //     .then(async (rs) => {
  //       setTimeout(() => {
  //         setData(rs.items.map((x: any) => ({
  //           ...x,
  //           employeeId: x.id,
  //           employeeCode: x.code,
  //           employeeName: x.name
  //         })))
  //         setTotalItem(rs.totalCount)
  //       }, 100)
  //     })
  //     .catch(() => notificationError(t("getDataError")))
  // }

  const handleEmployees = async () => {
    // if (dataSelected.length === 0) {
    //   return notificationError(`${t("YHNSTO")}!`)
    // }
    // const dataEmployee: any[] = await dataSelected.map((x: IEmployee) => ({
    //   organizationId: x.organizationId,
    //   organizationName: x.organizationName,
    //   employeeId: x.id,
    //   employeeCode: x.code,
    //   employeeName: x.name,
    //   departmentId: x.departmentId,
    //   departmentName: x.departmentName,
    //   positionId: x.positionId,
    //   positionName: x.positionName,
    //   dayOff: undefined,
    //   note: '',
    //   startDate: watch('type') === '1' ? '' : undefined,
    //   endDate: watch('type') === '1' ? '' : undefined,
    //   salary: watch('type') === '1' ? '' : undefined
    // }))

    // const updatedDataDetail = [...(dataDetail || []), ...dataEmployee]
    // setDataDetail(updatedDataDetail)
    // await setValue('details', updatedDataDetail)
    // setCurrentPage(1)
    handleSidebar()
    // setDataSelected([])
  }

  const handleSidebar = () => {
    handleModal()
    // setDataSelected([])
  }

  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button 
          color="primary" 
          className="me-1" onClick={handleEmployees}>
          {t('Confirm')}
        </Button>
        <Button color="secondary" outline className="me-1" onClick={() => handleModal('modalSidebar')}>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  // const selectedTemplate = () => {
  //   return (
  //     <div className='bar__action-right d-flex'>
  //       <div >
  //         <span className="text-nowrap m-60 mx-1">
  //           {/* {t('selected')} {dataSelected.length} */}
  //         </span>
  //       </div>
  //     </div>
  //   )
  // }

  // const rowSelected = (args: IRowSelected) => {
  //   setDataSelected(args.selected)
  //   forceUpdate()
  // }
  
  // const [, updateState] = useState<any>()
  // const forceUpdate = useCallback(() => updateState({}), [])

  return (
    <Sidebar
      open={openModalEmployee}
      toggleSidebar={() => handleModal('modalSidebar')}
      width={1000}
    >
      <ModalHeader
        typeModal={'Add'}
        handleModal={() => handleModal('modalSidebar')}
        title='Phiếu xuất kho' />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMin={windowSize.innerHeight - 120}
        className='customizer-content'
      >
        <ModalBody>
          <Row className="gy-1 mb-1">
            <Col lg={6} md={12} xs={12}>
              <SelectTableBox
                options={optionCustomer}
                columns={defaultColumnsCustomer}
                control={control}
                name="customerId"
                required={true}
                placeholder={t("Select")}
                // handleAddNew={() => setTypeSubModal('AddCustomer')}
                loadOptions={(a: any, b: any) => loadOptionsObject(a, b, 2)}
                // confirmHandle={handleComfirm}
                label={'customer'}
                labelComponent={(props: any) => {
                  return (
                    <div className="d-flex align-items-center">
                      <Avatar img={props.image} initials content={props.name ?? ''} contentStyles={{ height: 23, width: 23 }} imgHeight='23' imgWidth='23' />
                      <span className='ms-50'>{props.key} - {props.name}</span>
                    </div>)
                }}
                // callback={(e: any) => {
                //   changeCustomer(e)
                //   if (watch("reference").length > 0) {
                //     setDataProduct([])
                //     setValue("reference", [])
                //   }
                // }}
                labelSize="label-small"
              />
            </Col>
            <Col lg={6} md={12} xs={12}>
              <DateTimePickerInput //Ngày đặt hàng
                control={control}
                name="orderDate"
                required={true}
                label={t("orderDate")}
                labelSize="label-small"
              />
            </Col>
            <Col lg={6} md={12} xs={12}>
              <SelectTableBox // Số đơn hàng
                options={optionOrder}
                control={control}
                name="orderCode"
                label={t("OrderNumber")}
                labelSize='flex-grow-1 form-row-inline label-small me-25'
                isMulti
              />
            </Col>
            <Col lg={6} md={12} xs={12}>
              <SelectTableBox //Phiếu xuất kho
                options={[]}
                control={control}
                name="exportWarehousecode"
                label={t("ExportWarehouse")}
                labelSize='flex-grow-1 form-row-inline label-small me-25'
                isMulti
              />
            </Col>
          </Row>
          <GridTableTemplate
            resource="MissionObjectEmployee"
            idTable="MissionObjectEmployee"
            height={windowSize.innerHeight - 365}
            dataTable={[]}
            columns={sidebarColumns}
            allowFilter={true}
            allowSort={true}
            allowPaging={true}
            allowResizing={true}
            showPagination={true}
            showToolbar={true}
            showColumnChooser={false}
            // setCurrentPage={setCurrentPage}
            pageSize={rowsPerPage}
            setPageSize={setRowsPerPage}
            // totalItem={totalItem}
            // searchTerm={searchTerm}
            // setSearchTerm={setSearchTerm}
            queryOrder={queryOrder}
            setQueryOrder={setQueryOrder}
            setQueryFilter={setQueryFilter}
            queryFilter={queryFilter}
            // rowSelected={rowSelected}
            // typeSelect='Multiple'
            // dataSelected={dataSelected}
            selectionSettings={{ persistSelection: true }}
          />
        </ModalBody>
      </Scrollbars>
      <div
        className="d-flex justify-content-end p-1 align-align-items-center"
        style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}
      >
        {renderFooterButtons()}
      </div>
    </Sidebar>
  )
}

export default SideComponent