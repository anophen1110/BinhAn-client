import { IFDataRefDocument } from "@src/domain/models/IRefDocument"
import { useSelector } from "react-redux"

interface IFDataProps {
  data: IFDataRefDocument[]
  handleViewDocument?: any
  currentDocument?: string
}

const RefDocumentComponent = (props: IFDataProps) => {
  const { data, handleViewDocument, currentDocument } = props
  const store = useSelector((state: any) => state.menu?.dataTreeMenu)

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

  const handleClick = (item: IFDataRefDocument) => {
    if (handleViewDocument) {
      handleViewDocument(item)
    } else {
      if (store) {
        if (!item.documentId || item.documentId === currentDocument) {
          const resource = findItemInTree(store, item.refResourceCode)
          if (resource) {
            window.open(resource.url, item.refId)
            // window.open(resource.url, item.refId, `width=${window.screen.width}, height=${window.screen.height}`)
          }
        } else {
          const resource = findItemInTree(store, item.documentResourceCode)
          if (resource) {
            window.open(resource.url, item.documentId)
          }
        }
      }
    }
  }
  return (
    <div className='form-input-content text-primary text-nowrap text-truncate'>
      {data.map((item: IFDataRefDocument, index: number) => {
        return (
          <span key={index} className='cursor-pointer'>
            <u onClick={() => handleClick(item)}>
              {(!item.documentId || item.documentId === currentDocument) ? item.refCode : item.documentCode}
            </u>
            {index < data?.length - 1 ? ', ' : ''}
          </span>
        )
      }
      )}
    </div>
  )
}

export default RefDocumentComponent