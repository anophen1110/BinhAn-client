import { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
// ** Table Columns
import { UnitContext } from "./useContext"
import { canContextMenuItems } from "./contextMenu"
import api from "@src/infra/api"
import { getOption } from "@src/utility/stores/getOption"
import { Card, CardBody } from "reactstrap"
import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import { IListOptionFilter } from "@src/domain/models/ITableGrid"
import { ExternalInterface, IToolbarTemplate, ToolbarTemplate } from "@esvndev/es-react-table-interface"
import { localeLanguage } from "@src/utility/Utils"
import { apiExternalInterface } from "@src/utility/Common"
import { userSubject } from "@src/configs/acl/ability"
import initAbility from "@src/configs/acl/initialAbility"

const Table = () => {
  const stageId = userSubject.CatalogsUnit
  const { t } = useTranslation()
  const { windowSize, setDataItem, handleModalDetail } = useContext(UnitContext)
  // ** States
  const [status, setStatus] = useState<number>(1)
  const [optionGroupUnit, setOptionGroupUnit] = useState([])
  const [groupUnitId, setGroupUnitId] = useState<any>(null)
  const [groupBy] = useState("groupUnitName")
  const [dataSourceFilter, setDataSourceFilter] = useState<IListOptionFilter[]>([])
  const optionStatusActive = getOption({name: 'TRANG_THAI_SU_DUNG'})

  const paramToolbar: IToolbarTemplate[] = [
    {
      width: 200,
      type: 'select',
      placeholder: 'SelectStatus',
      data: status,
      setData: setStatus,
      option: optionStatusActive,
      keyCode: 'status',
      t,
      position: 'left'
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'Group unit',
      data: groupUnitId,
      setData: setGroupUnitId,
      option: optionGroupUnit,
      keyCode: 'groupUnitId',
      t,
      position: 'left'
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  const handleContextMenuClick = (args: any) => {
    if (args.rowInfo?.rowData) {
      if (args.item.id === "VIEW") {
        setDataItem(args.rowInfo.rowData)
        handleModalDetail()
      }
    }
  }

  const handleDoubleClick = (args: any) => {
    if (args.rowData) {
      setDataItem(args.rowData)
      handleModalDetail()
    }
  }
  useEffect(() => {
    const isDefault: any[] = [
      {
        value: true,
        label: "Active"
      },
      {
        value: false,
        label: "Inactive"
      }
    ]
    setDataSourceFilter((old: IListOptionFilter[]) => [...old, { key: 'status', data: optionStatusActive }, { key: 'isDefault', data: isDefault.map((a: any) => ({ ...a, label: t(a.label) })) }])
  }, [])
  
  //call api
  //getDataTable
  useEffect(() => {
    if (optionGroupUnit.length === 0) {
      api.groupUnitApi.getListBoxApi({ $status: 1 })
        .then((rs: any) => {
          setOptionGroupUnit(rs)
        })
        .catch((ex: any) => console.log(ex))
    }
  }, [])

  return (
    <Fragment>
      <div className='table-toolbar'>
        <Card className='table-bar bar__action'>
          <CardBody>
            <div className='d-flex justify-content-between align-items-center w-100'>
              <div className='bar__action-left'>
                <BreadCrumbsNotLink breadCrumbActive={t("Unit")} breadCrumbParent={[{ title: t('Catalog'), link: '/catalog' }]} />
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
      <div className="table-edit">
        <ExternalInterface
          initAbility={initAbility}
          localeLanguage={localeLanguage}
          stateId={stageId}
          height={windowSize.innerHeight - 180}
          viewIdTable={stageId}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryOrderDefault= {[{field: 'code', order: 'asc'}]}
          queryKeyDataView={[status, groupUnitId, groupBy]}
          dataSourceFilter={dataSourceFilter}
          handleContextMenuClick={handleContextMenuClick}
          handleDoubleContextMenuClick={handleDoubleClick}
          // querySelectDefault={[{ key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }]}
          querySelectDefault={[]}
          canContextMenuItems={canContextMenuItems}
          isSelectMulti={false}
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
