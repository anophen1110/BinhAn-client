/* eslint-disable no-unused-vars */
/* eslint-disable indent */
import React, { Fragment, useState, useRef, useEffect } from 'react'
import TabValidateImportExcel from './tab-validate'
import TabSelectFileImportExcel from './tab-select-file'
import TabMergeImportExcel from './tab-merge'
import TabHandleErrorImportExcel from './tab-handle-error'
import Wizard from '../wizard'
import { Button, Form, Modal, ModalBody } from 'reactstrap'
import ModalHeader from '../modal-header'
import Scrollbars from 'react-custom-scrollbars-2'
import { useForm } from 'react-hook-form'
import * as yup from "yup"
import { yupResolver } from '@hookform/resolvers/yup'
import { getColumnsSheetExcel, mapDataImportExcel, connectString } from '../modal-import-excel/utils'
import { importApiCall, importApiCallCheckInvalidData } from '../request'
import { notificationError } from '../notifications'

import { IFPropsDetail, IFDataExcel, IFDataMapExcel } from '../type'

const ImportExcelComponent = (props: IFPropsDetail) => {
  const {
    stateid,
    modelExcel,
    isOpen,
    isOpenHandle,
    isBreakValidData,
    isBreakSaveErrorRow,
    windowSize,
    getExcelTemplate,
    funcCheckValid,
    dataPostServer,
    formatNumber,
    isBreakAutoImport,
    breakAutoImportHandle,
    pageSizeDefault,
    nameExportTemplate,
    isDebug
  } = props

  const t = (d: string) => {
    return d
  }
  const ref = useRef(null)

  const formSchema = yup.object().shape({
    step: yup.number(),
    sheetId: yup
      .string()
      .when('step', {
        is: 1,
        then: yup.string().required(`${t('Sheet name')} ${t('is required')}`)
      }),
    headerRow: yup
      .number()
      .when('step', {
        is: 1,
        then: yup.number().required(`${t('Header row')} ${t('is required')}`)
      })
  })

  const {
    handleSubmit,
    getValues,
    setValue,
    watch,
    setError,
    control,
    formState: { errors }
  } = useForm<IFDataExcel>({
    defaultValues: modelExcel,
    mode: 'onChange',
    resolver: yupResolver(formSchema)
  })
  //Danh sách header trong file excel
  const [optionField, setOptionField] = useState<any[]>([])
  //Danh sách merge header đang chọn
  const [dataMerge, setDataMerge] = useState([])
  //Danh sách dữ liệu sau khi validate
  const [dataValidate, setDataValidate] = useState<any[]>([])
  //Danh sách dữ liệu hợp lệ
  const [dataValid, setDataValid] = useState<any[]>([])
  //Danh sách dữ liệu không hợp lệ
  const [dataInvalid, setDataInvalid] = useState<any[]>([])
  //Bước hiện tại
  const [stepper, setStepper] = useState<any>(null)
  //Danh sách lỗi
  const [dataError, setDataError] = useState<any[]>([])
  //Danh sách cột cấu hình cho hiển thị bảng tab valid
  const [headerValidateExcelColumns, setheaderValidateExcelColumns] = useState<any[]>([])
  //Danh sách cột trong bảng lỗi
  const [headerHandleErrorExcelColumns, setHeaderHandleErrorExcelColumns] = useState<any[]>([])
  //Danh sách cột trong bảng lỗi
  const [pageOptions, setPageOptions] = useState<any[]>([])
  //Danh sách cột trong bảng lỗi
  const [dataPageSizeDefault, setPageSizeDefault] = useState<number>(pageSizeDefault ?? 10)
  //Validate ở font-end "chỉ validate với những trường được lấy dữ liệu từ master"
  const handleValidate = async (item: any, ele: IFDataMapExcel, value: string) => {
    //Callback to 
  }

  //Đưa log hiển thị khi có cho phép chạy kiểm thử
  const viewLog = (data1: any, data2?: any | undefined | "") => {
    if (isDebug === true) {
      const _ = new Date()
      console.log(`${_.getFullYear()}/${_.getMonth() + 1}/${_.getDay()} ${_.getHours()}:${_.getMinutes()}:${_.getMilliseconds()}`, data1, data2)
    }
  }

  //Function init data
  useEffect(() => {

  }, [control, isBreakValidData])

  //Function using for import
  const handleModalImport = () => {
    isOpenHandle(false)
  }
  //Function using for handle import open
  const handleFormOpened = () => {

  }
  //Function using for handle import close
  const handleModalClosed = () => {
    isOpenHandle(false)
  }
  //Function using for back step
  const handleBackStep = () => {
    viewLog('BackStep')
    if (getValues?.('step') === 2) {
      setValue?.('step', 1)
      stepper.previous()
    } else if (getValues?.('step') === 3) {
      setValue?.('step', 2)
      stepper.previous()
    }
  }

  //Function using for submit data to api
  const onSubmit = (data: IFDataExcel) => {
    viewLog(`onSubmit:`, getValues('step'))
    switch (getValues('step')) {
      //From upload data draw to data map columns
      case 1:
        getColumnsSheetExcel(data.file, data.headerRow ?? 0, data.sheetId ?? "", handleSetColumns)
        break
      //From map column to validate
      case 2:
        setDataValidate([])
        setDataInvalid([])
        setDataValid([])
        const _data = modelExcel.dataMap.map((item: IFDataMapExcel) => {
          return {
            field: item.field,
            headerText: item.header,
            haveToolTip: true,
            visible: true,
            editType: item.dataType,
            width: item.width ?? 100,
            minwidth: item.minWidth ?? 100,
            maxwidth: item.maxWidth ?? 100,
            textAlign: item.textAlign ?? 'left'
          }
        }) ?? []
        viewLog(`onSubmit:`, _data)
        setheaderValidateExcelColumns(_data)
        viewLog(`onSubmit -> setheaderValidateExcelColumns:`, _data)
        //Map dữ liệu từ file excel với danh sách header đã chọn
        mapDataImportExcel(dataMerge, getValues('headerRow') ?? 0, data.dataMap, handleValidate)
          .then((arr) => {
            viewLog(`onSubmit -> setheaderValidateExcelColumns -> mapDataImportExcel:`, arr)
            if (funcCheckValid && typeof (funcCheckValid) === 'function') {
              arr = funcCheckValid(arr)
              viewLog(`onSubmit -> setheaderValidateExcelColumns -> mapDataImportExcel -> funcCheckValid:`, arr)
            }
            if (isBreakValidData) {
              viewLog(`onSubmit -> setheaderValidateExcelColumns -> mapDataImportExcel -> isBreakValidData:`, arr)
              setDataValidate(arr)
              viewLog(`onSubmit -> setheaderValidateExcelColumns -> mapDataImportExcel -> isBreakValidData -> setDataInvalid:`, arr)
              setDataInvalid(arr.filter((x: any) => x.errors?.length > 0))
              viewLog(`onSubmit -> setheaderValidateExcelColumns -> mapDataImportExcel -> isBreakValidData -> setDataValid before:`, arr)
              setDataValid(arr.filter((x: any) => x.error || x.errors?.length === 0))
              viewLog(`onSubmit -> setheaderValidateExcelColumns -> mapDataImportExcel -> isBreakValidData -> setDataValid after:`, arr)
              stepper.next()
              setValue('step', 3)
              viewLog(`onSubmit -> next step`, 3)
            } else {
              //Gọi api để validate dữ liệu trên back-end
              viewLog(`onSubmit -> setheaderValidateExcelColumns -> mapDataImportExcel -> importApiCallCheckInvalidData before:`, arr)
              importApiCallCheckInvalidData({ list: arr })
                .then((rs) => {
                  viewLog(`onSubmit -> setheaderValidateExcelColumns -> mapDataImportExcel -> importApiCallCheckInvalidData after:`, rs)
                  const list: any[] = rs.map((item: any) => ({ ...item, errors: item.errors.map((x: string[]) => (connectString(t, x))) }))
                  setDataValidate(list)
                  setDataInvalid(list.filter((x: any) => x.errors?.length > 0))
                  setDataValid(list.filter((x: any) => x.error || x.errors?.length === 0))
                  setValue('step', 3)
                }).catch(() => notificationError(t('GetFail')))
            }
          })
        break
      //From validate to submit server api
      case 3:
        if (isBreakAutoImport) {
          viewLog(`onSubmit -> setheaderValidateExcelColumns -> isBreakAutoImport:`, dataValidate)
          if (breakAutoImportHandle) {
            viewLog(`onSubmit -> setheaderValidateExcelColumns -> isBreakAutoImport -> breakAutoImportHandle:`, dataValidate)
            breakAutoImportHandle({ Data: dataValidate })
          }
        } else {
          viewLog(`onSubmit -> setheaderValidateExcelColumns -> importApiCall before:`, dataValidate)
          //Gọi api để validate dữ liệu trên back-end
          const _dataPost = { isBreakSaveErrorRow, list: dataValidate, dataExtend: dataPostServer }
          importApiCall(_dataPost)
            .then((rs) => {
              viewLog(`onSubmit -> setheaderValidateExcelColumns -> importApiCall after:`, rs)
              stepper.next()
            })
            .catch(() => notificationError(t('GetFail')))
        }
        break
      default:
        break
    }
  }

  //Function using for callback in Step 1 to step 2, gán giá trị mặc định cho các giá trị head tương ứng với các cột trong file excel
  const handleSetColumns = (headerColumns: any[], dataS: any) => {
    //Nếu không tim thấy dữ liệu trong header thì thông báo lỗi
    if (headerColumns.length === 0) {
      setError('headerRow', { message: t('Tập tin không có tiêu đề') })
      setOptionField([])
      setDataMerge([])
    } else {
      setValue('step', 2)
      stepper.next()
      //Set danh sách header
      setOptionField(headerColumns)
      //Map dữ liệu merge mặc định với header
      watch('dataMap').forEach((item) => {
        //Tự tìm giá trị mặc định tương ứng giữa các cột trong file excel với các cột trong danh sách header
        //Nếu không tìm thấy thì sẽ không có giá trị nào được gán cho item.column
        const data = headerColumns.find((e) => {
          return (item.header ?? ".") === (e.label ?? "")
        })
        if (data) {
          item.column = data.value
        }
      })
      setDataMerge(dataS)
    }
  }
  //Function using for create button in bottom 
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button
          disabled={!getValues?.('file')} color="primary"
          outline
          className={`update-btn update-todo-item me-1 ${watch?.('step') !== 1 ? '' : 'd-none'}`}
          onClick={handleBackStep}>
          {t('Back')}
        </Button>
        <Button
          className={`update-btn update-todo-item me-1 ${watch?.('step') !== 3 ? '' : 'd-none'}`}
          color="primary"
          onClick={handleSubmit(onSubmit)}>
          {t('Next')}
        </Button>
        <Button
          className={`update-btn update-todo-item me-1 ${watch('step') === 3 ? '' : 'd-none'}`}
          color="primary"
          onClick={handleSubmit(onSubmit)}>
          {t('Import')}
        </Button>
        <Button color="secondary" onClick={handleModalImport} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  useEffect(() => {
    if (isOpen) {
      setValue('step', 1)
    }
  }, [isOpen])

  return (
    <>
      {isOpen ? <Modal
          isOpen={true}
          //toggle={handleModalImport} //Loại bỏ chức năng đóng form
          backdrop='static'
          className='modal-dialog-centered modal-xl'
          contentClassName='p-0'
          onOpened={handleFormOpened}
          onClosed={handleModalClosed}
        >
          <Form id='form-modal-globalzone' className='todo-modal modal-form-content' >
            <ModalHeader typeModal={"importExcel"} handleModal={handleModalImport} title='Import Excel' />
            <Scrollbars
              autoHide
              autoHeight
              autoHeightMax={windowSize.innerHeight - 120}
            >
              <ModalBody>
                <div style={{ marginTop: '-25px' }} className='modern-horizontal-wizard'>
                  <Wizard
                    instance={(el: any) => {
                      setStepper(el)
                    }}
                    type='modern-horizontal'
                    ref={ref}
                    steps={[
                      {
                        id: 'upload-file',
                        title: t('Tải tệp tin'),
                        content: <TabSelectFileImportExcel
                          stateId={stateid}
                          control={control}
                          errors={errors}
                          getValues={getValues}
                          setValue={setValue}
                          watch={watch}
                          nameExportTemplate={nameExportTemplate}
                          getExcelTemplate={getExcelTemplate}
                        />
                      },
                      {
                        id: 'merge-data',
                        title: t('Ghép dữ liệu'),
                        content: <TabMergeImportExcel
                          control={control}
                          errors={errors}
                          getValues={getValues}
                          setValue={setValue}
                          formatNumber={formatNumber}
                          watch={watch}
                          optionField={optionField}
                          windowSize={windowSize}
                        />
                      },
                      {
                        id: 'validate-data',
                        title: t('Kiểm tra dữ liệu'),
                        content:
                          <TabValidateImportExcel
                            formatNumber={formatNumber}
                            pageOptions={pageOptions}
                            pageSizeDefault={dataPageSizeDefault}
                            dataInvalid={dataInvalid}
                            dataValid={dataValid}
                            dataValidate={dataValidate}
                            headerValidateExcelColumns={headerValidateExcelColumns}
                            windowSize={windowSize}
                            callback={(data: any) => viewLog("TabValidateImportExcel", data)} />
                      },
                      {
                        id: 'handle-error',
                        title: t('Danh sách không hợp lệ'),
                        active: !isBreakAutoImport,
                        content:
                          <TabHandleErrorImportExcel
                            formatNumber={formatNumber}
                            pageOptions={pageOptions}
                            pageSizeDefault={dataPageSizeDefault}
                            dataError={dataError}
                            headerHandleErrorExcelColumns={headerHandleErrorExcelColumns}
                            windowSize={windowSize} />
                      }
                    ]}
                    options={{
                      linear: true
                    }} />
                </div>

              </ModalBody>
            </Scrollbars>
            <div
              className="d-flex justify-content-end p-1"
              style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}
            >
              {renderFooterButtons()}
            </div>
          </Form>
        </Modal > : null}
    </>
  )
}

export { ImportExcelComponent } 
