import { Fragment, useContext, useEffect, useState } from "react"
import { IContext, PurchasedetailcommerceContext } from "../useContext"
import { headerColumnsTwo } from "@src/views/purchase-item/columns"
import { isObjEmpty } from "@src/utility/Utils"
import { rplNumber } from '@src/utility/hooks/replaceNumberNullOrUndefined'
import GridTableTemplate from "@components/grid-table-template"


const TableTwo = () => {
  // const { heightModal } = props
  const idTableTwo = 'detail2222'
  const {
    setOpenSidebarCV,
    dataTableModal,
    windowSize,
    setDataSidebarCV
  } = useContext<IContext>(PurchasedetailcommerceContext)
  // const { t } = useTranslation()
  const [dataSelected, setDataSelected] = useState<any>()
  const [doubleClickData, setDoubleClickData] = useState<any>({})
  useEffect(() => {
    if (dataSelected && dataSelected?.length > 0) {
      setDataSidebarCV(dataSelected[0])
    }
  }, [dataSelected])
  const [data, setData] = useState<any[]>([])
  useEffect(() => {
    const item = dataTableModal    
    setTimeout(() => {
      setData(item?.map((a:any) => ({...a, amount: rplNumber(a.quantityApproved) * rplNumber(a.unitPrice)})))
    }, 200)
  }, [dataTableModal])

  useEffect(() => {
    if (!isObjEmpty(doubleClickData) && doubleClickData.rowIndex !== undefined) {
      setDataSidebarCV(doubleClickData.rowData)
      setOpenSidebarCV(true)
    }

  }, [doubleClickData])

  return (
    <Fragment>
      <div className='mb-1 table-edit'>
        <GridTableTemplate
          resource={idTableTwo}
          idTable={idTableTwo}
          height={windowSize.innerHeight - 280}
          dataTable={data}
          columns={headerColumnsTwo}
          showContextMenu={true}
          recordDoubleClick={true}
          setDataSelected={setDataSelected}
          dataSelected={dataSelected}
          allowPaging={false}
          allowSort={false}
          allowResizing
          totalItem={dataTableModal.length}
          setDoubleClickData={setDoubleClickData}
        />

      </div>
    </Fragment>
  )
}
export default TableTwo