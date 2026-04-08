import { Fragment, useEffect, useState, useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { IContext, PurchaseDetailProductionContext } from './useContext'
import { IListOptionFilter, IRowSelected } from '@src/domain/models/ITableGrid'
import { getValue } from '@syncfusion/ej2-base'
import { apiExternalInterface } from '@src/utility/Common'
import { userSubject } from "@configs/acl/ability"
import { ExternalInterface, HeaderExternalInterface, IToolbarTemplate, ToolbarTemplate } from '@esvndev/es-react-table-interface'
import { getCurrentOrganizationId, localeLanguage } from '@src/utility/Utils'
import { CanPer } from '@src/utility/context/Can'
import { IQueryFilter } from '@src/domain/models/IModel'
import initAbility from '@src/configs/acl/initialAbility'
import { getOption } from '@src/utility/stores/getOption'

const Table = () => {
  const stateId = userSubject.PurchaseDetailProduction
  const { t } = useTranslation()
  const { windowSize, optionPurchaseType } = useContext<IContext>(PurchaseDetailProductionContext)

  const [dataSelected, setDataSelected] = useState<any>({})
  const [dataSourceFilter, setDataSourceFilter] = useState<IListOptionFilter[]>([])
  const [statusYCSX, setStatusYCSX] = useState<number>()
  const optionStatusYCSX = getOption({name: 'TRANG_THAI_YCSX'})
  const querySelectDefault: IQueryFilter[] = [
    { key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' },
    { key: 'ReceiptStatus', ope: '==', value: 1, predicate: ';' }
  ]


  const rowSelected = (args: IRowSelected) => {
    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected)
    }

    if (!args.selected && !args.rightClick) {
      setDataSelected({})
    }
  }

  const paramToolbar: IToolbarTemplate[] = [
    {
      width: 200,
      type: 'select',
      placeholder: 'status YCSX',
      data: statusYCSX,
      setData: setStatusYCSX,
      option: optionStatusYCSX,
      keyCode: 'receiptStatus',
      t,
      position: 'left'
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  useEffect(() => {
    setDataSourceFilter((old: IListOptionFilter[]) => [...old, { key: 'statusYCSX', data: optionStatusYCSX }])
  }, [])

  useEffect(() => {
    if (optionPurchaseType?.length > 0) {
      setDataSourceFilter((old: IListOptionFilter[]) => [...old, { key: 'purchaseTypeId', data: optionPurchaseType }])
    }
  }, [optionPurchaseType])

  const rowDataBound = (args: any) => {
    if (args.row) {
      const disableSelect = getValue('disableSelect', args.data)
      if (disableSelect === true) {
        args.row.classList.add('disableSelectRow')
      }
    }
  }

  return (
    <Fragment>
      <HeaderExternalInterface
        breadCrumb={{ breadCrumbActive: t('PurchaseDetailProduction') }}
        CanPer={CanPer}
        t={t}
      />
      <div className='table-edit'>
        <ExternalInterface
          initAbility={initAbility}
          localeLanguage={localeLanguage}
          rowClassName={rowDataBound}
          height={windowSize.innerHeight - 180}
          stateId={stateId}
          viewIdTable={stateId}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryOrderDefault={[]}
          queryKeyDataView={[statusYCSX]}
          dataSourceFilter={dataSourceFilter}
          querySelectDefault={querySelectDefault}
          isSelectMulti={false}
          rowSelected={rowSelected}
          dataSelected={dataSelected}
          t={t}
          api={apiExternalInterface}
          toolbarTemplate={toolbarTemplate}
          paramToolbar={paramToolbar}
          allowResizing
        />
      </div>
    </Fragment>
  )
}

export default Table