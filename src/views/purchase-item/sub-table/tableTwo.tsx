import { Fragment, useContext, useEffect, useState } from "react"
import { IContext, PurchaseItemContext } from "../useContext"
import { headerColumnsTwo } from "@src/views/purchase-item/columns"
import { rplNumber } from '@src/utility/hooks/replaceNumberNullOrUndefined'
import { BeEditTable, ICommandClick, IRowClick } from "be-table-template"
import { commandSettingsDefault, configNumber, typeDecimal, wrapSettingsDefault } from "@src/utility/Utils"
import { useTranslation } from "react-i18next"


const TableTwo = () => {
  const {
    dataTableModal,
    windowSize,
    setDataSidebarCV, setOpenSidebarCV
  } = useContext<IContext>(PurchaseItemContext)
  const { t } = useTranslation()
  const [dataSelected, setDataSelected] = useState<any>()
  useEffect(() => {
    if (dataSelected && dataSelected?.length > 0) {
      setDataSidebarCV(dataSelected[0])
    }
  }, [dataSelected])
  const [data, setData] = useState<any[]>([])
  useEffect(() => {
    const item = dataTableModal
    console.log(dataTableModal)
    
    setTimeout(() => {
      setData(item?.map((a: any) => ({ ...a, amount: rplNumber(a.quantityApproved) * rplNumber(a.unitPrice) })) ?? [])
    }, 200)
  }, [dataTableModal])

  const commandClick = (item: ICommandClick) => {
    if (item.id === 'EDIT') {
      setDataSidebarCV(item.rowData)
      setOpenSidebarCV(true)
    }
  }

  return (
    <Fragment>
      <div className='mb-1 table-edit'>
        <BeEditTable
          height={windowSize.innerHeight - 280}
          dataSource={data}
          columns={headerColumnsTwo}
          showContextMenu={true}
          rowClick={(props: IRowClick) => {
            setDataSelected(props.rowData)
          }}
          commandClick={commandClick}
          allowPaging={false}
          allowResizing
          totalItem={dataTableModal.length}
          key={'dataCEE'}
          addDisable
          editDisable
          gridLines={'Both'}
          commandSettings={commandSettingsDefault}
          allowTextWrap={true}
          wrapSettings={wrapSettingsDefault}
          t={t}
          format={{
            decimalSeparator: configNumber.decimalSeparatorDisplay,
            thousandSeparator: configNumber.thousandSeparatorDisplay,
            decimalScale: typeDecimal('quantity')
          }}
        />

      </div>
    </Fragment>
  )
}
export default TableTwo