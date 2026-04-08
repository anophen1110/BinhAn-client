/* eslint-disable array-bracket-newline */
/* eslint-disable no-unused-vars */
// ** React Imports
import TextInputGroup from '@components/input/input-group'
import ModalHeader from '@components/modal-header'
import { yupResolver } from '@hookform/resolvers/yup'
import { userSubject } from '@src/configs/acl/ability'
import themeConfig from '@src/configs/themeConfig'
import { MODULECODE } from '@src/domain/constants'
import { IDefectReport } from '@src/domain/models/IDefectReport'
import { IDefectReportDetail } from '@src/domain/models/IDefectReportDetail'
import { IFileResponse } from '@src/domain/models/IFileResponse'
import { getCurrentOrganizationId, getSelectOrganization, isObjEmpty, mapObject } from '@src/utility/Utils'
import { useCodeSyntax } from '@src/views/system/codesyntax/hooks'
import { checkHasWorkflow } from '@src/views/workflow/utility/Utils'
import { TabComponent, TabItemDirective, TabItemsDirective } from "@syncfusion/ej2-react-navigations"
import { Settings } from 'becoxy-icons'
import moment from 'moment'
import { Fragment, useContext, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import {
  Button,
  Col,
  Form,
  Modal,
  ModalBody,
  Row, TabContent, TabPane
} from 'reactstrap'
import * as yup from "yup"
import { useDefectReport } from '../hook'
import { ErrorTicketContext, IContext } from '../useContext'
import SideComponent from './side-component'
import { useShippingMethod } from '@src/views/catalog/shipping-method/hooks'
import { useDeliveryMethod } from '@src/views/catalog/delivery-method/hooks'
import { connectString } from '@src/utility/context/map-object'
import { getOptionDepartment, getOptionEmployee, getOptionsObject, getOptionUnit, getSaleOrderSOCbx } from '@src/views/shared-modal/function/getData'
import { notificationError, notificationSuccess } from '@components/notifications'
import Scrollbars from 'react-custom-scrollbars-2'
import TabAttachFile from '@src/views/shared-modal/component/tabAttachFile'
import TableDetail from '../components/tab-detail'
import TabGeneral from '../components/tab-general'
import { ModalButtonSubmit } from '@src/utility/render-button'

// ** Modal Header
const ModalComponent = () => {
  const { t } = useTranslation()
  // ** Props
  const {
    openModal,
    handleModal,
    windowSize,
    dataItem,
    typeModal,
    setDataItem,
    setTypeModal
  } = useContext<IContext>(ErrorTicketContext)

  const defaultValues: IDefectReport = {
    isAuto: true,
    date: new Date(),
    status: 0,
    defectReportDetail: [],
    organizationId: getCurrentOrganizationId(),
    reference: [],
    isTransferProcess: false
  }

  const defaultValueDetail: IDefectReportDetail = {
    orderDate: new Date(),
    status: 0,
    productCodeInternal: '',
    productNameInternal: '',
    unitType: '',
    unitCode: '',
    unitName: '',
    quantity: 0,
    quantityExport: 0,
    quantityError: 0,
    lotNumber: '',
    dateArise: new Date(),
    addressArise: '',
    isReport: 1,
    issuedNumber: '',
    reason: '',
    preCause: '',
    orderCode: '',
    orderType: '1',
    itemFulfillmentCode: '',
    exportDate: new Date(),
    cause: '',
    handle: 1,
    description: '',
    note: '',
    cost: 0
  }
  const { getListShippingMethodApi } = useShippingMethod()
  const { getListDeliveryMethodApi } = useDeliveryMethod()
  const { getCodeSyntaxPagingApi } = useCodeSyntax()
  const hasWorkflow = checkHasWorkflow(userSubject.ErrorTicket)

  const {
    addDataApiDefectReport,
    updateDataApi,
    checkInit
  } = useDefectReport()

  const [listEmployee, setListEmployee] = useState<any>([])
  const [listShippingMethod, setListShippingMethod] = useState<any>([])
  const [listDeliveryMethod, setListDeliveryMethod] = useState<any>([])
  const [activeTab, setActiveTab] = useState<number>(0)
  const [optionCustomer, setOptionCustomer] = useState<any[]>([])
  const [dataDetail, setDataDetail] = useState<IDefectReportDetail[]>([{ ...defaultValueDetail }])
  const [listFile, setListFile] = useState<IFileResponse[]>([])
  const [optionOrder, setOptionOrder] = useState<any[]>([])
  const [optionUnit, setOptionUnit] = useState<any[]>([])
  const [listEmployeeGroup, setListEmployeeGroup] = useState<any>([])

  //#region validate
  const formSchema = yup.object().shape({
    code: yup.string()
      .required(connectString(t, ['Code', 'isRequired'])),
    customerId: yup.string()
      .required(connectString(t, ['Customer', 'isRequired']))
    // orderDate: yup.date()
    //   .required(connectString(t, ['orderDate', 'isRequired']))
  })

  const {
    control,
    handleSubmit,
    watch,
    clearErrors,
    setValue,
    setError,
    reset,
    getValues,
    formState: { errors }
  } = useForm<IDefectReport>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })

  const getCombobox = () => {
    if (listShippingMethod?.length === 0) {
      getListShippingMethodApi({ $status: 1 }).unwrap().then((rs: any) => {
        setListShippingMethod(rs)
      }).catch((ex) => {
        console.log(ex)
      })
    }
    if (listDeliveryMethod?.length === 0) {
      getListDeliveryMethodApi({ $status: 1 }).unwrap().then((rs: any) => {
        setListDeliveryMethod(rs)
      }).catch((ex) => {
        console.log(ex)
      })
    }
  }

  //#region openModal
  const handleModalOpened = async () => {
    if (!isObjEmpty(dataItem)) {
      Object.entries(dataItem).forEach(
        ([name, value]: any) => {
          setValue(name, value)
          if (typeModal !== 'Copy' || name !== 'code') {
            setValue(name, value)
            if (name === 'file') {
              setListFile(value ?? [])
            }
          }
        }
      )
      if (dataItem.defectReportDetail.length > 0) {
        setDataDetail(dataItem.defectReportDetail)
      }
    } else {
      getCodeAuto()
    }
    handleGetOption()
  }

  const handleGetOption = () => {
    // Lấy danh sách nhân viên
    getOptionEmployee(setListEmployee, setValue, typeModal, ['employeeId', 'employeeName', 'departmentCode', 'departmentName'])
    getCombobox()
    getSaleOrderSOCbx({ setOption: setOptionOrder })
    getOptionsObject({ setOption: setOptionCustomer, typeObject: 2 })
    getOptionUnit(setOptionUnit, t)
    getOptionDepartment(setListEmployeeGroup, getSelectOrganization()?.id)
  }

  const getCodeAuto = () => {
    getCodeSyntaxPagingApi({
      $syntaxCode: MODULECODE.PBHL,
      $status: 0
    }).unwrap()
      .then((rs: any) => {
        setValue("code", rs?.code)
      })
      .catch(() => { })
  }

  //#region closed
  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    clearErrors()
    reset()
    setDataItem({})
    setDataDetail([{ ...defaultValueDetail }])
    setListFile([])
    setOptionOrder([])
    setActiveTab(0)
  }

  //#region cancel
  // ** Function to reset fileds
  const handleCancel = () => {
    handleModal('modal')
    handleModalClosed()
  }

  //#region onSubmit
  const onSubmit = (data: IDefectReport, typeSubmit: boolean = false) => {
    const object = {
      ...mapObject(data),
      file: listFile,
      hasWorkflow,
      defectReportDetail: dataDetail.map((e: any, i: number) => ({
        ...e,
        displayOrder: (i + 1)
      }))
    }
    if (dataDetail.length === 0) {
      return notificationError(`Required to enter detailed information`)
    }

    if (typeModal === 'Add' || typeModal === 'Dupplicate') {
      addDataApiDefectReport(object).unwrap()
        .then(async (rs) => {
          if (rs.isValid === true) {
            handleModalClosed()
            if (typeSubmit) {
              handleModal('modal')
            } else {
              await getCodeAuto()
              await handleGetOption
              if (setTypeModal) {
                setTypeModal("Add")
              }
            }
            notificationSuccess(t('addSuccess'))
          } else {
            notificationError(t('addFailed'))
          }
        }).catch((ex) => console.log(ex))
    } else if (typeModal === 'Edit' || typeModal === 'UpdateHandle') {
      updateDataApi(object).unwrap()
        .then((rs) => {
          if (rs.isValid === true) {
            handleModalClosed()
            handleModal('modal')
            notificationSuccess(t('editSuccess'))
          } else {
            notificationError(t('editFailed'))
          }
        }).catch((ex) => console.log(ex))
    }
  }

  //#region thêm nhanh
  // const handleAddCustomer = (data: IFDataObject) => {
  //   data.value = data.id
  //   data.key = data.code
  //   setOptionCustomer([data, ...optionCustomer])
  //   // setValue("customerImage", data?.image)
  //   setValue("customerId", data?.id)
  //   setValue('customerCode', data?.code)
  //   setValue('customerName', data?.name)
  // }

  const handleSubmitData = (typeSubmit: boolean) => {
    return handleSubmit((data) => onSubmit(data, typeSubmit))
  }

  //#region footer buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        {typeModal === 'View' && <div className='align-items-center w-100'>
          <div className='d-flex align-items-center'>
            <p className='m-0'>
              <strong style={{ color: '#5e5873' }}>{t('Created Date')}:</strong> <span>{dataItem.createdDate ? moment(dataItem.createdDate).format(themeConfig.system.dateTimeFormatMoment) : ""}</span>
            </p>
            <p className='m-0'>
              <strong className='ms-2' style={{ color: '#5e5873' }}>{t('Created By')}:</strong> <span>{dataItem.createdByName}</span>
            </p>
          </div>
          {(!!dataItem.updatedDate && !!dataItem.updatedByName) &&
            <div className='d-flex align-items-center'>
              <p className='m-0'>
                <strong style={{ color: '#5e5873' }}>{t('Updated Date')}:</strong> <span>{dataItem.updatedDate ? moment(dataItem.updatedDate).format(themeConfig.system.dateTimeFormatMoment) : ""}</span>
              </p>
              <p className='m-0'>
                <strong className='ms-2' style={{ color: '#5e5873' }}>{t('Updated By')}:</strong> <span>{dataItem.updatedByName}</span>
              </p>
            </div>}
        </div>}
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  return (
    <Fragment>
      <Modal
        isOpen={openModal.modal}
        toggle={() => handleModal('modal')}
        className="modal-dialog-centered modal-fullscreen"
        contentClassName='p-0'
        onOpened={handleModalOpened}
        onClosed={handleModalClosed}
        backdrop={'static'}
        // name={`${userSubject.RequestPay}#${typeModal}`}
      >
        <Form
          id='form-modal-tenants'
          className='todo-modal'
        >
          <ModalHeader
            typeModal={typeModal}
            handleModal={() => handleModal('modal')}
            title='Danh sách phiếu báo lỗi'
            stateId={`${userSubject.ErrorTicket}_${typeModal}`}

          />
          <Scrollbars
            autoHide
            autoHeight
            autoHeightMax={windowSize.innerHeight - 120}
            autoHeightMin={windowSize.innerHeight - 120}
          >
            <ModalBody>
              {typeModal !== 'UpdateHandle' && typeModal !== 'View' &&
                <Row className="m-0 mb-1">
                  <Col lg={3} md={12} xs={12} className="p-0">
                    <div className="modal-body p-0 m-0 ms-0">
                      <TextInputGroup
                        name="salesOrder"
                        control={control}
                        isLabel={false}
                        label=""
                        iconGroup={<Settings fontSize={15} />}
                        placeholder={t('Chọn phiếu xuất')}
                        disabled
                        handleGroupClick={() => {
                          handleModal('modalSidebar')
                        }
                        }
                      />
                    </div>
                  </Col>
                </Row>
              }
              <Row className="m-0 gy-1">
                <TabGeneral
                  openModal={openModal}
                  control={control}
                  errors={errors}
                  clearErrors={clearErrors}
                  setValue={setValue}
                  watch={watch}
                  typeModal={typeModal}
                  optionCustomer={optionCustomer}
                  listEmployee={listEmployee}
                  setTypeSubModal={setTypeModal}
                  getCodeAuto={getCodeAuto}
                />
              </Row>
              <section>
                <TabComponent
                  overflowMode='Scrollable'
                  heightAdjustMode='Auto'
                  className="m-0"
                  animation={{ next: { effect: 'None' }, previous: { effect: 'None' } }}
                  selectedItem={activeTab}
                  selected={(e) => {
                    setActiveTab(e.selectedIndex)
                  }}>
                  <TabItemsDirective>
                    <TabItemDirective headerText={`${t("View")} (${dataDetail?.length})`} />
                    <TabItemDirective headerText={`${t("Attached")} (${listFile?.length})`} />
                  </TabItemsDirective>
                </TabComponent>
                <TabContent activeTab={activeTab}>
                  <TabPane tabId={0}>
                    <TableDetail
                      control={control}
                      errors={errors}
                      getValues={getValues}
                      setValue={setValue}
                      watch={watch}
                      openModal={openModal}
                      defaultValue={defaultValueDetail}
                      data={dataDetail}
                      setData={setDataDetail}
                      setTypeSubModal={setTypeModal}
                      typeModal={typeModal}
                      windowSize={windowSize}
                      dataItem={dataItem}
                      optionOrder={optionOrder}
                      optionUnit={optionUnit}
                      listEmployeeGroup={listEmployeeGroup}
                    />
                  </TabPane>
                  <TabPane tabId={1}>
                    <TabAttachFile
                      userSubject={userSubject.ErrorTicket}
                      typeModal={typeModal}
                      listFile={listFile}
                      setListFile={setListFile}
                      editApi={updateDataApi}
                      id={dataItem}
                    />
                  </TabPane>
                </TabContent>
              </section>
            </ModalBody>
          </Scrollbars>
          {/* <div
            className='d-flex justify-content-end p-1'
            style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
          >
            {typeModal === "View" ? <>
              <ModalFooterView
                createdDate={dataItem?.createdDate}
                updatedDate={dataItem?.updatedDate}
                createdByName={dataItem?.createdByName}
                updatedByName={dataItem?.updatedByName}
                handleModal={handleCancel}
                buttonEdit={true}
                handleModalEdit={() => { setTypeModal("Edit") }}
              />
            </> : <>
            
              {typeModal !== 'View' && <>
                <Button color='primary' className='add-todo-item me-1 ' disabled={!checkInit}
                  onClick={handleSubmitData(false)} >{t('Save and Add')} </Button>
                <Button color='primary' className='add-todo-item me-1' disabled={!checkInit}
                  onClick={handleSubmitData(true)}> {t('Save and Close')} </Button>
              </>}
              <Button color='secondary' outline
                onClick={handleCancel}>  {t('Close')} </Button>
            </>}
          </div> */}
          {typeModal === 'View' && <div
            className='d-flex justify-content-end p-1'
            style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
          >
            {renderFooterButtons()}
          </div>
          }
          {typeModal !== 'View' &&
            <ModalButtonSubmit
              handleSubmit={handleSubmit}
              onSubmit={onSubmit}
              checkInit={checkInit}
              handClose={() => handleModal('modal')}
              isView={typeModal === 'Edit' || typeModal === 'UpdateHandle'}
              setValue={setValue}
            />
          }
        </Form>
      </Modal>
      {openModal.modalSidebar === true &&
        <SideComponent
          openModalEmployee={openModal.modalSidebar}
          windowSize={windowSize}
          watch={watch}
          getValues={getValues}
          setValue={setValue}
          handleModal={handleModal}
          dataItem={dataItem}
          dataDetail={dataDetail}
          setDataDetail={setDataDetail}
          control={control}
          optionCustomer={optionCustomer}
          optionOrder={optionOrder}
        />
      }
      {/* <ModalAddCustomerComponent
        handleAdd={handleAddCustomer}
        handleModal={handleModal}
        typeModal={typeModal}
        windowSize={windowSize}
      /> */}
    </Fragment>
  )
}

export default ModalComponent