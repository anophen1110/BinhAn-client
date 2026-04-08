import React, { Fragment, useEffect, useState, useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { AdvanceRequestContext, IContext } from './useContext'
import { useAdvanceRequest } from './hooks'
import { apiExternalInterface } from '@src/utility/Common'
import { CanPer } from '@utils/context/Can'
import { userAction, userSubject } from "@configs/acl/ability"
import { canContextMenuItems, context } from "./contextMenu"
import { usePurchaseOrder } from '../purchase-order/hooks'
import { messageBoxConfirmDelete, notificationError, notificationSuccess } from '@components/notifications'
import { IListOptionFilter, IRowSelected } from '@src/domain/models/ITableGrid'
import { getCurrentOrganizationId, isObjEmpty, localeLanguage } from '@src/utility/Utils'
import ModalPayment from '../shared-modal/modalPaymentView/modalPayment'
import { ExternalInterfaceExtend, HeaderExternalInterface, IButtonToolbar, IToolbarTemplate, ToolbarTemplate } from '@esvndev/es-react-table-interface'
import { getOption } from '@src/utility/stores/getOption'
import initAbility from '@src/configs/acl/initialAbility'
import { contextMenuWorkflow, messageBoxConfirmResetWorkflow } from 'es-workflow-template'
import { useUploadFile } from '@src/utility/hooks/useUploadFile'
import { useWorkflow } from '../workflow/hooks'
import { checkHasWorkflow } from '../workflow/utility/Utils'
import { IQueryFilter } from '@src/domain/models/IModel'
import withReactContent from 'sweetalert2-react-content'
import Swal from 'sweetalert2'
import { ContextMenuItems } from '@src/domain/constants/constantContextMenu'
import { IContextMenu } from '@src/domain/models/IContextMenu'
//End
const MySwal = withReactContent(Swal)

const Table = React.memo(() => {
  const { t } = useTranslation()
  const userId = localStorage.getItem("sub") ?? ''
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
  const hasWorkflow = checkHasWorkflow(userSubject.AdvanceRequest)
  const fullControl = initAbility.can(userAction.FULLCONTROL, userSubject.AdvanceRequest)
  const handleApproval = (args: any) => {
    if (args) {
      updatestatusAdvanceRequestApi({ id: args.id, status: 1 })
        .unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {

          } else {
            notificationError(t(rs.errors[0].errorMessage))
          }
        })
        .catch(() => notificationError(t('Aprroval Fails')))
    }
  }
  //End
  const { checkInit: checkInitOrdPayment } = usePurchaseOrder()

  const {
    checkInit,
    getAdvanceRequestByIdApi,
    deleteAdvanceRequestApi,
    updatestatusAdvanceRequestApi
  } = useAdvanceRequest()
  const {
    setTypeModal,
    setDataItem,
    dataItem,
    handleModal,
    windowSize,
    handleModalPayment,
    openModalPayment,
    optionCurrency
  } = useContext<IContext>(AdvanceRequestContext)

  const [status, setStatus] = useState<any>(null)
  const [paymentStatus, setPaymentStatus] = useState<number | undefined>(undefined)
  const [complete, setComplete] = useState<number | undefined>(undefined)

  const [dataSourceFilter, setDataSourceFilter] = useState<IListOptionFilter[]>([])
  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const [dataSelected, setDataSelected] = useState<any>({})

  const querySelectDefault: IQueryFilter[] = [
    { key: 'organizationId', value: getCurrentOrganizationId(), ope: '==', predicate: ';' },
    { key: 'Type', ope: '==', value: 1, predicate: ';' }
  ]
  if (fullControl !== true && hasWorkflow) {
    const loginId = localStorage.getItem('sub')
    querySelectDefault.push({ key: 'watcherId', value: loginId, ope: '~=', predicate: ';' })
  }
  const ApprovedStatus = getOption({ name: 'TRANG_THAI_DUYET' })
  const PaymentStatus = getOption({ name: 'TRANG_THAI_THANH_TOAN' })
  const CompleteStatus = getOption({ name: 'TRANG_THAI_HOAN_UNG' })

  const stageId = 'advancerequest'
  const optionApprovedStatus = ApprovedStatus.map((a: any) => ({ ...a, label: t(a.label) }))


  useEffect(() => {
    setDataSourceFilter((old: IListOptionFilter[]) => [
      ...old,
      { key: 'status', data: optionApprovedStatus }
    ])
  }, [])

  const paramToolbar: IToolbarTemplate[] = [
    {
      width: 200,
      type: 'select',
      placeholder: 'StatusTicket',
      data: status,
      setData: setStatus,
      option: optionApprovedStatus,
      isClearable: true,
      keyCode: 'status',
      t
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'paymentStatus',
      data: paymentStatus,
      setData: setPaymentStatus,
      option: PaymentStatus,
      isClearable: true,
      keyCode: 'paymentStatus',
      t
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'AdvanceReimbursementStatus',
      data: complete,
      setData: setComplete,
      option: CompleteStatus,
      isClearable: true,
      keyCode: 'complete',
      t
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  useEffect(() => {
    if (checkInit === true || checkInitOrdPayment === 0) {
    }
  }, [checkInit, checkInitOrdPayment, status, paymentStatus])

  useEffect(() => {
    if (window.name?.length > 0) {
      if (setTypeModal) {
        setTypeModal('View')
      }
      getAdvanceRequestByIdApi(window.name)
        .unwrap()
        .then((rs: any) => {
          if (rs) {
            setDataItem(rs)
            handleModal()
          }
        })
        .catch(() => notificationError(t('getDataError')))
      window.name = ''
    }
  }, [])

  const rowSelected = (args: IRowSelected) => {
    if (args.selected && !args.rightClick) {
      setDataSelected(args.rowData)
      getAdvanceRequestByIdApi(args.rowData?.id)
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
        return initAbility.can(userAction[perm?.action as keyof typeof userAction], userSubject.AdvanceRequest) && x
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
        if (showActions.includes(id) === true && id === 'RESET_PROCESS' && rowData.status === 2 && rowData.paymentStatus !== 1 && rowData.complete !== 2) { return true }
        if (showActions.includes(id)) { return true }
        if (id === 'CANCEL' && rowData.status === 1 && rowData.paymentStatus !== 1 && rowData.complete !== 2 && rowData?.createdBy?.toUpperCase() === userId?.toUpperCase()) { return true }
        if (id === 'MANAGEMENT_PAYMENT' && rowData.status === 1) { return true }
        return false
      } else {
        if (id === 'VIEW') { return true }
        if (['EDIT', 'DELETE'].includes(id) && rowData.status === 1) { return true }
        if (id === 'CANCEL' && rowData.status === 1 && rowData.paymentStatus !== 1 && rowData.complete !== 2 && rowData?.createdBy?.toUpperCase() === userId?.toUpperCase()) { return true }
        if (id === 'MANAGEMENT_PAYMENT' && rowData.status === 1) { return true }
        if (id === 'RESET_PROCESS' && rowData.status === 1 && rowData.paymentStatus !== 1 && rowData.complete !== 2) { return true }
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
  const handleContextMenuClick = (args: any) => {
    const row = args.rowInfo?.rowData
    if (row) {
      getAdvanceRequestByIdApi(row.id)
        .unwrap()
        .then((rs: any) => {
          if (rs) {
            setDataItem({
              ...rs,
              details: rs.advanceRequestDetails
            })
            if (args.item.id === 'EDIT') {
              if (setTypeModal) {
                setTypeModal('Edit')
              }
              handleModal()
            } else if (args.item.id === 'VIEW') {
              if (setTypeModal) {
                setTypeModal('View')
              }
              handleModal()
            } if (args.item.id === 'MANAGEMENT_PAYMENT') {
              handleModalPayment()
            } else if (args.item.id === 'DELETE') {
              messageBoxConfirmDelete(t, handleDelete, row.id)
            } else
              if (args.item.id === 'CANCEL') {
                MySwal.fire({
                  title: t('Confirm'),
                  text: t('ConfirmCancelVotes'),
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
                    updatestatusAdvanceRequestApi({ id: row.id, status: 3 }).unwrap()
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
                  messageBoxConfirmResetWorkflow(t, initProcessApi, row, userSubject.AdvanceRequest, handleApproval)
                }
              }
          }
        })
        .catch(() => notificationError(t('getDataError')))
    }
  }

  const handleDelete = (id: string) => {
    deleteAdvanceRequestApi(id).unwrap()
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

  const handleAdd = () => {
    handleModal()
    if (setTypeModal) {
      setTypeModal('Add')
    }
  }

  const buttonAction: IButtonToolbar[] = [
    {
      actionClick: handleAdd,
      title: t('Add'),
      icon: 'Plus',
      userAction: userAction.ADD,
      userSubject: userSubject.AdvanceRequest
    }
  ]

  return (
    <Fragment>
      <HeaderExternalInterface
        breadCrumb={{ breadCrumbActive: t('AdvanceRequest') }}
        buttons={buttonAction}
        CanPer={CanPer}
        t={t}
      />
      <div style={{ height: `${windowSize.innerHeight - 180}px` }}>
        <ExternalInterfaceExtend
          initAbility={initAbility}
          localeLanguage={localeLanguage}
          stateId={stageId}
          height={windowSize.innerHeight - 180}
          viewIdTable={stageId}
          stateChildId={[
            {
              stateId: 'AdvanceRequestDetailViewExternal',
              stateName: 'Detail',
              querySelectDefault: [{ key: 'advanceRequestId', ope: '==', value: dataSelected?.id, predicate: ';' }]
            },
            {
              stateId: 'AttachFile',
              stateName: ''
            }
          ]}
          titleChild={dataSelected?.code}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryOrderDefault={[{ field: 'requestDate', order: 'desc' }, { field: 'code', order: 'desc' }]}
          queryKeyDataView={[checkInit, checkInitProcess, status, paymentStatus, complete]}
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
          hasWorkflow={hasWorkflow}
          apiWorkflow={{
            code: userSubject.AdvanceRequest,
            userSubject: userSubject.AdvanceRequest,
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
      <ModalPayment
        dataItem={dataItem}
        openModal={openModalPayment ?? false}
        handleModal={handleModalPayment}
        optionCurrency={optionCurrency}
        setDataItem={setDataItem}
        windowSize={windowSize}
        type={2}
        totalAmountName='requestAmount'
      />
    </Fragment>
  )
})

export default Table