import { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
// ** Table Columns
import { GroupUnitContext } from "./useContext"
import { canContextMenuItems } from "./contextMenu"
import { getOption } from "@src/utility/stores/getOption"
import { Card, CardBody } from "reactstrap"
import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import { IListOptionFilter } from "@src/domain/models/ITableGrid"
import { apiExternalInterface } from "@src/utility/Common"
import { ExternalInterface, IToolbarTemplate, ToolbarTemplate } from "@esvndev/es-react-table-interface"
import { localeLanguage } from "@src/utility/Utils"
import { userSubject } from "@src/configs/acl/ability"
import initAbility from "@src/configs/acl/initialAbility"

const Table = () => {
  const stageId = userSubject.CatalogsGroupUnit
  const { t } = useTranslation()
  const { windowSize, setDataItem, handleModalDetail } = useContext(GroupUnitContext)
  // ** States
  const optionStatusActive = getOption({name: 'TRANG_THAI_SU_DUNG'})

  const [status, setStatus] = useState<number>(1)
  const [dataSourceFilter, setDataSourceFilter] = useState<IListOptionFilter[]>([])
  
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
   
    setDataSourceFilter((old: IListOptionFilter[]) => [...old, { key: 'status', data: optionStatusActive }])
  }, [])

  //view
  return (
    <Fragment>
      <div className='table-toolbar'>
        <Card className='table-bar bar__action'>
          <CardBody>
            <div className='d-flex justify-content-between align-items-center w-100'>
              <div className='bar__action-left'>
                <BreadCrumbsNotLink breadCrumbActive={t("Group unit")} breadCrumbParent={[{title: t('Catalog'), link: '/catalog'}]} />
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
          queryKeyDataView={[status]}
          dataSourceFilter={dataSourceFilter}
          handleContextMenuClick={handleContextMenuClick}
          handleDoubleContextMenuClick={handleDoubleClick}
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
