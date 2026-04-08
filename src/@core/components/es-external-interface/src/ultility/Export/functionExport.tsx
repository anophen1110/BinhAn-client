
import { findItem, isNullOrUndefined, isNumberEmptyOrZero, isStringNullOrEmpty, renderLink, typeDecimal } from "../../func"
import { IConfigMore, ITableConfigView } from "../../interface"
import { Badge, Input } from "reactstrap"
import React from 'react'
import { ColumnTable, ColumnTemplate } from "es-grid-template/lib/grid-component/type"
import { currentProcessTemplate } from "../any"
import avatarDefault from '../image/no_image.jpg'
import { CDN_URL_VIEW } from "../request"
import { IFDataSetup, IFDataSetupNumber } from "../any/ISetup"

const objColor:any = {
  0: '#82868b',
  1: '#ff9f43',
  2: '#28c76f',
  3: '#00cfe8',
  4: '#eb4619',
  5: '#d63384',
  6: '#6610f2'
}

export const renderColumnTableGrid = (res:any[], t:any, more: {
  hasIndex?: boolean
  breakText?: 'Content' | 'Header' | 'Both'
  hasWorkflow?: boolean
  levelGroup?: number
  responseColumn?: any[]
  settingTable?: any
  setupAcc?: IFDataSetup
  showCheckBox?: boolean
  handleMouseLeave?: () => void
  handleMouseMove?: any
}): any  => {
  let listColumn: any[] = []

  if (isNullOrUndefined(more?.responseColumn)) {
    const parsedData = JSON.parse(res?.[0]?.dataJson ?? '[]')  
    listColumn = more?.responseColumn ? more?.responseColumn : JSON.parse(parsedData?.[0]?.Data ?? '[]')
  } else {
    listColumn = more?.responseColumn ?? []
  }
  
  const dataTable = {
    Data: listColumn?.filter((x:any) => x?.IsActive === true)
  }  
  
  const columns: ColumnTable[] = []
  if (more.showCheckBox) {
    columns.push({
      field: 'selection_column',
      textAlign: 'center',
      width: 40,
      fixed: 'left'
    })
  }
  if (more.hasIndex) {
    columns.push({
      headerText: "STT",
      field: "#",
      fixed: 'left',
      headerTextAlign: 'center',
      textAlign: (more.levelGroup || more?.settingTable?.isTree) ? 'left' : 'center',
      width: ((more.levelGroup ?? 0) * 45) + 50
    })
  }
  
  const objMerge: {fieldParent: string, rowParent:number, rowEnd: number}[] = []
  for (let i = 0; i < dataTable.Data.length; i++) {
    const item = dataTable.Data[i] as ITableConfigView
    if ((item.ColVirtual === 'currentProcess' || item.ColVirtual === 'currentProcessName') && !more.hasWorkflow) {
      continue
    }
    const moreObj: IConfigMore = JSON.parse(isStringNullOrEmpty(item.More) ? '{}' : item.More ?? '{}')
    if (item.ColMerge && item.ColMerge > 0) {
      objMerge.push({
        fieldParent: item.ColVirtual ?? '',
        rowEnd: i + item.ColMerge + 1,
        rowParent: i + 1
      })
    } 
    
    item.ColOriginal = item.ColOriginal?.replace('[', '')?.replace(']', '')
    item.ColOriginal = isStringNullOrEmpty(item.ColOriginal) ? undefined : `${(item.ColOriginal ?? '')?.[0]?.toLowerCase()}${(item.ColOriginal ?? '').substring(1)}`
    item.ColVirtual = isStringNullOrEmpty(item.ColVirtual) ? undefined : `${(item.ColVirtual ?? '')?.[0]?.toLowerCase()}${(item.ColVirtual ?? '').substring(1)}`
    
    const _: any  = {
      field: item.ColVirtual,
      fieldOriginal: item.ColVirtual,
      dataIndex: item.ColVirtual,
      headerText: t(item.Title),
      headerTooltip: t(isStringNullOrEmpty(item.Description) ? item.Title : item.Description) as string,
      type: item.Type,
      visible: item.IsHidden !== true,
      width: item.Width,
      maxWidth: item.MaxWidth ?? item.Width,
      minWidth: item.MinWidth ?? item.Width,
      fixed: (item.Freeze ?? '')?.toLowerCase() as any,
      textAlign: item.TextAlign,
      headerTextAlign: 'center',
      ellipsis: !(more.breakText === 'Both' || more.breakText === 'Content'),
      key: i
    }

    switch (item.Type) {
    case 'datetime':
      _.typeFilter = "DateRange"
      _.type = "datetime"
      _.showOperator = false
      break
    case 'date':
      _.showOperator = false
      _.typeFilter = "DateRange"
      _.type = "date"
      break
    case 'checkbox':
      _.showOperator = false
      _.typeFilter = "Checkbox"
      _.template = (props: ColumnTemplate<any>) => {
        const dataOriginal = props.rowData[item.ColOriginal ?? '']
        if (item.TypeDecimal === 'checkbox') {
          return <Input type="checkbox" checked={dataOriginal} disabled/>
        } else if (item.TypeDecimal === 'color') {
          
          const option = JSON.parse(item.OptionTemplate ?? '[]')
          const _color = findItem(option, 'value', dataOriginal === true ? 1 : dataOriginal === false ? 0 : dataOriginal)?.color
          const color = isStringNullOrEmpty(_color) ? objColor[dataOriginal === true ? 1 : dataOriginal === false ? 0 : dataOriginal] : _color
          return isStringNullOrEmpty(props.value) ? '' : <Badge 
            className='badge-sm badge-up badge-color' 
            style={{
              position: 'unset', 
              width: 'fit-content', 
              padding: '5px 15px', 
              margin: 'auto', 
              '--background-color': `${isStringNullOrEmpty(color) ? '#000000' : color}50`,
              '--color': `${isStringNullOrEmpty(color) ? '#000000' : color}`
            } as React.CSSProperties & Record<string, any>}
            pill
          >
            {t(props.value)}
          </Badge>
        } else {
          return t(props.value)
        }
      }
      _.tooltipDescription = (props:any) => t(props.value)
      break
    case 'number':
      _.typeFilter = "Number"
      _.type = "number"
      _.isSummary = !item.IsSumary
      _.format = {decimalScale: isStringNullOrEmpty(item.TypeDecimal) ? (more?.setupAcc?.number?.quantity ? more?.setupAcc?.number?.quantity : typeDecimal('quantity')) : (more?.setupAcc?.number?.[item.TypeDecimal as keyof IFDataSetupNumber] ? more?.setupAcc?.number?.[item.TypeDecimal as keyof IFDataSetupNumber] : typeDecimal(item.TypeDecimal))}
      break
    case 'string':
      if (item.TypeDecimal === 'picture') {
        _.width = !isNumberEmptyOrZero(moreObj?.widthPicture) ? ((moreObj?.widthPicture ?? 0) + 30) : _.width
        _.template =  (props: ColumnTemplate<any>) => {
          const _img: string = props.value ?? ''
          const _src = isStringNullOrEmpty(_img) ? avatarDefault : _img.startsWith("http") ? _img : `${CDN_URL_VIEW}/${_img}`
          return <img 
            className='rounded zoom-image' 
            src={_src} 
            width={moreObj?.widthPicture ?? 22} 
            height={moreObj?.heightPicture ?? 22} 
            onError={(event: any) => { 
              event.target.src = avatarDefault
            }} 
            onMouseEnter={(e) => {
              if (more.handleMouseMove) {
                more.handleMouseMove(e, _src)
              }
            }}
            onMouseLeave={() => {
              if (more.handleMouseLeave) {
                more.handleMouseLeave()
              }
            }}
            alt={''}/>
        }
      }
      if (item.TypeDecimal === 'link') {
        _.template =  (props: ColumnTemplate<any>) => {         
          return <u className='text-primary cursor-pointer' onClick={() => window.open(renderLink(item.OriginOptionTemplate ?? ''), props.rowData[item.ColTemplate ?? ''])}>
            {props.value}
          </u>
        }
      }
      if (item.TypeDecimal === 'labelColor') {
        _.template =  (props: ColumnTemplate<any>) => {         
          return isStringNullOrEmpty(props.rowData?.[item.ColVirtual ?? '']) ? <></> : <div className="d-flex">
            <div style={{
              backgroundColor: props.rowData?.[item.ColVirtual ?? ''],
              width: 50,
              height: 25,
              border: '1px solid #000000'
            }}> </div>
            <div className="m-50">{props.rowData?.[item.ColVirtual ?? '']}</div>
          </div>
        }
      }
      break
    default:
      _.type = "string" 
      break
    }

    if (!isStringNullOrEmpty(item.OptionTemplate) && item.TypeDecimal !== 'link') {
      _.source = JSON.parse(item.OptionTemplate ?? '[]')?.map((a:any) => ({...a, label: t(a?.label ?? '')}))
      _.fieldOriginal = item.ColOriginal
      if (item.Type === 'string') {
        _.template = (props: ColumnTemplate<any>) => {
          return t(props.value)
        }
      }
    }
    if ((item.ColVirtual === 'currentProcess' || item.ColVirtual === 'currentProcessName') && more.hasWorkflow) {      
      _.template = (props:any) => currentProcessTemplate(props, t)
      _.tooltipDescription = (props:any) => `${t(props.rowData?.currentProcess)} ${(props.rowData?.currentProcessCode !== "Handle" && props.rowData?.approver) ? `(${props.rowData.approver})` : ""}`
    }

    if (item.ColVirtual !== 'currentProcess' || ((item.ColVirtual === 'currentProcess' || item.ColVirtual === 'currentProcessName') && more.hasWorkflow)) {
      columns.push(_)
    }
  }    
  
  const listChild:any[] = []
  objMerge.forEach(a => {
    const child = columns?.filter((b, _i) => {      
      return _i > a.rowParent && _i <= a.rowEnd
    })
    listChild.push(...child.map(b => b.field))
    columns[a.rowParent].children = child as any
  })
  columns.forEach((a) => {
    if (a.fieldOriginal !== a.field && !isStringNullOrEmpty(a.fieldOriginal) && !columns.some(b => b.field === a.fieldOriginal)) {
      columns.unshift({
        field: a.fieldOriginal ?? '',
        fieldOriginal: a.fieldOriginal ?? '',
        width: 0,
        showInColumnChoose: false,
        visible: false
      })
    }
  })
  
  if (listChild.length > 0) {
    const rs = columns.filter(a => !listChild?.includes(a?.field ?? '')).map(a => ({...a, headerText: isStringNullOrEmpty(a?.headerText) ? '' : a?.headerText, source: a?.source?.map(b => ({...b, text: t(b?.label)}))}))
    return rs
  } else {
    const rs = columns.filter(a => !isStringNullOrEmpty(a?.field)).map(a => ({...a, headerText: isStringNullOrEmpty(a?.headerText) ? '' : a?.headerText, source: a?.source?.map(b => ({...b, text: t(b?.label)}))}))
    return rs
  }
}