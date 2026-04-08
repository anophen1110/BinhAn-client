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
import Swal from 'sweetalert2'
import withReactContent from "sweetalert2-react-content"
import NumberInputCustom from "@components/input/input-number-customize-new"
import api from '@src/infra/api'
import * as XLSX from "xlsx"
// ** Custom Components
import Wizard from '@components/wizard'
import { connectString } from '@src/utility/context/map-object'
import { ReturnContext, IContext } from '../useContext'
import { headerColumnsExcel } from '../columns'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { useProduct } from '@src/redux/pim/hook/product'
import { removeDuplicateArray } from '@src/utility/hooks/removeDuplicateArray'
import { checkIsNumber, excelDateToJSDate, renderFilter } from '@src/utility/Common'
import { generateUUID, typeDecimal } from '@src/utility/Utils'
import { IReturnOrderDetailImportExcel } from '@src/domain/models/IReturnOrderDetail'
import { notificationError } from '@components/notifications'
import GridTableTemplate2 from '@components/grid-table-template-2'
import { IExcelColumn } from '@src/domain/models/IModel'

const MySwal = withReactContent(Swal)

const ModalImportComponent = () => {

  const { t } = useTranslation()
  const { getProductPagingApi } = useProduct()

  const {
    windowSize,
    handleModalImport,
    openModalImport,
    setDataItem, setTableDetail, tableDetail,
    optionUnit,
    optionTaxCategory,
    optionReasonReturn
  } = useContext<IContext>(ReturnContext)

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

  const defaultValues: IReturnOrderDetailImportExcel = {
    step: 1,
    headerRow: 8,
    toRow: 9,
    fromRow: 9
  }

  const formSchema = yup.object().shape({
    step: yup.number(),
    sheetId: yup
      .string()
      .when('step', {
        is: 1,
        then: yup.string().required(connectString(t, ['requestChoose', 'Sheet name']))
      }),
    headerRow: yup
      .number()
      .when('step', {
        is: 1,
        then: yup.number().required(connectString(t, ['requestEnter', 'Header row'])).typeError(connectString(t, ['requestEnter', 'Header row']))
      }),
    productCode: yup
      .number()
      .when('step', {
        is: 2,
        then: yup.number().required(connectString(t, ['requestChoose', 'productCode']))
          .typeError(connectString(t, ['requestChoose', 'productCode']))
      }),
    unitCode: yup
      .number()
      .when('step', {
        is: 2,
        then: yup.number().required(connectString(t, ['requestChoose', 'UnitCode']))
          .typeError(connectString(t, ['requestChoose', 'UnitCode']))
      }),
    quantityReturn: yup
      .number()
      .when('step', {
        is: 2,
        then: yup.number().required(connectString(t, ['requestChoose', 'quantityReturn']))
          .typeError(connectString(t, ['requestChoose', 'quantityReturn']))
      }),
    unitPrice: yup
      .number()
      .when('step', {
        is: 2,
        then: yup.number().required(connectString(t, ['requestChoose', 'UnitPrice']))
          .typeError(connectString(t, ['requestChoose', 'UnitPrice']))
      })
  })

  const {
    control,
    clearErrors,
    reset,
    handleSubmit,
    getValues,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IReturnOrderDetailImportExcel>({
    defaultValues,
    mode: 'onChange',
    resolver: yupResolver(formSchema)
  })

  
  const listKeyOr: any[] = ['code']
  const getProductPaging = async (listPrdCode: any[]) => {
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
    const d = await getProductPagingApi({
      Filter: str,
      Order: '',
      PageNumber: 1,
      PageSize: 100
    })
      .unwrap()
      .then((rs: any) => {
        return rs?.items ?? []
      })
    return d
  }
  const listCol: IExcelColumn[] = [
    { error: errors.productCode, required: true, label: 'productCode', name: 'productCode' },
    { error: null, required: false, label: 'productName', name: 'productName' },
    { error: errors.unitCode, required: true, label: 'Unit code calculation', name: 'unitCode' },
    { error: null, required: false, label: 'Unit name calculation', name: 'unitName' },
    { error: errors.quantityReturn, required: true, label: 'quantityReturn', name: 'quantityReturn', type: 'number' },
    { error: errors.unitPrice, required: true, label: 'returnUnitPrice', name: 'unitPrice', type: 'number' },
    { error: null, required: false, label: 'Tax', name: 'tax' },
    { error: null, required: false, label: 'Reason return', name: 'reasonReturnName' }
  ]

  const onSubmit = async (data: IReturnOrderDetailImportExcel) => {
    if (getValues('step') === 1) {
      const header: any[] = excelDataJson[(data.headerRow ?? 1) - 1] ?? []
      if (header.filter((x: any) => x !== '').length > 0) {
        setValue('toRow', excelDataJson.length)
        setValue('fromRow', (Number(watch('headerRow')) + 1))
        setValue('step', 2)
        stepper.next()

        const lowerCaseArr = header.map((item: any) => {
          // Kiểm tra xem item có tồn tại và là chuỗi không
          if (item && typeof item === 'string') {
            return item.toLowerCase().replace(/\s*\(\*\)\s*$/, '').trim()
          } else {
            notificationError(t('The selected header row is incorrect'))
          }
        })

        listCol.forEach((e: any) => {
          const index = lowerCaseArr.indexOf((t(e.label)).toLowerCase().replace(/\s*\(\*\)\s*$/, '').trim())
          if (index >= 0) {
            setValue(e.name, index)
          } else {
            setValue(e.name, undefined)
          }
        })
        setOptionField(header.map((a: any, i: number) => ({ value: i, label: a })))
      } else {
        notificationError(t('Header row has no data'))
      }
    } else if (getValues('step') === 2) {
      const rowData: any[] = excelDataJson.map((a: any, i: number) => [...a, i + 1]).filter((a: any, i: number) => i >= (data.fromRow ?? 1) - 1 && i <= (data.toRow ?? 1) - 1)
      // map dữ liệu
      const keys = listCol.map((a: any) => a.name)
      const result: any[] = rowData.map((row: any[]) => {
        const obj = Object.fromEntries(keys.map((key: any) => {
          const indexValue = data[key as keyof IReturnOrderDetailImportExcel]
          const type = listCol.find((b: IExcelColumn) => b.name === key)?.type
          return [key, isNullOrUndefined(indexValue) ? undefined : type === 'number' ? (row[indexValue] === '' ? '' : Number(row[indexValue])) : row[(indexValue ?? 0)]?.toString()]
        }))
        obj.row = row[row.length - 1]
        obj.fieldId = generateUUID()
        return obj
      })

      const prdCode: any[] = removeDuplicateArray(result.map((a: any) => a.productCode))
      const listPrd: any[] = []
      for (let i: number = 1; i <= Math.floor(prdCode.length / 100) + 1; i++) {
        const listPrdCode = prdCode.filter((a: any, ind: number) => ind >= (i - 1) * 100 && ind <= ((i * 100) - 1))
        const list = await getProductPaging(listPrdCode)
        listPrd.push(...list)
      }
      
      const newresult = await result.map((row: any) => {
        const errors: any = []
        //check field required
        listCol?.filter((f: any) => f?.required === true).forEach((f: any) => {
          if (row[f.name] === '') {
            errors.push(connectString(t, [f.label, 'isRequired']))
          }
        })
        //check format number
        listCol?.filter((f: any) => f?.type === 'number').forEach((f: any) => {
          if (!checkIsNumber(row[f.name]) && (getValues(f.name) ?? 0 > 0)) {
            errors.push(connectString(t, [f.label, 'notincorrectformat']))
          } else if (+row[f.name] <= 0 && f.name === 'quantityReturn') {
            errors.push(connectString(t, [f.label, 'must>', '0'])) 
          } else if (+row[f.name] < 0) {
            errors.push(connectString(t, [f.label, 'must>=', '0']))
          } 
          row[f.name] = row[f.name] === '' ? '' : (+row[f.name]).toFixed(typeDecimal('quantity'))
        })
        //check format date
        listCol?.filter((f: any) => f?.type === 'date').forEach((f: any) => {
          if (!checkIsNumber(row[f.name]) && (getValues(f.name) ?? 0 > 0)) {
            errors.push(connectString(t, [f.label, 'notincorrectformat']))
          } else {
            row[f.name] = row[f.name] === '' ? undefined : excelDateToJSDate(row[f.name])
          }
        })

        const prd = listPrd.find((a: any) => a.code?.toLowerCase() === (row.productCode ?? '')?.toLowerCase())
        if (!prd) {
          errors.push(`ProductCode '${prd ? prd?.code : row?.productCode}' incorrect `)
        } else {
          row.productId = prd.id
          row.productName = prd.name
          row.productCode = prd.code
          row.productImage = prd.image
        }

        if (getValues('unitCode') ?? 0 > 0) {
          const unit = optionUnit?.find((a: any) => a?.code?.toLowerCase() === (row?.unitCode ?? '')?.toLowerCase())
          if (!unit && row?.unitCode !== '') {
            errors.push('UnitCode incorrect')
          } else if (unit) {
            if (!isNullOrUndefined(prd) && prd?.unitType !== unit?.groupUnitCode) {
              errors.push(connectString(t, ['Unit', 'isNotExist', 'in', 'group unit', 'of', 'Product']))
            } else {
              row.unitId = unit.id
              row.unitCode = unit.code
              row.unitName = unit.name
              row.unitType = unit.groupUnitCode
              row.groupUnitId = unit.groupUnitId
            }
          }
        }

        if (getValues('tax') ?? 0 > 0) {
          const taxCategory = optionTaxCategory?.find((a: any) => a?.label.toLowerCase() === row?.tax.toLowerCase())
          if (isNullOrUndefined(taxCategory) && row?.tax !== '') {
            errors.push(connectString(t, ['Tax', 'notincorrectformat']))
          } else {
            row.taxRate = taxCategory?.value
            row.tax = taxCategory?.label
            row.taxCategoryId = taxCategory?.id
          }
        }

        if (getValues('reasonReturnName') ?? 0 > 0) {
          const reason = optionReasonReturn?.find((a: any) => a?.name.toLowerCase() === row?.reasonReturnName.toLowerCase())
          if (isNullOrUndefined(reason) && row?.reasonReturnName !== '') {
            errors.push(connectString(t, ['Reason return', 'notincorrectformat']))
          } else {
            row.reasonReturnName = reason?.name
            row.reasonReturnId = reason?.id
          }
        }

        return ({
          ...row,
          amountNoTax: row?.quantityReturn * row?.unitPrice,
          amountTax: row?.quantityReturn * row?.unitPrice * (row.taxRate ?? 0) / 100,
          totalAmount: (row?.quantityReturn * row?.unitPrice) + (row?.quantityReturn * row?.unitPrice * (row.taxRate ?? 0) / 100),
          isValid: errors.length === 0,
          errors
        })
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
    setTableDetail([...(tableDetail ?? []), ...(data ?? [])])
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


  const readExcel = async (fileInput: any) => {
    setValue('file', fileInput)
    const data = await fileInput.arrayBuffer()
    const workbook = XLSX.read(data)
    // Chọn trang tính dựa trên sheetIndex
    const selectedSheetName = workbook.SheetNames[0]
    const worksheet = workbook.Sheets[selectedSheetName]
    setValue('sheetId', selectedSheetName)
    setOptionSheetName(workbook.SheetNames.map((a: string) => ({ value: a, label: a })))

    const jsonData = XLSX.utils.sheet_to_json(worksheet, {
      header: 1,
      defval: ""
    })

    setExcelDataJson(jsonData)
  }
  const selectSheet = async (sheet: any) => {
    const fileInput: any = getValues('file')
    if (fileInput) {
      const data = await fileInput.arrayBuffer()
      const workbook = XLSX.read(data)
      const worksheet = workbook.Sheets[sheet.value]
      const jsonData = XLSX.utils.sheet_to_json(worksheet, {
        header: 1,
        defval: ""
      })

      setExcelDataJson(jsonData)
    }
  }
  const [searchTerm, setSearchTerm] = useState<any>('')
  const searchAction = (arr: any[]) => {
    const search = (searchTerm ?? '')?.toLowerCase()
    return arr.filter((a: any) => (a.productCode as string)?.toLowerCase().includes(search)
      || (a.productName as string)?.toLowerCase().includes(search)
      || (a.note as string)?.toLowerCase().includes(search)
    )
  }

  const steps = [
    {
      id: 'upload-file',
      title: t('Upload file'),
      content: <Fragment>
        <div className='box form-box__border mb-0'>
          <Button color="link"
            onClick={() => {
              api.templateApi.getTemplateFileApi('IP-TLHM.xlsx')
                .then((rs: any) => {
                  const url = window.URL.createObjectURL(new Blob([rs]))
                  const link = document.createElement('a')
                  link.href = url
                  link.download = `${t('IP-TLHM')}.xlsx`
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
                callback={(val: any) => {
                  selectSheet(val)
                }
                }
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
          <div className='m-1 table-edit'>
            <GridTableTemplate2
              idTable='tableValidateExcel'
              resource='tableValidateExcel'
              height={450}
              toolbarTemplate={toolbarOptions}
              dataTable={resultView === 0 ? searchAction(dataValidate) : resultView === 1 ? searchAction(dataValid) : searchAction(dataIllegal)}
              columns={headerColumnsExcel}
              showToolbar={true}
              allowFilter={false}
              allowSort={false}
              allowResizing={true}
              showContextMenu={false}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            ></GridTableTemplate2>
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
    </Modal >
  )
}

export default ModalImportComponent