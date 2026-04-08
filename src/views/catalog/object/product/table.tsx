import {IListOptionFilter, IRowSelected} from "@src/domain/models/ITableGrid"
import { Fragment, memo, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import Swal from "sweetalert2"
import withReactContent from "sweetalert2-react-content"
// import classnames from 'classnames'
// ** Table Columns
import { ProductContext } from "./useContext"
import {
  notificationError
} from "@components/notifications"
import { useProduct } from "@src/redux/pim/hook/product"
import { canContextMenuItems } from "./contextMenu"
import { Card, CardBody } from "reactstrap"
import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import { ExternalInterface } from "@esvndev/es-react-table-interface"
import { getCurrentOrganizationId, localeLanguage } from "@src/utility/Utils"
import { apiExternalInterface } from "@src/utility/Common"
import { userSubject } from "@src/configs/acl/ability"
import initAbility from "@src/configs/acl/initialAbility"
import { getOption } from "@src/utility/stores/getOption"

const MySwal = withReactContent(Swal)
const Table = () => {
  const stageId = userSubject.CatalogsProduct
  const { t } = useTranslation()
  const {
    setDataItem,
    setTypeModal,
    windowSize,
    handleModalDetail,
    handleModalVariant
  } = useContext(ProductContext)

  // ** States
  const [dataSourceFilter, setDataSourceFilter] = useState<IListOptionFilter[]>([])
  const optionProductType = getOption({name: 'Product_Type'})
  const optionStatusActive = getOption({name: 'STATUS_USE'})
  // ** Effect
  const {
    getProductByIdApi,
    checkInit
  } = useProduct()

  const rowSelected = (args: IRowSelected) => {
    if (args.rowData) {

    }
  }

  useEffect(() => {
    setDataSourceFilter((old: IListOptionFilter[]) => [
      ...old,
      { key: "status", data: optionStatusActive },
      { key: "productType", data: optionProductType }
    ])

  }, [])
  const handleDoubleClick = (args: any) => {
    if (args.rowData) {
      getProductByIdApi(args.rowData.id)
        .unwrap()
        .then((rs: any) => {
          if (setTypeModal) {
            setTypeModal('View')
          }
          setDataItem(rs)
          handleModalDetail()
        })
        .catch(() => notificationError(t("getDataError")))
    }
  }
  const handleContextMenuClick = (args: any) => {
    
    const id = args.rowInfo.rowData?.id

    if (id) {
      if (args.item.id === "VIEW") {
        getProductByIdApi(id)
          .unwrap()
          .then((rs: any) => {
            if (rs) {
              setDataItem(rs)
              if (setTypeModal) {
                setTypeModal('View')
              }
              handleModalDetail()
            }
          })
          .catch(() => notificationError(t("getDataError")))
        if (setTypeModal) {
          setTypeModal('View')
        }
      } else if (args.item.id === "VARIANT") {
        setDataItem(args.rowInfo.rowData)
        if (setTypeModal) {
          setTypeModal('View')
        }
        handleModalVariant()
      }
    }
  }

  //view
  return (
    <Fragment>
      <div className='table-toolbar'>
        <Card className='table-bar bar__action'>
          <CardBody>
            <div className='d-flex justify-content-between align-items-center w-100'>
              <div className='bar__action-left'>
                <BreadCrumbsNotLink breadCrumbActive={t("Commodity")} breadCrumbParent={[{title: t('Catalog'), link: '/catalog'}]} />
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
          queryKeyDataView={[checkInit]}
          dataSourceFilter={dataSourceFilter}
          handleContextMenuClick={handleContextMenuClick}
          handleDoubleContextMenuClick={handleDoubleClick}
          querySelectDefault={[{ key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }]}
          canContextMenuItems={canContextMenuItems}
          isSelectMulti={false}
          rowSelected={rowSelected}
          t={t}
          api={apiExternalInterface}
          allowResizing
        />
      </div>
    </Fragment>
  )
}

export default memo(Table)
