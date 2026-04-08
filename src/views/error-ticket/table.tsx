import React, { Fragment, useState, useContext, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { IContext, ErrorTicketContext } from './useContext'
import { IRowSelected } from '@src/domain/models/ITableGrid'
import { apiExternalInterface } from '@src/utility/Common'
import { userAction, userSubject } from "@configs/acl/ability"
import { CanPer } from '@src/utility/context/Can'
import { getCurrentOrganizationId, isObjEmpty, localeLanguage } from '@src/utility/Utils'
import { ExternalInterfaceExtend, HeaderExternalInterface, IToolbarTemplate } from '@esvndev/es-react-table-interface'
import { canContextMenuItems, context } from './contextMenu'
import { IQueryFilter } from '@src/domain/models/IModel'
import withReactContent from 'sweetalert2-react-content'
import Swal from 'sweetalert2'
import { ContextMenuItems } from '@src/domain/constants/constantContextMenu'
import { IContextMenu } from '@src/domain/models/IContextMenu'
import initAbility from '@src/configs/acl/initialAbility'
import { useUploadFile } from '@src/utility/hooks/useUploadFile'
import { checkHasWorkflow } from '../workflow/utility/Utils'
import { useWorkflow } from '../workflow/hooks'
import { contextMenuWorkflow } from 'es-workflow-template'
import { notificationError, notificationSuccess } from '@components/notifications'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import Select from "react-select"
import { useDefectReport } from './hook'
import { statusApprove } from './columns'

const MySwal = withReactContent(Swal)

const Table = React.memo(() => {
  const { t } = useTranslation()
  const {
    handleModal,
    setTypeModal,
    windowSize,
    setDataItem
  } = useContext<IContext>(ErrorTicketContext)

  const listContext = (actions: string[]) => {
    const result = actions.map(x => {
      const perm = ContextMenuItems.find((a: IContextMenu) => a.key === x)
      if (perm) {
        return initAbility.can(userAction[perm?.action as keyof typeof userAction], userSubject.ErrorTicket) && x
      } else {
        return false
      }
    })
    return result.filter(Boolean)
  }

  const { checkInit, getByIdApi, deleteDataApi } = useDefectReport()
  const { uploadFileApi } = useUploadFile()
  const hasWorkflow = checkHasWorkflow(userSubject.ErrorTicket)
  const {
    checkInitProcess,
    checkInitComment,
    getProcessApi,
    initProcessApi,
    approveProcessApi,
    approveMultiProcessApi,
    deleteProcessApi,
    getCommentPagingApi,
    addCommentApi,
    editCommentApi,
    deleteCommentApi,
    getUserCorePagingApi
  } = useWorkflow()

  const stageId = 'SO_DefectReport'
  const [querySelectDefault, setquerySelectDefault] = useState<any[]>([])

  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const [dataSelected, setDataSelected] = useState<any>([])
  const [status, setStatus] = useState<number>()
  // const listKey = ['status', 'orderType']
  const optionStatus = statusApprove.map((a: any) => ({ ...a, label: t(a.label) }))
  const dataSourceFilter = [
    {
      key: 'status',
      data: optionStatus
    }
  ]

  useEffect(() => {
    const _: any[] = [{ key: 'organizationId', value: getCurrentOrganizationId(), ope: '==', predicate: ';' }]
    let _s:any = 0
    if (window.name?.length > 0) {
      const obj = JSON.parse(window.name ?? '{}')
      if (obj?.type === 'DashboardSeller_warning') {
        _s = null
        _.push({ key: 'status', ope: '!=', value: 2, predicate: ';' })
        window.name = ''
      } else {
        handleGetData(window.name, 'View')
        window.name = ''
      }
    }
    setStatus(_s)
    setquerySelectDefault(_)
  }, [])

  const rowSelected = (args: IRowSelected) => {
    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected)
      const render = async () => {
        if (args.selected.id !== dataSelected?.id) {
          handleGetData(args.selected.id, 'rowSelected')
        }
      }
      render()
    }
  }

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

  const contextMenuOpen = (args: any) => {
    const rowData = args.rowInfo?.rowData
    const { showActions } = contextMenuWorkflow(context, hasWorkflow, rowData)

    const show = (type: 's' | 'h', action: string[]) => {
      let condition: boolean = true
      if (action.includes('UPDATEHANDL')) {
        condition = rowData.currentProcessCode === "End"
      }
      return ((type === 's' && condition) || (type === 'h' && !condition)) ? action : []
    }

    setListContextHide({
      list: listContext([
        'VIEW',
        'EDIT',
        'DELETE',
        ...show('h', ['UPDATEHANDL']),
        'VIEW_COMMENT',
        'VIEW_PROCESS',
        'APPROVE_PROCESS',
        'RESET_PROCESS'
      ].filter(x => !showActions.includes(x))),
      type: 'SHOW'
    })
  }

  const handleContextMenuClick = (args: any) => {
    if (args.rowInfo?.rowData) {
      if (args.item.id === 'EDIT') {
        handleGetData(args.rowInfo.rowData.id, 'Edit')
      } else if (args.item.id === 'VIEW') {
        handleGetData(args.rowInfo.rowData.id, 'View')
      } else if (args.item.id === 'UPDATEHANDL') {
        handleGetData(args.rowInfo.rowData.id, 'UpdateHandle')
      } else if (args.item.id === 'DELETE') {
        MySwal.fire({
          title: t("Confirm"),
          text: t("Do you want to delete the item?"),
          allowOutsideClick: false,
          showCancelButton: true,
          confirmButtonText: t("Delete"),
          cancelButtonText: t("Cancel"),
          customClass: {
            confirmButton: "btn btn-primary",
            cancelButton: "btn btn-danger ms-1"
          },
          buttonsStyling: false
        }).then(async (result) => {
          if (result.value) {
            handleDelete(args.rowInfo.rowData.id)
          } else if (result.dismiss === MySwal.DismissReason.cancel) {
          }
        })
      }
    }
  }

  const handleDelete = (id: string) => {
    deleteDataApi(id)
      .unwrap()
      .then((rs: any) => {
        if (rs.isValid) {
          notificationSuccess(t('deleteSuccess'))
        } else {
          notificationError(t(`${rs.errors[0].errorMessage}`))
        }
      })
  }

  const handleGetData = async (id: string, typeModal: string) => {
    let data: any = {}
    await getByIdApi(id)
      .unwrap()
      .then((rs: any) => {
        if (isObjEmpty(rs)) {
          return notificationError(t('getDataError'))
        }
        data = rs
        if (setTypeModal) {
          setTypeModal(typeModal)
        }
      })
      .catch((e: any) => {
        notificationError(t('getDataError'))
        console.log(e)
      })

    await handleAction(data, typeModal)
  }

  const handleAction = (data: any, typeModal: string) => {
    setDataItem(data)
    if (setTypeModal) {
      setTypeModal(typeModal)
    }
    if (typeModal === 'Edit') {
      if (setTypeModal) {
        setTypeModal('Edit')
      }
      handleModal('modal')
    } else if (typeModal === 'View') {
      if (setTypeModal) {
        setTypeModal('View')
      }
      handleModal('modal')
    } else if (typeModal === 'UpdateHandle') {
      if (setTypeModal) {
        setTypeModal('UpdateHandle')
      }
      handleModal('modal')
    }
  }

  const filterStatusTemplate = () => {
    return (
      <Fragment>
        <div className='d-flex justify-content-end'>
          <div style={{ width: '200px' }}>
            <Select
              value={!isNullOrUndefined(status) ? optionStatus.find((val: any) => val.value === status) : undefined}
              onChange={(val: any) => {
                if (val?.value !== status) {
                  setStatus(val?.value ?? null)
                }
              }}
              placeholder={t('Status')}
              classNamePrefix="select"
              className={`react-select`}
              options={optionStatus}
              isMulti={false}
              isDisabled={false}
              isClearable={true}
              menuPosition="fixed"
            />
          </div>
        </div>
      </Fragment>
    )
  }

  const toolbarTemplate = [
    {
      template: filterStatusTemplate,
      align: 'left'
    }
  ]

  return (
    <Fragment>
      <HeaderExternalInterface
        breadCrumb={{ breadCrumbActive: t('Danh sách phiếu báo lỗi') }}
        CanPer={CanPer}
        t={t}
      />
      <div className="table-edit" style={{ height: `${windowSize.innerHeight - 180}px` }}>
        <ExternalInterfaceExtend
          initAbility={initAbility}
          localeLanguage={localeLanguage}
          stateId={stageId}
          height={windowSize.innerHeight - 190}
          viewIdTable={stageId}
          stateChildId={[
            { stateId: 'SO_DefectReportDetailView', stateName: 'View', querySelectDefault: [{ key: 'defectReportId', ope: '==', value: dataSelected?.[0]?.id, predicate: ';' }] },
            { stateId: 'AttachFile', stateName: '' }
          ]}
          titleChild={dataSelected?.[0]?.code}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryOrderDefault={[{ field: 'date', order: 'desc' }]}
          queryKeyDataView={[status]}
          checkInit={checkInit}
          dataSourceFilter={dataSourceFilter}
          handleContextMenuClick={handleContextMenuClick}
          rowSelected={rowSelected}
          dataSelected={dataSelected}
          listContextHide={listContextHide}
          querySelectDefault={querySelectDefault}
          contextMenuOpen={contextMenuOpen}
          canContextMenuItems={canContextMenuItems}
          isSelectMulti={false}
          t={t}
          api={apiExternalInterface}
          toolbarTemplate={toolbarTemplate}
          paramToolbar={paramToolbar}
          allowPaging={true}
          checkInitSub={{
            checkInit1: checkInit,
            checkInit2: checkInitProcess
          }}
          hasWorkflow={hasWorkflow}
          apiWorkflow={{
            checkInitProcess,
            checkInitComment,
            userSubject: userSubject.ErrorTicket,
            getProcessApi,
            approveProcessApi,
            approveMultiProcessApi,
            getCommentPagingApi,
            addCommentApi,
            editCommentApi,
            deleteCommentApi,
            getUserCorePagingApi,
            uploadFileApi,
            deleteProcessApi,
            initProcessApi,
            code: userSubject.ErrorTicket
          }}
          showUltilities
          hasIndex
          ultilities={{
            showPrint: false
          }}
        />
      </div>
    </Fragment>
  )
})

export default Table