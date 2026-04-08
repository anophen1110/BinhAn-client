import { Fragment, useEffect, useState, useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { IContext, PurchaseOrderHistoryContext } from './useContext'
import { IListOptionFilter, IRowSelected } from '@src/domain/models/ITableGrid'
import { getValue } from '@syncfusion/ej2-base'
import { apiExternalInterface } from '@src/utility/Common'
import { userSubject } from "@configs/acl/ability"
import { ExternalInterface, HeaderExternalInterface, IToolbarTemplate, listFilterDate, ToolbarTemplate } from '@esvndev/es-react-table-interface'
import { findItem, getCurrentOrganizationId, localeLanguage } from '@src/utility/Utils'
import { IQueryFilter } from '@src/domain/models/IModel'
import { CanPer } from '@src/utility/context/Can'
import { getOption } from '@src/utility/stores/getOption'
import initAbility from '@src/configs/acl/initialAbility'

const Table = () => {
  const stateId = userSubject.PurchaseOrderHistory
  const { t } = useTranslation()
  const { windowSize, optionPurchaseType, optionPurchaseContent } = useContext<IContext>(PurchaseOrderHistoryContext)

  const [dataSelected, setDataSelected] = useState<any>({})
  const [dataSourceFilter, setDataSourceFilter] = useState<IListOptionFilter[]>([])
  const [para, setPara] = useState<any>({
    orderDate: findItem(listFilterDate(), 'value', 3),
    purchaseForm: null,
    purchaseTypeId: null,
    purchaseContent: null
  })
  const optionFormPurchase = getOption({ name: 'HINH_THUC_MUA' })
  const querySelectDefault: IQueryFilter[] = [
    { key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' },
    { key: 'ReceiptStatus', ope: '==', value: 1, predicate: ';' }
  ]

  const rowSelected = (args: IRowSelected): void => {
    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected)
    }

    if (!args.selected && !args.rightClick) {
      setDataSelected({})
    }
  }

  const paramToolbar: IToolbarTemplate[] = [
    {
      type: 'listDate',
      placeholder: 'orderDate',
      data: para.orderDate,
      setData: (a: any) => setPara({ ...para, orderDate: a }),
      keyCode: 'orderDate',
      t,
      position: 'left'
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'purchaseForm',
      data: para.purchaseForm,
      setData: (a: any) => setPara({ ...para, purchaseForm: a }),
      option: optionFormPurchase,
      keyCode: 'purchaseForm',
      t,
      isMulti: true,
      position: 'left'
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'PurchaseType',
      data: para.purchaseTypeId,
      setData: (a: any) => setPara({ ...para, purchaseTypeId: a }),
      option: optionPurchaseType,
      keyCode: 'purchaseTypeId',
      t,
      isMulti: true,
      position: 'left'
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'PurchaseContent',
      data: para.purchaseContent,
      setData: (a: any) => setPara({ ...para, purchaseContent: a }),
      option: optionPurchaseContent,
      keyCode: 'purchaseContent',
      t,
      isMulti: true,
      position: 'left'
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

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
        breadCrumb={{ breadCrumbActive: t('Order history') }}
        CanPer={CanPer}
        t={t}
      />
      <div className="table-edit">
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
          queryKeyDataView={[para]}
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
          hasIndex={true}
          ultilities={{
            showPrint: false
          }}
        />
      </div>
    </Fragment>
  )
}

export default Table