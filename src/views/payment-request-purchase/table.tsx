import { Fragment, useState, useContext, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { IContext, PaymentRequestPurchaseContext } from './useContext'
import { IRowSelected } from '@src/domain/models/ITableGrid'
import { getValue } from '@syncfusion/ej2-base'
import { apiExternalInterface } from '@src/utility/Common'
import { userAction, userSubject } from "@configs/acl/ability"
import { CanPer } from '@src/utility/context/Can'
import { getCurrentOrganizationId, isObjEmpty, localeLanguage } from '@src/utility/Utils'
import { ExternalInterfaceExtend, HeaderExternalInterface, IButtonToolbar, IToolbarTemplate, ToolbarTemplate } from '@esvndev/es-react-table-interface'
import { messageBoxConfirmDelete, notificationError, notificationSuccess } from '@components/notifications'
import { useUploadFile } from '@src/utility/hooks/useUploadFile'
import { IQueryFilter } from '@src/domain/models/IModel'
import { getOption } from '@src/utility/stores/getOption'
import { useAdvanceRequest } from '../advance-request/hooks'
import { canContextMenuItems, context } from './contextMenu'
import initAbility from '@src/configs/acl/initialAbility'
import { useWorkflow } from '../workflow/hooks'
import { checkHasWorkflow } from '../workflow/utility/Utils'
import withReactContent from 'sweetalert2-react-content'
import Swal from 'sweetalert2'
import { contextMenuWorkflow, messageBoxConfirmResetWorkflow } from 'es-workflow-template'
import { ContextMenuItems } from '@src/domain/constants/constantContextMenu'
import { IContextMenu } from '@src/domain/models/IContextMenu'

const MySwal = withReactContent(Swal)

const Table = () => {
  const stateId = userSubject.PaymentRequestPurchase
  const { t } = useTranslation()
  const { windowSize, setDataItem, setTypeModal, handleModal, handleModalPW } = useContext<IContext>(PaymentRequestPurchaseContext)
  const { uploadFileApi } = useUploadFile()
  const { checkInit, getAdvanceRequestByIdApi, deleteAdvanceRequestApi, updatestatusAdvanceRequestApi } = useAdvanceRequest()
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

  const [dataSelected, setDataSelected] = useState<any[]>([])
  const [status, setStatus] = useState<any>(null)
  const [statusPayment, setStatusPayment] = useState<any>(null)
  const [listContextHide, setListContextHide] = useState<any>(undefined)

  const optionApprovedStatus = getOption({ name: 'TRANG_THAI_DUYET' })
  const optionPaymentStatus = getOption({ name: 'TRANG_THAI_THANH_TOAN' })
  const querySelectDefault: IQueryFilter[] = [
    { key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' },
    { key: 'type', ope: '==', value: 3, predicate: ';' }
  ]

  const [open, setOpen] = useState<any>({
    approve: false, comment: false, diagram: false
  })
  const handleModalWorkflow = (name: string) => {
    setOpen((prev: any) => ({ ...prev, [name]: !open[name] }))
  }

  const hasWorkflow = checkHasWorkflow(userSubject.PaymentRequestPurchase)
  const fullControl = initAbility.can(userAction.FULLCONTROL, userSubject.PaymentRequestPurchase)
  if (fullControl !== true && hasWorkflow) {
    const loginId = localStorage.getItem('sub')
    querySelectDefault.push({ key: 'watcherId', value: loginId, ope: '~=', predicate: ';' })
  }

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

  const FilterOption = {
    Filter: [
      {
        keyCode: "organizationId",
        value: getCurrentOrganizationId(),
        ope: "==",
        predicate: ";"
      },
      {
        keyCode: "type",
        value: 3,
        ope: "==",
        predicate: ";"
      }
    ],
    Order: "",
    PageNumber: 1,
    PageSize: 100,
    Keyword: "",
    ViewId: "PaymentRequestPurchase",
    StateId: "PaymentRequestPurchase"
  }

  const paramToolbar: IToolbarTemplate[] = [
    {
      width: 200,
      type: 'select',
      placeholder: 'Status',
      data: status,
      setData: setStatus,
      option: optionApprovedStatus,
      keyCode: 'status',
      t
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'paymentStatus',
      data: statusPayment,
      setData: setStatusPayment,
      option: optionPaymentStatus,
      keyCode: 'paymentStatus',
      t
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  const handleContextMenuClick = (args: any) => {
    const rowData = args.rowInfo?.rowData
    if (rowData) {
      getAdvanceRequestByIdApi(rowData.id)
        .unwrap()
        .then((rs: any) => {
          if (rs) {
            setDataItem({
              ...rs,
              details: rs.advanceRequestDetails
            })
          }
        })
      if (args.item.id === 'VIEW') {
        if (setTypeModal) {
          setTypeModal('View')
        }
        handleModalPW('modalDntt')
      } else if (args.item.id === 'EDIT') {
        if (setTypeModal) {
          setTypeModal('Edit')
        }
        handleModalPW('modalDntt')
      } else if (args.item.id === 'DELETE') {
        messageBoxConfirmDelete(t, handleDelete, rowData.id)
      } else if (args.item.id === 'CANCEL') {
        MySwal.fire({
          title: t('Confirm'),
          text: t('ConfirmCancelPaymentRequest'),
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
            updatestatusAdvanceRequestApi({ id: rowData.id, status: 3 }).unwrap()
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
          messageBoxConfirmResetWorkflow(t, initProcessApi, rowData, userSubject.PaymentRequestPurchase, handleApproval)
        }
      }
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


  const listContext = (actions: string[]) => {
    const result = actions.map(x => {
      const perm = ContextMenuItems.find((a: IContextMenu) => a.key === x)
      if (perm) {
        return initAbility.can(userAction[perm?.action as keyof typeof userAction], userSubject.PaymentRequestPurchase) && x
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
        if (showActions.includes(id) === true && id === 'RESET_PROCESS' && rowData.status === 2 && rowData.paymentStatus !== 1) { return true }
        if (showActions.includes(id)) { return true }
        return false
      } else {
        if (id === 'VIEW') { return true }
        if (['EDIT', 'DELETE'].includes(id) && rowData.status === 1) { return true }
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

  const rowDataBound = (args: any) => {
    if (args.row) {
      const disableSelect = getValue('disableSelect', args.data)
      if (disableSelect === true) {
        args.row.classList.add('disableSelectRow')
      }
    }
  }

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
      setDataSelected(args.selected)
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
      setDataSelected([])
    }
  }

  const handleAdd = () => {
    setDataItem({ type: 3 })
    if (setTypeModal) {
      setTypeModal('Add')
    }
    handleModalPW('modalDntt')
  }

  const buttonAction: IButtonToolbar[] = [
    {
      actionClick: handleAdd,
      title: t('Add'),
      icon: 'Plus',
      userAction: userAction.ADD,
      userSubject: userSubject.PaymentRequestPurchase
    }
  ]

  return (
    <Fragment>
      <HeaderExternalInterface
        breadCrumb={{ breadCrumbActive: t('PaymentRequestPurchase') }}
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
            { stateId: 'PaymentRequestPurchaseDetailViewExternal', stateName: 'Detail', querySelectDefault: [{ key: 'parentId', ope: '==', value: dataSelected?.[0]?.id, predicate: ';' }] },
            { stateId: 'AttachFile', stateName: '' }
          ]}
          titleChild={dataSelected?.[0]?.code}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryOrderDefault={[{ field: 'requestDate', order: 'desc' }]}
          queryKeyDataView={[checkInit, status, statusPayment]}
          querySelectDefault={querySelectDefault}
          handleContextMenuClick={handleContextMenuClick}
          contextMenuOpen={contextMenuOpen}
          canContextMenuItems={canContextMenuItems}
          listContextHide={listContextHide}
          isSelectMulti={false}
          t={t}
          api={apiExternalInterface}
          toolbarTemplate={toolbarTemplate}
          paramToolbar={paramToolbar}
          allowPaging={true}
          hasIndex
          rowSelected={rowSelected}
          dataSelected={dataSelected}
          windowSize={windowSize}
          hasWorkflow={hasWorkflow}
          apiWorkflow={{
            code: userSubject.PaymentRequestPurchase,
            userSubject: userSubject.PaymentRequestPurchase,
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