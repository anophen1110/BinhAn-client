import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import { Plus } from "becoxy-icons"
import { Fragment, useContext, useState } from "react"
import { Button, Card, CardBody } from "reactstrap"
import { useTranslation } from 'react-i18next'
import { SupplierReviewsContext } from "./useContext"
import { localeLanguage } from "@src/utility/Utils"
import { notificationError, notificationSuccess } from '@components/notifications'
import Swal from 'sweetalert2'
import withReactContent from "sweetalert2-react-content"
import { useSupplierReviews } from "./hooks"
import { userAction, userSubject } from "@src/configs/acl/ability"
import { CanPer } from "@src/utility/context/Can"
import { ExternalInterface, IToolbarTemplate, ToolbarTemplate } from '@esvndev/es-react-table-interface'
import { apiExternalInterface } from "@src/utility/Common"
import { IRowSelected } from "@src/domain/models/ITableGrid"
import { canContextMenuItems } from "./contextMenu"
import initAbility from "@src/configs/acl/initialAbility"
import { getOption } from "@src/utility/stores/getOption"

const TableTargetSetup = () => {
  const stateId = userSubject.SupplierReviews
  const { t } = useTranslation()
  const {
    getApi,
    deleteDataApi,
    checkInit
  } = useSupplierReviews()
  const MySwal = withReactContent(Swal)
  const { windowSize, openModalOrder, setTypeModal, handleModalOrder, setDataRoot } = useContext(SupplierReviewsContext)
  const [status, setStatus] = useState<any>(0)
  const [dataSelected, setDataSelected] = useState<any[]>([])

  const listKey = ['status', 'evaluationsType']
  const listStatus = getOption({ name: 'StatusSupplierEvaluate' })
  const evaluationsType = getOption({ name: 'evaluationsType' })
  const dataSourceFilter = [
    { key: listKey[0], data: listStatus },
    { key: listKey[1], data: evaluationsType }
  ]
  console.log(listStatus)
  
  const paramToolbar: IToolbarTemplate[] = [
    {
      width: 200,
      type: 'select',
      placeholder: 'Status',
      data: status,
      setData: setStatus,
      option: listStatus,
      keyCode: 'status',
      t,
      position: 'left'
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  const handleContextMenuClick = (args: any) => {
    if (args.rowInfo?.rowData) {
      if (args.item.id === 'VIEW') {
        getApi(args.rowInfo.rowData.id).unwrap().then((rs: any) => {
          handleModalOrder('modalAdd', openModalOrder.modalAdd)
          setTypeModal('View')
          setDataRoot(rs)
        }).catch(() => notificationError(`${t("getDataError")}`))
      }
      if (args.item.id === 'EDIT') {
        getApi(args.rowInfo.rowData.id).unwrap().then((rs: any) => {
          handleModalOrder('modalAdd', openModalOrder.modalAdd)
          setTypeModal('Edit')
          setDataRoot(rs)
        }).catch(() => notificationError(`${t("getDataError")}`))
      }
      if (args.item.id === 'DELETE') {
        MySwal.fire({
          title: t('Confirm'),
          text: t('confirmDeleteText'),
          // icon: 'warning',
          allowOutsideClick: false,
          showCancelButton: true,
          confirmButtonText: t('Delete'),
          cancelButtonText: t('Cancel'),
          customClass: {
            confirmButton: 'btn btn-primary',
            cancelButton: 'btn btn-danger ms-1'
          },
          buttonsStyling: false
        }).then(async (result) => {
          if (result.value) {
            deleteDataApi(args.rowInfo.rowData.id)
              .unwrap()
              .then((rs) => {
                if (rs.isValid) {
                  notificationSuccess(t('deleteSuccess'))
                } else {
                  notificationError(t('deleteFail'))
                }
              }).catch(() => {
                notificationError(t('deleteFail'))
              })
          } else if (result.dismiss === MySwal.DismissReason.cancel) {
          }
        })
      }
    }
  }

  const handleAdd = () => {
    handleModalOrder('modalAdd', openModalOrder.modalAdd)
    setTypeModal('Add')
  }

  const rowSelected = (args: IRowSelected) => {
    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected)
    }
  }


  return (
    <Fragment>
      <div className='d-flex flex-column'>
        <div className='table-toolbar'>
          <Card className='table-bar bar__action'>
            <CardBody>
              <div className='d-flex justify-content-between align-items-center w-100'>
                <div className='bar__action-left'>
                  <BreadCrumbsNotLink breadCrumbActive={t('Supplier reviews')} />
                </div>
                <div className='bar__action-right d-flex'>
                  <CanPer I={userAction.ADD} a={userSubject.SupplierReviews}>
                    <Button color='primary' className='me-1 d-flex' onClick={handleAdd}>
                      <Plus fontSize={14} className='me-50' />
                      {t('Add')}
                    </Button>
                  </CanPer>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
        <ExternalInterface
          initAbility={initAbility}
          localeLanguage={localeLanguage}
          height={windowSize.innerHeight - 180}
          stateId={stateId}
          viewIdTable={stateId}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryKeyDataView={[status]}
          checkInit={checkInit}
          handleContextMenuClick={handleContextMenuClick}
          canContextMenuItems={canContextMenuItems}
          querySelectDefault={[]}
          isSelectMulti={false}
          t={t}
          api={apiExternalInterface}
          toolbarTemplate={toolbarTemplate}
          paramToolbar={paramToolbar}
          allowResizing
          dataSourceFilter={dataSourceFilter}
          rowSelected={rowSelected}
          dataSelected={dataSelected}
        />
      </div>
    </Fragment>
  )
}
export default TableTargetSetup