import { Dispatch, Fragment, SetStateAction, useEffect, useRef, useState } from 'react'
import { Badge, Button, Col, Form, Input, Label, Modal, ModalBody, Row } from 'reactstrap'
import ModalHeader from '@components/modal-header'
import Scrollbars from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import * as yup from "yup"
import * as Icon from "becoxy-icons"
import { yupResolver } from '@hookform/resolvers/yup'
import { SelectBox } from '@components/select'
import api from '@src/infra/api'
import * as XLSX from "xlsx"
import Wizard from '@components/wizard'
import { isNullOrUndefined, isStringNullOrEmpty } from '@src/utility/hooks/isNullOrUndefined'
import { convertToLocalDate, getCurrentOrganizationId, numericFormatted } from '@src/utility/Utils'
import { messageBox, notificationError, notificationSuccess } from '@components/notifications'
import NumericInputCustom from '@components/input/numeric-input'
import { TooltipComponent } from '@syncfusion/ej2-react-popups'
import { GridComponent } from 'es-grid-template'
import { connectString } from '@src/utility/context/map-object'
import { checkIsNumber, excelDateToJSDate } from '@src/utility/Common'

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
  windowSize: any
  setReloadTable?: Dispatch<SetStateAction<number>>
  N: string
  S: string
  importClient?: boolean
  screen?: string
  exportTemplate?: string
}
interface ITab {
  value: any
  label: any
  headerRow: any
  requiredData: any
  option?: any[]
  listColumn?: any[]
  dataJson?: any[]
  sheetName?: any
  toRow?: any
  fromRow?: any
  result?: any[]
  dataIllegal?: any[]
  dataValid?: any[]
  dataValidate?: any[]
}
interface IError {
  rownumber: number
  sheetName: string
  error: string
}
interface IOptionSheet { value: any, label: any, i: any, dataJson: any[], header: any[] }

const ModalImportComponentOverview = (prop: IProps) => {
  const {
    openModalImport,
    handleModalImport,
    windowSize,
    setReloadTable,
    S,
    N,
    importClient,
    setDataDetail,
    screen, exportTemplate
  } = prop
  const { t } = useTranslation()
  const lang = window.localStorage.getItem('i18nextLng') || 'vi'
  const [optionSheetName, setOptionSheetName] = useState<IOptionSheet[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const [optionField, setOptionField] = useState<{ value: any, label: any }[]>([])
  const [resultView, setResultView] = useState(0)
  const [stepper, setStepper] = useState<any>(null)
  const [selectedTab, setSelectedTab] = useState<any>()
  const [listTab, setListTab] = useState<ITab[]>([])
  const [column, setColumn] = useState<any[]>([])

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

  useEffect(() => {
    if (openModalImport) {
      api.dashboardApi.getDataApi({
        JData: JSON.stringify({
          Type: 'Get_data',
          OrganizationId: getCurrentOrganizationId(),
          Screen: screen
        }),
        Type: 'ImportExcel',
        N,
        S
      }).then((obj: any) => {
        const _listColumn: any = {}
        const _new_list_tab = obj?.listTab?.map((a: any) => {
          const listColumn = obj?.listKey?.filter((b: any) => a?.value === b?.tab_value)
          _listColumn[a?.value] = listColumn
          a.listColumn = listColumn
          return a
        })
        setListTab(_new_list_tab ?? [])
        setSelectedTab(_new_list_tab?.[0])
      })
    }
  }, [openModalImport])

  useEffect(() => {
    if (selectedTab && optionSheetName) {
      setValue('sheetId', selectedTab?.sheetName)
      setValue('headerRow', selectedTab?.headerRow)
      selectedTab.listColumn?.forEach((a: any) => {
        setValue(a.name, a.indexLabel)
      })
      setOptionField(selectedTab.option ?? [])
    }
  }, [selectedTab, optionSheetName])

  const [loading2, setloading2] = useState(false)
  interface IExcelColumn {
    error?: any
    required: boolean
    label: string
    name: string
    type?: string
    min?: number
    visible?: boolean
  }
  const numericFormattedValues = [
    'exchangeMoney',
    'overseaMoney',
    'unitPriceExchange',
    'unitPriceOversea',
    'quantity',
    'rate',
    'ratio',
    'allocationRatio',
    'so_cong',
    'number'
  ] as const

  const onSubmit = async () => {
    if (getValues('step') === 1) {
      const new_list_tab: any[] = listTab.map((a) => {
        const _dataJson = optionSheetName.find(b => b?.value === a.sheetName)?.dataJson ?? []
        const headerRow = a?.headerRow        
        const _header: any[] = _dataJson?.[headerRow - 1] ?? []
        console.log(_header)
        const _data: any[] = _dataJson.filter((b: any, i) => b?.some((c: any) => c !== null && (c ?? '').toString()?.trim() !== '') && i >= headerRow - 1) ?? []
        if (_header.filter((x: any) => x !== '').length > 0) {
          const _optionField = _header.map((item: any, i: number) => ({ value: i, label: item })).filter(item => !isStringNullOrEmpty(item.label))
          if (a.value === selectedTab?.value) {
            setValue('step', 2)
            setOptionField(_optionField)
            stepper.next()
          }

          const lowerCaseArr = _header.map((item: any) => {
            // Kiểm tra xem item có tồn tại và là chuỗi không          
            if (item && typeof item === 'string') {
              return item.toLowerCase().replace(/\s*\(\*\)\s*$/, '').trim()
            }
          })

          const new_list_column = a.listColumn?.map((e: any) => {
            const index = lowerCaseArr.indexOf((t(e.label)).toLowerCase().replace(/\s*\(\*\)\s*$/, '').trim())
            if (a.value === selectedTab?.value) {
              if (index >= 0) {
                setValue(e.name, index)
              } else {
                setValue(e.name, undefined)
              }
            }
            e.indexLabel = index
            return e
          })
          a.option = _optionField
          a.listColumn = new_list_column
          a.dataJson = _data
          return a
        } else {
          notificationError(t('Header row has no data'))
        }
        return a
      }) ?? []
      setListTab([...new_list_tab])
      setSelectedTab(new_list_tab[0])
    } else if (getValues('step') === 2) {
      setloading2(true)
      const err: IError[] = []
      const _render = async () => {
        const _rowData = await listTab.map(a => {
          
          const _dataJson: any[] = a?.dataJson ?? []
          const _data = _dataJson.map((b: any, i: number) => [...b, i + 1]).splice(1)
          const keys = a.listColumn?.map((b: any) => b.name) ?? []
          const values: any = {}

          a.listColumn?.forEach((b: any) => {
            values[b.name] = b.indexLabel
          })

          const result: any[] = _data.map((row: any[], i: number) => {
            const obj = Object.fromEntries(keys.map((key: any) => [key, isNullOrUndefined(values[key]) ? undefined : row[(values[key] ?? 0)]]))
            obj.sheetName = a.label
            obj.rownumber = i
            //check field required            
            a.listColumn?.filter((f: any) => f?.required === true).forEach((f: any) => {
              if (isStringNullOrEmpty(obj[f.name])) {
                err.push({
                  error: connectString(t, [f.label, 'isRequired']),
                  rownumber: i,
                  sheetName: a.label
                })
              }
            })
            //check format number
            a.listColumn?.filter((f: any) => numericFormattedValues.includes(f?.type)).forEach((f: any) => {
              if (!checkIsNumber(obj[f.name]) && (getValues(f.name) ?? 0 > 0)) {
                err.push({
                  error: connectString(t, [f.label, 'notincorrectformat']),
                  rownumber: i,
                  sheetName: a.label
                })
              } else if (+obj[f.name] < 0) {
                err.push({
                  error: connectString(t, [f.label, 'must>=', '0']),
                  rownumber: i,
                  sheetName: a.label
                })
              }
            })
            //check format date
            a.listColumn?.filter((f: any) => f?.type === 'date').forEach((f: any) => {
              if (!checkIsNumber(obj[f.name]) && (getValues(f.name) ?? 0 > 0)) {
                err.push({
                  error: connectString(t, [f.label, 'notincorrectformat']),
                  rownumber: i,
                  sheetName: a.label
                })
              } else {
                obj[f.name] = isStringNullOrEmpty(obj[f.name]) ? undefined : convertToLocalDate(excelDateToJSDate(obj[f.name]))
              }
            })
            return obj
          })

          return {
            sheetName: a.label,
            json: JSON.stringify(result)
          }
        }).flatMap(a => a)
        console.log(_rowData)
        
        const _ = await api.dashboardApi.getDataApi({
          JData: JSON.stringify({
            Type: 'Check_data',
            OrganizationId: getCurrentOrganizationId(),
            Screen: screen,
            Data: JSON.stringify(_rowData)
          }),
          Type: 'ImportExcel',
          N,
          S
        }).then((obj: any) => {
          return obj
        }).catch(() => {
          setloading2(false)
          return {}
        })
        return _
      }
      
      const result_check = await _render()
      const _result = JSON.parse(result_check?.result)

      const option_check: {
        value: string,
        key_value: string,
        key_map: string,
        errorMassage: string,
        sheetName?: string,
        option: any[]
      }[] = result_check?.option?.map((a: any) => ({ ...a, option: JSON.parse(a?.value ?? [])?.map((b: any) => ({ ...b, label: t(b?.label) })) })) ?? []
      interface IKeyMapping { key: string, key_relation: string, key_map: string }
      const key_mapping: IKeyMapping[] = result_check?.key_mapping ?? []

      const new_list_tab = listTab.map((tab) => {
        const err_result = [...err, ...(result_check?.errors?.filter((b: any) => b.sheetName === tab.label) ?? [])]
        const this_sheet_option = option_check.filter(o => o?.sheetName === tab.label)
        const new_result = _result?.[tab.label]?.map((a: any) => {
          const _inner_error: any[] = []
          option_check.forEach(b => {
            if (isStringNullOrEmpty(a?.[b?.key_value])) {
              return
            }
            if (this_sheet_option.some(to => to.key_value === b.key_value) && isStringNullOrEmpty(b.sheetName)) {
              return
            }

            const _item: any = b?.option?.find((c: any) => c?.[b?.key_map ?? 'label']?.toLowerCase()?.trim() === (a?.[b?.key_value] ?? '')?.toString()?.toLowerCase().trim())
            a[`${b?.key_value}__Text`] = a?.[b?.key_value]
            if (!isNullOrUndefined(_item)) {
              key_mapping.filter(d => d.key_relation === b?.key_value).forEach(e => {
                a[e?.key] = _item?.[e?.key_map]
              })
            } else {
              _inner_error.push(b?.errorMassage)
            }
          })

          const _e: any[] = err_result.filter(b => b.rownumber === a.rownumber && a.sheetName === b.sheetName).map(b => b.error)
          a.isValid = _e.length + _inner_error.length === 0
          a.error = [..._e, ..._inner_error]
          return a
        }) ?? []

        tab.dataValidate = new_result
        tab.dataIllegal = new_result.filter((x: any) => !x.isValid) ?? []
        tab.dataValid = new_result.filter((x: any) => x.isValid) ?? []
        tab.result = new_result
        return tab
      })
      setSelectedTab(new_list_tab.find(a => a.value === selectedTab?.value))
      setListTab([...new_list_tab])
      setValue('step', 3)
      stepper.next()
      setloading2(false)
    } else if (getValues('step') === 3) {
      const checkRequiredData: any[] = []
      const countRowErr: { sheetName: string, count: number }[] = []
      const _data = listTab.map(a => {
        if (a.requiredData && a.dataValid?.length === 0) {
          checkRequiredData.push(a.label)
        }
        countRowErr.push({
          sheetName: a.label,
          count: a.dataIllegal?.length ?? 0
        })

        return {
          sheetName: a.label,
          json: importClient ? a.dataValid : JSON.stringify(a.dataValid)
        }
      })
      if (checkRequiredData.length > 0) {
        messageBox({
          t,
          message: `Dữ liệu tab ${checkRequiredData.join(' ,')} không được trống!`,
          showConfirm: false,
          icon: 'error',
          textCancel: t('Close')
        })
        return
      }
      let content_error: any = ''
      if (countRowErr.some(a => a.count > 0)) {
        content_error = <table className='table table-bordered'>
          <tbody>
            <tr>
              <td width={150}>Tab</td>
              <td width={1000}>Nội dung</td>
            </tr>
            {countRowErr.filter(a => a.count > 0)?.map((b, i) => {
              return <tr key={i}>
                <td>{b?.sheetName}</td>
                <td>{b?.count} {t('dòng còn lỗi')}</td>
              </tr>
            })}
          </tbody>
        </table>
      }

      if (content_error !== '') {
        messageBox({
          t,
          html: content_error,
          textConfirm: t("import only valid lines"),
          textCancel: t('Cancel'),
          handle: () => handleAddMaintenanceContent(_data),
          title: t("Confirm")
        })
      } else {
        handleAddMaintenanceContent(_data)
      }
    }
  }

  const handleAddMaintenanceContent = async (data: any[]) => {
    if (importClient) {
      setDataDetail(data)
      notificationSuccess(t('ImportSuccessful'))
      handleModalImport()
      return
    }
    if (setReloadTable) {
      setReloadTable(0)
    }
    await api.dashboardApi.getDataApi({
      JData: JSON.stringify({
        Type: 'Add_data',
        OrganizationId: getCurrentOrganizationId(),
        Screen: screen,
        Data: JSON.stringify(data)
      }),
      Type: 'ImportExcel',
      N,
      S
    }).then((obj: any) => {
      if ((obj?.errors?.length > 0)) {
        const content_error: any = <table className='table table-bordered'>
          <tbody>
            <tr>
              <td width={150}>Tab</td>
              <td width={1000}>Nội dung</td>
            </tr>
            {obj?.errors?.map((b: any) => {
              return <tr>
                <td>{b?.sheetName}</td>
                <td>{b?.error}</td>
              </tr>
            })}
          </tbody>
        </table>

        messageBox({
          t,
          html: content_error,
          showConfirm: false,
          icon: 'error',
          textCancel: t('Close')
        })
        return
      }
      notificationSuccess(t('ImportSuccessful'))
      handleModalImport()
      if (setReloadTable) {
        setReloadTable(1)
      }
    }).catch((obj: any) => {
      console.log(obj)
      if (setReloadTable) {
        setReloadTable(2)
      }
    })
  }

  const handleFormOpened = () => {
  }

  const handleModalClosed = () => {
    clearErrors()
    reset()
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
        {watch('step') < 4 && <Button disabled={!getValues('file')} color="primary" outline className="update-btn update-todo-item me-1" onClick={handleBackStep}>
          {t('Back')}
        </Button>}
        {watch('step') < 3 && <Button className={`update-btn update-todo-item me-1`} disabled={!getValues('file') || loading2} color="primary" onClick={handleSubmit(onSubmit)}>
          {t('Next')}
        </Button>}
        {watch('step') === 3 && <Button className={`update-btn update-todo-item me-1`} color="primary" onClick={handleSubmit(onSubmit)}>
          {t('importData')}
        </Button>}
        <Button color="secondary" onClick={handleModalImport} outline className={`me-1`}>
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

  const templateExportExcelError = (props: any) => {
    return <div style={{ color: 'red' }}>
      {props?.rowData?.error?.map((a: any, i: number) => <div key={i}>
        <TooltipComponent content={a} className='cursor-pointer' style={{ textOverflow: 'ellipsis', overflow: 'hidden' }}>
          {a}
        </TooltipComponent>
      </div>)}
    </div>
  }
  const renderColumn = (): any => {
    const column = selectedTab?.listColumn?.filter((a: any) => !isStringNullOrEmpty(a.name))?.map((a: any) => {

      const c: any = {
        field: a.name,
        dataIndex: a.name,
        headerText: a.label,
        width: a?.width ? a?.width : a?.type === 'date' ? 120 : numericFormattedValues.includes(a?.type) ? 100 : 150,
        fixed: a?.fixed ? 'left' : undefined
      }
      if (numericFormattedValues.includes(a?.type)) {
        c.textAlign = 'right'
        c.typeFilter = "Number"
        c.type = "number"
        c.template = (props: any) => {
          return numericFormatted({ value: props?.rowData?.[a.name], type: a?.type === 'number' ? 'quantity' : a?.type })
        }
      } else if (a.type === 'date') {
        c.typeFilter = "DateRange"
        c.type = a.type
        // c.template = (props: any) => {
        //   return formatDate(props?.rowData?.[a.name])
        // }
      } else if (a.type === 'bool' || a.type === 'boolean') {
        c.textAlign = 'center'
        c.template = (props: any) => {
          return props?.rowData?.[a.name] ? 1 : 0
        }
      } else {
        c.template = (props: any) => {
          return props?.rowData?.[`${a.name}__Text`] ?? props?.rowData?.[a.name]
        }
      }
      return c
    }) ?? []

    return [
      {
        headerText: "STT",
        field: "#",
        fixed: 'left',
        headerTextAlign: 'center',
        textAlign: 'left',
        width: 50
      },
      {
        field: 'errors',
        headerText: t("Listerror"),
        visible: true,
        width: 350,
        maxWidth: 350,
        minWidth: 350,
        template: templateExportExcelError,
        fixed: 'left',
        allowSortering: false,
        allowFiltering: false
      },
      ...column
    ]
  }

  useEffect(() => {
    setColumn(renderColumn())
  }, [selectedTab?.listColumn])

  const readExcel = async (fileInput: any) => {
    setValue('file', fileInput)
    const data = await fileInput.arrayBuffer()
    const _workbook = XLSX.read(data)
    // Chọn trang tính dựa trên sheetIndex
    const selectedSheetName = _workbook.SheetNames[0]
    setValue('sheetId', selectedSheetName)
    const _data: any = {}
    const _header: any = {}
    _workbook.SheetNames.forEach((a: string, i: number) => {
      const _array_data = XLSX.utils.sheet_to_json(_workbook.Sheets[a], {
        header: 1,
        defval: null
      })
      _data[i] = _array_data
    })
    const new_listTab: ITab[] = listTab.map((p: any) => ({ ...p, sheetName: _workbook.SheetNames[p?.value] }))
    setListTab([...new_listTab])
    setSelectedTab({ ...(new_listTab?.[0] ?? {}) })
    setOptionSheetName(_workbook.SheetNames.map((a: string, i: number) => ({ value: a, label: a, i, header: _header[i], dataJson: _data[i] })))

  }

  const selectSheet = async (sheet: any) => {
    setSelectedTab((prev: ITab) => ({ ...prev, sheetName: sheet.value }))
    setListTab((prev) => {
      return prev.map((i: any) => {
        if (i.value === selectedTab?.value) {
          return { ...i, sheetName: sheet.value }
        }
        return i
      })
    })
  }
  
  const renderContent = (content: any) => {
    return <div>
      {listTab?.length > 0 && <div className='item-tab-import'>
        {
          listTab.map((a: any) => {
            return <span className={`item b-b-1 me-1 ${selectedTab?.value === a?.value ? 'item-active' : ''}`} key={a?.value} onClick={() => setSelectedTab(a)}>
              {a?.label}
            </span>
          })
        }
      </div>}
      <div >
        {content()}
      </div>
    </div>
  }

  const steps = [
    {
      id: 'upload-file',
      title: t('Upload file'),
      content: <Fragment>
        <div className='box form-box__border mb-0'>
          <h5 className='m-0 form-box__border--title'>{t('Upload file')}</h5>
          {renderContent(() => {
            return <div>
              <Button color="link"
                onClick={() => {
                  api.excelApi.getExcelTemplate(exportTemplate ?? '')
                    .then((rs: any) => {
                      const url = window.URL.createObjectURL(new Blob([rs]))
                      const link = document.createElement('a')
                      link.href = url
                      link.download = `${t('File mẫu import')} ${document.title}.xlsx`
                      document.body.appendChild(link)
                      link.click()
                      document.body.removeChild(link)
                    })
                }}>
                <Icon.Download fontSize={14} className='me-50' />
                {t('Download sample file')}
              </Button>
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
                    callback={(a: any) => {
                      setSelectedTab((prev: ITab) => ({ ...prev, headerRow: a }))
                      setListTab((prev) => {
                        return prev.map((i: any) => {
                          if (i.value === selectedTab?.value) {
                            return { ...i, headerRow: a }
                          }
                          return i
                        })
                      })
                    }}
                  />
                </Col>
              </Row>
            </div>
          })}
        </div>
      </Fragment>
    },
    {
      id: 'merge-data',
      title: t('Merge data fields'),
      content: <Fragment>
        <div className='box form-box__border mb-0'>
          <h5 className='m-0 form-box__border--title'>{t('Merge data fields')}</h5>
          {renderContent(() => {
            return <div>
              {selectedTab?.listColumn?.map((row: any, index: number) => {
                return <Row key={index} className={`${getValues('file') ? '' : 'd-none'} m-0 gy-50 pb-50 bb-1`}>
                  <Col lg={6} md={12} xs={12}>
                    <Label className={`form-label-semi-bold ${row.required ? 'text-color-required' : ''}`}>
                      {t(row.label)}:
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
                      options={optionField}
                      placeholder={t("Select information field")}
                      callback={(val: any) => {
                        const new_col = [...(selectedTab?.listColumn ?? [])]
                        const index = selectedTab?.listColumn?.findIndex((i: any) => i.label === row?.label) ?? 10000
                        new_col[index].indexLabel = val?.value
                        setSelectedTab({ ...selectedTab, listColumn: new_col })
                        setListTab((prev) => {
                          const new_list = [...prev]
                          const idx = prev.findIndex((i: any) => i.value === selectedTab?.value)
                          new_list[idx].listColumn = new_col
                          return new_list
                        })
                      }}
                    />
                  </Col>
                </Row>
              })}
            </div>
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
          {renderContent(() => {
            return <div className='m-1'>
              <GridComponent
                key={'listImport'}
                lang={lang}
                columns={column}
                dataSource={(resultView === 0 ? selectedTab?.dataValidate : resultView === 1 ? selectedTab?.dataValid : selectedTab?.dataIllegal) ?? []}
                minHeight={windowSize.innerHeight - 370}
                allowResizing
                allowFiltering
                allowSortering
                toolbarItems={[
                  {
                    template: <div >
                      <Badge className='text-capitalize mx-50' style={{ fontSize: '12px' }} color={`${resultView === 0 ? 'info' : 'light-info'}`} pill onClick={() => setResultView(0)}>
                        {selectedTab?.dataValidate?.length} {t('All')}
                      </Badge>
                      <Badge className='text-capitalize mx-50' style={{ fontSize: '12px' }} color={`${resultView === 1 ? 'success' : 'light-success'}`} pill onClick={() => setResultView(1)}>
                        {selectedTab?.dataValid?.length} {t('Valid')}
                      </Badge>
                      <Badge className='text-capitalize mx-50' style={{ fontSize: '12px' }} color={`${resultView === 2 ? 'danger' : 'light-danger'}`} pill onClick={() => setResultView(2)}>
                        {selectedTab?.dataIllegal?.length} {t('invalid')}
                      </Badge>
                    </div>
                  }
                ]}
              />
            </div>
          })}
        </div>
      </Fragment>
    }
  ]

  return (
    <Modal
      isOpen={openModalImport}
      toggle={handleModalImport}
      backdrop='static'
      className={`modal-dialog-centered modal-fullscreen`}
      contentClassName='p-0'
      onOpened={handleFormOpened}
      onClosed={handleModalClosed}
      keyboard={false}
    >
      <Form id='form-modal-globalzone' className='todo-modal modal-form-content' >
        <ModalHeader typeModal={'Add'} handleModal={handleModalImport} title='Import excel' />
        <Scrollbars
          autoHide
          autoHeight
          autoHeightMin={windowSize.innerHeight - 118}
          autoHeightMax={windowSize.innerHeight - 118}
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

export default ModalImportComponentOverview
