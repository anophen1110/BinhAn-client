import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { Card, CardBody } from "reactstrap"
import Swal from 'sweetalert2'
import withReactContent from "sweetalert2-react-content"
import { WarehouseContext } from "./useContext"
import { canContextMenuItems } from "./contextMenu" 
import { useWarehouse } from "@src/redux/pim/hook/warehouse"
import { IListOptionFilter } from "@src/domain/models/ITableGrid"
import { getOption } from "@src/utility/stores/getOption"
import { apiExternalInterface } from "@src/utility/Common"
import { ExternalInterface } from "@esvndev/es-react-table-interface"
import { getCurrentOrganizationId, localeLanguage } from "@src/utility/Utils"
import { userSubject } from "@src/configs/acl/ability"
import initAbility from "@src/configs/acl/initialAbility"

const MySwal = withReactContent(Swal)

const Table = () => {
  const stageId = userSubject.CatalogsWarehouse
  const { t } = useTranslation()
  const { setDataItem, setTypeModal, handleModalDetail, windowSize } = useContext(WarehouseContext)
  // ** States
  const [dataSourceFilter, setDataSourceFilter] = useState<IListOptionFilter[]>([])
  const optionStatusActive = getOption({name: 'TRANG_THAI_SU_DUNG'})

  // ** Effect
  const {
    checkInit
  } = useWarehouse()

  const handleContextMenuClick = (args: any) => {
    if (args.rowInfo?.rowData) {
      if (args.item.id === 'VIEW') {
        if (setTypeModal) {
          setTypeModal('View')
        }
        setDataItem(args.rowInfo.rowData)
        handleModalDetail()
      }      
    }
  }

  const handleDoubleClick = (args: any) => {
    if (args.rowData) {
      if (setTypeModal) {
        setTypeModal('View')
      }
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
                <BreadCrumbsNotLink breadCrumbActive={t("Warehouse")} breadCrumbParent={[{title: t('Catalog'), link: '/catalog'}]} />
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
          queryKeyDataView={[checkInit]}
          dataSourceFilter={dataSourceFilter}
          handleContextMenuClick={handleContextMenuClick}
          handleDoubleContextMenuClick={handleDoubleClick}
          querySelectDefault={[{ key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }, { key: "status", ope: "==", predicate: ";", value: 1 }]}
          canContextMenuItems={canContextMenuItems}
          isSelectMulti={false}
          t={t}
          api={apiExternalInterface}
          allowResizing
        />
      </div>    
    </Fragment>
  )
}

export default Table