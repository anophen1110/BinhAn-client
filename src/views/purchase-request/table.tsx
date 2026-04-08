/* eslint-disable no-unused-vars */
import { Fragment, useEffect, useState, useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { IContext, PurchaseRequestContext } from './useContext'
import { calculateExchange, configNumber, findItem, getCurrentOrganizationId, isObjEmpty, localeLanguage, loginId, typeDecimal } from '@utils/Utils'
import { IRowSelected } from "@src/domain/models/ITableGrid"
import { usePurchaseRequest } from './hooks'
import { notificationError, notificationSuccess, messageBoxConfirmDelete } from '@components/notifications'
import { CanPer } from '@utils/context/Can'
import { userAction, userSubject } from "@configs/acl/ability"
import { useWorkflow } from '../workflow/hooks'
import { getOption } from '@src/utility/stores/getOption'
import { IQueryFilter } from '@src/domain/models/IModel'
import { ExternalInterfaceExtend, HeaderExternalInterface, IButtonToolbar, IToolbarTemplate, listFilterDate, ToolbarTemplate } from '@components/es-external-interface/src'
import { canContextMenuItems, context } from './contextMenu'
import { ContextMenuItems } from '@src/domain/constants/constantContextMenu'
import { IContextMenu } from '@src/domain/models/IContextMenu'
import initAbility from '@src/configs/acl/initialAbility'
import { apiExternalInterface } from '@src/utility/Common'
import { contextMenuWorkflow } from 'es-workflow-template'
import { useUploadFile } from '@src/utility/hooks/useUploadFile'
import { checkHasWorkflow } from '../workflow/utility/Utils'
import ModalCancel from './modal/modalCancel'
import { useDashboard } from '../dashboard/hook'
import { getEmployeeHrmData } from '../shared-modal/function/getData'
import { listView_ASG } from '../shared-modal/function/state'
import api from '@src/infra/api'
import { renderResponse } from '@src/utility/hooks/getdataview'
import { isStringNullOrEmpty } from '@src/utility/hooks/isNullOrUndefined'
import { removeDuplicateArray } from '@src/utility/hooks/removeDuplicateArray'
import ModalAttachFile from '../shared-modal/component/modal-attach-files'
import * as Icon from 'becoxy-icons'

const Table = () => {
  const { t } = useTranslation()
  const userId = localStorage.getItem("sub") ?? ''
  const { checkInit, deletePurchaseRequestApi, getPurchaseRequestByIdApi, approvalPurchaseRequestApi } = usePurchaseRequest()
  const { uploadFileApi } = useUploadFile()
  const { updateActionApi } = useDashboard()
  const { checkInit: checkInitDashboard } = useDashboard()
  const {
    handleModal,
    windowSize,
    setTypeModal,
    setDataItemPR
  } = useContext<IContext>(PurchaseRequestContext)

  const {
    checkInitProcess,
    checkInitComment,
    getProcessApi,
    initProcessApi,
    approveProcessApi,
    approveMultiProcessApi,
    getCommentPagingApi,
    addCommentApi,
    editCommentApi,
    deleteProcessApi,
    deleteCommentApi,
    getUserCorePagingApi
  } = useWorkflow()
  const stageId = userSubject.PurchaseRequest
  const hasWorkflow = checkHasWorkflow(userSubject.PurchaseRequest)
  const querySelectDefault: IQueryFilter[] = [{ key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }]
  const fullControl = initAbility.can(userAction.FULLCONTROL, userSubject.PurchaseRequest)
  if (fullControl !== true && hasWorkflow) {
    querySelectDefault.push({ key: 'watcherId', value: loginId, ope: '~=', predicate: ';' })
  }
  const [para, setPara] = useState({
    requestDate: findItem(listFilterDate(), 'value', 3),
    // purchaseType: null,
    // purchaseContent: null,
    status: null
  })

  const [dataSelected_2, setDataSelected_2] = useState<any>({})
  const [dataSelected, setDataSelected] = useState<any>({})
  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const optionStatus_DNM = getOption({ name: 'ASG_TRANG_THAI_DUYET_PURCHASEORDER' })
  const [openModalCancel, setOpenModalCancel] = useState<boolean>(false)
  // const [optionPurchaseType, setOptionPurchaseType] = useState<any[]>([])
  // const [optionPurchaseContent, setOptionPurchaseContent] = useState<any[]>([])

  const [openSubModal, setOpenSubModal] = useState<string>("")
  const [dataSubModal, setDataSubModal] = useState<any>({})

  useEffect(() => {
    if (window.name?.length > 0) {
      if (setTypeModal) {
        setTypeModal('View')
      }
      getById(handleModal, window.name)
      window.name = ''
    }
  }, [])

  // useEffect(() => {
  //   //loại đơn mua
  //   getListPurchaseTypeApi({ $status: 1 })
  //     .unwrap()
  //     .then((rs: any) => {
  //       if (rs) {
  //         setTimeout(() => {
  //           const newrs = rs?.filter((a: any) => a?.type === 1) ?? []
  //           setOptionPurchaseType(newrs)
  //         }, 100)
  //       }
  //     })
  //     .catch(() => notificationError(t('getDataError')))

  //   getBusinessindustryPagingData(getBusinessindustryPagingApi, t, setOptionPurchaseContent, 4, 1)
  // }, [])

  const getExchange = (value?: any) => {
    return calculateExchange(value, dataSelected?.calculation, dataSelected?.exchangeRate)
  }

  const setInventoryDetail = (rsProduct: any, details: any) => {
    const purchaseRequestDetail: any[] = []
    details?.map((x: any) => {
      // const filterArr = rsProduct.filter((item: any) => item.productId === x.productId)
      // const totalStockQuantity = sumValue(filterArr, 'stockQuantity', 0)
      // x.stockQuantity = totalStockQuantity
      x.disableSelect = ((x.quantityPurchase ?? 0) >= (x.quantityApproved ?? 0)) || dataSelected?.status !== 2
      x.amount = (x.quantity ?? 0) * (x.unitPrice ?? 0)
      x.amountExchange = getExchange(x.amount)
      x.unitPriceExchange = getExchange(x.unitPrice)
      x.quantityRemaining = (x.quantityApproved ?? 0) - (x.quantityPurchase ?? 0)
      purchaseRequestDetail.push(x)
    })
    return purchaseRequestDetail
  }

  const getById = async (handle: any, id: string) => {
    const x = await getPurchaseRequestByIdApi(id)
      .unwrap()
      .then((rs: any) => {
        if (rs) {
          // convert file trong detail
          const details = rs.purchaseRequestDetail?.map((d: any) => ({
            ...d,
            file: d.file ? JSON.parse(d.file) : []
          }))

          return {
            ...rs,
            purchaseRequestDetail: details
          }
        }
      })
      .catch(() => notificationError(t('getDataError')))
    if (!isObjEmpty(x)) {
      setDataItemPR({ ...x, purchaseRequestDetail: setInventoryDetail([], x.purchaseRequestDetail) })
    }
    handle()
  }

  const handleDelete = (id: string) => {
    deletePurchaseRequestApi(id).unwrap()
      .then((rs: any) => {
        if (rs.errors.length === 0) {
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
        return initAbility.can(userAction[perm?.action as keyof typeof userAction], userSubject.PurchaseRequest) && x
      } else {
        return false
      }
    })
    return result.filter(Boolean)
  }

  const rowSelected = (args: IRowSelected) => {
    const selected = args.rowData
    setDataSelected(args.rowData)
  }

  const contextMenuOpen = (args: any): void => {
    if (args.rowInfo.rowData) {
      setDataSelected_2(args.rowInfo.rowData)
      const rowData = args.rowInfo.rowData
      const status = args.rowInfo.rowData.status
      const { showActions } = contextMenuWorkflow(context, hasWorkflow, rowData)
      const show = (type: 's' | 'h', action: string[]) => {
        let condition: boolean = true
        if (action.includes('REQUEST_EDIT_CANCEL')) {
          condition = status === 2
            && (rowData.statusPurchase === 0 || rowData.statusPurchase === null)
            && (rowData.statusContract === 0 || rowData.statusContract === null)
            && (((rowData?.statusCancel ?? 0) !== 0 && rowData?.isStatusCancel !== 0) || (rowData?.statusCancel ?? 0) === 0)
            && rowData?.createdBy?.toUpperCase() === userId?.toUpperCase()
        } else if (action.includes('RESET_PROCESS')) {
          //Chưa tạo đơn mua + chưa tạo hợp đồng
          condition = rowData.statusPurchase !== 1 && rowData.statusContract !== 1
        }
        return ((type === 's' && condition) || (type === 'h' && !condition)) ? action : []
      }
      setListContextHide({
        list: listContext([
          'VIEW',
          'EDIT',
          'DELETE',
          'VIEW_COMMENT',
          'VIEW_PROCESS',
          'APPROVE_PROCESS',
          ...show('h', ['RESET_PROCESS']),
          ...show('h', ['REQUEST_EDIT_CANCEL'])
        ].filter(x => !(showActions.includes(x) && !show('h', [x]).includes(x)))),
        type: 'SHOW'
      })
    }
  }

  const handleDoubleContextMenuClick = (arg: any) => {
    if (setTypeModal) {
      setTypeModal('View')
    }
    getById(handleModal, arg.rowData.id)
  }

  const handleContextMenuClick = (args: any) => {
    const rowData = args.rowInfo?.rowData
    if (rowData) {
      if (args.item.id === 'EDIT') {
        if (setTypeModal) {
          setTypeModal('Edit')
        }
        getById(handleModal, rowData.id)
      } else if (args.item.id === 'DUPLICATE') {
        if (setTypeModal) {
          setTypeModal('Duplicate')
        }
        getById(handleModal, rowData.id)
      } else if (args.item.id === 'REQUEST_EDIT_CANCEL') {
        setOpenModalCancel(!openModalCancel)
        setDataSelected(rowData)
      } else if (args.item.id === 'VIEW') {
        if (setTypeModal) {
          setTypeModal('View')
        }
        getById(handleModal, rowData.id)
      } else if (args.item.id === 'DELETE') {
        messageBoxConfirmDelete(t, handleDelete, rowData.id)
      }
    }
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
      userSubject: userSubject.PurchaseRequest
    }
  ]

  const paramToolbar: IToolbarTemplate[] = [
    {
      type: 'listDate',
      placeholder: 'requestDate',
      data: para.requestDate,
      setData: (a: any) => setPara({ ...para, requestDate: a }),
      keyCode: 'requestDate',
      t
    },
    // {
    //   width: 200,
    //   type: 'select',
    //   placeholder: 'requestType',
    //   data: para.purchaseType,
    //   setData: (a: any) => setPara({ ...para, purchaseType: a }),
    //   option: optionPurchaseType,
    //   fieldValue: 'label',
    //   keyCode: 'purchaseType',
    //   t
    // },
    // {
    //   width: 200,
    //   type: 'select',
    //   placeholder: 'PurchaseContent',
    //   data: para.purchaseContent,
    //   setData: (a: any) => setPara({ ...para, purchaseContent: a }),
    //   option: optionPurchaseContent,
    //   fieldValue: 'label',
    //   keyCode: 'purchaseContent',
    //   t
    // },
    {
      width: 200,
      type: 'select',
      placeholder: 'StatusTicket',
      data: para.status,
      setData: (a: any) => setPara({ ...para, status: a }),
      option: optionStatus_DNM,
      keyCode: 'status',
      t
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  return (
    <Fragment>
      <HeaderExternalInterface
        breadCrumb={{ breadCrumbActive: t('Purchase request') }}
        buttons={buttonAction}
        CanPer={CanPer}
        t={t}
      />
      <div style={{ height: `${windowSize.innerHeight - 185}px` }}>
        <ExternalInterfaceExtend
          stateId={stageId}
          height={windowSize.innerHeight - 180}
          viewIdTable={stageId}
          initAbility={initAbility}
          stateChildId={[
            {
              stateId: listView_ASG.ASG_PurchaseRequestDetailViewExternal,
              stateName: 'Detail',
              isPrint: true,
              querySelectDefault: [{ key: 'purchaseRequestId', ope: '==', value: dataSelected?.id, predicate: ';' }],
              onColumnChange: (column, setColumn) => {
                setColumn([
                  ...column, {
                    field: 'file',
                    width: 50,
                    template: (e: any) => {
                      const files = e.rowData?.file ? JSON.parse(e.rowData.file) : []
                      return (
                        <div
                          onClick={(f: any) => {
                            f.stopPropagation()
                            const data = {
                              parentId: e.rowData?.id,
                              productCode: e.rowData?.productCode,
                              productName: e.rowData?.productName,
                              listFile: files
                            }
                            setOpenSubModal('ATTACH_FILE')
                            setDataSubModal(data)
                          }}
                        >
                          <Icon.Paperclip fontSize={15} />
                          <span style={{ fontSize: 12 }}>
                            ({files?.length ?? 0})
                          </span>
                        </div>
                      )
                    }
                  }
                ])

              }
            },
            {
              stateId: 'AttachFile',
              stateName: ''
            }
          ]}
          format={{
            decimalSeparator: configNumber.decimalSeparatorDisplay,
            thousandSeparator: configNumber.thousandSeparatorDisplay,
            decimalScale: typeDecimal('quantity')
          }}
          titleChild={dataSelected?.code}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryKeyDataView={[para]}
          checkInit={checkInit}
          checkInitSub={{
            checkInit1: checkInitProcess,
            checkInit2: checkInitDashboard
          }}
          handleContextMenuClick={handleContextMenuClick}
          rowSelected={rowSelected}
          listContextHide={listContextHide}
          querySelectDefault={querySelectDefault}
          contextMenuOpen={contextMenuOpen}
          canContextMenuItems={canContextMenuItems}
          t={t}
          api={apiExternalInterface}
          toolbarTemplate={toolbarTemplate}
          paramToolbar={paramToolbar}
          localeLanguage={localeLanguage}
          allowPaging={true}
          dataSelected={dataSelected}
          handleDoubleContextMenuClick={handleDoubleContextMenuClick}
          windowSize={windowSize}
          hasWorkflow={hasWorkflow}
          apiWorkflow={{
            code: userSubject.PurchaseRequest,
            userSubject: userSubject.PurchaseRequest,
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
            initProcessApi,
            handleOnReset: (rowData: any) => {
              updateActionApi({
                Action: 'ResetProcess',
                Screen: 'PurchaseRequest',
                JData: JSON.stringify({
                  ...(rowData ?? {}),
                  details: []
                })
              })
            },
            onApproveCompleted: async (x: any) => {
              if (!(x?.isProcessEnd && x?.isValid)) {
                return
              }
              const f = [{ key: 'purchaseRequestId', ope: '==', value: dataSelected_2?.id, predicate: ';' }]
              const detail = await api.configApi.getdataview({
                ParaJson: JSON.stringify({
                  PageNumber: 1,
                  PageSize: 1000,
                  Order: '',
                  Filter: JSON.stringify(f),
                  Keyword: '',
                  ViewId: listView_ASG.ASG_PurchaseRequestDetailViewExternal,
                  StateId: listView_ASG.ASG_PurchaseRequestDetailViewExternal
                })
              })
                .then((rs: any) => {
                  return renderResponse(rs)
                })
                .catch(() => [])
              const em = removeDuplicateArray(detail?.filter((a: any) => !isStringNullOrEmpty(a?.purchaseEmployeeId) && a?.purchaseEmployeeId !== '00000000-0000-0000-0000-000000000000').map((a: any) => a?.purchaseEmployeeId)) ?? []
              if (em.length === 0) {
                return
              }
              const filter = em.map(a => ({ key: 'id', ope: '==', value: a, predicate: ';' })) ?? []
              getEmployeeHrmData({
                setOption: (d: any[]) => {
                  if (d.length === 0) {
                    return
                  }
                  approvalPurchaseRequestApi({
                    id: dataSelected_2?.id,
                    code: dataSelected_2?.code,
                    files: [],
                    organizationId: getCurrentOrganizationId(),
                    typeWorkflow: 1,
                    employee: d.map(a => a.userId),
                    typeApproval: 'OnCompleted'
                  })
                    .unwrap()
                    .then((rs: any) => {
                      console.log(rs, 'completed')
                    })
                    .catch((e) => console.log(e, 'error'))
                },
                filter
              })
            }
          }}
          showUltilities
          hasIndex
        />
        <ModalAttachFile
          openSubModal={openSubModal}
          setOpenSubModal={setOpenSubModal}
          dataSubModal={dataSubModal}
          setDataDetail={() => { }}
          dataDetail={[]}
          windowSize={windowSize}
        />
      </div>
      <ModalCancel
        openModal={openModalCancel}
        handleModal={() => setOpenModalCancel(!openModalCancel)}
        dataItem={dataSelected}
        setDataItem={setDataSelected}
        typeModal={'Add'}
        windowSize={windowSize}
      />
    </Fragment>
  )
}

export default Table