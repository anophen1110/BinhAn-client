import React, { Fragment, useContext } from 'react'
import * as yup from "yup"
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { IFAdvanceReimbursementDetail } from '@src/domain/models/IAdvanceReimbursementDetail'
import { typeDecimal } from '@src/utility/Utils'
import { UseFormSetValue, UseFormWatch } from 'react-hook-form'
import { IFAdvanceReimbursement } from '@src/domain/models/IAdvanceReimbursement'
import { GridComponent } from 'es-grid-template'
import { AdvanceReimbursementContext } from '../useContext'
import { renderColumnDetail } from '../columns'
import { CellChangeArgs, IOnPastedProps } from 'es-grid-template/lib/grid-component/type'

export interface IFPropsDetail {
  watch: UseFormWatch<IFAdvanceReimbursement>
  setValue: UseFormSetValue<IFAdvanceReimbursement>
  defaultValue: IFAdvanceReimbursementDetail
  validate:any
  onLoad?: any
}

const TableDetail = (props: IFPropsDetail) => {
  const { t } = useTranslation()
  const { 
    windowSize,
    typeModal
  } = useContext(AdvanceReimbursementContext)
  const config = useSelector((state: any) => state.menu?.configNumber)
  const configNumber = JSON.parse(config?.value)
  const {
    watch,
    setValue,
    defaultValue,
    validate,
    onLoad
  } = props

  const Schema = yup.object().shape(validate)
  const headerColumns = renderColumnDetail({
    typeModal
  })
  
  const onCellChange = (props: CellChangeArgs<any>, handleCallback: any) => {
    const item: IFAdvanceReimbursementDetail = props.rowData
    const field = props.field as keyof IFAdvanceReimbursementDetail
    if (field === 'amount') {
      item.amountVariance = (item.amountAdvance ?? 0) - (item.amount ?? 0)
    }
    handleCallback(item, props.indexRow)
    if (onLoad) {
      onLoad(watch('advanceReimbursementDetails'))
    }
  }

  const onCellPaste = async (props: IOnPastedProps, handleCallback: any) => {
    const newdata: any[] = props.pasteData ?? []
    handleCallback(newdata)
  }

  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      setValue('advanceReimbursementDetails', item.rows)
      onLoad(item.rows)
    }
  }

  const dataSourceChange = (val: any) => {
    setValue('advanceReimbursementDetails', val)
    if (onLoad) {
      onLoad(val)
    }
  }
  const toolbarTopOptions:  any[] = [
    { key: 'ADD', label: 'Add item', title: 'Add item', position: 'Bottom', align: 'left' },
    { key: 'INSERT_AFTER', label: 'Insert item after', title: 'Insert item after', position: 'Bottom', align: 'left' },
    { key: 'INSERT_BEFORE', label: 'Insert item before', title: 'Insert item before', position: 'Bottom', align: 'left' },
    { key: 'DUPLICATE', label: 'Duplicate', title: 'Duplicate', position: 'Bottom', align: 'left' },
    { key: 'DELETE', label: 'Delete all item', title: 'Delete all item', position: 'Bottom', align: 'left' },
    { key: 'DELETE_ROWS', label: 'Delete 1 row', title: 'Delete 1 row', position: 'Bottom', align: 'left' }
  ]
  return (
    <Fragment>
      <GridComponent
        id={'advanceReimbursementDetails'}
        key={'advanceReimbursementDetails'}
        dataSource={watch('advanceReimbursementDetails') ?? [{ ...defaultValue }]}
        minHeight={400}
        height={windowSize.innerHeight - (typeModal === 'View' ? 490 : 530)}
        summary={true}
        editAble={typeModal !== 'View'}
        onDataChange={dataSourceChange}
        defaultValue={defaultValue}
        toolbarItems={toolbarTopOptions as any}
        showToolbar={false}
        columns={headerColumns}
        commandClick={commandClick}
        onCellChange={onCellChange}
        t={t}
        allowResizing
        onCellPaste={{
          onPasted: onCellPaste
        }}
        format={{
          decimalSeparator: configNumber.decimalSeparatorDisplay,
          thousandSeparator: configNumber.thousandSeparatorDisplay,
          decimalScale: typeDecimal('quantity')
        }}
        showEmptyText={false}
      />
    </Fragment>
  )
}

export default TableDetail