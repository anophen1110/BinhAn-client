import { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { Button, Card, CardBody } from "reactstrap"
import Swal from 'sweetalert2'
import withReactContent from "sweetalert2-react-content"
// ** Table Columns
import { salesGroupContext, IContext } from "./useContext"
import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import { Plus } from "becoxy-icons"
import { useCriteriaGroup } from "./hook"
import { localeLanguage } from '@utils/Utils'
import { messageBoxConfirmDelete, notificationError, notificationSuccess } from "@components/notifications"
import { CanPer } from '@utils/context/Can'
import { userAction, userSubject } from "@configs/acl/ability"
import { IListOptionFilter, IRowSelected } from "@src/domain/models/ITableGrid"
import { getOption } from "@src/utility/stores/getOption"
import { ExternalInterface, IToolbarTemplate, ToolbarTemplate } from '@esvndev/es-react-table-interface'
import { apiExternalInterface } from "@src/utility/Common"
import initAbility from "@src/configs/acl/initialAbility"

const Table = () => {
  const stateId = userSubject.GroupPurchase
  const { t } = useTranslation()
  const { handleModal, setTypeModal, setDataItem, windowSize, handleModalDetail } = useContext<IContext>(salesGroupContext)
  const { deleteEmployeeGroupApi, checkInit } = useCriteriaGroup()
  // ** States
  const MySwal = withReactContent(Swal)
  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const [status, setStatus] = useState<any>(1)
  const [dataSourceFilter, setDataSourceFilter] = useState<IListOptionFilter[]>([])
  const [dataSelected, setDataSelected] = useState<any[]>([])
  const optionStatusActive = getOption({ name: 'TRANG_THAI_SU_DUNG' })

  const rowSelected = (args: IRowSelected) => {
    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected)
    }
  }

  const contextMenuOpen = (args: any): void => {
    if (args.rowInfo.rowData !== undefined) {
      switch (args.rowInfo.rowData.isActive) {
      case 0:
        setListContextHide({ list: ['CANCEL'], type: 'HIDE' })
        break
      case 1:
        setListContextHide({ list: ['APPROVAL'], type: 'HIDE' })
        break
      case 2:
        setListContextHide({ list: ['CANCEL'], type: 'HIDE' })
        break
      }
    }
  }
  const optionStatus = optionStatusActive.map((a: any) => ({ ...a, label: t(a.label) }))

  const paramToolbar: IToolbarTemplate[] = [
    {
      width: 200,
      type: 'select',
      placeholder: 'Status',
      data: status,
      setData: setStatus,
      option: optionStatus,
      keyCode: 'status',
      t,
      position: 'left'
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  useEffect(() => {
    setDataSourceFilter((old: IListOptionFilter[]) => [...old, { key: 'status', data: optionStatusActive }])
  }, [])

  const handleContextMenuClick = (args: any) => {
    if (args.rowInfo?.rowData) {
      if (args.item.id === 'COPY') {
        // open modal Edit
        if (setTypeModal) {
          setTypeModal('Copy')
        }
        setDataItem(args.rowInfo.rowData)
        handleModal()
      }
      if (args.item.id === 'EDIT') {
        // open modal Edit
        if (setTypeModal) {
          setTypeModal('Edit')
        }
        setDataItem(args.rowInfo.rowData)
        handleModal()
      }
      if (args.item.id === 'VIEW') {
        setDataItem(args.rowInfo.rowData)
        handleModalDetail()
      }
      if (args.item.id === 'DELETE') {
        messageBoxConfirmDelete(t, handleDelete, args.rowInfo.rowData.id)
      }
    }
  }

  const handleDoubleClick = (args: any) => {
    if (args.rowData) {
      setDataItem(args.rowData)
      handleModalDetail()
    }
  }

  const handleAdd = () => {
    handleModal()
    if (setTypeModal) {
      setTypeModal('Add')
    }
  }

  const handleDelete = (id: string) => {
    deleteEmployeeGroupApi(id)
      .unwrap()
      .then((rs: any) => {
        if (rs.isValid) {
          notificationSuccess(t('deleteSuccess'))
        } else {
          notificationError(t('In use, cannot be deleted'))
        }
      })
      .catch(() => {
        notificationError(t('deleteFail'))
      })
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
                  <BreadCrumbsNotLink breadCrumbActive={t('groupTarget')} />
                </div>
                <div className='bar__action-right d-flex'>
                  <CanPer I={userAction.ADD} a={userSubject.GroupPurchase}>
                    <Button color='primary' onClick={handleAdd} className='me-1 d-flex'>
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
          queryKeyDataView={[checkInit, status]}
          handleContextMenuClick={handleContextMenuClick}
          contextMenuOpen={contextMenuOpen}
          listContextHide={listContextHide}
          handleDoubleContextMenuClick={handleDoubleClick}
          querySelectDefault={[]}
          isSelectMulti={false}
          rowSelected={rowSelected}
          dataSelected={dataSelected}
          t={t}
          api={apiExternalInterface}
          toolbarTemplate={toolbarTemplate}
          paramToolbar={paramToolbar}
          allowResizing
          dataSourceFilter={dataSourceFilter}
        />
      </div>
    </Fragment>
  )
}

export default Table