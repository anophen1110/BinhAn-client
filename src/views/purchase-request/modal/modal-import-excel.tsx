import { Fragment, useRef, useState } from 'react'
import { Badge, Button, Col, Form, Input, Label, Modal, ModalBody, Row } from 'reactstrap'
import ModalHeader from '@components/modal-header'
import Scrollbars from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { UseFormWatch, useForm } from 'react-hook-form'
import * as yup from "yup"
import * as Icon from "becoxy-icons"
import { yupResolver } from '@hookform/resolvers/yup'
import { SelectBox } from '@components/select'
import Swal from 'sweetalert2'
import withReactContent from "sweetalert2-react-content"
import api from '@src/infra/api'
import * as XLSX from "xlsx"
import Wizard from '@components/wizard'
import { isNullOrUndefined, isNumberEmptyOrZero, isStringNullOrEmpty } from '@src/utility/hooks/isNullOrUndefined'
import { useProduct } from '@src/redux/pim/hook/product'
import { removeDuplicateArray } from '@src/utility/hooks/removeDuplicateArray'
import { checkIsNumber, excelDateToJSDate } from '@src/utility/Common'
import { formatDate, generateUUID, getCurrentOrganizationId } from '@src/utility/Utils'
import { notificationError } from '@components/notifications'
import GridTableTemplate2 from '@components/grid-table-template-2'
import { IExcelColumn } from '@src/domain/models/IModel'
import { IFDataPurchaseRequest } from '@src/domain/models/IPurchaseRequest'
import { connectString } from '@src/utility/context/map-object'
import NumericInputCustom from '@components/input/numeric-input'
import { TooltipComponent } from '@syncfusion/ej2-react-popups'
import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { IFDataProduct } from '@src/domain/models/IProduct'
import { changeProduct } from '@src/views/shared-modal/function/anmi'
import { getOption } from '@src/utility/stores/getOption'
import { getDataProductSpecialKind, getOptionsEmployeeHrm, getOptionsVendor, getSaleOrderSOCbx } from '@src/views/shared-modal/function/getData'
import { useEmployeeHrm } from '@src/redux/hrm/hooks/employee'

const MySwal = withReactContent(Swal)
interface IExcel {
  step?: number
  file?: any,
  sheetId?: string,
  headerRow?: number,
  productCode?: number,
  productName?: number,
  productCodeNcc?: number,
  productNameNcc?: number,
  productCodeKh?: number,
  productNameKh?: number,
  specificationCode?: number,
  unitCode?: number,
  unitName?: number,
  quantity?: number,
  unitPrice?: number,
  note?: number,
  toRow?: number,
  fromRow?: number,
}

interface IProps {
  dataDetail: any[],
  setDataDetail: any,
  openModalImport: boolean,
  handleModalImport: any
  watchParent: UseFormWatch<IFDataPurchaseRequest>
  windowSize: any
}
const ModalImportComponent = (prop: IProps) => {
  const {
    setDataDetail,
    openModalImport,
    handleModalImport,
    // watchParent,
    windowSize
  } = prop
  const { t } = useTranslation()
  const { getProductPagingCompareApi } = useProduct()
  const { getEmployeePagingApi } = useEmployeeHrm()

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

  const optionPriorityLevel = getOption({ name: 'MUC_DO_UU_TIEN' })

  // ** Ref
  const ref = useRef(null)

  const defaultValues: IExcel = {
    step: 1,
    headerRow: 8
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
    quantity: yup
      .number()
      .when('step', {
        is: 2,
        then: yup.number().required(connectString(t, ['requestChoose', 'quantityRequestDes']))
          .typeError(connectString(t, ['requestChoose', 'quantityRequestDes']))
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
  } = useForm<IExcel>({
    defaultValues,
    mode: 'onChange',
    resolver: yupResolver(formSchema)
  })

  const getProductPaging = async (listPrdCode: any[]) => {

    const listCode = listPrdCode?.length > 0 ? listPrdCode.join(',') : ''

    const d = await getProductPagingCompareApi({
      Filter: `deleted==false$status==1;organizationId==${getCurrentOrganizationId()};and`,
      Order: '',
      PageNumber: 1,
      PageSize: 200,
      ListCode: listCode
    })
      .unwrap()
      .then((rs: any) => {
        return rs?.items ?? []
      })
    return d
  }
  const [loading2, setloading2] = useState(false)
  // const isSX = watchParent('purchaseType') === 'Sản xuất'
  // const isGCN = watchParent('purchaseType') === 'Gia công ngoài'
  const listCol: IExcelColumn[] = [
    { error: errors.productCode, required: true, label: 'ProductCodeNB', name: 'productCode' },
    { error: null, required: false, label: 'ProductNameNB', name: 'productName' },
    { error: null, required: false, label: 'ProductCodeNCC', name: 'productCodeNcc' },
    { error: null, required: false, label: 'ProductNameNCC', name: 'productNameNcc' },
    { error: null, required: false, label: 'Specification', name: 'specificationCode' },
    // { error: null, required: false, label: 'FinishedProductName', name: 'finishedProductName', visible: isSX || isGCN },
    { error: errors.unitCode, required: true, label: 'Unit', name: 'unitCode' },
    { error: errors.quantity, required: true, label: 'quantityRequestDes', name: 'quantity' },
    // { error: null, required: false, label: 'UnitMainDes', name: 'subUnitCode' },
    // { error: null, required: false, label: 'QuantityExchange', name: 'subQuantity' },
    { error: null, required: false, label: 'IntendedUse', name: 'description' },
    { error: null, required: false, label: 'DateNeed', name: 'deliveryDate' },
    { error: null, required: false, label: 'RequestLevel', name: 'priorityLevelName' },
    { error: null, required: false, label: 'SoNumber', name: 'socode' },
    { error: null, required: false, label: 'Vendor', name: 'vendorCode' },
    { error: null, required: false, label: 'Sector', name: 'sectorCode' },
    { error: null, required: false, label: 'EmployeePurchase', name: 'purchaseEmployeeCode' },
    { error: errors.note, required: false, label: 'Note', name: 'note' }
  ]

  const onSubmit = async (data: IExcel) => {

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
      setloading2(true)
      const rowData: any[] = excelDataJson.map((a: any, i: number) => [...a, i + 1]).filter((a: any, i: number) => i >= (data.fromRow ?? 1) - 1 && i <= (data.toRow ?? 1) - 1)
      // map dữ liệu
      const keys = listCol.map((a: any) => a.name)
      const getCellValue = (row: any[], index?: number) => {
        if (typeof index !== 'number' || index < 0) { return undefined }

        const value = row[index]
        return typeof value === 'string' ? value.trim() : value
      }


      const result: any[] = rowData.map((row: any[]) => {
        const obj = Object.fromEntries(
          keys.map((key: any) => [
            key,
            getCellValue(row, data[key as keyof IExcel])
          ])
        )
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

      const soCodes: any[] = removeDuplicateArray(result.map((a: any) => a.socode))
      const listSoCode: any[] = []
      for (let i: number = 1; i <= Math.floor(soCodes.length / 100) + 1; i++) {
        const listPrdCode = soCodes.filter((a: any, ind: number) => ind >= (i - 1) * 100 && ind <= ((i * 100) - 1))
        const list = await getSaleOrderSOCbx({
          setOption: () => { }, socode: listPrdCode
        })
        listSoCode.push(...list)
      }
      const vendors: string[] = removeDuplicateArray(
        result
          .map((a: any) => a.vendorCode)
          .filter((code: any) => typeof code === 'string' && code.trim() !== '')
      )

      const listVendorCode: any[] = []

      for (let i = 0; i < vendors.length; i += 100) {
        const chunk = vendors.slice(i, i + 100)

        if (chunk.length === 0) { continue }

        const list = await getOptionsVendor({
          setOption: () => {},
          codes: chunk
        })

        listVendorCode.push(...list)
      }

      const sectors: any[] = removeDuplicateArray(result.map((a: any) => a.sectorCode))
      const listSectorCode: any[] = []
      for (let i: number = 1; i <= Math.floor(sectors.length / 100) + 1; i++) {
        const listPrdCode = sectors.filter((a: any, ind: number) => ind >= (i - 1) * 100 && ind <= ((i * 100) - 1))
        const list = await getDataProductSpecialKind({
          setOption: () => { }, codes: listPrdCode
        })
        listSectorCode.push(...list)
      }
      const employees: any[] = removeDuplicateArray(result.map((a: any) => a.purchaseEmployeeCode))
      const listEmployeeCode: any[] = []
      for (let i: number = 1; i <= Math.floor(employees.length / 100) + 1; i++) {
        const list = await getOptionsEmployeeHrm({
          getEmployeePagingApi,
          setOption: () => { },
          t
        })
        listEmployeeCode.push(...list)
      }

      const newresult = result.map((row: any) => {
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
          } else if (+row[f.name] < 0) {
            errors.push(connectString(t, [f.label, 'must>=', '0']))
          }
        })
        //check format date
        listCol?.filter((f: any) => f?.type === 'date').forEach((f: any) => {
          if (!checkIsNumber(row[f.name]) && (getValues(f.name) ?? 0 > 0)) {
            errors.push(connectString(t, [f.label, 'notincorrectformat']))
          } else {
            row[f.name] = row[f.name] === '' ? undefined : excelDateToJSDate(row[f.name])
          }
        })
        // const _prd = {}
        const prd = listPrd.find((a: any) => String(a.code ?? '').toLowerCase() === String(row.productCode ?? '').toLowerCase())
        if (!prd && row?.productCode !== '') {
          errors.push(`ProductCode incorrect `)
        } else if (prd) {
          changeProduct(row, prd as IFDataProduct)
        }

        if (!isStringNullOrEmpty(row?.productCodeNcc)) {
          const prdNcc = prd?.listProductSubject?.find((a: any) => a.type === 0 && String(a.vendorProductCode)?.toLowerCase() === String(row?.productCodeNcc ?? '')?.toLowerCase())
          if (!isNullOrUndefined(prdNcc)) {
            row.productNameNcc = prdNcc?.name
          } else {
            errors.push(connectString(t, ['ProductCodeNCC', 'incorrect']))
          }
        }
        if (!isStringNullOrEmpty(row?.productCodeKh)) {
          const prdKh = prd?.listProductSubject?.find((a: any) => a.type === 1 && String(a.code)?.toLowerCase() === String(row?.productCodeKh ?? '')?.toLowerCase())
          if (!isNullOrUndefined(prdKh)) {
            row.productNameKh = prdKh?.name
          } else {
            errors.push(connectString(t, ['ProductCodeKH', 'incorrect']))
          }
        }

        const unit = prd?.listProductUnit?.find((a: any) => String(a?.code)?.toLowerCase() === String(row?.unitCode ?? '')?.toLowerCase())
        if (!unit && row?.unitCode !== '' && prd?.unitCode?.toLowerCase() !== (row?.unitCode ?? '')?.toLowerCase()) {
          errors.push('UnitCode incorrect')
        } else if (unit) {
          row.unitCode = unit?.unitConvertCode
          row.unitName = unit?.unitConvertName
          row.unitRate = unit?.rate
        } else {
          row.unitCode = prd?.unitCode
          row.unitName = prd?.unitName
          row.unitRate = 1
        }

        if (isNumberEmptyOrZero(row?.quantity)) {
          errors.push(connectString(t, ['quantityRequestDes', 'must>', '0']))
        }

        const priorityLevel = optionPriorityLevel.find(
          (a: any) => String(a.label ?? '').toLowerCase() === String(row.priorityLevelName ?? '').toLowerCase()
        )

        if (priorityLevel) {
          row.priorityLevel = priorityLevel?.value
        }

        const so = listSoCode.find((a: any) => String(a.code)?.toLowerCase() === String(row.socode ?? '')?.toLowerCase())
        if (!so && row?.socode !== '') {
          errors.push(connectString(t, ['SoNumber', 'incorrect']))
        } else if (prd) {
          row.soId = so?.id
          row.saleOrderNumber = so?.saleOrderCode
          row.customerCode = so?.customerCode
          row.customerName = so?.customerName
          row.customerId = so?.customerId
        }

        const vendor = listVendorCode.find((a: any) => String(a.code)?.toLowerCase() === String(row.vendorCode ?? '')?.toLowerCase())
        
        if (!vendor && row?.vendorCode !== '') {
          errors.push(connectString(t, ['Vendor', 'incorrect']))
        } else if (prd) {
          row.vendorId = vendor?.id
          row.vendorCode = vendor?.code
          row.vendorName = vendor?.name
        }

        const sector = listSectorCode.find((a: any) => String(a.code)?.toLowerCase() === String(row.sectorCode ?? '')?.toLowerCase())
        if (!sector && row?.sectorCode !== '') {
          errors.push(connectString(t, ['Sector', 'incorrect']))
        } else if (sector) {
          row.sectorId = sector?.id
          row.sectorCode = sector?.code
          row.sectorName = sector?.name
        }

        const employee = listEmployeeCode.find((a: any) => String(a.code)?.toLowerCase() === String(row.purchaseEmployeeCode ?? '')?.toLowerCase())

        if (!employee && row?.purchaseEmployeeCode !== '') {
          errors.push(connectString(t, ['EmployeePurchase', 'incorrect']))
        } else if (prd) {
          row.purchaseEmployeeId = employee?.value ?? employee?.id
          row.purchaseEmployeeName = employee?.label ?? employee?.name
          row.purchaseEmployeeCode = employee?.key ?? employee?.code
          row.asignedEmployeeId = employee?.value ?? employee?.id
          row.asignedEmployeeCode = employee?.key ?? employee?.code
          row.asignedEmployeeName = employee?.label ?? employee?.name
        }
        const parseDDMMYYYY = (value?: string) => {
          if (!value) { return undefined }

          const [dd, mm, yyyy] = value.split('/').map(Number)
          if (!dd || !mm || !yyyy) { return undefined }

          return new Date(yyyy, mm - 1, dd)
        }
        
        return ({
          // ..._prd,
          ...row,
          isValid: errors.length === 0,
          specificationCode: row?.specificationCode ?? '',
          description: row?.description ?? '',
          quantity: row?.quantity ?? 0,
          deliveryDate:typeof row.deliveryDate === 'string' ? parseDDMMYYYY(row.deliveryDate) : row.deliveryDate,
          note: (row?.note as string)?.replace('\r\n', '. ').replace('\n', '. '),
          errors
        })
      })

      setValue('step', 3)
      stepper.next()
      setDataValidate(newresult)
      setDataIllegal(newresult.filter((x: any) => !x.isValid))
      setDataValid(newresult.filter((x: any) => x.isValid))
      setloading2(false)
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
    setDataDetail([...(data ?? [])])
    handleModalImport()
  }

  const handleFormOpened = () => {
  }

  const handleModalClosed = () => {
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
        <Button className={`update-btn update-todo-item me-1 ${watch('step') !== 3 ? '' : 'd-none'}`} disabled={!getValues('file') || loading2} color="primary" onClick={handleSubmit(onSubmit)}>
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
    return arr.filter((a: any) => String(a.productCode ?? '')
      .toLowerCase()
      .includes(search.toLowerCase())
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
              api.excelApi.getExcelTemplate('IMPORT_SAMPLE_PURCHASE_REQUEST_ESVN')
                .then((rs: any) => {
                  const url = window.URL.createObjectURL(new Blob([rs]))
                  const link = document.createElement('a')
                  link.href = url
                  link.download = `${t('Sample file for importing purchase proposal details')}.xlsx`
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
                <Icon.ArrowLeftCircle fontSize={18} className='me-50' />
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
                <Icon.ArrowLeftCircle fontSize={18} className='me-50' />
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
              <NumericInputCustom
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
              columns={headerColumnsExcel1}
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

export const templateExportExcelError = (props: any) => {
  const { t } = useTranslation()
  const data = props[props.column.field]?.map((a: string) => connectString(t, a.split(' ')))
  return <div style={{ color: 'red' }}>
    {data?.map((a: any, i: number) => <div key={i}>
      <TooltipComponent content={a} className='cursor-pointer' style={{ textOverflow: 'ellipsis', overflow: 'hidden' }}>
        {a}
      </TooltipComponent>
    </div>)}
  </div>
}
export const headerColumnsExcel1: IGridColumns[] = [
  {
    field: 'row',
    headerText: "Row",
    visible: true,
    width: 70,
    freeze: 'Left',
    textAlign: 'Center'
  },
  {
    field: 'errors',
    headerText: "Listerror",
    visible: true,
    width: 350,
    maxWidth: 350,
    minWidth: 350,
    template: templateExportExcelError,
    freeze: 'Left'
  },
  {
    field: 'productCode',
    editType: 'string',
    headerText: 'ProductCodeNB',
    freeze: 'Left',
    width: 200,
    minWidth: 150,
    maxWidth: 450
  },
  {
    field: 'productName',
    headerText: "ProductNameNB",
    width: 300,
    minWidth: 250,
    maxWidth: 550,
    freeze: 'Left'
  },
  {
    field: 'productCodeNcc',
    editType: 'string',
    headerText: 'ProductCodeNCC',
    visible: true,
    width: 200,
    minWidth: 150,
    maxWidth: 450
  },
  {
    field: 'productNameNcc',
    headerText: "ProductNameNCC",
    width: 300,
    minWidth: 250,
    maxWidth: 550
  },
  {
    field: 'specificationCode',
    editType: 'text',
    headerText: 'Specification',
    width: 170,
    minWidth: 110,
    maxWidth: 200
  },
  {
    field: 'unitCode',
    editType: 'string',
    headerText: 'Unit',
    width: 130,
    minWidth: 100,
    maxWidth: 150
  },
  {
    field: 'quantity',
    editType: 'numeric',
    type: 'number',
    headerText: 'quantityRequestDes',
    width: 170,
    minWidth: 110,
    maxWidth: 200,
    textAlign: 'right'
  },
  // {
  //   field: 'subUnitCode',
  //   editType: 'string',
  //   headerText: 'UnitMainDes',
  //   width: 170,
  //   minWidth: 100,
  //   maxWidth: 200
  // },
  // {
  //   field: 'subQuantity',
  //   editType: 'numeric',
  //   type: 'number',
  //   headerText: 'QuantityExchange',
  //   width: 170,
  //   minWidth: 110,
  //   maxWidth: 200,
  //   template: numberQuantityTemplate
  // },
  {
    field: 'deliveryDate',
    type: 'date',
    editType: 'date',
    headerText: "DateNeed",
    width: 160,
    minWidth: 100,
    maxWidth: 150,
    template: (props: any) => {
      return props?.deliveryDate ? formatDate(props?.deliveryDate) : ''
    }
  },
  {
    field: 'description',
    type: 'string',
    editType: 'text',
    headerText: "IntendedUse",
    width: 200,
    minWidth: 160,
    maxWidth: 350
  },
  {
    field: 'priorityLevelName',
    editType: 'string',
    headerText: "RequestLevel",
    width: 160,
    minWidth: 160,
    maxWidth: 300
  },
  {
    field: 'socode',
    editType: 'string',
    headerText: "SoNumber",
    width: 200,
    minWidth: 100,
    maxWidth: 300
  },
  {
    field: 'vendorCode',
    editType: 'string',
    headerText: "Vendor",
    width: 300,
    minWidth: 160,
    maxWidth: 600
  },
  {
    field: 'sectorCode',
    editType: 'string',
    headerText: "Sector",
    width: 160,
    minWidth: 160,
    maxWidth: 300
  },
  {
    field: 'purchaseEmployeeCode',
    editType: 'string',
    headerText: "EmployeePurchase",
    width: 200,
    minWidth: 160,
    maxWidth: 300
  },
  {
    field: 'note',
    headerText: "Note",
    editType: 'text',
    visible: true,
    width: 300,
    minWidth: 200,
    maxWidth: 600
  }
]