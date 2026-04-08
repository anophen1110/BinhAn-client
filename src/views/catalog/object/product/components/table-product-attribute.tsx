import { Fragment, useState, useEffect, useContext } from 'react'
import { headerTemplate } from "@utils/Common"
import { IContextMenu } from "@src/domain/models/IContextMenu"
import { ContextMenuItems } from "@src/domain/constants/constantContextMenu"
import { ProductContext } from '../useContext'
import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import GridTableTemplate from '@components/grid-table-template'
import api from '@src/infra/api'

const TableProductAttr = () => {
  const { dataItem, openModalVariant } = useContext(ProductContext)
  const [data, setData] = useState([])

  const canContextMenuItems: IContextMenu[] = []
  const context = [...ContextMenuItems, { id: 'OPTION', text: 'Option', target: '.e-content', iconCss:'e-flat e-icons e-add'}]
  const listContextMenuPermission = [
    { id: 'VIEW' },
    { id: 'EDIT' },
    { id: 'DELETE' }
  ]

  listContextMenuPermission.map((item: any) => {
    const rs: any = context.find((menu: any) => menu.id === item.id)
    if (rs) {
      canContextMenuItems.push(rs)
    }
  })

  useEffect(() => {
    if (openModalVariant === true) {
      dataToRender()
    }
  }, [openModalVariant])

  const dataToRender = () => {
    if (dataItem?.id) {
      api.productAttributeMappingApi.getPagingApi({
        $skip: 0,
        $top: 100,
        $productId: dataItem?.id
      })
        .then((rs: any) => {
          if (rs?.items) {
            const newss = rs?.items.map((a:any) => {
              const option = a?.options.map((b:any) => {
                return b.label
              }).join(' ,')
              return ({...a, opt: option})
            }, '')
            setTimeout(() => {
              setData(newss)
            }, 100)
          }
          
        })
    }
  }

  const headerColumns: IGridColumns[] = [
    {
      isPrimaryKey: false,
      field: 'name',
      headerText: 'Product attribute name',
      visible: true,
      width: 140,
      minWidth: 120,
      maxWidth: 160,
      headerTemplate
    },
    {
      isPrimaryKey: false,
      field: 'opt',
      headerText: 'Option',
      visible: true,
      width: 140,
      minWidth: 120,
      maxWidth: 160,
      headerTemplate
    }
  ]
  return (
    <Fragment>
      <div className='react-dataTable p-50 b-1'>
        <GridTableTemplate
          idTable='tableProdAttr'
          dataTable={data}
          showContextMenu={true}
          contextMenuItems={canContextMenuItems}
          columns={headerColumns ?? []}
          showPagination={false}
        />
      </div>
    </Fragment >
  )
}
export default TableProductAttr