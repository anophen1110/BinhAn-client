import { Fragment, useEffect, useState, useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { IContext, AdvanceReimbursementContext } from './useContext'
import { IListOptionFilter, IRowSelected } from '@src/domain/models/ITableGrid'
import { getValue } from '@syncfusion/ej2-base'
import { apiExternalInterface } from '@src/utility/Common'
import { userAction, userSubject } from "@configs/acl/ability"
import { ExternalInterfaceExtend, HeaderExternalInterface, IButtonToolbar, IToolbarTemplate, ToolbarTemplate } from '@esvndev/es-react-table-interface'
import { CanPer } from '@src/utility/context/Can'
import { getCurrentOrganizationId, isObjEmpty, localeLanguage } from '@src/utility/Utils'
import { useAdvanceReimbursement } from './hooks'
import { messageBoxConfirmDelete, notificationError, notificationSuccess } from 'react-table-edit'
import { canContextMenuItems, context } from "./contextMenu"
//Quy trình
//Start
import initAbility from '@src/configs/acl/initialAbility'
import { contextMenuWorkflow, messageBoxConfirmResetWorkflow } from 'es-workflow-template'
import { useUploadFile } from '@src/utility/hooks/useUploadFile'
import { useWorkflow } from '../workflow/hooks'
import { checkHasWorkflow } from '../workflow/utility/Utils'
import { IQueryFilter } from '@src/domain/models/IModel'
import withReactContent from 'sweetalert2-react-content'
import Swal from 'sweetalert2'
//End
import { ContextMenuItems } from '@src/domain/constants/constantContextMenu'
import { IContextMenu } from '@src/domain/models/IContextMenu'
import { getOption } from '@src/utility/stores/getOption'

const MySwal = withReactContent(Swal)

const Table = () => {
  const stateId = userSubject.AdvanceReimbursement
  const { t } = useTranslation()
  const userId =  localStorage.getItem("sub") ?? ''
  
  const optionPurchaseStatus = getOption({name: 'PurchaseStatus'})
  //Quy trình
  //Start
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
  const { uploadFileApi } = useUploadFile()
  const [open, setOpen] = useState<any>({
    approve: false, comment: false, diagram: false
  })
  const handleModalWorkflow = (name: string) => {
    setOpen((prev: any) => ({ ...prev, [name]: !open[name] }))
  }
  const hasWorkflow = checkHasWorkflow(userSubject.AdvanceReimbursement)
  const fullControl = initAbility.can(userAction.FULLCONTROL, userSubject.AdvanceReimbursement)
  const handleApproval = (args: any) => {
    if (args) {
      updateStatusApi({id:args.id, status:1})
        .unwrap()
        .then((rs:any) => {
          if (rs.errors.length === 0) {
          
          } else {
            notificationError(t(rs.errors[0].errorMessage))
          }
        })
        .catch(() => notificationError(t('Aprroval Fails')))
    }
  }
  //End
  const {
    getAdvanceReimbursementByIdApi,
    deleteAdvanceReimbursementApi,
    updateStatusApi,
    checkInit
  } = useAdvanceReimbursement()
  const { windowSize, handleModal, setTypeModal, setDataItem } = useContext<IContext>(AdvanceReimbursementContext)
  const [dataSourceFilter, setDataSourceFilter] = useState<IListOptionFilter[]>([])
  const querySelectDefault: IQueryFilter[] = [{ key: 'organizationId', value: getCurrentOrganizationId(), ope: '==', predicate: ';' }]
  if (fullControl !== true && hasWorkflow) {
    const loginId = localStorage.getItem('sub')
    querySelectDefault.push({ key: 'watcherId', value: loginId, ope: '~=', predicate: ';' })
  }
  const [dataSelected, setDataSelected] = useState<any>({})
  //const [, set] = useState<any>(undefined)
  const [listContextHide, setListContextHide] = useState<any>(undefined)

  const paramToolbar: IToolbarTemplate[] = []
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  useEffect(() => {
    setDataSourceFilter((old: IListOptionFilter[]) => [...old, { key: 'statusPurchase', data: optionPurchaseStatus }])
  }, [])

  const rowDataBound = (args: any) => {
    if (args.row) {
      const disableSelect = getValue('disableSelect', args.data)
      if (disableSelect === true) {
        args.row.classList.add('disableSelectRow')
      }
    }
  }

  const rowSelected = (args: IRowSelected) => {
    if (args.selected && !args.rightClick) {
      setDataSelected(args.rowData)
      getAdvanceReimbursementByIdApi(args.rowData?.id)
        .unwrap()
        .then((rs: any) => {
          if (!isObjEmpty(rs)) {
            if (setDataItem) {
              setDataItem(rs)
            }
          }
        })
        .catch(() => notificationError(t('getDataError')))
    }

    if (!args.selected && !args.rightClick) {
      setDataSelected({})
    }
  }
  const listContext = (actions: string[]) => {
    const result = actions.map(x => {
      const perm = ContextMenuItems.find((a: IContextMenu) => a.key === x)
      if (perm) {
        return initAbility.can(userAction[perm?.action as keyof typeof userAction], userSubject.AdvanceReimbursement) && x
      } else {
        return false
      }
    })
    return result.filter(Boolean)
  }
  const contextMenuOpen = (args: any) => {
    const rowData = args.rowInfo?.rowData
    if (!rowData) { return }
  
    const show: string[] = []
    const hide: string[] = []
  
    const { showActions = [] } = hasWorkflow ? contextMenuWorkflow(context, hasWorkflow, rowData) : { showActions: [] }
    const isVisible = (id: string): boolean => {
      if (hasWorkflow) {
        if (id === 'RESET_PROCESS') {
          if (showActions.includes(id) === true && rowData.status === 2 && rowData.paymentStatus !== 1 && (rowData.complete ?? 0) === 0) { return true }
        } else {
          if (showActions.includes(id)) { return true }
        }
        if (id === 'CANCEL' && rowData.status === 2 && rowData.paymentStatus !== 1 && rowData?.createdBy?.toUpperCase() === userId?.toUpperCase() && (rowData.complete ?? 0) === 0) { return true }
        return false
      } else {
        if (id === 'VIEW') { return true }
        if (['EDIT', 'DELETE'].includes(id) && rowData.status === 1) { return true }
        if (id === 'CANCEL' && rowData.status === 2 && rowData.paymentStatus !== 1 && rowData?.createdBy?.toUpperCase() === userId?.toUpperCase() && (rowData.complete ?? 0) === 0) { return true }
        if (id === 'RESET_PROCESS' && rowData.status === 2 && rowData.paymentStatus !== 1 && (rowData.complete ?? 0) === 0) { return true }
        return false
      }
    }
  
    context.forEach(({ id }: any) => {
      if (isVisible(id)) {
        show.push(id)
      } else {
        hide.push(id)
      }
    })
  
    setListContextHide({ list: listContext(hide), type: 'HIDE' })
  
  }
  
  const handleDelete = (id: string) => {
    deleteAdvanceReimbursementApi(id).unwrap()
      .then((rs: any) => {
        if (rs.errors.length === 0) {
          deleteProcessApi(id)
          notificationSuccess(t('deleteSuccess'))
        } else {
          notificationError(t(rs.errors[0].errorMessage))
        }
      })
      .catch(() => notificationError(t('deleteFail')))
  }

  const handleContextMenuClick = (args: any) => {
    const rowData = args.rowInfo?.rowData
    if (rowData) {
      getAdvanceReimbursementByIdApi(rowData.id)
        .unwrap()
        .then((rs: any) => {
          if (!isObjEmpty(rs)) {
            setDataItem(rs)
            if (args.item.id === 'VIEW') {
              if (setTypeModal) {
                setTypeModal('View')
              }
              handleModal()
            } else
              if (args.item.id === 'EDIT') {
                if (setTypeModal) {
                  setTypeModal('Edit')
                }
                handleModal()
              } else if (args.item.id === 'DELETE') {
                messageBoxConfirmDelete(t, handleDelete, rowData.id)
              } else 
                if (args.item.id === 'CANCEL') {
                  MySwal.fire({
                    title: t('Confirm'),
                    text: t('ConfirmCancelCompletion'),
                    // icon: 'warning',
                    allowOutsideClick: false,
                    showCancelButton: true,
                    confirmButtonText: t('Approval'),
                    cancelButtonText: t('Cancel'),
                    customClass: {
                      confirmButton: 'btn btn-primary',
                      cancelButton: 'btn btn-danger ms-1'
                    },
                    buttonsStyling: false
                  }).then(async (result) => {
                    if (result.value) {
                      updateStatusApi({id:rowData.id, status:3}).unwrap()
                        .then((rs: any) => {
                          if (rs.errors?.length === 0) {
                            notificationSuccess(t('Aprroval Successful'))
                          } else {
                            notificationError(t(rs.errors[0].errorMessage))
                          }
                        })
                        .catch(() => { })
                    } else if (result.dismiss === MySwal.DismissReason.cancel) {
                    }
                  })
                } else if (args.item.id === 'VIEW_COMMENT') {
                  handleModalWorkflow('comment')
                } else if (args.item.id === 'VIEW_PROCESS') {
                  handleModalWorkflow("diagram")
                } else if (args.item.id === 'APPROVE_PROCESS') {
                  handleModalWorkflow("approve")
                } else if (args.item.id === 'RESET_PROCESS') {
                  if (checkInitProcess) {
                    messageBoxConfirmResetWorkflow(t, initProcessApi, rowData, userSubject.AdvanceReimbursement, handleApproval)
                  }
                }
          }
        })
        .catch(() => notificationError(t('getDataError')))
    }
  }

  const handleAdd = () => {
    if (setTypeModal) {
      setTypeModal('Add')
    }
    handleModal()
  }


  const buttonAction: IButtonToolbar[] = [
    {
      actionClick: handleAdd,
      title: t('Add'),
      icon: 'Plus',
      userAction: userAction.ADD,
      userSubject: userSubject.AdvanceReimbursement
    }
  ]

  return (
    <Fragment>
      <HeaderExternalInterface
        breadCrumb={{ breadCrumbActive: t('AdvanceReimbursement') }}
        buttons={buttonAction}
        CanPer={CanPer}
        t={t}
      />
      <div style={{ height: `${windowSize.innerHeight - 180}px` }}>
        <ExternalInterfaceExtend
          initAbility={initAbility}
          localeLanguage={localeLanguage}
          rowClassName={rowDataBound}
          height={windowSize.innerHeight - 180}
          stateId={stateId}
          viewIdTable={stateId}
          stateChildId={[
            {
              stateId: 'AdvanceReimbursementDetailViewExternal', 
              stateName: 'Detail',
              querySelectDefault: [{ key: 'advanceRequestId', ope: '==', value: dataSelected?.id, predicate: ';' }]
            },
            {
              stateId: 'AttachFile',
              stateName: '',
              querySelectDefault: [{ key: 'advanceRequestId', ope: '==', value: dataSelected?.id, predicate: ';' }]
            }
          ]}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryOrderDefault= {[]}
          queryKeyDataView={[checkInit, checkInitProcess]}
          dataSourceFilter={dataSourceFilter}
          querySelectDefault={querySelectDefault}
          listContextHide={listContextHide}
          contextMenuOpen={contextMenuOpen}
          canContextMenuItems={canContextMenuItems}
          isSelectMulti={true}
          typeCheckbox='checkbox'
          t={t}
          api={apiExternalInterface}
          toolbarTemplate={toolbarTemplate}
          paramToolbar={paramToolbar}
          hasIndex={true}
          rowSelected={rowSelected}
          dataSelected={dataSelected}
          handleContextMenuClick={handleContextMenuClick}
          hasWorkflow={hasWorkflow}
          apiWorkflow={{
            code: userSubject.AdvanceReimbursement,
            userSubject: userSubject.AdvanceReimbursement,
            checkInitProcess,
            checkInitComment,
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
            initProcessApi
          }}
        />
      </div>
    </Fragment>
  )
}

export default Table