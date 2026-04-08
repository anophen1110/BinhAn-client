import ModalHeader from "@components/modal-header"
import { useForm } from "react-hook-form"
import { Button, Col, Form, Modal, ModalBody, Row, TabContent, TabPane } from "reactstrap"
import { yupResolver } from "@hookform/resolvers/yup"
import { useTranslation } from "react-i18next"
import * as yup from "yup"
import { Fragment, useContext, useEffect, useState } from "react"
import { SupplierReviewsContext } from "../useContext"
import { TextInput } from "@components/input"
import { configNumber, convertToLocalDate, formatDate, getCurrentOrganizationId, isObjEmpty, typeDecimal } from "@src/utility/Utils"
import { messageBoxError, notificationError, notificationSuccess } from '@components/notifications'
import { connectString, mapObjectError } from "@src/utility/context/map-object"
import DatePickerInput from "@components/datepicker"
import { TabComponent, TabItemDirective, TabItemsDirective } from '@syncfusion/ej2-react-navigations'
import { useSupplierReviews } from "../hooks"
import { loadOptionsVendor } from "@src/views/shared-modal/function/loadOption"
import TabAttachFile from "@src/views/shared-modal/component/tabAttachFile"
import { IFileResponse } from "@src/domain/models/IFileResponse"
import { userSubject } from "@src/configs/acl/ability"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { GridComponent } from "es-grid-template"
import { CellChangeArgs, IOnPastedProps, ToolbarItem } from "es-grid-template/lib/grid-component/type"
import { renderColumnsDetail } from "../columns"
import { columnsSelectTable_Code_Name } from "@src/utility/selectTable"
import SelectTableBox from "@components/select/select-table"
import { getDataTargetSetup, getOptionsVendor } from "@src/views/shared-modal/function/getData"
import NumericInputCustom from "@components/input/numeric-input"
import { getOption } from "@src/utility/stores/getOption"
import { sumValue } from "@src/utility/hooks/sumValue"

const ModalComponent = () => {
  const { t } = useTranslation()
  const {
    typeModal,
    openModalOrder,
    handleModalOrder,
    windowSize,
    dataRoot,
    setDataItem,
    dataDetail,
    setDataDetail,
    setDataRoot
  } = useContext(SupplierReviewsContext)
  const { addApi, editApi } = useSupplierReviews()
  const [optionVendor, setOptionVendor] = useState<any[]>([])
  const [optionTargetSetup, setOptionTargetSetup] = useState<any[]>([])

  const [listFile, setListFile] = useState<IFileResponse[]>([])
  const [deletes, setDeletes] = useState<any>([])
  const [activeTab, setActiveTab] = useState<number>(0)

  const optionStatus = getOption({ name: 'TRANG_THAI_DANH_GIA' })
  const optionEvaluationsType = getOption({ name: 'KY_DANH_GIA_NCC' }).filter(a => a?.status !== 0)
  const optionMounth = Array.from({ length: 12 }, (_, index) => ({ value: (index + 1).toString(), label: index + 1 }))
  const optionYears = Array.from({ length: 2050 - 2010 + 1 }, (_, index) => ({ value: (2010 + index).toString(), label: 2010 + index }))
  const optionCurent = [
    {
      value: '1',
      label: t("1")
    },
    {
      value: '2',
      label: t("2")
    },
    {
      value: '3',
      label: t("3")
    },
    {
      value: '4',
      label: t("4")
    }
  ]

  const headerColumns = renderColumnsDetail({
    optionTargetSetup
  })

  const toolbarBottomItems: ToolbarItem[] = [
    { key: 'ADD', title: 'Add item', label: 'Add item', position: 'Bottom', align: 'left' },
    { key: 'INSERT_AFTER', title: 'Insert item after', label: 'Insert item after', position: 'Bottom', align: 'left' },
    { key: 'INSERT_BEFORE', title: 'Insert item before', label: 'Insert item before', position: 'Bottom', align: 'left' },
    { key: 'DUPLICATE', title: 'Duplicate', label: 'Duplicate', position: 'Bottom', align: 'left' },
    { key: 'DELETE', title: 'Delete all item', label: 'Delete all item', position: 'Bottom', align: 'left' }
  ]

  const defaultValues: any = {
    id: "",
    name: "",
    organizationId: getCurrentOrganizationId(),
    evaluationsType: 1,
    status: 0,
    formula: "",
    description: '',
    month: `${(new Date).getMonth() + 1}`.toString(),
    year: `${(new Date).getFullYear()}`.toString(),
    quarterly: `${Math.floor((new Date).getMonth() / 3) + 1}`
  }

  const defaultValuesDetail: any = {
    code: '',
    name: '',
    totalPoint: 0,
    //totalPointMax: 0,
    //evalueteConnet: 0,
    description: '',
    dataEvaluete: []
  }
  const formSchema = yup.object().shape({
    objectId: yup
      .string()
      .required(connectString(t, ['requestEnter', 'Vendor'])),
    name: yup
      .string()
      .required(connectString(t, ['requestEnter', 'Evaluation content'])),
    month: yup
      .string()
      .nullable()
      .when('evaluationsType', {
        is: 1,
        then: yup.string().nullable()
          .required(connectString(t, ['requestEnter', 'Month']))
          .typeError(connectString(t, ['requestEnter', 'Month']))
      }),

    quarterly: yup
      .string()
      .nullable()
      .when('evaluationsType', {
        is: 2,
        then: yup.string()
          .required(connectString(t, ['requestEnter', 'T_Quarter']))
          .typeError(connectString(t, ['requestEnter', 'T_Quarter']))
      }),

    year: yup
      .string()
      .nullable()
      .when('evaluationsType', {
        is: (evaluationsType: any) => [1, 2, 3].includes(evaluationsType),
        then: yup.string()
          .required(connectString(t, ['requestEnter', 'Year']))
          .typeError(connectString(t, ['requestEnter', 'Year']))
      }),


    startDate: yup
      .date()
      .nullable()
      .when('evaluationsType', {
        is: 4,
        then: yup.date()
          .required(connectString(t, ['requestEnter', 'startDate']))
          .typeError(connectString(t, ['requestEnter', 'startDate']))
      }),

    endDate: yup
      .date()
      .nullable()
      .when('evaluationsType', {
        is: 4,
        then: yup.date().nullable()
          .required(connectString(t, ['requestEnter', 'endDate']))
          .typeError(connectString(t, ['requestEnter', 'endDate']))
      }),

    description: yup
      .string()
      .max(400, connectString(t, ["Description", "must less than 400 characters"]))
      .nullable()
      .typeError(`${t('This field cannot be empty')}`)
  })

  const {
    control,
    handleSubmit,
    clearErrors,
    setValue,
    setError,
    reset,
    watch,
    //watch,
    formState: { errors }
  } = useForm<any>({
    defaultValues,
    mode: "onChange",
    resolver: yupResolver(formSchema)
  })

  const commandClick = (val: any) => {
    if (val.id === 'DELETE') {
      if (val.rowData?.id) {
        setDeletes((x: any) => [...x, val.rowData.id])
        setDataDetail(dataDetail.filter((a: any) => a.rowId !== val.rowId))
      }
    }
    if (val.id === 'ADD') {
      handleModalOrder('modalDetail', openModalOrder.modalDetail)
      setDataItem(val.rowData)
    }
  }
  const handleFormOpened = () => {
    getOptionsVendor({ setOption: setOptionVendor })
    getDataTargetSetup({ setOption: setOptionTargetSetup })
    if (!isObjEmpty(dataRoot)) {
      Object.entries(dataRoot).forEach(
        ([name, value]: any) => {
          setValue(name, value)
        }
      )
    }
    setDataDetail(dataRoot?.detail?.map((a: any) => ({ ...a, rowId: a.id })))
    setListFile(dataRoot?.files?.map((a: any) => ({ ...a, rowId: a.id })) || [])
    setValue('endDate', !isNullOrUndefined(dataRoot.endDate) ? new Date(dataRoot.endDate) : undefined)
    setValue('startDate', !isNullOrUndefined(dataRoot.startDate) ? new Date(dataRoot.startDate) : undefined)
  }

  const handleFormClosed = () => {
    reset()
    clearErrors()
    setDataDetail([])
    setDataRoot({})
    setActiveTab(0)
  }

  useEffect(
    () => {
      const totalMark = sumValue(dataDetail, 'totalPoint', 0)
      setValue('totalMark', totalMark)
    }, [dataDetail]
  )

  const onCellChange = (props: CellChangeArgs<any>, handleCallback: any) => {
    const { rowData, option, indexRow, field } = props
    if (field === 'targetSetupId') {
      rowData.targetSetupCode = option?.code
      rowData.targetSetupName = option?.name
    }
    handleCallback(rowData, indexRow)
  }

  const onCellPaste = async (props: IOnPastedProps, handleCallback: any) => {
    const newdata: any[] = props.pasteData ?? []
    handleCallback(newdata)
  }

  const dataSourceChange = (val: any) => {
    setDataDetail(val)
  }
  
  const onSubmit = (data: any) => {
    if (data.evaluationsType === 1) {
      data.textField1 = connectString(t, ['Month', (data.month).toString(), 'Year', (data.year).toString()])
    } else if (data.evaluationsType === 2) {
      data.textField1 = connectString(t, ['T_Quarter', (data.quarterly).toString(), 'Year', (data.year).toString()])
    } else if (data.evaluationsType === 3) {
      data.textField1 = connectString(t, ['Year', (data.year).toString()])
    } else if (data.evaluationsType === 4) {
      data.textField1 = connectString(t, [formatDate(data.startDate) ?? '', ' - ', formatDate(data.endDate) ?? ''])
    }

    if (data.evaluationsType === 1) {
      data.quarterly = undefined
      data.startDate = undefined
      data.endDate = undefined
    } else if (data.evaluationsType === 2) {
      data.month = undefined
      data.startDate = undefined
      data.endDate = undefined
    } else if (data.evaluationsType === 3) {
      data.month = undefined
      data.quarterly = undefined
      data.startDate = undefined
      data.endDate = undefined
    } else if (data.evaluationsType === 4) {
      data.month = undefined
      data.quarterly = undefined
      data.year = undefined
    }

    const item = {
      ...data,
      files: listFile,
      detail: dataDetail,
      startDate: convertToLocalDate(data?.startDate),
      endDate: convertToLocalDate(data?.endDate),
      deletes
    }
    if ((dataDetail?.length ?? 0) === 0) {
      messageBoxError(t, connectString(t, ['Detail', 'blank']))
      return
    }
    for (let i: number = 0; i < (dataDetail ?? []).length; i++) {
      const rowIndex = (i + 1).toString()
      const row: any = (dataDetail ?? [])[i]
      if (row.targetSetupId === '' || isNullOrUndefined(row.targetSetupId)) {
        messageBoxError(t, connectString(t, ['Tab', 'Detail', 'Row', rowIndex, ': ', 'requestChoose', 'Evaluation criteria']))
        setActiveTab(0)
        return
      }
    }
    if (typeModal === 'Add') {

      addApi(item).unwrap().then((rs: any) => {
        if (rs.isValid === true) {
          handleFormClosed()
          handleModalOrder('modalAdd', openModalOrder.modalAdd)
          notificationSuccess(t('addSuccess'))
        } else {
          mapObjectError(rs, setError, t)
          notificationError(t('addFailed'))
        }
      })
        .catch(() => notificationError(t('addFailed')))
    } else {
      //const uniqueDeletes = listDelete.map((item: any) => item).filter((value: any, index: any, self: any) => self.indexOf(value) === index)
      editApi(item).unwrap().then((rs: any) => {
        if (rs.isValid === true) {
          handleFormClosed()
          handleModalOrder('modalAdd', openModalOrder.modalAdd)
          notificationSuccess(t('editSuccess'))
        } else {
          mapObjectError(rs, setError, t)
          notificationError(t('editFailed'))
        }
      })
        .catch(() => notificationError(t('editFailed')))
    }
  }

  const renderFooterButtons = () => {
    return (
      <Fragment>
        {typeModal !== 'View' &&
          <Button
          //disabled={checkInit}
            color="primary"
            className="update-btn update-todo-item me-1"
          >
            {t("Save")}
          </Button>
        }
        <Button color="secondary" onClick={() => handleModalOrder('modalAdd', openModalOrder.modalAdd)} outline>
          {t("Close")}
        </Button>
      </Fragment>
    )
  }

  return (
    <Modal
      isOpen={openModalOrder.modalAdd}
      toggle={() => handleModalOrder('modalAdd', openModalOrder.modalAdd)}
      className='modal-dialog-centered modal-xl'
      contentClassName='p-0'
      onOpened={handleFormOpened}
      onClosed={handleFormClosed}
      backdrop='static'
    >
      <Form
        id="form-general-info"
        className="todo-modal"
        onSubmit={handleSubmit(onSubmit)}
      >
        <ModalHeader typeModal={typeModal} handleModal={() => handleModalOrder('modalAdd', openModalOrder.modalAdd)} title='Supplier reviews' />
        <div
          // autoHide
          // autoHeight
          style={{ maxHeight: windowSize.innerHeight - 180, overflow: 'auto' }}
        // className='modal-Scrollbars'
        >
          <ModalBody>
            <section>
              <div className="box form-box__border mb-1">
                <h5 className="m-0 form-box__border--title">
                  {t("Thông tin chung")}
                </h5>
                <Row className="gy-1 mb-1">
                  <Col lg={12} md={12} xs={12}>
                    <SelectTableBox
                      control={control}
                      name='objectId'
                      label={t('Vendor')}
                      columns={columnsSelectTable_Code_Name}
                      required={true}
                      labelSize='label-medium'
                      errors={errors.objectId}
                      options={optionVendor}
                      showFooter
                      userSubject={userSubject.Vendor}
                      loadOptions={(a: any, b: any) => loadOptionsVendor(a, b)}
                      placeholder={t('')}
                      callback={(val: any) => {
                        setValue('objectName', val?.name)
                        setValue('objectCode', val?.code)
                      }}
                      disabled={typeModal === 'View'}
                      // isView={typeModal === 'View'}
                    />
                  </Col>
                  <Col lg={12} md={12} xs={12}>
                    <Row>
                      <Col lg={4} md={12} xs={12}>
                        <SelectTableBox
                          name="evaluationsType"
                          control={control}
                          options={optionEvaluationsType}
                          required={true}
                          label={t("Kỳ đánh giá")}
                          labelSize='label-medium'
                          errors={errors.evaluationsType}
                          disabled={typeModal === 'View'}
                        />
                      </Col>
                      {watch('evaluationsType') === 1 && <Col lg={4} md={12} xs={12}>
                        <SelectTableBox
                          name="month"
                          control={control}
                          options={optionMounth}
                          required={true}
                          label={t("Month")}
                          labelSize='label-medium'
                          errors={errors.month}
                          disabled={typeModal === 'View'}
                        />
                      </Col>}
                      {watch('evaluationsType') === 2 && <Col lg={4} md={12} xs={12}>
                        <SelectTableBox
                          name="quarterly"
                          control={control}
                          options={optionCurent}
                          required={true}
                          label={t("T_Quarter")}
                          labelSize='label-medium'
                          errors={errors.quarterly}
                          disabled={typeModal === 'View'}
                        />
                      </Col>}
                      {watch('evaluationsType') !== 4 && <Col lg={4} md={12} xs={12}>
                        <SelectTableBox
                          name="year"
                          control={control}
                          options={optionYears}
                          required={true}
                          label={t("Year")}
                          labelSize='label-medium'
                          errors={errors.year}
                          disabled={typeModal === 'View'}
                        />
                      </Col>}
                      {watch('evaluationsType') === 4 && <>
                        <Col lg={4} md={12} xs={12}>
                          <DatePickerInput
                            control={control}
                            name='startDate'
                            errors={errors.startDate}
                            label={t('startDate')}
                            required={true}
                            labelSize='label-small'
                            max={watch('endDate')}
                            disabled={typeModal === 'View'}
                          />
                        </Col>
                        <Col lg={4} md={12} xs={12}>
                          <DatePickerInput
                            control={control}
                            name='endDate'
                            errors={errors.endDate}
                            label={t('endDate')}
                            required={true}
                            labelSize='label-small'
                            min={watch('startDate')}
                            disabled={typeModal === 'View'}
                          />
                        </Col></>
                      }
                    </Row>
                  </Col>
                  <Col lg={8} md={8} xs={12}>
                    <TextInput
                      control={control}
                      name="name"
                      required={true}
                      label={t("Evaluation content")}
                      labelSize="label-medium"
                      errors={errors.name}
                      disabled={typeModal === 'View'}
                    />
                  </Col>

                  <Col lg={4} md={4} xs={12}>
                    <SelectTableBox
                      name="status"
                      control={control}
                      options={optionStatus}
                      required={true}
                      label={t("Status")}
                      labelSize='label-medium'
                      errors={errors.status}
                      disabled={typeModal === 'View'}
                    />
                  </Col>
                  <Col lg={8} md={8} xs={12}>
                    <TextInput
                      control={control}
                      name="description"
                      label={t("Description")}
                      labelSize="label-medium"
                      disabled={typeModal === 'View'}
                    />
                  </Col>
                  <Col lg={4} md={4} xs={12}>
                    <NumericInputCustom
                      name="totalMark"
                      control={control}
                      label={t("TotalMark")}
                      labelSize='label-medium'
                      disabled
                    />
                  </Col>
                </Row>
              </div>
            </section>
            <section>
              <TabComponent
                overflowMode='Popup'
                heightAdjustMode='Auto'
                className="mb-1"
                animation={{ next: { effect: 'None' }, previous: { effect: 'None' } }}
                selected={(e) => {
                  setActiveTab(e.selectedIndex)
                }}>
                <TabItemsDirective>
                  <TabItemDirective headerText={`${t('Detail')} (${dataDetail?.length ?? 0})`} />
                  <TabItemDirective headerText={`${t('attachmentFile')} (${listFile?.length})`} />
                </TabItemsDirective>
              </TabComponent>
              <div className="box form-box__border d-flex flex-column h-100">
                <TabContent activeTab={activeTab}>
                  <TabPane tabId={0}>
                    <div className='mt-1'>
                      <GridComponent
                        key={'dataCEE'}
                        dataSource={dataDetail}
                        summary={true}
                        showToolbar={false}
                        onDataChange={dataSourceChange}
                        defaultValue={defaultValuesDetail}
                        toolbarItems={toolbarBottomItems}
                        columns={headerColumns ?? []}
                        commandClick={commandClick}
                        onCellChange={onCellChange}
                        onCellPaste={{
                          onPasted: onCellPaste
                        }}
                        allowResizing
                        t={t}
                        format={{
                          decimalSeparator: configNumber.decimalSeparatorDisplay,
                          thousandSeparator: configNumber.thousandSeparatorDisplay,
                          decimalScale: typeDecimal('quantity')
                        }}
                        editAble={typeModal !== 'View'}
                        showEmptyText={false}
                      />
                    </div>
                  </TabPane>
                  <TabPane tabId={1}>
                    <div className='mb-1'>
                      <div className='box form-box__border mb-2' style={{ padding: '15px' }}>
                        <TabAttachFile
                          typeModal={typeModal.modal?.value}
                          listFile={listFile}
                          setListFile={setListFile}
                          editApi={editApi}
                          id=''
                          userSubject={userSubject.SupplierReviews}
                        />
                      </div>
                    </div>
                  </TabPane>
                </TabContent>
              </div>
            </section>
          </ModalBody>
          {/* </Scrollbars> */}
        </div>
        <div
          className="d-flex justify-content-end p-1"
          style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}
        >
          {renderFooterButtons()}
        </div>
      </Form>
    </Modal>
  )

}

export default ModalComponent