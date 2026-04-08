/* eslint-disable indent */
/* eslint-disable multiline-ternary */
import { notificationError, notificationSuccess } from '@components/notifications'
import { userAction, userSubject } from '@configs/acl/ability'
import { ExternalInterfaceExtend, HeaderExternalInterface, IToolbarTemplate, listFilterDate, ToolbarTemplate } from '@esvndev/es-react-table-interface'
import initAbility from '@src/configs/acl/initialAbility'
import { ContextMenuItems } from '@src/domain/constants/constantContextMenu'
import { IContextMenu } from '@src/domain/models/IContextMenu'
import { IQueryFilter } from '@src/domain/models/IModel'
import { IRowSelected } from '@src/domain/models/ITableGrid'
import { apiExternalInterface, expressionAnd, expressionOr, mapToOrderString } from '@src/utility/Common'
import { useUploadFile } from '@src/utility/hooks/useUploadFile'
import { getOption } from '@src/utility/stores/getOption'
import { CanPer } from '@utils/context/Can'
import { findItem, getCurrentOrganizationId, getPermissionByUserSubject, isObjEmpty, localeLanguage } from '@utils/Utils'
import { messageBoxConfirmResetWorkflow } from 'es-workflow-template'
import moment from 'moment'
import React, { Fragment, useContext, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import { useWorkflow } from '../workflow/hooks'
import { canContextMenuItems } from './contextMenu'
import { useRequestQuote } from './hooks'
import { IContext, RequestAQuoteContext } from './useContext'

const MySwal = withReactContent(Swal)

const Table = React.memo(() => {
  const { t } = useTranslation()
  // const hasWorkflow = checkHasWorkflow(userSubject.RequestAQuote)
  const { handleModal, setTypeModal, setDataItem, windowSize, listCustomer, listEmployee } = useContext<IContext>(RequestAQuoteContext)
  const { getByIdApi, getRequestQuotePagingApi, deleteRequestQuoteApi, updateStatusApi, checkInit } = useRequestQuote()

  const { checkInitProcess, checkInitComment, getProcessApi, initProcessApi, approveProcessApi, approveMultiProcessApi, deleteProcessApi, getCommentPagingApi, addCommentApi, editCommentApi, deleteCommentApi, getUserCorePagingApi } = useWorkflow()
  const { uploadFileApi } = useUploadFile()
  const optionPriority = getOption({name: 'MUC_DO_UU_TIEN'})
  const optionTypeQuote = getOption({name: 'optionTypeQuote'})
  const stageId = 'QuoteRequest'
  const permission = getPermissionByUserSubject(userSubject.RequestAQuote)
  const fullControl = initAbility.can(userAction.FULLCONTROL, userSubject.RequestAQuote)
  const loginId = localStorage.getItem('sub')

  const querySelectDefault: IQueryFilter[] = fullControl
    ? [
        {
          key: 'organizationId',
          ope: '==',
          value: getCurrentOrganizationId(),
          predicate: ';'
        },
        { key: 'statusVersion', value: 0, ope: '==', predicate: ';' }
      ]
    : [
        {
          key: 'organizationId',
          ope: '==',
          value: getCurrentOrganizationId(),
          predicate: ';'
        },
        { key: 'userId', ope: '==', value: loginId, predicate: ';' },
        { key: 'createdBy', ope: '==', value: loginId, predicate: ';' },
        { key: 'statusVersion', value: 0, ope: '==', predicate: ';' }
      ]

  const [searchTerm, setSearchTerm] = useState('')
  const [pageSize, setPageSize] = useState(20)
  const [currentPage, setCurrentPage] = useState(1)
  const [queryFilter, setQueryFilter] = useState([])
  const [data, setData] = useState([])
  const [queryOrder, setQueryOrder] = useState('requestDate;desc')
  const [totalItem, setTotalItem] = useState(0)
  const listKey = ['status', 'statusQuote', 'userId', 'priority']
  const listDate = ['requestDate']

  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const [dataSelected, setDataSelected] = useState<any>({})
  const [para, setPara] = useState<any>({
    date: findItem(listFilterDate(), 'value', 3),
    status: null,
    priority: null,
    typeQuote: null
  })

  const optionStatusOptionQuote = getOption({ name: 'Option_StatusQuote' })
  const optionStatus = getOption({ name: 'Options_StatusYCBG' })

  const listContext = (actions: string[]) => {
    const result = actions.map((x) => {
      const perm = ContextMenuItems.find((a: IContextMenu) => a.key === x)
      if (perm) {
        return initAbility.can(userAction[perm?.action as keyof typeof userAction], userSubject.RequestAQuote) && x
      } else {
        return false
      }
    })
    return result.filter(Boolean)
  }

  const dataSourceFilter = [
    {
      key: 'customerId',
      data: listCustomer
    },
    {
      key: 'employeeId',
      data: listEmployee
    },
    {
      key: 'status',
      data: optionStatus
    }
  ]

  //#region useEffect
  useEffect(() => {
    if (window.name) {
      handleGetData(window.name, 'View')
      window.name = ''
    }
  }, [])

  const rowSelected = (args: IRowSelected): void => {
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

  useEffect(() => {
    if (checkInitProcess === true) {
      dataToRender()
    }
  }, [searchTerm, currentPage, pageSize, checkInitProcess, queryFilter, queryOrder, checkInit, para])

  //#region dataToRender
  const dataToRender = () => {
    const arr: any = [...queryFilter]
    if (permission.fullControl === false) {
      const loginId = localStorage.getItem('sub')
      arr.unshift({
        key: 'accountId',
        value: loginId,
        ope: '~=',
        predicate: ';'
      })
    }
    const dictionaryOr: any = {}
    const dictionaryAnd: any = {}
    arr
      .filter((x: any) => listKey.includes(x.key))
      .forEach((item: any) => {
        if (dictionaryOr[item.key]) {
          dictionaryOr[item.key].push({ ...item })
        } else {
          dictionaryOr[item.key] = [{ ...item }]
        }
      })
    arr
      .filter((x: any) => !listKey.includes(x.key))
      .forEach((item: any) => {
        if (dictionaryAnd[item.key]) {
          dictionaryAnd[item.key].push({ ...item })
        } else {
          dictionaryAnd[item.key] = [{ ...item }]
        }
      })
    const rs = `${expressionAnd(dictionaryAnd, dictionaryOr, listDate)}${expressionOr(dictionaryOr)}`
    getRequestQuotePagingApi({
      $pageNumber: currentPage,
      $organizationId: getCurrentOrganizationId(),
      $pageSize: pageSize,
      $order: queryOrder,
      $filter: rs,
      $keyword: searchTerm,
      $status: para.status,
      $priority: para.priority,
      $typeQuote: para.typeQuote,
      $startDate: para?.date?.type?.[0] ? moment(para?.date?.type?.[0]).format('yyyy-MM-DD') : undefined,
      $endDate: para?.date?.type?.[1] ? moment(para?.date?.type?.[1]).format('yyyy-MM-DD') : undefined
    })
      .unwrap()
      .then((rs: any) => {
        setTimeout(() => {
          setData(
            rs.items.map((e: any) => ({
              ...e,
              priorityName: optionPriority.find((x: any) => x.value === e.priority)?.label,
              statusQuoteName: optionStatusOptionQuote.find((x: any) => x.value === e.statusQuote)?.label,
              statusName: optionStatus.find((x: any) => x.value === e.status)?.label
            }))
          )
        }, 100)
        setTotalItem(rs.totalCount)
      })
      .catch((ex: any) => {
        console.log(ex)
      })
  }

  const contextMenuOpen = (args: any) => {
    const rowData = args.rowInfo?.rowData
    if (rowData) {
      if (rowData.statusQuote === 0) {
        setListContextHide({ list: ['QUOTATION'], type: 'HIDE' })
      } else if (rowData.status === 1) {
        setListContextHide({
          list: ['EDIT', 'DELETE', 'CONFIRM', 'QUOTATION'],
          type: 'HIDE'
        })
      } else if (rowData.status === 2) {
        setListContextHide({
          list: listContext(['EDIT', 'CONFIRM', 'CREATEQUOTATION', 'CANCEL', 'COPY', 'VERSION', 'DELETE']),
          type: 'HIDE'
        })
      }
    }
  }

  //#region handleContextMenuClick
  const handleContextMenuClick = (args: any) => {
    const rowData = args.rowInfo?.rowData
    if (args.rowInfo?.rowData) {
      if (args.item.id === 'EDIT') {
        handleGetData(rowData.id, 'Edit')
      } else if (args.item.id === 'VIEW') {
        handleGetData(rowData.id, 'View')
      } else if (args.item.id === 'CREATEQUOTATION') {
        handleGetData(rowData.id, 'Add')
      } else if (args.item.id === 'QUOTATION_CONFIRM') {
        handleGetData(rowData.id, 'ConfirmationQuotation')
      } else if (args.item.id === 'CONFIRM') {
        handleGetData(rowData.id, 'ConfirmationQuotation')
      } else if (args.item.id === 'CANCEL') {
        MySwal.fire({
          title: t('Cancel'),
          text: t('Do you want to confirm item?'),
          icon: 'warning',
          allowOutsideClick: false,
          showCancelButton: true,
          confirmButtonText: t('Confirm'),
          cancelButtonText: t('Cancel'),
          customClass: {
            confirmButton: 'btn btn-primary',
            cancelButton: 'btn btn-danger ms-1'
          },
          buttonsStyling: false
        }).then(async (result) => {
          if (result.value) {
            handleUpdateStatus(rowData.id, 3)
          } else if (result.dismiss === MySwal.DismissReason.cancel) {
          }
        })
      } else if (args.item.id === 'DELETE') {
        MySwal.fire({
          title: t('Confirm'),
          text: t('Do you want to delete item?'),
          icon: 'warning',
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
            handleDelete(rowData.id)
          } else if (result.dismiss === MySwal.DismissReason.cancel) {
          }
        })
      } else if (args.item.id === 'COPY') {
        handleGetData(rowData.id, 'Copy')
      } else if (args.item.id === 'VIEW_PROCESS') {
        setDataItem(rowData)
      } else if (args.item.id === 'APPROVE_PROCESS') {
        setDataItem(rowData)
      } else if (args.item.id === 'EXTEND') {
        // gia hạn báo giá
        handleGetData(rowData.id, 'Extend')
      } else if (args.item.id === 'QUOTATION') {
        // tạo báo giá
        handleGetData(rowData.id, 'Quotation')
      } else if (args.item.id === 'RESET_PROCESS') {
        if (checkInitProcess) {
          messageBoxConfirmResetWorkflow(t, initProcessApi, rowData, userSubject.RequestAQuote)
        }
      }
    }
  }

  //#region lấy dl theo id
  const handleGetData = (id: string, typeModal: string) => {
    getByIdApi(id)
      .unwrap()
      .then((rs: any) => {
        if (isObjEmpty(rs)) {
          return notificationError(t('getDataError'))
        }
        setTypeModal(typeModal)
        if (typeModal === 'View') {
          setDataItem(rs)
          handleModal('modal')
        } else if (typeModal === 'Edit') {
          setDataItem(rs)
          handleModal('modal')
        } else if (typeModal === 'ConfirmationQuotation') {
          // xác nhận báo giá
          setDataItem(rs)
          handleModal('modal')
        } else if (typeModal === 'selected') {
          //   setDataDetail(rs.requestQuoteDetail)
        } else if (typeModal === 'Copy') {
          setDataItem({
            ...rs,
            id: undefined,
            requestQuoteDetail: rs.requestQuoteDetail.map((x: any) => ({
              ...x,
              id: undefined,
              requestQuoteId: undefined
            }))
          })
          handleModal('modal')
        } else if (typeModal === 'Quotation') {
        } else if (typeModal === 'Extend') {
          setDataItem(rs)
          handleModal('modalExtend')
        }
      })
      .catch((e: any) => {
        notificationError(t('getDataError'))
        console.log(e)
      })
  }

  const handleUpdateStatus = (id: string, status: number) => {
    const obj = { id, status }
    if (status === 1) {
      updateStatusApi(obj)
        .unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            notificationSuccess(t('Confirm Successful'))
          } else {
            notificationError(t(`${rs.errors[0].errorMessage}`))
          }
        })
        .catch((ex: any) => console.log(ex))
    } else if (status === 3) {
      updateStatusApi(obj)
        .unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            notificationSuccess(t('Cancel Successful'))
          } else {
            notificationError(t(`${rs.errors[0].errorMessage}`))
          }
        })
        .catch((ex: any) => console.log(ex))
    }
  }

  const handleDelete = (id: string) => {
    deleteRequestQuoteApi(id)
      .unwrap()
      .then((rs: any) => {
        if (rs.isValid) {
          notificationSuccess(t('deleteSuccess'))
        } else {
          notificationError(t(`${rs.errors[0].errorMessage}`))
        }
      })
  }

  const paramToolbar: IToolbarTemplate[] = [
    {
      type: 'listDate',
      placeholder: 'date',
      data: para.date,
      setData: (a: any) => setPara({ ...para, date: a }),
      keyCode: 'date',
      t,
      position: 'left'
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'Status',
      data: para.status,
      setData: (a: any) => setPara({ ...para, status: a }),
      option: optionStatus,
      keyCode: 'status',
      t
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'priorityLevel',
      data: para.priority,
      setData: (a: any) => setPara({ ...para, priority: a }),
      option: optionPriority,
      keyCode: 'priority',
      t
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'QuoteRequest type',
      data: para.typeQuote,
      setData: (a: any) => setPara({ ...para, typeQuote: a }),
      option: optionTypeQuote,
      keyCode: 'typeQuote',
      t
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  const handleDoubleClick = (args: any) => {
    if (args.rowData) {
      getByIdApi(args.rowData.id)
        .unwrap()
        .then((rs) => {
          setDataItem(rs)
          setTypeModal('View')
          handleModal('modal')
        })
        .catch(() => notificationError(t('GetFail')))
    }
  }

  return (
    <Fragment>
      <HeaderExternalInterface breadCrumb={{ breadCrumbActive: t('RequestAQuote') }} CanPer={CanPer} t={t} />
      <ExternalInterfaceExtend
        initAbility={initAbility}
        dataSource={data}
        localeLanguage={localeLanguage}
        stateId={stageId}
        height={windowSize.innerHeight - 190}
        viewIdTable={stageId}
        stateChildId={[
          {
            stateId: 'RequestquoteDetailViews',
            stateName: 'Detail',
            querySelectDefault: [
              {
                key: 'requestQuoteId',
                ope: '==',
                value: dataSelected?.[0]?.id,
                predicate: ';'
              }
            ]
          },
          { stateId: 'AttachFile', stateName: '' }
        ]}
        titleChild={dataSelected?.[0]?.code}
        currentPageDefault={currentPage}
        rowsPerPageDefault={pageSize}
        queryKeyDataView={[para]}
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
        handleDoubleContextMenuClick={handleDoubleClick}
        // hasWorkflow={hasWorkflow}
        hasWorkflow={true}
        apiWorkflow={{
          checkInitProcess,
          checkInitComment,
          userSubject: userSubject.RequestAQuote,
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
          code: userSubject.RequestAQuote
          // handleOnReset: (rowData: any) => {
          //   updateActionApi({
          //     Action: 'ResetProcess',
          //     Screen: 'PurchaseOrder',
          //     JData: JSON.stringify({
          //       ...(rowData ?? {}),
          //       details: []
          //     })
          //   })
          // }
        }}
        hasIndex
        showUltilities
        totalCount={totalItem}
        onChangeParam={(data: any) => {
          setSearchTerm(data.keyword)
          setQueryFilter(data.queryFilter)
          setQueryOrder(mapToOrderString(data.queryOrder))
          setCurrentPage(data.pageNumber)
          setPageSize(data.pageSize)
        }}
      />
    </Fragment>
  )
})

export default Table
