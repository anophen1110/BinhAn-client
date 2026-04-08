import { localeLanguage } from "@src/utility/Utils"
import { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { Button, Card, CardBody } from "reactstrap"
import { BankContext, IContext } from "./useContext"
import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import { useBanks } from "./hook"
import { messageBoxConfirmDelete, notificationError, notificationSuccess } from "@components/notifications"
import { Plus } from "becoxy-icons"
import { IListOptionFilter } from "@src/domain/models/ITableGrid"
import { canContextMenuItems } from "./contextMenu"
import { apiExternalInterface } from "@src/utility/Common"
import { userSubject } from "@src/configs/acl/ability"
import { ExternalInterface, IToolbarTemplate, ToolbarTemplate } from "@esvndev/es-react-table-interface"
import { getOption } from "@src/utility/stores/getOption"
import initAbility from "@src/configs/acl/initialAbility"


const Table = () => {
  const stageId = userSubject.Bank
  const { t } = useTranslation()
  const { setDataItem, handleModal, setTypeModal, windowSize } = useContext<IContext>(BankContext)
  const { checkInit, deleteApi } = useBanks()
  const [status, setStatus] = useState<number>(1)
  const [dataSourceFilter, setDataSourceFilter] = useState<IListOptionFilter[]>([])
  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const optionStatusActive = getOption({name: 'TRANG_THAI_SU_DUNG'})
  useEffect(() => {
    setDataSourceFilter((old: IListOptionFilter[]) => [...old, { key: 'status', data: optionStatusActive }])
  }, [])
  const contextMenuOpen = (args: any): void => {

    if (args.rowInfo.rowData !== undefined) {
      setListContextHide({ list: [], type: 'HIDE' })
    }
  }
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
      if (args.item.id === 'VIEW') {
        setDataItem(args.rowInfo.rowData)
        if (setTypeModal) {
          setTypeModal("View")
        }
        handleModal()
      } else if (args.item.id === 'EDIT') {
        setDataItem(args.rowInfo.rowData)
        if (setTypeModal) {
          setTypeModal("Edit")
        }
        handleModal()
      } else if (args.item.id === 'DELETE') {
        messageBoxConfirmDelete(t, handleDelete, args.rowInfo.rowData.id)
      }
    }
  }

  const handleDoubleClick = (args: any) => {
    if (args.rowData) {
      setDataItem(args.rowData)
      if (setTypeModal) {
        setTypeModal("View")
        handleModal()
      }
    }
  }

  const handleDelete = (id: string) => {
    deleteApi(id)
      .unwrap()
      .then((rs) => {
        if (rs.isValid) {
          notificationSuccess(t('deleteSuccess'))
        } else {
          notificationError(t(rs.errors[0].errorMessage))
        }
      })
      .catch(() => notificationError(t('deleteFail')))
  }

  const handleAdd = () => {
    handleModal()
    if (setTypeModal) {
      setTypeModal('Add')
    }  
  }

  //view
  return (
    <Fragment>
      <div className='d-flex flex-column'>
        <div className='table-toolbar'>
          <Card className='table-bar bar__action'>
            <CardBody>
              <div className='d-flex justify-content-between align-items-center w-100'>
                <div className='bar__action-left'>
                  <BreadCrumbsNotLink breadCrumbActive={t('Bank')} breadCrumbParent={[{ title: t('Catalog'), link: '/catalog' }]} />
                </div>
                <div className='bar__action-right d-flex'>
                  <Button color='primary' onClick={handleAdd} className='d-flex'>
                    <Plus fontSize={14} className='me-50' />
                    {t('Add')}
                  </Button>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
        <ExternalInterface
          initAbility={initAbility}
          localeLanguage={localeLanguage}
          stateId={stageId}
          height={windowSize.innerHeight - 180}
          viewIdTable={stageId}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryOrderDefault= {[{field: 'code', order: 'asc'}]}
          queryKeyDataView={[checkInit, status]}
          dataSourceFilter={dataSourceFilter}
          handleContextMenuClick={handleContextMenuClick}
          handleDoubleContextMenuClick={handleDoubleClick}
          listContextHide={listContextHide}
          querySelectDefault={[]}
          contextMenuOpen={contextMenuOpen}
          canContextMenuItems={canContextMenuItems}
          isSelectMulti={false}
          t={t}
          api={apiExternalInterface}
          toolbarTemplate={toolbarTemplate}
          paramToolbar={paramToolbar}
          allowResizing
        />
      </div>
    </Fragment >
  )
}

export default Table