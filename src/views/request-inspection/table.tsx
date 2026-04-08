import { Fragment, useState, useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { IContext, RequestInspectionContext } from './useContext'
import { IRowSelected } from '@src/domain/models/ITableGrid'
import { apiExternalInterface } from '@src/utility/Common'
import { ExternalInterface, HeaderExternalInterface, IToolbarTemplate, listFilterDate, ToolbarTemplate } from '@esvndev/es-react-table-interface'
import { CanPer } from '@src/utility/context/Can'
import { findItem, getCurrentOrganizationId, localeLanguage } from '@src/utility/Utils'
import { IQueryFilter } from '@src/domain/models/IModel'
import { getOption } from '@src/utility/stores/getOption'
import { listView_ASG } from '../shared-modal/function/state'
import initAbility from '@src/configs/acl/initialAbility'
const Table = () => {
  const stateId = listView_ASG.checkRequest
  const { t } = useTranslation()
  const { windowSize, optionWarehouse } = useContext<IContext>(RequestInspectionContext)

  const [dataSelected, setDataSelected] = useState<any>({})
  const [para, setPara] = useState<any>({
    requestDate: findItem(listFilterDate(), 'value', 3),
    warehouse: null,
    statusCheck: null
  })
  const optionStatusCheck = getOption({ name: 'TRANG_THAI_KIEM_TRA' })
  const querySelectDefault: IQueryFilter[] = [
    { key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' },
    { key: 'pONumber', ope: '!=', value: ' ', predicate: ';' },
    { key: 'columnText3', ope: '==', value: '1', predicate: ';' }
  ]

  const paramToolbar: IToolbarTemplate[] = [
    {
      type: 'listDate',
      placeholder: 'YCDate',
      data: para.requestDate,
      setData: (a: any) => setPara({ ...para, requestDate: a }),
      keyCode: 'requestDate',
      t,
      position: 'left'
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'Warehouse',
      data: para.warehouse,
      setData: (a: any) => setPara({ ...para, warehouse: a }),
      option: optionWarehouse,
      keyCode: 'warehouseCode',
      t,
      position: 'left'
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'StatusCheck',
      data: para.statusCheck,
      setData: (a: any) => setPara({ ...para, statusCheck: a }),
      option: optionStatusCheck,
      keyCode: 'columnText',
      t,
      position: 'left'
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  const rowSelected = (args: IRowSelected) => {
    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected)
    }

    if (!args.selected && !args.rightClick) {
      setDataSelected({})
    }
  }

  return (
    <Fragment>
      <HeaderExternalInterface
        breadCrumb={{ breadCrumbActive: t('Request inspection') }}
        CanPer={CanPer}
        t={t}
      />
      <div className="table-edit">
        <ExternalInterface
          initAbility={initAbility}
          localeLanguage={localeLanguage}
          height={windowSize.innerHeight - 180}
          stateId={stateId}
          viewIdTable={stateId}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryOrderDefault={[]}
          queryKeyDataView={[para]}
          querySelectDefault={querySelectDefault}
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