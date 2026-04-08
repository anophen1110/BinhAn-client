import React, { Fragment, useState, useContext } from 'react'
import withReactContent from 'sweetalert2-react-content'
import Swal from 'sweetalert2'
import { useTranslation } from 'react-i18next'
import { IContext, PurchaserecommendContext } from './useContext'
import { IRowSelected } from "@src/domain/models/ITableGrid"
import { usePurchaserecommend } from './hooks'
import { notificationSuccess, notificationError, messageBoxConfirmDelete, messageBoxConfirm } from '@components/notifications'
import { CanPer } from '@utils/context/Can'
import { canContextMenuItems, context } from "./contextMenu"
import { apiExternalInterface } from '@src/utility/Common'
import { IQueryFilter } from '@src/domain/models/IModel'
import { findItem, getCurrentOrganizationId, localeLanguage } from '@src/utility/Utils'
import { IContextMenu } from '@src/domain/models/IContextMenu'
import { ContextMenuItems } from '@src/domain/constants/constantContextMenu'
import initAbility from '@src/configs/acl/initialAbility'
import { userAction, userSubject } from '@src/configs/acl/ability'
import { ExternalInterfaceExtend, HeaderExternalInterface, IToolbarTemplate, listFilterDate, ToolbarTemplate } from '@esvndev/es-react-table-interface'
import { useWorkflow } from '../workflow/hooks'
import { useUploadFile } from '@src/utility/hooks/useUploadFile'
import { contextMenuWorkflow } from 'es-workflow-template'
import { checkHasWorkflow } from '../workflow/utility/Utils'
const MySwal = withReactContent(Swal)

const Table = React.memo(() => {
  const { t } = useTranslation()
  const { checkInit, deletePurchaserecommendApi, editPurchaserecommendApi, getPurchaserecommendByIdApi } = usePurchaserecommend()
  const { setDataItem, handleModalDX, setTypeModalDX, windowSize } = useContext<IContext>(PurchaserecommendContext)
  const [dataSelected, setDataSelected] = useState<any>({})
  // const [status, setStatus] = useState<number | undefined>(undefined)

  const [createdDate, setcreatedDate] = useState<any[]>(findItem(listFilterDate(), 'value', 3))
  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const querySelectDefault: IQueryFilter[] = [{ key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }]
  const hasWorkflow = checkHasWorkflow(userSubject.PurchaseRecommend)
  const fullControl = initAbility.can(userAction.FULLCONTROL, userSubject.PurchaseRecommend)
  if (fullControl !== true && hasWorkflow) {
    const loginId = localStorage.getItem('sub')
    querySelectDefault.push({ key: 'watcherId', value: loginId, ope: '~=', predicate: ';' })
  }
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
  // const optionStatus_DNM = getOption({ name: 'TRANG_THAI_DUYET' })
  const stageId = 'purchaserecommend'

  const listContext = (actions: string[]) => {
    const result = actions.map(x => {
      const perm = ContextMenuItems.find((a: IContextMenu) => a.key === x)
      if (perm) {
        return initAbility.can(userAction[perm?.action as keyof typeof userAction], userSubject.PurchaseRecommend) && x
      } else {
        return false
      }
    })
    return result.filter(Boolean)
  }

  // const contextMenuOpen = (args: any): void => {
  //   if (args.rowInfo.rowData !== undefined) {
  //     const rowData = args.rowInfo?.rowData
  //     const showDelete = (type: 's' | 'h') => {
  //       const condition =  rowData.status === 0
  //       return ((type === 's' && condition) || (type === 'h' && !condition)) ? ['DELETE', 'EDIT'] : []
  //     }
  //     const showCANCEL = (type: 's' | 'h') => {
  //       const condition =  rowData.status === 1
  //       return ((type === 's' && condition) || (type === 'h' && !condition)) ? ['CANCEL_PURCHASERECOMEND'] : []
  //     }
  //     setListContextHide({ list: listContext([...showCANCEL('h'), ...showDelete('h')]), type: 'HIDE' })

  //   }
  // }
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
        if (id === 'CANCEL_PURCHASERECOMEND' && rowData.status === 1) { return true }
        return false
      } else {
        if (id === 'VIEW' || id === 'DELETE') { return true }
        if (['EDIT', 'DELETE'].includes(id) && rowData.status === 1) { return true }
        if (id === 'CANCEL_PURCHASERECOMEND' && rowData.status === 1) { return true }
        if (id === 'RESET_PROCESS' && rowData.status === 2 && rowData.paymentStatus !== 1 && rowData.complete !== 2) { return true }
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
    if (args.rowInfo?.rowData) {
      if (args.item.id === 'EDIT') {
        // open modal Edit
        if (setTypeModalDX) {
          setTypeModalDX({ modal: { value: 'Edit' } })
        }
        getPurchaserecommendByIdApi(args?.rowInfo?.rowData?.id)
          .unwrap()
          .then((rs: any) => {
            setDataItem(rs)
            handleModalDX('modal')
          })
          .catch(() => notificationError(t('getDataError')))
      }
      if (args.item.id === 'UPDATE_PURCHASERECOMEND') {
        // open modal Edit
        if (setTypeModalDX) {
          setTypeModalDX({ modal: { value: 'Update' } })
        }
        getPurchaserecommendByIdApi(args?.rowInfo?.rowData?.id)
          .unwrap()
          .then((rs: any) => {
            setDataItem(rs)
            handleModalDX('modal')
          })
          .catch(() => notificationError(t('getDataError')))
      }
      if (args.item.id === 'VIEW' || args.item.id === 'DBCLICK') {
        // open modal Edit
        if (setTypeModalDX) {
          setTypeModalDX({ modal: { value: 'View' } })
        }
        getPurchaserecommendByIdApi(args?.rowInfo?.rowData?.id)
          .unwrap()
          .then((rs: any) => {
            setDataItem(rs)
            handleModalDX('modal')
          })
          .catch(() => notificationError(t('getDataError')))
      }
      if (args.item.id === 'DELETE') {
        messageBoxConfirmDelete(t, handleDelete, args?.rowInfo?.rowData?.id)
      }
      if (args.item.id === 'CANCEL_PURCHASERECOMEND') {
        getPurchaserecommendByIdApi(args?.rowInfo?.rowData?.id)
          .unwrap()
          .then((rs: any) => {
            setDataItem(rs)
            messageBoxConfirm(t, handleCancel, rs)
          })
          .catch(() => notificationError(t('getDataError')))
      }
    }
  }

  const handleCancel = (data: any) => {
    const obj = {
      ...data,
      status: 2,
      details: data.details.map((a: any, i: number) => ({ ...a, displayOrder: i + 1 })),
      deletes: []
    }
    editPurchaserecommendApi(obj).unwrap()
      .then((rs: any) => {
        if (rs.errors.length === 0) {
          notificationSuccess(t('ConfirmSuccess'))
        } else {
          notificationError(t('ConfirmFailure'))
        }
      })
      .catch(() => notificationError(t('ConfirmFailure')))
  }

  const handleDelete = (id: string) => {
    deletePurchaserecommendApi(id).unwrap()
      .then((rs: any) => {

        if (rs.errors.length === 0) {
          notificationSuccess(t('deleteSuccess'))
        } else {
          notificationError(t(rs.errors[0].errorMessage))
        }
      })
      .catch(() => {
        notificationError(t('deleteFail'))
      })

  }

  // const handleAdd = () => {
  //   handleModalDX('modal')
  //   if (setTypeModalDX) {
  //     setTypeModalDX({ modal: { value: 'Add' } })
  //   }
  // }

  const rowSelected = (args: IRowSelected): void => {
    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected)
    }

    if (!args.selected && !args.rightClick) {
      setDataSelected([])
    }
  }

  const paramToolbar: IToolbarTemplate[] = [
    {
      type: 'listDate',
      placeholder: 'createdDate',
      data: createdDate,
      setData: setcreatedDate,
      keyCode: 'date',
      t
    }
    // {
    //   width: 200,
    //   type: 'select',
    //   placeholder: 'SelectStatus',
    //   data: status,
    //   setData: setStatus,
    //   option: optionStatus_DNM,
    //   keyCode: 'status',
    //   t
    // }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)


  return (
    <Fragment>
      <HeaderExternalInterface
        breadCrumb={{ breadCrumbActive: t('Purchase recommend') }}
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
            { stateId: 'PurchaseRecommendDetailViewExternal', stateName: 'Detail', querySelectDefault: [{ key: 'parentId', ope: '==', value: dataSelected?.[0]?.id, predicate: ';' }] },
            { stateId: 'AttachFile', stateName: '' }
          ]}
          titleChild={dataSelected?.[0]?.code}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryOrderDefault={[]}
          queryKeyDataView={[checkInit, checkInitProcess, createdDate]}
          dataSourceFilter={[]}
          handleContextMenuClick={handleContextMenuClick}
          rowSelected={rowSelected}
          dataSelected={dataSelected}
          listContextHide={listContextHide}
          querySelectDefault={querySelectDefault}
          contextMenuOpen={contextMenuOpen}
          canContextMenuItems={canContextMenuItems}
          hasWorkflow={hasWorkflow}
          isSelectMulti={false}
          t={t}
          api={apiExternalInterface}
          toolbarTemplate={toolbarTemplate}
          paramToolbar={paramToolbar}
          hasIndex={true}
          checkInit={checkInit}
          apiWorkflow={{
            code: userSubject.PurchaseRecommend,
            userSubject: userSubject.PurchaseRecommend,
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
})

export default Table