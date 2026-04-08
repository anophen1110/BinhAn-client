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
import NumberInputCustom from "@components/input/input-number-customize-import"
import api from '@src/infra/api'
// ** Custom Components
import Wizard from '@components/wizard'
import { connectString } from '@src/utility/context/map-object'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { notificationError } from '@components/notifications'
import { IPurchaseContractDetailImportExcel } from '@src/domain/models/IPurchaseContractDetail'
import { IContext, PurchaseContractContext } from '../useContext'
import { removeDuplicateArray } from '@src/utility/hooks/removeDuplicateArray'
import { funcGetInventoryDetailByListId } from '@src/views/purchase-order/function/modal'
import GridTableTemplate2 from '@components/grid-table-template-2'
import { headerColumnsExcel } from '../columns'
import { getCurrentOrganizationId, typeDecimal } from '@src/utility/Utils'
import { userSubject } from '@src/configs/acl/ability'

const MySwal = withReactContent(Swal)

const ModalImportComponent = (props: any) => {
  const { t } = useTranslation()

  const {
    openModalImport,
    setOpenModalImport,
    setdataimport
  } = props
  const { windowSize
  } = useContext<IContext>(PurchaseContractContext)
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

  const defaultValues: IPurchaseContractDetailImportExcel = {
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
        then: yup.number().required(connectString(t, ['requestChoose', 'productCode'])).typeError(connectString(t, ['requestEnter', 'productCode']))
      }),
    unitCode: yup
      .number()
      .when('step', {
        is: 2,
        then: yup.number().required(connectString(t, ['requestChoose', 'Unit code'])).typeError(connectString(t, ['requestEnter', 'Unit code']))
      }),
    quantity: yup
      .number()
      .when('step', {
        is: 2,
        then: yup.number().required(connectString(t, ['requestChoose', 'quantity'])).typeError(connectString(t, ['requestEnter', 'quantity']))
      }),
    unitPrice: yup
      .number()
      .when('step', {
        is: 2,
        then: yup.number().required(connectString(t, ['requestChoose', 'unitPrice'])).typeError(connectString(t, ['requestEnter', 'unitPrice']))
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
  } = useForm<any>({
    defaultValues,
    mode: 'onChange',
    resolver: yupResolver(formSchema)
  })


  const listCol = [
    { error: errors.productCode, required: true, label: 'productCode', name: 'productCode' },
    { error: null, required: false, label: 'productName', name: 'productName' },
    { error: errors.unitCode, required: true, label: 'unitCode', name: 'unitCode' },
    { error: errors.quantity, required: true, label: 'purchaseQuantity', name: 'quantity' },
    { error: errors.unitPrice, required: true, label: 'unitPrice', name: 'unitPrice' },
    { error: null, required: false, label: 'percentDiscount', name: 'discountPercent' },
    { error: null, required: false, label: 'Tax', name: 'tax' },
    { error: null, required: false, label: 'Note', name: 'note' }

  ]


  const onSubmit = async (data: IPurchaseContractDetailImportExcel) => {

    if (getValues('step') === 1) {
      api.excelApi.getInfoColumn({
        file: data.file,
        headerRow: data.headerRow ?? 0,
        sheetId: data.sheetId ?? ""
      }).then((rs: any) => {
        if (rs.length === 0) {
          notificationError(t('Header row has no data'))
        } else {
          setValue('step', 2)
          stepper.next()
          setOptionField(rs)
          rs.forEach((a: any) => {

            const field = listCol.find((b: any) => a.label.replace(/\s*\(\*\)\s*/g, '') === t(`${b.label}`))
            if (field) {
              setValue(field?.name ?? '', a.value !== "" ? a.value : null)
            }

          })
        }
      }).catch(() => notificationError(t('getDataError')))
    } else if (getValues('step') === 2) {
      setValue('step', 3)
      stepper.next()
      api.purchaseContractApi.validateExcelApi({
        ...data,
        organizationId: getCurrentOrganizationId()
      }).then((rs: any) => {
        const newrs = rs?.map((a:any) => ({
          ...a, 
          quantity: a.quantity === '' ? '' : (+a.quantity).toFixed(typeDecimal('quantity')),
          unitPrice: a.unitPrice === '' ? '' : (+a.unitPrice).toFixed(typeDecimal('quantity')),
          discountPercent: a.discountPercent === '' ? '' : (+a.discountPercent).toFixed(typeDecimal('quantity'))
        }))
        setDataValidate(newrs)
        setDataIllegal(newrs.filter((x: any) => !x.isValid))
        setDataValid(newrs.filter((x: any) => x.isValid))
      }).catch(() => {
        notificationError(t("getDataError"))

      })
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
            handleAddContent(dataValid)
            stepper.next()
          }
        })
      } else {
        handleAddContent(dataValid)
        stepper.next()
      }
    }
  }

  const handleAddContent = async (data: any[]) => {
    const listId = removeDuplicateArray(data.filter((a: any) => a.isValid === true)?.map((a: any) => a.productId))
    const inventory = await funcGetInventoryDetailByListId(listId)
    const newdata = data.map((x: any) => {
      return ({
        ...x,
        stockQuantity: inventory.find((b: any) => x.productId === b.productId)?.stockQuantity ?? 0,
        unitPrice: x.unitPrice !== "" && x.unitPrice !== null ? parseFloat(x.unitPrice) : 0,
        discountPercent: x.discountPercent !== "" && x.discountPercent !== null ? parseFloat(x.discountPercent) : 0

      })
    })
    setdataimport(newdata)
    handleModalImport()
  }
  const handleModalImport = () => {
    setOpenModalImport(!openModalImport)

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
      setRowSelected([])
      setDataValidate([])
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
          {t('Nexts')}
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
          {dataIllegal.length} {t('Invalid')}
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

  const onChangeFile = (fileInput: any) => {
    api.excelApi.getInfoSheet({ file: fileInput })
      .then((rs: any) => {
        setValue('file', fileInput)
        setOptionSheetName(rs)
        if (rs.length > 0) {
          setValue('sheetId', rs[0].value)
        } else {
          setValue('sheetId', undefined)
        }
      }).catch(() => notificationError(t('getDataError')))
  }

  const [searchTerm, setSearchTerm] = useState<any>('')
  const searchAction = (arr:any[]) => {
    const search = (searchTerm ?? '')?.toLowerCase()
    return arr.filter((a:any) => (a.productCode as string)?.toLowerCase().includes(search) 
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
              api.templateApi.getTemplateFileApi('Mau_chi_tiet_hop_dong_mua_hang.xlsx')
                .then((rs: any) => {
                  const url = window.URL.createObjectURL(new Blob([rs]))
                  const link = document.createElement('a')
                  link.href = url
                  link.download = `${t('Mau_chi_tiet_hop_dong_mua_hang')}.xlsx`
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
                onChangeFile(e.dataTransfer.files[0])
              }
            }}>
            {getValues('file') ? <>
              <div className='mb-1 fs-5'>
                {getValues('file')?.name}
              </div>
              <Button tag={Label} outline className='me-75' size='md' color='primary'>
                <ArrowLeftCircle fontSize={18} className='me-50'></ArrowLeftCircle>
                {t('Select other file')}
                <Input
                  type='file'
                  onChange={(e: any) => {
                    onChangeFile(e.target.files[0])
                    e.target.value = null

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
                  onChangeFile(e.target.files[0])
                  e.target.value = null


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
        <div className="box form-box__border d-flex flex-column h-100">
          <h5 className='m-0 form-box__border--title'>{t('Validate data')}</h5>
          <div className='m-1 table-edit'>
            <GridTableTemplate2
              idTable='tableValidateExcel'
              resource='tableValidateExcel'
              height={450}
              toolbarTemplate={toolbarOptions}
              dataTable={resultView === 0 ? searchAction(dataValidate) : resultView === 1 ? searchAction(dataValid) : searchAction(dataIllegal)}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              columns={headerColumnsExcel}
              showToolbar={true}
              allowFilter={false}
              allowSort={false}
              allowResizing={true}
              showContextMenu={false}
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
        <ModalHeader typeModal={'Add'} handleModal={handleModalImport} title='Import excel' stageId={`${userSubject.PurchaseContract}_${"ImportExcel"}`} />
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