import { Fragment, useContext, useEffect, useRef, useState } from 'react'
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
import Wizard from '@components/wizard'
import { VendorContext, IContext } from './useContext'
import { headerColumnsExcel } from './columns'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { removeDuplicateArray } from '@src/utility/hooks/removeDuplicateArray'
import { validateEmail, validatePhone, checkIsNumber, excelDateToJSDate, renderFilter } from '@src/utility/Common'
import { generateUUID, getCurrentOrganizationId, typeDecimal } from '@src/utility/Utils'
import { IVendorDetailImportExcel } from '@src/domain/models/IVendorDetail'
import { messageBoxError, notificationError, notificationSuccess } from '@components/notifications'
import { findValueDuplicateByKey } from '@src/utility/hooks/findValueDuplicateByKey'
import { connectString } from '@src/utility/context/map-object'
import GridTableTemplate2 from '@components/grid-table-template-2'
import { useGroupVendor } from '../catalog/group-vendor/hooks'
import { getOption } from "@src/utility/stores/getOption"
import { useObject } from '../object/hook'
import { useCountry } from '../catalog/countries/hooks'
import { useStateProvince } from '../catalog/state-province/hooks'
import { useWard } from '../catalog/ward/hooks'
import { IExcelColumn } from '@src/domain/models/IModel'
import { userSubject } from '@src/configs/acl/ability'
import { IQueryFilter } from '@esvndev/es-react-table-interface/dist/interface'

const MySwal = withReactContent(Swal)

const ModalImportComponent = () => {
  const { t } = useTranslation()
  const { getObjectPagingApi, importExcelObjectApi } = useObject()
  const { getListGroupVendorApi } = useGroupVendor()
  const { getCountryPagingApi } = useCountry()
  const { getStateProvincePagingApi } = useStateProvince()
  // const { getDistrictPagingApi } = useDistrict()
  const { getWardPagingApi } = useWard()
  const optionTypeVendor = getOption({ name: 'LOAI_NCC' })
  // const optionStatusActive = getOption({name: 'TRANG_THAI_SU_DUNG'})

  const {
    windowSize,
    openModalImport,
    handleModalImport,
    setDataItem
  } = useContext<IContext>(VendorContext)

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
  const [optionCountry, setOptionCountry] = useState<any[]>([])
  // ** Ref
  const ref = useRef(null)

  const defaultValues: IVendorDetailImportExcel = {
    step: 1,
    headerRow: 8,
    fromRow: 0,
    toRow: 0
  }

  const formSchema = yup.object().shape({
    step: yup.number(),
    sheetId: yup
      .string()
      .when('step', {
        is: 1, then: yup.string().required(connectString(t, ['requestChoose', 'Sheet name']))
      }),
    headerRow: yup
      .number()
      .when('step', {
        is: 1, then: yup.number().required(connectString(t, ['requestEnter', 'Header row'])).typeError(connectString(t, ['requestEnter', 'Header row']))
      }),
    code: yup
      .number()
      .when('step', {
        is: 2, then: yup.number().required(connectString(t, ['requestChoose', 'vendorCodeDes'])).nullable().typeError(connectString(t, ['requestChoose', 'vendorNameDes']))
      }),
    name: yup
      .number()
      .when('step', {
        is: 2, then: yup.number().required(connectString(t, ['requestChoose', 'vendorNameDes'])).nullable().typeError(connectString(t, ['requestChoose', 'vendorNameDes']))
      }),
    typeName: yup
      .number()
      .when('step', {
        is: 2, then: yup.number().required(connectString(t, ['requestChoose', 'TypeVendor'])).nullable().typeError(connectString(t, ['requestChoose', 'TypeVendor']))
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
  } = useForm<IVendorDetailImportExcel>({
    defaultValues,
    mode: 'onChange',
    resolver: yupResolver(formSchema)
  })

  useEffect(() => {
    getCountryPagingApi({
      PageNumber: 1,
      PageSize: 500,
      Filter: 'status==1',
      Order: 'name;asc'
    }).unwrap()
      .then((rs: any) => {
        if (rs?.items) {
          setOptionCountry(rs?.items ?? [])
        } else {
          notificationError(t(t('getDataError')))
          setOptionCountry([])
        }
      })
  }, [])

  const getStateProvinceData = async (listName: any[]) => {
    const listKeyOr: any[] = ['name']
    const querySelect: any[] = []
    if (listName.length > 0) {
      listName.forEach((a: any) => {
        querySelect.unshift({ key: 'name', ope: '==', value: a, predicate: ';' })
      })
    }

    const str = renderFilter([], querySelect, listKeyOr, [])
    const d = await getStateProvincePagingApi({
      Filter: str,
      Order: '',
      PageNumber: 1,
      PageSize: 99999
    })
      .unwrap()
      .then((rs: any) => {
        return rs?.items ?? []
      })
    return d
  }

  // const getDistrictData = async (listName: any[]) => {
  //   const listKeyOr: any[] = ['name']
  //   const querySelect: any[] = []
  //   if (listName.length > 0) {
  //     listName.forEach((a: any) => {
  //       querySelect.unshift({ key: 'name', ope: '==', value: a, predicate: ';' })
  //     })
  //   }

  //   const str = renderFilter([], querySelect, listKeyOr, [])
  //   const d = await getDistrictPagingApi({
  //     Filter: str,
  //     Order: '',
  //     PageNumber: 1,
  //     PageSize: 99999
  //   })
  //     .unwrap()
  //     .then((rs: any) => {
  //       return rs?.items ?? []
  //     })
  //   return d
  // }

  const getWardData = async (listName: any[]) => {
    const listKeyOr: any[] = ['name']
    const querySelect: any[] = []
    if (listName.length > 0) {
      listName.forEach((a: any) => {
        querySelect.unshift({ key: 'name', ope: '==', value: a, predicate: ';' })
      })
    }

    const str = renderFilter([], querySelect, listKeyOr, [])
    const d = await getWardPagingApi({
      Filter: str,
      Order: '',
      PageNumber: 1,
      PageSize: 99999
    })
      .unwrap()
      .then((rs: any) => {
        return rs?.items ?? []
      })
    return d
  }
  const getDataPaymentTerm = async ({
    filter,
    order,
    pageNumber,
    pageSize,
    keyword
  }: {
    pageSize?: number
    pageNumber?: number
    filter?: IQueryFilter[]
    order?: string
    keyword?: string
  }) => {
    const f = filter ?? [
      { key: 'status', keyCode: 'status', ope: '==', value: 1, predicate: ';' },
      { key: 'organizationId', keyCode: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }
    ]

    const rs = await api.configApi.getdataview({
      ParaJson: JSON.stringify({
        PageNumber: pageNumber ?? 1,
        PageSize: pageSize ?? 100,
        Order: order,
        Filter: JSON.stringify(f),
        Keyword: keyword,
        ViewId: 'PaymentTerm',
        StateId: 'PaymentTerm'
      })
    })

    return (rs.data ?? []).map((a: any) => ({
      ...a,
      value: a.id,
      key: a.code,
      label: a.name
    }))
  }

  const getDataDeliveryCondition = async ({
    filter,
    order,
    pageNumber,
    pageSize,
    keyword
  }: {
    pageSize?: number
    pageNumber?: number
    filter?: IQueryFilter[]
    order?: string
    keyword?: string
  }) => {
    const f = filter ?? [
      { key: 'status', keyCode: 'status', ope: '==', value: 1, predicate: ';' },
      { key: 'type', keyCode: 'type', ope: '==', value: 1, predicate: ';' },
      { key: 'organizationId', keyCode: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }
    ]

    const rs = await api.configApi.getdataview({
      ParaJson: JSON.stringify({
        PageNumber: pageNumber ?? 1,
        PageSize: pageSize ?? 100,
        Order: order,
        Filter: JSON.stringify(f),
        Keyword: keyword,
        ViewId: 'Catalog',
        StateId: 'Catalog'
      })
    })

    return (rs.data ?? []).map((a: any) => ({
      ...a,
      value: a.id,
      key: a.code,
      label: a.name
    }))
  }

  //Cách tính hạn nợ
  const optionCalculateDebtLimit = [
    { value: 0, label: t('FromDateExportInvoice') },
    { value: 1, label: t('FromLastDayOfMonthExportInvoice') }
  ]
  const getVendorPaging = async (listPrdCode: any[], listTaxCode: any[]) => {
    
    const listKeyOr: any[] = ['code', 'taxCode']
    const querySelect: any[] = [{ key: "isEmployee", ope: "==", predicate: ";", value: false }, { key: "isVendor", ope: "==", predicate: ";", value: true }]
    if (listPrdCode.length > 0) {
      listPrdCode.forEach((a: any) => {
        querySelect.unshift({ key: 'code', ope: '==', value: a, predicate: ';' })
      })
    }
    if (listTaxCode.length > 0) {
      listTaxCode.forEach((a: any) => {
        querySelect.unshift({ key: 'taxCode', ope: '==', value: a, predicate: ';' })
      })
    }

    const str = renderFilter([], querySelect, listKeyOr, [])
    const d = await getObjectPagingApi({
      Filter: str,
      Order: '',
      PageNumber: 1,
      PageSize: 99999
    })
      .unwrap()
      .then((rs: any) => {
        return rs?.items ?? []
      })
    return d
  }
  const optionTypeScope = getOption({ name: 'ASG_TYPE_PROFESSION' })
  const listGender = getOption({ name: 'GIOI_TINH' })

  const listCol = [
    { error: errors.typeName, required: true, label: 'TypeVendor', name: 'typeName' },
    { error: null, required: false, label: 'isCustomer', name: 'isCustomer' },
    { error: errors.code, required: true, label: 'vendorCodeDes', name: 'code' },
    { error: null, required: false, label: 'Old  code', name: 'oldCustomerCode' },
    { error: errors.name, required: true, label: 'vendorNameDes', name: 'name' },
    { error: null, required: false, label: 'Short name', name: 'shortName' },

    //Doanh nghiệp
    { error: null, required: false, label: 'Tax code', name: 'taxCode' },
    { error: null, required: false, label: 'groupProduct', name: 'groupVendorName' },
    { error: null, required: false, label: 'businessSector', name: 'businessSector' },
    { error: null, required: false, label: 'productservice', name: 'companySize' },
    { error: null, required: false, label: 'Phone number', name: 'phone' },
    { error: null, required: false, label: 'Email', name: 'email' },
    { error: null, required: false, label: 'Website', name: 'website' },
    { error: null, required: false, label: 'fax', name: 'fax' },
    { error: null, required: false, label: 'establishedDate', name: 'establishedDate', type: 'date' },
    { error: null, required: false, label: 'Address', name: 'address' },
    { error: null, required: false, label: 'Locale', name: 'country' },
    { error: null, required: false, label: 'Province', name: 'province' },
    { error: null, required: false, label: 'Ward', name: 'ward' },

    //Cá nhân
    { error: null, required: false, label: 'Gender', name: 'gender' },
    { error: null, required: false, label: 'birthday', name: 'birthDay', type: 'date' },
    { error: null, required: false, label: 'idNumber', name: 'idNumber' },
    { error: null, required: false, label: 'issuanceDate', name: 'dateOfIssuanceId', type: 'date' },
    { error: null, required: false, label: 'issuancePlace', name: 'placeOfIssuanceId' },

    //Thông tin quản lý
    { error: null, required: false, label: 'paymentTerm', name: 'paymentTermCode' },
    { error: null, required: false, label: 'Deliveryconditions', name: 'deliveryConditionCode' },
    { error: null, required: false, label: 'DebtDay', name: 'debtDay' },
    { error: null, required: false, label: 'CalculateDebtLimit', name: 'calculatePayment' },
    { error: null, required: false, label: 'Note', name: 'note' }
  ]

  const onSubmit = async (data: IVendorDetailImportExcel) => {
    if (getValues('step') === 1) {
      const header: any[] = excelDataJson[(data.headerRow ?? 1) - 1]
      if (header.filter((x: any) => x !== '').length > 0) {
        setValue('toRow', excelDataJson.length)
        setValue('fromRow', (Number(watch('headerRow')) + 1))
        setValue('step', 2)
        stepper.next()
        const lowerCaseArr = header.map((item: any) => {
          // Kiểm tra xem item có tồn tại và là chuỗi không
          if ((item && typeof item === 'string') || item === '') {
            return item.toLowerCase().replace(/\s*\(\*\)\s*$/, '').trim()
          } else {
            // Trả về giá trị mặc định nếu không phải chuỗi hoặc là giá trị null/undefined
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
          const indexValue = data[key as keyof IVendorDetailImportExcel]
          const type = listCol.find((b: IExcelColumn) => b.name === key)?.type
          return [key, isNullOrUndefined(indexValue) ? undefined : type === 'number' ? (row[indexValue] === '' ? '' : Number(row[indexValue])) : row[(indexValue ?? 0)]?.toString()]
        }))
        obj.isCustomer = false
        obj.row = row[row.length - 1]
        obj.fieldId = generateUUID()
        return obj
      })
      //tìm code trùng trong file
      const duplicateCode = findValueDuplicateByKey(result, ['code'])
      const duplicateTaxCode = findValueDuplicateByKey(result, ['taxCode'])?.filter((a: any) => a.value !== '')

      //lấy dữ liệu NCC
      const listCode: any[] = removeDuplicateArray(result.map((a: any) => a.code))
      const listVendorExist: any[] = []
      for (let i: number = 1; i <= Math.floor(listCode.length / 100) + 1; i++) {
        const _rs = await getVendorPaging(listCode.filter((a: any, ind: number) => ind >= (i - 1) * 100 && ind <= ((i * 100) - 1)), [])
        listVendorExist.push(..._rs)
      }
      //mã số thuế
      const listTaxCode: any[] = removeDuplicateArray(result.map((a: any) => a.taxCode))
      const listTaxCodeExist: any[] = []
      for (let i: number = 1; i <= Math.floor(listTaxCode.length / 100) + 1; i++) {
        const _rs = await getVendorPaging([], listTaxCode.filter((a: any, ind: number) => ind >= (i - 1) * 100 && ind <= ((i * 100) - 1)))
        listTaxCodeExist.push(..._rs)
      }
      //quốc gia
      //tỉnh/tp
      const listStateProvince: any[] = removeDuplicateArray(result.map((a: any) => a.province))
      const listStateProvinceData: any[] = []
      for (let i: number = 1; i <= Math.floor(listStateProvince.length / 100) + 1; i++) {
        const _rs = await getStateProvinceData(listStateProvince.filter((a: any, ind: number) => ind >= (i - 1) * 100 && ind <= ((i * 100) - 1)))
        listStateProvinceData.push(..._rs)
      }
      //quận/huyện
      // const listDistrict: any[] = removeDuplicateArray(result.map((a: any) => a.district))
      // const listDistrictData: any[] = []
      // for (let i: number = 1; i <= Math.floor(listDistrict.length / 100) + 1; i++) {
      //   const _rs = await getDistrictData(listDistrict.filter((a: any, ind: number) => ind >= (i - 1) * 100 && ind <= ((i * 100) - 1)))
      //   listDistrictData.push(..._rs)
      // }
      //xã/phường
      const listWard: any[] = removeDuplicateArray(result.map((a: any) => a.ward))
      const listWardData: any[] = []
      for (let i: number = 1; i <= Math.floor(listWard.length / 100) + 1; i++) {
        const _rs = await getWardData(listWard.filter((a: any, ind: number) => ind >= (i - 1) * 100 && ind <= ((i * 100) - 1)))
        listWardData.push(..._rs)
      }
      
      //Điều khoản thanh toán 
      const options = await getDataPaymentTerm({
        pageSize: 100 // hoặc số đủ lớn
      })
      const listPaymentTerm: any[] = removeDuplicateArray(result.map((a: any) => a.paymentTermCode))
      const paymentTermSet = new Set(
        listPaymentTerm.map(x => x.toString().trim())
      )

      const listPaymentTermData = options.filter((x: any) => paymentTermSet.has(x.code) || paymentTermSet.has(x.name)
      )

      //Điều kiện giao hàng
      const optionDeliveryCondition = await getDataDeliveryCondition({
        pageSize: 100 // hoặc số đủ lớn
      })
      const listDeliveryCondition: any[] = removeDuplicateArray(result.map((a: any) => a.deliveryConditionCode))
      const deliveryConditionSet = new Set(
        listDeliveryCondition.map(x => x.toString().trim())
      )

      const listDeliveryConditionData = optionDeliveryCondition.filter((x: any) => deliveryConditionSet.has(x.code) || deliveryConditionSet.has(x.name)
      )

      //Cách tính hạn nợ
      const normalize = (v: any) => String(v ?? '').trim().toLowerCase()

      const calculateOptionMap = new Map<string, { value: any; label: any }>()

      optionCalculateDebtLimit.forEach((opt: any) => {
        const option = { value: opt.value, label: opt.label }

        calculateOptionMap.set(normalize(opt.label), option)
        calculateOptionMap.set(normalize(opt.value), option)
      })

      const listCalculateDebtLimitData: { value: any; label: any }[] = []

      result.forEach((row: any) => {
        const excelValue = normalize(row.calculatePayment)
        if (!excelValue) { return }

        const opt = calculateOptionMap.get(excelValue)
        if (!opt) { return }

        listCalculateDebtLimitData.push({
          value: opt.value,
          label: opt.label
        })
      })

      //Giới tính
      const normalizeGender = (v: any) => String(v ?? '').trim().toLowerCase()

      const genderOptionMap = new Map<string, { value: any; label: any }>()

      listGender.forEach((opt: any) => {
        const option = { value: opt.value, label: opt.label }

        genderOptionMap.set(normalize(opt.label), option)
        genderOptionMap.set(normalize(opt.value), option)
      })

      const listGenderData: { value: any; label: any }[] = []

      result.forEach((row: any) => {
        const excelValue = normalizeGender(row.gender)
        if (!excelValue) { return }

        const opt = genderOptionMap.get(excelValue)
        if (!opt) { return }

        listGenderData.push({
          value: opt.value,
          label: opt.label
        })
      })

      //Ngành nghề NCC
      const normalizeBusinessSector = (v: any) => String(v ?? '').trim().toLowerCase()

      const calculateBusinessSector = new Map<string, { value: any; label: any }>()

      optionTypeScope.forEach((opt: any) => {
        const option = { value: opt.value, label: opt.label }

        calculateBusinessSector.set(normalize(opt.label), option)
        calculateBusinessSector.set(normalize(opt.value), option)
      })

      const listBusinessSectorData: { value: any; label: any }[] = []

      result.forEach((row: any) => {
        const excelValue = normalizeBusinessSector(row.businessSector)
        if (!excelValue) { return }

        const opt = calculateBusinessSector.get(excelValue)
        if (!opt) { return }

        listBusinessSectorData.push({
          value: opt.value,
          label: opt.label
        })
      })

      //nhóm NCC
      const listGroupVendor = await getListGroupVendorApi().unwrap()
        .then((rs: any) => {
          return rs ?? []
        })
        .catch(() => notificationError(t(t('getDataError'))))

      // kiểm tra dữ liệu
      const newresult = await result.map((row: any) => {
        const errors: any = []

        listCol?.filter((f: any) => f?.required === true).forEach((f: any) => {
          if (row[f.name] === '') {
            errors.push(connectString(t, [f.label, 'isRequired']))
          }
        })

        listCol?.filter((f: any) => f?.type === 'number').forEach((f: any) => {
          if (!checkIsNumber(row[f.name]) && (getValues(f.name) ?? 0 > 0)) {
            errors.push(connectString(t, [f.label, 'notincorrectformat']))
          } else {
            row[f.name] = row[f.name] === '' ? '' : (+row[f.name]).toFixed(typeDecimal('quantity'))
          }
        })

        listCol?.filter((f: any) => f?.type === 'date').forEach((f: any) => {
          if (!checkIsNumber(row[f.name]) && (getValues(f.name) ?? 0 > 0)) {
            errors.push(connectString(t, [f.label, 'notincorrectformat']))
          } else {
            row[f.name] = row[f.name] === '' ? undefined : excelDateToJSDate(row[f.name])
          }
        })

        if (duplicateCode?.some(a => a.value === row?.code)) {
          errors.push(connectString(t, ['vendorCodeDes', 'isDuplicateOnTemplate']))
        }

        if (duplicateTaxCode?.some(a => a.value.toString() === row?.taxCode.toString())) {
          errors.push(connectString(t, ['Tax code', 'isDuplicateOnTemplate']))
        }

        if (listVendorExist?.some((a: any) => a.code === row.code)) {
          errors.push(connectString(t, ['vendorCodeDes', 'AlreadyExists']))
        }
        
        if (
          listTaxCodeExist?.some((a: any) => String(a?.taxCode ?? null) === String(row?.taxCode ?? null)
          )
        ) {
          errors.push(connectString(t, ['Tax code', 'AlreadyExists']))
        }

        //Điều khoản thanh toán
        const paymentTermCodeSet = new Set(
          listPaymentTermData?.map((x: any) => String(x?.code ?? '').trim()
          )
        )

        const paymentTermCode = String(row?.paymentTermCode ?? '').trim()

        if (paymentTermCode && !paymentTermCodeSet.has(paymentTermCode)) {
          errors.push(connectString(t, ['paymentTerm', 'Invalid']))
        }

        //Điều kiện giao hàng
        const deliveryConditionCodeSet = new Set(
          listDeliveryConditionData?.map((x: any) => String(x?.code ?? '').trim()
          )
        )

        const deliveryConditionCode = String(row?.deliveryConditionCode ?? '').trim()

        if (deliveryConditionCode && !deliveryConditionCodeSet.has(deliveryConditionCode)) {
          errors.push(connectString(t, ['Deliveryconditions', 'Invalid']))
        }

        //Cách tính hạn nợ
        const calculateDebtLimitSet = new Set(
          listCalculateDebtLimitData?.map((x: any) => String(x?.label ?? '').trim()
          )
        )

        const calculateDebtLimit = String(row?.calculatePayment ?? '').trim()
        
        if (calculateDebtLimit && !calculateDebtLimitSet.has(calculateDebtLimit)) {
          errors.push(connectString(t, ['CalculateDebtLimit', 'Invalid']))
        }

        //Ngành nghề NCC
        const businessSectorSet = new Set(
          listCalculateDebtLimitData?.map((x: any) => String(x?.label ?? '').trim()
          )
        )

        const businessSector = String(row?.businessSector ?? '').trim()
        
        if (businessSector && !businessSectorSet.has(businessSector)) {
          errors.push(connectString(t, ['businessSector', 'Invalid']))
        }

        //Quốc gia
        const country = optionCountry?.find((a: any) => a.name === row.country)
        if ((getValues('country') ?? 0 > 0) && isNullOrUndefined(country) && row?.country !== '') {
          errors.push(connectString(t, ['Country', 'notincorrectformat']))
        }
        // if ((getValues('province') ?? 0 > 0) && row?.country !== '' && row?.province !== '' && !listStateProvinceData?.some((a: any) => a.name?.toLowerCase() === (row?.province ?? '').toLowerCase() && a.countryId === country?.id)) {
        //   errors.push(connectString(t, ['Province', 'IsNotExist', 'in', 'Country']))
        // }

        // const province = listStateProvinceData?.find((a: any) => a.name === row.province)
        // if ((getValues('district') ?? 0 > 0) && row?.province !== '' && row?.district !== '' && !listDistrictData?.some((a: any) => a.name?.toLowerCase() === (row?.district ?? '').toLowerCase() && a.stateProvinceId === province?.id)) {
        //   errors.push(connectString(t, ['District', 'IsNotExist', 'in', 'Province']))
        // }
        
        // const district = listDistrictData?.find((a: any) => a.name === row.district)
        // if ((getValues('ward') ?? 0 > 0) && row?.district !== '' && row?.ward !== '' && !listWardData?.some((a: any) => a.name?.toLowerCase() === (row?.ward ?? '').toLowerCase() && a.districtId === district?.id)) {
        //   errors.push(connectString(t, ['Ward', 'IsNotExist', 'in', 'District']))
        // }

        const type = optionTypeVendor.find((a: any) => a.label?.toLowerCase() === row?.typeName.toLowerCase())
        if (isNullOrUndefined(type) && row?.typeName !== '') {
          errors.push(connectString(t, ['TypeVendor', 'notincorrectformat']))
        }

        // const status = optionStatusActive.find((a: any) => a.label?.toLowerCase() === row?.statusName.toLowerCase())
        // if ((getValues('status') ?? 0 > 0) && isNullOrUndefined(status) && row?.statusName !== '') {
        //   errors.push(connectString(t, ['Status', 'isRequired']))
        // }

        const groupVendor = listGroupVendor.find((a: any) => a.label?.toLowerCase() === row?.groupVendorName.toLowerCase())
        if ((getValues('groupVendorName') ?? 0 > 0) && isNullOrUndefined(groupVendor) && row?.groupVendorName !== '') {
          errors.push(connectString(t, ['groupVendor', 'notincorrectformat']))
        }

        if ((getValues('email') ?? 0 > 0)) {
          if (row?.email !== '') {
            if (!validateEmail(row?.email ?? '')) {
              errors.push(connectString(t, ['Email', 'notincorrectformat']))
            }
          }
        }

        if ((getValues('phone') ?? 0 > 0)) {
          if (row?.phone !== '' && !validatePhone(row?.phone ?? '')) {
            errors.push(connectString(t, ['Phone number', 'notincorrectformat']))
          }
        }

        if ((getValues('birthDay') ?? 0 > 0)) {
          if (row?.birthDay !== '' && (+row?.birthDay < 0 || +row?.birthDay > 31)) {
            errors.push(connectString(t, ['BirthDay', 'notincorrectformat']))
          }
        }
        const calculatePaymentOption = row?.calculatePayment !== null && row?.calculatePayment !== '' ? optionCalculateDebtLimit.find(
          (x: any) => normalize(x.label) === normalize(row.calculatePayment) ||
          normalize(x.value) === normalize(row.calculatePayment)
        ) : undefined

        const businessSectorOption = row?.businessSector !== null && row?.businessSector !== '' ? optionTypeScope.find(
          (x: any) => normalize(x.label) === normalize(row.businessSector) ||
          normalize(x.value) === normalize(row.businessSector)
        ) : undefined

        return ({
          ...row,
          
          groupVendorId: groupVendor?.value,
          groupVendorName: row?.groupVendorName === '' ? undefined : row?.groupVendorName,
          calculatePayment: calculatePaymentOption?.value,
          businessSector: String(businessSectorOption?.value),
          status: 1,
          type: type?.value,
          isVendor: true,
          isEmployee: false,
          isValid: errors.length === 0,
          errors
        })
      })
      setValue('step', 3)
      stepper.next()
      setDataValidate(newresult)
      setDataIllegal(newresult.filter((x: any) => !x.isValid))
      setDataValid(newresult.filter((x: any) => x.isValid))
      console.log("newresult", newresult)
      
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
            return
            handleAddMaintenanceContent(dataValid)
          }
        })
      } else {
        return
        handleAddMaintenanceContent(dataValid)
      }
    }
  }

  const handleAddMaintenanceContent = (data: any[]) => {
    const render = async () => {
      //lấy dữ liệu NCC
      const listCode: any[] = removeDuplicateArray(data.map((a: any) => a.code))
      const listVendorExist: any[] = []
      for (let i: number = 1; i <= Math.floor(listCode.length / 100) + 1; i++) {
        const _rs = await getVendorPaging(listCode.filter((a: any, ind: number) => ind >= (i - 1) * 100 && ind <= ((i * 100) - 1)), [])
        listVendorExist.push(..._rs)
      }
      for (let i: number = 0; i < (data ?? []).length; i++) {
        const rowIndex = i + 1
        const row: any = (data ?? [])[i]
        const item = listVendorExist?.find((a: any) => a.code === row.code)
        if (item) {
          messageBoxError(t, connectString(t, ['Row', rowIndex.toString(), ': ', 'vendorCodeDes', item.code, 'AlreadyExists']))
          return
        }
      }

      data.forEach((item: any) => {
        Object.keys(item).forEach((name: string) => {
          if (item[name] === '' || isNullOrUndefined(item[name])) {
            delete item[name as any]
          }
        })
      })

      const obj: any = {
        organizationId: getCurrentOrganizationId(),
        list: data
      }
      importExcelObjectApi(obj)
        .unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            handleModalClosed()
            handleModalImport()
            notificationSuccess(t('addSuccess'))
          } else {
            notificationError(t(rs.errors[0].errorMessage))
          }
        })
        .catch()
    }
    render()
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
    const worksheet = workbook.Sheets[workbook.SheetNames[0]]
    setValue('sheetId', workbook.SheetNames[0])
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
    return arr.filter((a: any) => (a.code as string)?.toLowerCase().includes(search)
      || (a.name as string)?.toLowerCase().includes(search)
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
              api.templateApi.getTemplateFileApi('ImportNCC.xlsx')
                .then((rs: any) => {
                  const url = window.URL.createObjectURL(new Blob([rs]))
                  const link = document.createElement('a')
                  link.href = url
                  link.download = `${t('ImportNCC')}.xlsx`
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
        <ModalHeader typeModal={'Add'} handleModal={handleModalImport} title='Import excel' stageId={`${userSubject.Vendor}_${"ImportExcel"}`} />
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