import { Fragment, useState, useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { IContext, CheckProgressContext } from './useContext'
import { getValue } from '@syncfusion/ej2-base'
import { apiExternalInterface } from '@src/utility/Common'
import { userSubject } from "@configs/acl/ability"
import { ExternalInterface, HeaderExternalInterface, IToolbarTemplate, listFilterDate, ToolbarTemplate } from '@esvndev/es-react-table-interface'
import { findItem, getCurrentOrganizationId, localeLanguage } from '@src/utility/Utils'
import { IRowSelected } from '@src/domain/models/ITableGrid'
import { CanPer } from '@src/utility/context/Can'
import { IQueryFilter } from '@src/domain/models/IModel'
import { getOption } from '@src/utility/stores/getOption'
import initAbility from '@src/configs/acl/initialAbility'

const Table = () => {
  const stateId = userSubject.CheckProgress
  const { t } = useTranslation()
  const { windowSize, optionPurchaseType } = useContext<IContext>(CheckProgressContext)

  const [dataSelected, setDataSelected] = useState<any>({})
  const [para, setPara] = useState<any>({
    orderDate: findItem(listFilterDate(), 'value', 3),
    purchaseTypeId: [],
    statusProgress: []
  })
  const optionStatus = getOption({ name: 'CheckProgressStatus' })
  const querySelectDefault: IQueryFilter[] = [{ key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }]

  const rowSelected = (args: IRowSelected) => {
    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected)
    }
  }

  const paramToolbar: IToolbarTemplate[] = [
    {
      type: 'listDate',
      placeholder: 'Request/OrderDate',
      data: para.orderDate,
      setData: (a: any) => setPara({ ...para, orderDate: a }),
      keyCode: 'filterDate',
      t,
      position: 'left'
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'orderType',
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
      placeholder: 'Status',
      data: para.statusProgress,
      setData: (a: any) => setPara({ ...para, statusProgress: a }),
      option: optionStatus,
      keyCode: 'statusProgress',
      t,
      isMulti: true,
      position: 'left'
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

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
        breadCrumb={{ breadCrumbActive: t('CheckProgress') }}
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