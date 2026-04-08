import { Fragment, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Control, FieldErrors, UseFormGetValues, UseFormSetValue, UseFormWatch } from 'react-hook-form'
import { configNumber, formatDate,  typeDecimal } from '@src/utility/Utils'
import { IAsn } from '@src/domain/models/IAsn'
import { IFDataBinLocationLog } from '@src/domain/models/IBinLocationLog'
import { GridComponent } from 'es-grid-template'
import { CellChangeArgs } from 'es-grid-template/lib/grid-component/type'
import { renderColumnProductItemList } from '../columns'
import * as yup from 'yup'
import { connectString } from '@src/utility/context/map-object'

export interface IFPropsDetail {
  control: Control<IAsn>
  errors: FieldErrors<IAsn>
  watch: UseFormWatch<IAsn>
  getValues: UseFormGetValues<IAsn>
  setValue: UseFormSetValue<IAsn>
  openModalPO: any
  optionWarehouse: any[]
  optionProduct: any[]
  windowSize: any
  dataSetPO: any
}

const TabRequestInspectionDetail = (props: IFPropsDetail) => {
  const { t } = useTranslation()
  const { setValue, watch, openModalPO, optionProduct } = props
  
  const formSchema = yup.object().shape({
    quantity: yup
      .number()
      .required(connectString(t, ['requestEnter', 'QtyRequest']))
      .min(0.000000000000000000000000000000001, connectString(t, ['requestEnter', 'QtyRequest']))
      .max(yup.ref('quantityRemaining'), connectString(t, ['QtyRequest', 'mustLessThanOrEqualTo', 'RemainQty']))
  })
  
  const rawData = watch('Detail')

  useEffect(() => {
    const updatedDetail = rawData.map((item: any) => {
      const matchedProduct = optionProduct.find(
        (p: any) => p.id.toLowerCase() === item.productId.toLowerCase()
      )

      const matchedUnit = matchedProduct?.listProductUnit?.find(
        (u: any) => u.unitConvertCode === item.subUnitCode
      )

      const subQuantity = watch('checkAll') ? item.quantityRemaining : 0
      const weight = watch('checkAll') ? subQuantity * item.ratePO : 0

      return {
        ...item,
        subQuantity,
        weight,
        calQuantity: matchedUnit?.calculation ?? '*'
        // quantity: matchedUnit?.calculation === '/' ? subQuantity / (item?.unitRate ?? 1) : subQuantity * (item?.unitRate ?? 1)
      }
    })

    setData(updatedDetail)
  }, [openModalPO, watch('checkAll'), optionProduct])

  const setData = (d: any[]) => {
    setValue('Detail', d)
  }
  
  const headerColumns = renderColumnProductItemList({ watch })
  const onCellChange = (props: CellChangeArgs<IFDataBinLocationLog>, handleCallback: any) => {
    const { indexRow } = props
    const rowData: IFDataBinLocationLog = props.rowData
    const field: keyof IFDataBinLocationLog = props.field as keyof IFDataBinLocationLog

    if (field === 'deliveryDate') {
      if (rowData.expectedDelivery && rowData.expectedDelivery?.length > 1) {
        rowData.expectedDeliveryId = rowData.expectedDelivery?.find(x => formatDate(x.expectedDate) === formatDate(rowData.deliveryDate)).id
      }
    }

    setTimeout(() => {
      handleCallback(rowData, indexRow)
    }, 100)
  }

  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      setData(item.rows)
    }
  }

  const dataSourceChange = (val: any) => {
    setData(val)
  }

  return (
    <Fragment>
      <div className='mt-50'>
        <GridComponent
          key={'dataCEE'}
          dataSource={rawData}
          minHeight={400}
          summary={true}
          onDataChange={dataSourceChange}
          defaultValue={{}}
          columns={headerColumns ?? []}
          commandClick={commandClick}
          onCellChange={onCellChange}
          allowResizing
          t={t}
          validate={formSchema}
          format={{
            decimalSeparator: configNumber.decimalSeparatorDisplay,
            thousandSeparator: configNumber.thousandSeparatorDisplay,
            decimalScale: typeDecimal('quantity')
          }}
          editAble
          showEmptyText={false}
        />
      </div>
    </Fragment>
  )
}

export default TabRequestInspectionDetail