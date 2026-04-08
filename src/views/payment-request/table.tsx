import React, { Fragment, useEffect, useState, useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { PaymentRequestContext, IContext } from './useContext'
import { apiExternalInterface } from '@src/utility/Common'
import { CanPer } from '@utils/context/Can'
import { userAction, userSubject } from "@configs/acl/ability"
import { canContextMenuItems, context } from "./contextMenu"
import { messageBoxConfirmDelete, notificationError, notificationSuccess } from '@components/notifications'
import { IRowSelected } from '@src/domain/models/ITableGrid'
import { findItem, formatDate, getCurrentOrganizationId, isObjEmpty, localeLanguage, loginId, numericFormatted } from '@src/utility/Utils'
import { ExternalInterfaceExtend, HeaderExternalInterface, IButtonToolbar, IToolbarTemplate, listFilterDate, ToolbarTemplate } from '@esvndev/es-react-table-interface'
import { getOption } from '@src/utility/stores/getOption'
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
import { useAdvanceRequest } from '../advance-request/hooks'
import { ContextMenuItems } from '@src/domain/constants/constantContextMenu'
import { IContextMenu } from '@src/domain/models/IContextMenu'
import api from '@src/infra/api'
import { defaultPrintSetting } from './setting-print'
import { sumValue } from '@src/utility/hooks/sumValue'
import { convertAmountToWords } from '@src/utility/tempate-print-doc/number-to-text'
import ModalAttachFile from '../shared-modal/component/modal-attach-files'
import * as Icon from 'becoxy-icons'
import ModalPayment from './sub-modal/modalPayment'
import moment from 'moment'

//End
const MySwal = withReactContent(Swal)

const Table = React.memo(() => {
  const { t } = useTranslation()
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
  const hasWorkflow = checkHasWorkflow(userSubject.PaymentRequest)
  const fullControl = initAbility.can(userAction.FULLCONTROL, userSubject.PaymentRequest)
  const handleApproval = (args: any) => {
    if (args) {
      updatestatusAdvanceRequestApi({ id: args.id, status: 0, paymentStatus: 0 })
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
    optionCurrency, handleModalPW
  } = useContext<IContext>(PaymentRequestContext)

  const [para, setPara] = useState<any>()

  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const [dataSelected, setDataSelected] = useState<any>({})

  const [openSubModal, setOpenSubModal] = useState<string>("")
  const [dataSubModal, setDataSubModal] = useState<any>({})

  const [querySelectDefault, setquerySelectDefault] = useState<any[]>([])

  if (fullControl !== true && hasWorkflow) {
    querySelectDefault.push({ key: 'watcherId', value: loginId, ope: '~=', predicate: ';' })
  }
  const ApprovedStatus = getOption({ name: 'STATUS_ADVANCE' })
  const PaymentStatus = getOption({ name: 'TRANG_THAI_THANH_TOAN' })
  const PaymentType = getOption({ name: 'TYPE_PAYMENT' })

  const stageId = 'Paymentrequest'
  const optionApprovedStatus = ApprovedStatus.map((a: any) => ({ ...a, label: t(a.label) }))

  useEffect(() => {
    const _: any[] = [
      { key: 'organizationId', value: getCurrentOrganizationId(), ope: '==', predicate: ';' },
      { key: 'typeAdvanceRequest', value: null, ope: '==', predicate: ';', isFilterNull: true },
      { key: 'typeAdvanceRequest', value: 0, ope: '==', predicate: ';' }
    ]

    const _para:any = {
      paymenttype: null,
      paymentStatus: null,
      requestDate: findItem(listFilterDate(), 'value', 3),
      status: null
    }
    if (window.name?.length > 0) {
      const obj = JSON.parse(window.name ?? '{}')
      if (obj?.type === 'DashboardSeller_warning') {
        _para.requestDate = null
        _para.paymentStatus = 0
        _.push({ key: 'requestDate', ope: '<', value: moment(new Date()).format("YYYY-MM-DD"), predicate: ';' })
        window.name = ''
      } else {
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
    }
    setPara(_para)
    setquerySelectDefault(_)
  }, [])

  const paramToolbar: IToolbarTemplate[] = [
    {
      type: 'listDate',
      placeholder: 'RequestDate',
      data: para?.requestDate,
      setData: (a: any) => setPara({ ...para, requestDate: a }),
      keyCode: 'requestDate',
      t,
      position: 'left'
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'StatusTicket',
      data: para?.status,
      setData: (a: any) => setPara({ ...para, status: a }),
      option: optionApprovedStatus,
      keyCode: 'status',
      t
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'paymentStatus',
      data: para?.paymentStatus,
      setData: (a: any) => setPara({ ...para, paymentStatus: a }),
      option: PaymentStatus,
      keyCode: 'paymentStatus',
      t
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'TypeTicket',
      data: para?.paymenttype,
      setData: (a: any) => setPara({ ...para, paymenttype: a }),
      option: PaymentType,
      keyCode: 'type',
      t
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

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
        return initAbility.can(userAction[perm?.action as keyof typeof userAction], userSubject.PaymentRequest) && x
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
        if (id === 'RESET_PROCESS' && rowData.paymentStatus === 2) { return false }
        if (showActions.includes(id)) { return true }
        if (id === 'CANCEL' && rowData.status === 1 && rowData.paymentStatus !== 2) { return true }
        // eslint-disable-next-line no-mixed-operators
        if (id === 'UPDATE_PAYMENT' && rowData.status === 1 && rowData.paymentStatus !== 2) { return true }
        return false
      } else {
        if (id === 'VIEW') { return true }
        if (['EDIT', 'DELETE'].includes(id) && rowData.status === 1) { return true }
        if (id === 'CANCEL' && rowData.status === 1 && rowData.paymentStatus !== 2) { return true }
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

  const handleContextMenuClick = async (args: any) => {
    const row = args.rowInfo?.rowData
    if (row) {

      getAdvanceRequestByIdApi(row.id)
        .unwrap()
        .then((rs: any) => {
          if (rs) {
            setDataItem({
              ...rs,
              details: rs.advanceRequestDetails,
              advanceRequestDetails: rs.advanceRequestDetails?.map((a: any) => ({
                ...a,
                file: a.file ? JSON.parse(a.file) : []
              }))
            })
            if (args.item.id === 'EDIT') {
              if (setTypeModal) {
                setTypeModal('Edit')
              }
              handleModalPW('modalDntt')
            } else if (args.item.id === 'VIEW') {
              if (setTypeModal) {
                setTypeModal('View')
              }
              handleModalPW('modalDntt')
            } if (args.item.id === 'UPDATE_PAYMENT') {
              handleModalPayment()
            } else if (args.item.id === 'DELETE') {
              messageBoxConfirmDelete(t, handleDelete, row.id)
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
                  messageBoxConfirmResetWorkflow(t, initProcessApi, row, userSubject.PaymentRequest, handleApproval)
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
  const handleAdd = (type: any) => {
    setDataItem({ type })
    if (setTypeModal) {
      setTypeModal(type === 3 ? 'AddPaymentTax' : 'AddPaymentCP')
    }
    handleModalPW('modalDntt')
  }
  const buttonAction: IButtonToolbar[] = [
    {
      actionClick: () => handleAdd(3),
      title: t('Request for payment of import tax'),
      icon: 'Plus',
      userAction: userAction.ADD,
      userSubject: userSubject.PaymentRequest
    },
    {
      actionClick: () => handleAdd(4),
      title: t('Payment request CPMH'),
      icon: 'Plus',
      userAction: userAction.ADD,
      userSubject: userSubject.PaymentRequest
    }
  ]
  return (
    <Fragment>
      <HeaderExternalInterface
        breadCrumb={{ breadCrumbActive: t('Payment request') }}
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
              stateId: 'PaymentRequestDetailViewExternal',
              stateName: 'Detail',
              isPrint: true,
              querySelectDefault: [{ key: 'advanceRequestId', ope: '==', value: dataSelected?.id, predicate: ';' }],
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
              stateName: '',
              querySelectDefault: [{ key: 'advanceRequestId', ope: '==', value: dataSelected?.id, predicate: ';' }]
            }
          ]}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryKeyDataView={[para]}
          checkInitSub={{
            checkInit1: checkInit,
            checkInit2: checkInitProcess
          }}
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
            code: userSubject.PaymentRequest,
            userSubject: userSubject.PaymentRequest,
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
          printApi={{
            deleteGeneralSettingApi: api.generalSettingApi.deleteApi,
            getListGeneralSettingApi: api.generalSettingApi.getListBoxApi,
            updateGeneralSettingApi: api.generalSettingApi.updateApi,
            printDocumentApi: api.generalSettingApi.printApi,
            uploadFileApi: api.fileApi.uploadSignleFile,
            getListBoxApi: api.generalSettingApi.getListBoxApi,
            exportApi: api.generalSettingApi.exportDocApi,
            defaultPrintSetting: [defaultPrintSetting],
            // eslint-disable-next-line no-unused-vars
            apiGetData: async (type?: string, name?: string) => {
              const x: any = await getAdvanceRequestByIdApi(dataSelected.id).unwrap().then((rs: any) => {
                if (rs) {
                  rs.requestAmount = sumValue(rs.advanceRequestDetails, 'requestAmount', 0)
                  return rs
                }
              }).catch(() => {
                return {}
              })
              const dataPrint: any = await api.reportApi.getDataStore({
                JData: JSON.stringify({
                  organizationId: getCurrentOrganizationId(),
                  advanceRequestId: x?.id
                }),
                NameStoreProcedure: '[po].[SP_GET_Data_Print]'
              }).then((rs: any) => {
                return rs?.[0]
              }).catch(() => {
                return {}
              })
              x.amountString = numericFormatted({ value: x?.amount, type: 'overseaMoney' })
              x.amountTaxString = numericFormatted({ value: x?.amountTax, type: 'overseaMoney' })
              x.totalAmountString = numericFormatted({ value: x?.totalAmount, type: 'overseaMoney' })
              x.details = x.advanceRequestDetails?.map((a: any) => ({
                ...a,
                quantityString: numericFormatted({ value: a?.quantity, type: 'quantity' }),
                unitPriceString: numericFormatted({ value: a?.unitPrice, type: 'unitPriceOversea' }),
                amountString: numericFormatted({ value: a?.amount, type: 'overseaMoney' }),
                amountTaxString: numericFormatted({ value: a?.amountTax, type: 'overseaMoney' }),
                totalAmountString: numericFormatted({ value: a?.totalAmount, type: 'overseaMoney' }),
                purchaseDateString: a.purchaseDate ? formatDate(a.purchaseDate) : ''
              }))
              x.requestAmountString = convertAmountToWords(x.requestAmount)
              if (x.requestDate) {
                const dateObj = new Date(x.requestDate)
                const day = dateObj.getDate().toString().padStart(2, '0')
                const month = (dateObj.getMonth() + 1).toString().padStart(2, '0')
                const year = dateObj.getFullYear()
                x.advanceDateRead = `Ngày ${day} tháng ${month} năm ${year}`

              }
              return { ...x, ...dataPrint }
            }
          }}
        />
      </div>
      <ModalAttachFile
        openSubModal={openSubModal}
        setOpenSubModal={setOpenSubModal}
        dataSubModal={dataSubModal}
        setDataDetail={() => { }}
        dataDetail={[]}
        windowSize={windowSize}
      />
      <ModalPayment
        dataItem={dataItem}
        openModal={openModalPayment ?? false}
        handleModal={handleModalPayment}
        optionCurrency={optionCurrency}
        setDataItem={setDataItem}
        windowSize={windowSize}
        totalAmountName='requestAmount'
      />
    </Fragment>
  )
})

export default Table