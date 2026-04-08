import { BASE_URL_PIM_CDN, BASE_URL_SO, BASE_URL_WMS } from "@src/domain/constants"
import { IFDataRefDocument } from "@src/domain/models/IRefDocument"
import classNames from "classnames"
import { Fragment, useRef } from "react"
import { TFunction } from "react-i18next"
import { useSelector } from "react-redux"
import { DropdownMenu, DropdownToggle, Label, UncontrolledDropdown } from "reactstrap"

interface IFDataProps {
  data?: IFDataRefDocument[]
  handleViewDocument?: any
  currentDocument?: string
  classes?: string
  inLine?: boolean
  labelSize: string
  t: TFunction<"translation", undefined>
}

const RefDocumentComponent = (props: IFDataProps) => {
  const { data, handleViewDocument, currentDocument, t, inLine, classes, labelSize } = props
  const store = useSelector((state: any) => state.menu?.dataTreeMenu)
  const ref: any = useRef(null)

  const findItemInTree: any = (items: any, code: string) => {
    for (let index = 0; index < items.length; index++) {
      const item = items[index]
      if (item.code === code) {
        return { ...item }
      } else if (item.children?.length > 0) {
        const itemFilter = findItemInTree(item.children, code)
        if (itemFilter) {
          return itemFilter
        }
      }
    }
  }
  const getBaseUrl = (prd: string) => {
    if (prd === 'SO') {
      return BASE_URL_SO
    } else if (prd === 'PIM') {
      return BASE_URL_PIM_CDN
    } else if (prd === 'WMS') {
      return BASE_URL_WMS
    } else {
      return ''
    }
  }
  const handleClick = (item: IFDataRefDocument) => {
    if (handleViewDocument) {
      handleViewDocument(item)
    } else {
      const link = item.link ? item.link : (store && (!item.documentId || item.documentId === currentDocument)) ? findItemInTree(store, item.refResourceCode)?.url : (store && !(!item.documentId || item.documentId === currentDocument)) ? findItemInTree(store, item.documentResourceCode)?.url : ''
      const baseUrl = getBaseUrl(item.product ?? '')
      const obj = (store && (!item.documentId || item.documentId === currentDocument)) ? item.refId : (store && !(!item.documentId || item.documentId === currentDocument)) ? item.documentId : ''
      window.open(baseUrl + link, obj)
    }
  }
  const renderLabel = () => {
    return <Label className="form-label" style={{ marginTop: 0 }} >{t('reference')}</Label>
  }
  const renderInput = () => {
    return <div className='form-row-inline d-flex label-small'>
      <div >
        <UncontrolledDropdown className='dropdown-user'>
          <DropdownToggle href='/' tag='a' color="primary" onClick={e => e.preventDefault()}>
            <div
              ref={ref}
              className='text-primary'
            >
              {data?.map((item: IFDataRefDocument, index: number) => {
                return (
                  <span key={index} className='cursor-pointer'
                    onClick={(e) => {
                      if (!(ref && ref.current.clientWidth < ref.current.scrollWidth)) {
                        handleClick(item)
                        e.preventDefault()
                        e.stopPropagation()
                      }
                    }}>
                    <u>
                      {(!item.documentId || item.documentId === currentDocument) ? item.refCode : item.documentCode}
                    </u>
                    {index < data?.length - 1 ? ', ' : ''}
                  </span>
                )
              }
              )}
            </div>
          </DropdownToggle>
          <DropdownMenu container={document.body} style={{ zIndex: 1050 }}>
            <div className="d-flex flex-column p-50 py-25 text-primary">
              {data?.map((item: IFDataRefDocument, index: number) => {
                return (
                  <span key={index} className='cursor-pointer m-25'
                    onClick={() => {
                      handleClick(item)
                    }}>
                    <u>
                      {(!item.documentId || item.documentId === currentDocument) ? item.refCode : item.documentCode}
                    </u>
                  </span>
                )
              }
              )}
            </div>
          </DropdownMenu>
        </UncontrolledDropdown>
      </div>
    </div>
  }
  return (
    <Fragment>
      <div
        className={classNames(' align', {
          [labelSize ? labelSize : '']: labelSize,
          [classes ? classes : '']: classes
        }, inLine === false ? 'form-group ' : 'form-row-inline d-flex'
        )}
      >
        {renderLabel()}
        <div className={classNames('form-input-content')}>
          {renderInput()}
        </div>
      </div>
    </Fragment>
  )
}

export default RefDocumentComponent