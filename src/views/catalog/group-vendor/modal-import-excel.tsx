import { Fragment, useContext, useRef, useState } from 'react'
import { Badge, Button, Col, Form, Input, Label, Modal, ModalBody, Row } from 'reactstrap'
import ModalHeader from '@components/modal-header'
import Scrollbars from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import * as yup from "yup"
import * as Icon from "becoxy-icons"
import { yupResolver } from '@hookform/resolvers/yup'
import { SelectBox } from '@components/select'
import { ArrowLeftCircle } from 'becoxy-icons'
import GridTableModalTemplate from '@components/grid-table-template-modal'
import Swal from 'sweetalert2'
import withReactContent from "sweetalert2-react-content"
import NumberInputCustom from "@components/input/input-number-customize-new"
import api from '@src/infra/api'
import * as XLSX from "xlsx"
// ** Custom Components
import Wizard from '@components/wizard'
import { GroupVendorContext, IContext } from './useContext'
import { headerColumnsExcel } from './columns'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { removeDuplicateArray } from '@src/utility/hooks/removeDuplicateArray'
import { generateUUID } from '@src/utility/Utils'
import { IGroupVendorDetailImportExcel } from '@src/domain/models/IGroupVendorDetail'
import { useGroupVendor } from './hooks'
import { renderFilter } from '@src/utility/Common'

const MySwal = withReactContent(Swal)

const ModalImportComponent = () => {
  const { t } = useTranslation()
  const { getGroupVendorPagingApi } = useGroupVendor()

  const {
    windowSize,
    openModalImport,
    handleModalImport,
    setDataItem, 
    optionUnit, 
    setDataModalPO,
    dataModalPO
  } = useContext<IContext>(GroupVendorContext)

  const [excelDataJson, setExcelDataJson] = useState<any[]>([])
  const [optionSheetName, setOptionSheetName] = useState<any[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const [optionField, setOptionField] = useState<any[]>([])
  const [dataValidate, setDataValidate] = useState<any[]>([])
  const [dataValid, setDataValid] = useState<any[]>([])
  const [dataIllegal, setDataIllegal] = useState<any[]>([])
  const [resultView, setResultView] = useState(0)
  const [stepper, setStepper] = useState<any>(null)
  const [rowSelected, setRowSelected] = useState<any[]>([])

  // ** Ref
  const ref = useRef(null)

  const defaultValues: IGroupVendorDetailImportExcel = {
    step: 1,
    headerRow: 8,
    fromRow: 0,
    toRow: 0
  }

  const formSchema = yup.object().shape({
  })

  const {
    control,
    clearErrors,
    reset,
    handleSubmit,
    getValues,
    setValue,
    watch,
    setError,
    formState: { errors }
  } = useForm<IGroupVendorDetailImportExcel>({
    defaultValues,
    mode: 'onChange',
    resolver: yupResolver(formSchema)
  })

  const listKeyOr: any[] = ['code']
  const getVendorPaging = async (listPrdCode: any[]) => {
    const querySelect: any[] = [
      { key: 'deleted', ope: '==', value: false, predicate: ';' },
      { key: 'status', ope: '==', value: 1, predicate: ';' }
    ]
    if (listPrdCode.length > 0) {
      listPrdCode.forEach((a: any) => {
        querySelect.unshift({ key: 'code', ope: '==', value: a, predicate: ';' })
      })
    }
    const str = renderFilter([], querySelect, listKeyOr, [])
    const d = await getGroupVendorPagingApi({
      $keyword: str,
      $skip:1,
      $top:20,
      $status:1
    })
      .unwrap()
      .then((rs: any) => {
        return rs?.items ?? []
      })
    return d
  }

  const onSubmit = async (data: IGroupVendorDetailImportExcel) => {
    if (getValues('step') === 1) {
      const header: any[] = excelDataJson[(data.headerRow ?? 1) - 1]
      if (header.filter((x: any) => x !== '').length > 0) {
        setValue('step', 2)
        stepper.next()        
        setOptionField(header.map((a: any, i: number) => ({ value: i, label: a })).filter((a:any, i:number) => i !== 0 && i !== 2))
      } else {
        setError('headerRow', { message: t('Header row has no data') })
      }
    } else if (getValues('step') === 2) {    
      const rowData: any[] = excelDataJson.map((a: any, i: number) => [...a, i + 1]).filter((a: any, i: number) => i >= (data.fromRow ?? 1) - 1 && i <= (data.toRow ?? 1) - 1)
      const result: any[] = rowData.map((a: any[]) => ({
        vendorCode: isNullOrUndefined(data.code) ? undefined : a[(data.code ?? 0) - 1],
        productName: isNullOrUndefined(data.name) ? undefined : a[data.name ?? 0],
        // unitCode: isNullOrUndefined(data.unitName) ? undefined : a[(data.unitName ?? 0) - 1],
        // unitName: isNullOrUndefined(data.unitName) ? undefined : a[data.unitName ?? 0],
        note: isNullOrUndefined(data.note) ? undefined : a[data.note ?? 0],
        row: a[a.length - 1],
        fieldId: generateUUID()
      }))
      const prdCode: any[] = removeDuplicateArray(result.map((a: any) => a.vendorCode))
      const listPrd: any[] = []
      for (let i: number = 1; i <= Math.floor(prdCode.length / 100) + 1; i++) {
        const listPrdCode = prdCode.filter((a: any, ind: number) => ind >= (i - 1) * 100 && ind <= ((i * 100) - 1))
        const list = await getVendorPaging(listPrdCode)
        listPrd.push(...list)
      }
      const newresult = await result.map((r: any) => {
        const prd = listPrd?.find((a: any) => a.code === r.code)
        const unit = optionUnit?.find((a: any) => a.groupUnitCode.toLowerCase() === prd.unitType.toLowerCase() && r.unitCode.toLowerCase() === a.code.toLowerCase())
        if (!prd) {
          return ({
            ...r,
            isValid: false,
            Errors: 'Product isNotExist'
          })
        } else {
          const errors = []
          // if (!isNullOrUndefined(data.productName) && r.productName.toLowerCase() !== prd.name.toLowerCase()) {
          //   errors.push('ProductName incorrect')
          // }
          if (!unit) {
            errors.push('UnitCode incorrect')
          }
          // if (!isNullOrUndefined(data.unitName) && !optionUnit?.find((a: any) => a.groupUnitCode.toLowerCase() === prd.unitType.toLowerCase() && r.unitName.toLowerCase() === a.name.toLowerCase())) {
          //   errors.push('UnitName incorrect')
          // }
          return ({ 
            ...r, 
            productId: prd.id,
            productCode: prd.code,
            productName: prd.name,
            productImage: prd?.image,
            origin: prd?.origin,
            unitPrice : prd?.price,
            unitType : prd?.unitType,
            unitId : unit ? unit.id : undefined,
            unitCode : unit ? unit.code : r.unitCode,
            unitName : unit ? unit.name : r.unitName,
            multiPacking : prd?.multiPacking,
            packages : prd?.packages,
            weight : prd?.weight,
            height : prd?.height,
            length : prd?.length,
            width : prd?.width,
            isValid: errors.length === 0, 
            errors 
          })
        }
      })

      setValue('step', 3)
      stepper.next()
      setDataValidate(newresult)
      setDataIllegal(newresult.filter((x: any) => !x.isValid))
      setDataValid(newresult.filter((x: any) => x.isValid))
    } else if (getValues('step') === 3) {
      if (dataIllegal.length > 0) {
        MySwal.fire({
          title: t("Confirm"),
          text: t("The data from your excel file still has invalid rows. Please double check or import only valid lines."),
          allowOutsideClick: false,
          showCancelButton: true,
          confirmButtonText: t("import only valid lines"),
          cancelButtonText: t("Cancel"),
          customClass: {
            confirmButton: "btn btn-primary",
            cancelButton: "btn btn-danger ms-1"
          },
          buttonsStyling: false
        }).then((result) => {
          if (result.value) {
            handleAddMaintenanceContent(dataValid)
            stepper.next()
          }
        })
      } else {
        handleAddMaintenanceContent(dataValid)
        stepper.next()
      }
    }
  }

  const handleAddMaintenanceContent = (data: any[]) => {
    setDataModalPO((old:any) => ({...old, tableDetail: [...(dataModalPO.tableDetail ?? []), ...(data ?? [])]}))
    handleModalImport()
  }

  const handleFormOpened = () => {

  }

  const handleModalClosed = () => {
    setDataItem({})
    clearErrors()
    reset()
    setDataValidate([])
    setDataValid([])
    setDataIllegal([])
    setRowSelected([])
  }

  const handleBackStep = () => {
    if (getValues('step') === 2) {
      stepper.previous()
      setValue('step', 1)
    } else if (getValues('step') === 3) {
      stepper.previous()
      setValue('step', 2)
    }
  }


  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button disabled={!getValues('file')} color="primary" outline className="update-btn update-todo-item me-1" onClick={handleBackStep}>
          {t('Back')}
        </Button>
        <Button className={`update-btn update-todo-item me-1 ${watch('step') !== 3 ? '' : 'd-none'}`} disabled={!getValues('file')} color="primary" onClick={handleSubmit(onSubmit)}>
          {t('Next')}
        </Button>
        <Button className={`update-btn update-todo-item me-1 ${watch('step') === 3 ? '' : 'd-none'}`} disabled={dataValid.length === 0 || !getValues('file')} color="primary" onClick={handleSubmit(onSubmit)}>
          {t('importData')}
        </Button>
        <Button color="secondary" onClick={handleModalImport} outline className={`me-1 ${watch('step') === 1 ? '' : 'd-none'}`}>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const hanldDrag = (e: any) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true)
    } else if (e.type === "dragleave") {
      setIsDragging(false)
    }
  }
  const resultTemPlate = () => {
    return (
      <div >
        <Badge className='text-capitalize mx-50' style={{ fontSize: '12px' }} color={`${resultView === 0 ? 'info' : 'light-info'}`} pill onClick={() => setResultView(0)}>
          {dataValidate.length} {t('All')}
        </Badge>
        <Badge className='text-capitalize mx-50' style={{ fontSize: '12px' }} color={`${resultView === 1 ? 'success' : 'light-success'}`} pill onClick={() => setResultView(1)}>
          {dataValid.length} {t('Valid')}
        </Badge>
        <Badge className='text-capitalize mx-50' style={{ fontSize: '12px' }} color={`${resultView === 2 ? 'danger' : 'light-danger'}`} pill onClick={() => setResultView(2)}>
          {dataIllegal.length} {t('invalid')}
        </Badge>
      </div>
    )
  }

  const toolbarOptions = [
    {
      template: resultTemPlate,
      align: 'left'
    }
  ]

  const listCol = [
    { error: null, required: true, label: 'vendorCode', name: 'vendorCode' }
    // { error: null, required: false, label: 'vendorName', name: 'vendorName' },
    // { error: null, required: true, label: 'typeVendor', name: 'unitName' },
    // { error: null, required: false, label: 'Group vendor', name: 'unitName' },
    // { error: null, required: false, label: 'Locale', name: 'quantity' },
    // { error: null, required: false, label: 'Province', name: 'note' },
    // { error: null, required: false, label: 'District', name: 'note' },
    // { error: null, required: false, label: 'Ward', name: 'note' },
    // { error: null, required: false, label: 'address', name: 'note' },
    // { error: null, required: false, label: 'Phone number', name: 'note' },
    // { error: null, required: false, label: 'Email', name: 'note' },
    // { error: null, required: false, label: 'Tax code', name: 'note' }
  ]

  const readExcel = async (fileInput: any) => {
    setValue('file', fileInput)
    const data = await fileInput.arrayBuffer()
    const workbook = XLSX.read(data)
    const worksheet = workbook.Sheets[workbook.SheetNames[0]]
    setValue('sheetId', workbook.SheetNames[0])
    setOptionSheetName(workbook.SheetNames.map((a: string) => ({ value: a, label: a })))
    const jsonData = XLSX.utils.sheet_to_json(worksheet, {
      header: 1,
      defval: ""
    })
    setExcelDataJson(jsonData)
  }

  const steps = [
    {
      id: 'upload-file',
      title: t('Upload file'),
      content: <Fragment>
        <div className='box form-box__border mb-0'>
          <Button color="link"
            onClick={() => {
              api.templateApi.getTemplateFileApi('Mau_danh_sach_phieu_bao_hang_den.xlsx')
                .then((rs: any) => {
                  const url = window.URL.createObjectURL(new Blob([rs]))
                  const link = document.createElement('a')
                  link.href = url
                  link.download = `${t('Mau_danh_sach_phieu_bao_hang_den')}.xlsx`
                  document.body.appendChild(link)
                  link.click()
                  document.body.removeChild(link)
                })
            }}>
            <Icon.Download fontSize={14} className='me-50' />
            {t('Download sample file')}
          </Button>
          <h5 className='m-0 form-box__border--title'>{t('Upload file')}</h5>
          <div
            className={`m-1 rounded d-flex flex-column align-items-center justify-content-center ${isDragging ? 'dragging-file' : 'no-dragging-file'}`}
            style={{ minHeight: '220px' }}
            draggable
            onDragEnter={hanldDrag}
            onDragLeave={hanldDrag}
            onDragOver={hanldDrag}
            onDrop={(e) => {
              e.preventDefault()
              e.stopPropagation()
              setIsDragging(false)
              if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                readExcel(e.dataTransfer.files[0])
              }
            }}>
            {getValues('file') ? <>
              <div className='mb-1 fs-5'>
                {getValues('file')?.name && <span style={{ color: 'rgb(0,0,0,0.7)', fontWeight: '600' }}>{getValues('file')?.name}</span>}
              </div>
              <Button tag={Label} outline className='me-75' size='md' color='primary'>
                <ArrowLeftCircle fontSize={18} className='me-50'></ArrowLeftCircle>
                {t('Select other file')}
                <Input
                  type='file'
                  onChange={(e: any) => {
                    readExcel(e.target.files[0])
                  }}
                  hidden
                  accept='.csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel' />
              </Button>
            </> : <>
              <div className=''>
                {t('Drag and drop files here')}
              </div>
              <div className='my-50'>
                {t('or')}
              </div>
              <Button tag={Label} outline className='me-75' size='md' color='primary'>
                <ArrowLeftCircle fontSize={18} className='me-50'></ArrowLeftCircle>
                {t('Select file')}
                <Input type='file' onChange={(e: any) => {
                  readExcel(e.target.files[0])
                }} hidden accept='.csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel' />
              </Button>
              <div className='mt-1'>
                {t('Accepts .xls, .xlsx, .csv files')}
              </div>
            </>}
          </div>

          <Row className={`${getValues('file') ? '' : 'd-none'} m-0 gy-1`}>
            <Col lg={6} md={12} xs={12}>
              <SelectBox
                labelSize="d-flex form-row-inline label-medium"
                control={control}
                name="sheetId"
                label={t("Sheet name")}
                required={true}
                errors={errors.sheetId}
                placeholder={t("Select")}
                options={optionSheetName}
              />
            </Col>
            <Col lg={6} md={12} xs={12}>
              <NumberInputCustom
                control={control}
                name="headerRow"
                required={true}
                labelSize="d-flex form-row-inline label-medium"
                label={t("Header row")}
                errors={errors.headerRow}
              />
            </Col>
            <Col lg={6} md={12} xs={12}>
              <NumberInputCustom
                control={control}
                name="fromRow"
                required={true}
                labelSize="d-flex form-row-inline label-medium"
                label={t("FirstRowData")}
                errors={errors.fromRow}
              />
            </Col>
            <Col lg={6} md={12} xs={12}>
              <NumberInputCustom
                control={control}
                name="toRow"
                required={true}
                labelSize="d-flex form-row-inline label-medium"
                label={t("LastRowData")}
                errors={errors.toRow}
              />
            </Col>
          </Row>
        </div>
      </Fragment>
    },
    {
      id: 'merge-data',
      title: t('Merge data fields'),
      content: <Fragment>
        <div className='box form-box__border mb-0'>
          <h5 className='m-0 form-box__border--title'>{t('Merge data fields')}</h5>
          {listCol.map((row: any, index: number) => {
            return <Row key={index} className={`${getValues('file') ? '' : 'd-none'} m-0 gy-50 pb-50 bb-1`}>
              <Col lg={6} md={12} xs={12}>
                <Label className='form-label-semi-bold'>
                  {t(row.label)}{row.required && <span className="text-danger">*</span>}:
                </Label>
              </Col>
              <Col lg={6} md={12} xs={12}>
                <SelectBox
                  name={`${row.name}`}
                  control={control}
                  isLabel={false}
                  label=''
                  labelSize="label-medium"
                  errors={row.error}
                  isClearable
                  options={optionField.filter((a: any) => {
                    return !rowSelected.map((b: any) => b.value).includes(a.value)
                  })}
                  placeholder={t("Select information field")}
                  callback={(val: any) => {
                    if (!isNullOrUndefined(val?.value)) {
                      setRowSelected((old: any[]) => [...old, { label: row.name, value: val.value }])
                      if (rowSelected.find((a: any) => a.label === row.name)?.value !== val.value) {
                        setRowSelected((old: any[]) => old.filter((a: any) => !(a.label === row.name && a.value !== val.value)))
                      }
                    } else {
                      setRowSelected((old: any[]) => old.filter((a: any) => a.label !== row.name))
                    }
                  }}
                />
              </Col>
            </Row>
          })}
        </div>
      </Fragment>
    },
    {
      id: 'validate-data',
      title: t('Validate data'),
      content: <Fragment>
        <div className='box form-box__border mb-0 w-100'>
          <h5 className='m-0 form-box__border--title'>{t('Validate data')}</h5>
          <div className='m-1'>
            <GridTableModalTemplate
              idTable='tableValidateExcel'
              resource='tableValidateExcel'
              height={450}
              toolbarOption={toolbarOptions}
              dataTable={resultView === 0 ? dataValidate : resultView === 1 ? dataValid : dataIllegal}
              columns={headerColumnsExcel}
              showToolbar={true}
              allowFilter={false}
              allowSort={false}
              allowResizing={true}
              showContextMenu={false}
            ></GridTableModalTemplate>
          </div>
        </div>
      </Fragment>
    },
    {
      id: 'result',
      title: t('Result'),
      content: <Fragment>

      </Fragment>
    }
  ]

  return (
    <Modal
      isOpen={openModalImport}
      toggle={handleModalImport}
      backdrop='static'
      className={`modal-dialog-centered modal-xl`}
      contentClassName='p-0'
      onOpened={handleFormOpened}
      onClosed={handleModalClosed}
    >
      <Form id='form-modal-globalzone' className='todo-modal modal-form-content' >
        <ModalHeader typeModal={'Add'} handleModal={handleModalImport} title='Import excel' />
        <Scrollbars
          autoHide
          autoHeight
          autoHeightMin={watch('step') === 3 ? windowSize.innerHeight - 180 : windowSize.innerHeight - 400}
          autoHeightMax={windowSize.innerHeight - 180}
        >
          <ModalBody>
            <div className='modern-horizontal-wizard mb-1'>
              <Wizard
                instance={(el: any) => setStepper(el)}
                type='modern-horizontal'
                ref={ref}
                steps={steps}
                options={{
                  linear: false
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
    </Modal >
  )
}

export default ModalImportComponent