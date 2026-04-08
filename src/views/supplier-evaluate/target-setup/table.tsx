import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import { Plus } from "becoxy-icons"
import { Fragment, useContext, useState } from "react"
import { Button, Card, CardBody } from "reactstrap"
import { useTranslation } from 'react-i18next'
import { TargetSetupContext } from "./useContext"
import { canContextMenuItems } from "./contextMenu"
import { useTargetSetupSet } from "./hooks"
import { isObjEmpty, localeLanguage } from "@src/utility/Utils"
import { notificationError, notificationSuccess } from '@components/notifications'
import withReactContent from "sweetalert2-react-content"
import Swal from "sweetalert2"
import { userAction, userSubject } from "@src/configs/acl/ability"
import { CanPer } from "@src/utility/context/Can"
import { ExternalInterface, IToolbarTemplate, ToolbarTemplate } from "@esvndev/es-react-table-interface"
import { getOption } from "@src/utility/stores/getOption"
import initAbility from "@src/configs/acl/initialAbility"
const TableTargetSetup = () => {
  const { t } = useTranslation()
  const { windowSize, handleModal, setTypeModal, setDataItem, handleModalOrder, handleModalDetail } = useContext(TargetSetupContext)
  const MySwal = withReactContent(Swal)
  const [status, setStatus] = useState<any>(1)

  const {
    checkInit,
    getByIdApi,
    deleteDataApi
  } = useTargetSetupSet()

  const optionStatusActive = getOption({ name: 'TRANG_THAI_SU_DUNG' })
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

  const handleDoubleClick = (args: any) => {
    if (args.rowData) {
      setDataItem(args.rowData)
      handleModalDetail()
    }
  }

  const handleContextMenuClick = (e: any) => {
    if (!isObjEmpty(e.item)) {
      if (e.item.id === 'VIEW') {
        const children = e?.rowInfo?.rowData?.children ?? e?.rowInfo?.rowData?.children?.map((x: any) => (x.id))
        const ids = [e?.rowInfo?.rowData?.id, ...children ?? '']

        getByIdApi(ids)
          .unwrap()
          .then(rs => {
            if (isObjEmpty(rs)) {
              return notificationError(`${t("getDataError")}!`)
            }
            setDataItem({ ...rs, deletes: ids })
            handleModal()
            setTypeModal('View')
          })
          .catch(() => {
            notificationError(`${t("getDataError")}!`)
          })
      }
      if (e.item.id === 'EDIT') {
        const children = e?.rowInfo?.rowData?.children ?? e?.rowInfo?.rowData?.children?.map((x: any) => (x.id))
        const ids = [e?.rowInfo?.rowData?.id, ...children ?? '']

        getByIdApi(ids)
          .unwrap()
          .then(rs => {
            if (isObjEmpty(rs)) {
              return notificationError(`${t("getDataError")}!`)
            }
            setDataItem({ ...rs, deletes: ids })
            handleModal()
            setTypeModal('Edit')
          })
          .catch(() => {
            notificationError(`${t("getDataError")}!`)
          })

      }
      if (e.item.id === 'ORDER') {
        setDataItem(e.rowInfo.rowData.parentId)
        setTypeModal('Order')
        handleModalOrder()
      }
      if (e.item.id === 'DELETE') {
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
            const data = Array.isArray(e.rowInfo.rowData) ? [...e.rowInfo.rowData] : [e.rowInfo.rowData]
            const dataConvert = data.flatMap((x: any) => flattenCategories(x))
            handleDelete(dataConvert)
          } else if (result.dismiss === MySwal.DismissReason.cancel) {
          }
        })
      }
    }
  }

  const flattenCategories = (category: any) => {
    const result: any = []
    function flatten(category: any, depth: any) {
      result.push(category?.id)
      if (category.children && category.children.length > 0) {
        for (const child of category.children) {
          flatten(child, depth + 1)
        }
      }
    }

    flatten(category, 0)

    return result
  }
  const handleAdd = () => {
    handleModal()
    setTypeModal('Add')
  }
  const handleDelete = (id: string[]) => {
    deleteDataApi(id)
      .unwrap()
      .then((rs) => {
        if (rs.isValid) {
          notificationSuccess(t('deleteSuccess'))
        } else {
          notificationError(t(rs.errors[0].errorMessage))
        }
      }).catch(() => { notificationError(t('deleteFail')) })
  }

  return (
    <Fragment>
      <div className='d-flex flex-column'>
        <div className='table-toolbar'>
          <Card className='table-bar bar__action'>
            <CardBody>
              <div className='d-flex justify-content-between align-items-center w-100'>
                <div className='bar__action-left'>
                  <BreadCrumbsNotLink breadCrumbActive={t('Target setup')} />
                </div>
                <div className='bar__action-right d-flex'>
                  <CanPer I={userAction.ADD} a={userSubject.TargetSetup}>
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
          stateId={userSubject.TargetSetup}
          height={windowSize.innerHeight - 180}
          viewIdTable={userSubject.TargetSetup}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryKeyDataView={[checkInit, status]}
          handleContextMenuClick={handleContextMenuClick}
          handleDoubleContextMenuClick={handleDoubleClick}
          canContextMenuItems={canContextMenuItems}
          isSelectMulti={false}
          t={t}
          toolbarTemplate={toolbarTemplate}
          paramToolbar={paramToolbar}
          allowResizing
          checkInit={checkInit}
        />
      </div>

    </Fragment>
  )
}
export default TableTargetSetup