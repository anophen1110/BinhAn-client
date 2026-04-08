import React, { Fragment, useEffect, useState, useContext } from 'react'
import withReactContent from 'sweetalert2-react-content'
import Swal from 'sweetalert2'
import { useTranslation } from 'react-i18next'
import { IContext, PurchaseContractContext } from './useContext'
import { getCultName, getCurrentOrganizationId, isObjEmpty, localeLanguage } from '@utils/Utils'
import { IRowSelected } from "@src/domain/models/ITableGrid"
import { notificationError, notificationSuccess } from '@components/notifications'
import { usePurchaseContract } from './hooks'
import { rplNumber } from '@src/utility/hooks/replaceNumberNullOrUndefined'
import { sumValue } from '@src/utility/hooks/sumValue'
import { apiExternalInterface } from '@src/utility/Common'
import { CanPer } from '@utils/context/Can'
import { userAction, userSubject } from "@configs/acl/ability"
import { canContextMenuItems } from "./contextMenu"
import { funcGetInventoryDetailByListId } from '../purchase-order/function/modal'
import initAbility from '@src/configs/acl/initialAbility'
import { ContextMenuItems } from '@src/domain/constants/constantContextMenu'
import { IContextMenu } from '@src/domain/models/IContextMenu'
import { IQueryFilter } from '@src/domain/models/IModel'
import { ExternalInterfaceExtend, HeaderExternalInterface, IButtonToolbar, IToolbarTemplate, ToolbarTemplate } from '@esvndev/es-react-table-interface'
import { getOption } from '@src/utility/stores/getOption'
import { useDashboard } from '../dashboard/hook'
import api from '@src/infra/api'
import { defaultPrintSetting } from './setting-print'
import ModalAttachFile from '../shared-modal/component/modal-attach-files'
import * as Icon from 'becoxy-icons'

const MySwal = withReactContent(Swal)

const Table = React.memo(() => {
  const { t } = useTranslation()
  const { updateActionApi } = useDashboard()
  const { getPurchaseContractByIdApi, checkInit, deletePurchaseContractApi, processPurchaseContractApi } = usePurchaseContract()
  const { windowSize, handleModalHD, setTypeModalHD, setDataSetHD, optionContractType } = useContext<IContext>(PurchaseContractContext)
  const [para, setPara] = useState({
    validityStatus: null,
    status: null,
    contractTypeId: null,
    purchaseForm: null
  })
  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const [dataSelected, setDataSelected] = useState<any[]>([])
  const querySelectDefault: IQueryFilter[] = [{ key: 'organizationId', value: getCurrentOrganizationId(), ope: '==', predicate: ';' }, { key: 'module', value: 'PO', ope: '==', predicate: ';' }]

  const stageId = userSubject.PurchaseContract

  const [openSubModal, setOpenSubModal] = useState<string>("")
  const [dataSubModal, setDataSubModal] = useState<any>({})

  const listContext = (actions: string[]) => {
    const result = actions.map(x => {
      const perm = ContextMenuItems.find((a: IContextMenu) => a.key === x)
      if (perm) {
        return initAbility.can(userAction[perm?.action as keyof typeof userAction], userSubject.PurchaseContract) && x
      } else {
        return false
      }
    })
    return result.filter(Boolean)
  }

  const rowSelected = (args: IRowSelected) => {
    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected)
      // getPurchaseContractByIdApi({ id: args.rowData?.id, cultureName: getCultName('') })
      //   .unwrap()
      //   .then((rs: any) => {
      //     if (!isObjEmpty(rs)) {
      //       if (setDataSetHD) {
      //         setDataSetHD(rs)
      //       }
      //     }
      //   })
      //   .catch(() => notificationError(t('getDataError')))
    }
  }

  const contextMenuOpen = (args: any) => {
    if (args.rowInfo?.rowData) {
      switch (args.rowInfo?.rowData.status) {
      case 0:
        setListContextHide({ list: listContext(['APPROVAL', 'CREATE_PURCHASEORDER']), type: 'HIDE' })
        break
      case 1:
        setListContextHide({ list: listContext(['APPROVAL', 'DELETE', 'CREATE_PURCHASEORDER', 'CONTRACT_PERFORMANCE']), type: 'HIDE' })
        break
      case 2:
        setListContextHide({ list: listContext(['APPROVAL', 'DELETE', 'EDIT', 'CREATE_PURCHASEORDER', 'LIQUIDATION', 'CONTRACT_PERFORMANCE', 'CANCEL_CONTRACT']), type: 'HIDE' })
        break
      case 3:
        setListContextHide({ list: listContext(['ADD_APPENDIX', 'APPROVAL', 'DELETE', 'EDIT', 'CREATE_PURCHASEORDER', 'LIQUIDATION', 'CONTRACT_PERFORMANCE', 'CANCEL_CONTRACT']), type: 'HIDE' })
        break
      }
    }
  }

  const optionStatus = getOption({ name: 'TRANG_THAI_HOP_DONG' })
  const optionValidityStatus = getOption({ name: 'TRANG_THAI_HIEU_LUC' })
  const optionHinhThucMua = getOption({ name: 'HINH_THUC_MUA' })

  const paramToolbar: IToolbarTemplate[] = [
    {
      width: 200,
      type: 'select',
      placeholder: 'Status',
      data: para.status,
      setData: (a: any) => setPara({ ...para, status: a }),
      option: optionStatus,
      isClearable: true,
      keyCode: 'status',
      t
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'contractType',
      data: para.contractTypeId,
      setData: (a: any) => setPara({ ...para, contractTypeId: a }),
      option: optionContractType,
      isClearable: true,
      keyCode: 'contractTypeId',
      t
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'Validity status',
      data: para.validityStatus,
      setData: (a: any) => setPara({ ...para, validityStatus: a }),
      option: optionValidityStatus,
      keyCode: 'validityStatus',
      t
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'Form of purchase',
      data: para.purchaseForm,
      setData: (a: any) => setPara({ ...para, purchaseForm: a }),
      option: optionHinhThucMua,
      keyCode: 'purchaseForm',
      t
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  const setInventory = (rsProduct: any, rs: any) => {
    const purchaseContractDetail: any[] = []
    rs?.purchaseContractDetail?.map((x: any) => {
      const filterArr = rsProduct.filter((item: any) => item.productId === x.productId)
      const totalStockQuantity = sumValue(filterArr, 'stockQuantity', 0)
      x.stockQuantity = totalStockQuantity
      // đã tạo đủ số lượng hợp đồng || hđ đã thanh lý || hđ đã huỷ
      x.disableSelect = (rplNumber(x.quantityPurchase) >= rplNumber(x.quantity)) || rs.status === 2 || rs.status === 3
      x.quantityRemaining = x.quantity - rplNumber(x.quantityPurchase)
      x.status = rs.status
      x.isReturned = rs.isReturned
      x.parentDiscountType = rs.discountType
      purchaseContractDetail.push(x)
    })
    return purchaseContractDetail
  }

  const getById = async (handle: any, setData: any, id: string) => {
    const contract = await getPurchaseContractByIdApi({ id, cultureName: getCultName('') })
      .unwrap()
      .then((rs: any) => {
        if (rs) {
          rs.amountDiscount = sumValue(rs.purchaseContractDetail, 'totalDiscountAmount', 0)
          rs.amountNoTax = sumValue(rs.purchaseContractDetail, 'amountNoTax', 0)
          rs.amountTax = sumValue(rs.purchaseContractDetail, 'amountTax', 0)
          rs.amount = sumValue(rs.purchaseContractDetail, 'amount', 0)
          rs.amountTotal = sumValue(rs.purchaseContractDetail, 'totalAmount', 0)
          rs.purchaseContractDetail = rs.purchaseContractDetail?.map((d: any) => ({
            ...d,
            file: d.file ? JSON.parse(d.file) : []
          }))
          return rs
        }
      })
      .catch(() => notificationError(t('getDataError')))
    if (!isObjEmpty(contract)) {
      const listDetailProductId = contract?.purchaseContractDetail?.map((x: any) => x.productId)
      const inventory = await funcGetInventoryDetailByListId(listDetailProductId)
      setData(contract, inventory)
      handle()
    }
  }

  useEffect(() => {
    if (window.name?.length > 0) {
      if (setTypeModalHD) {
        setTypeModalHD((old: any) => ({ ...old, modal: { value: 'View' } }))
      }
      getById(
        () => handleModalHD('modal'),
        (x: any, y: any) => setDataSetHD((old: any) => ({ ...old, modal: { ...x, purchaseContractDetail: setInventory(y, x) } }))
        , window.name
      )
      window.name = ''
    }
  }, [])

  const handleContextMenuClick = (args: any) => {
    const row = args.rowInfo?.rowData
    if (row) {
      if (args.item.id === 'EDIT') {
        if (setTypeModalHD) {
          if (setTypeModalHD) {
            setTypeModalHD((old: any) => ({ ...old, modal: { value: 'Edit' } }))
          }
          getById(() => handleModalHD('modal'), (x: any, y: any) => setDataSetHD((old: any) => ({ ...old, modal: { ...x, purchaseContractDetail: setInventory(y, x) } })), row.id)
        }
      } else if (args.item.id === 'VIEW') {
        if (setTypeModalHD) {
          setTypeModalHD((old: any) => ({ ...old, modal: { value: 'View' } }))
        }
        getById(() => handleModalHD('modal'), (x: any, y: any) => setDataSetHD((old: any) => ({ ...old, modal: { ...x, purchaseContractDetail: setInventory(y, x) } })), row.id)
      } else if (args.item.id === 'CONTRACT_PERFORMANCE') {
        MySwal.fire({
          title: t('Confirm'),
          text: t('ContractPerform'),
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
            processPurchaseContractApi({
              id: row.id,
              approveComment: '',
              status: 1
            })
              .unwrap()
              .then((rs: any) => {
                if (rs.errors.length === 0) {
                  if (rs.errors.length === 0) {
                    notificationSuccess(t('editSuccess'))
                  } else {
                    notificationError(t('editFailed'))
                  }
                } else {
                  notificationError(t('editFailed'))
                }
              })
          } else if (result.dismiss === MySwal.DismissReason.cancel) {
          }
        })
      } else if (args.item.id === 'CANCEL_CONTRACT') {
        if (setTypeModalHD) {
          setTypeModalHD((old: any) => ({ ...old, cancel: { value: 'Cancel' } }))
        }
        setDataSetHD((a: any) => ({ ...a, cancel: { id: row.id } }))
        handleModalHD('cancel')
      } else if (args.item.id === 'LIQUIDATION') {
        if (setTypeModalHD) {
          setTypeModalHD((old: any) => ({ ...old, liquidation: { value: 'Edit' } }))
        }
        setDataSetHD((a: any) => ({ ...a, liquidation: { id: row.id } }))
        handleModalHD('liquidation')
      } else if (args.item.id === 'DELETE') {
        getPurchaseContractByIdApi({ id: row.id, cultureName: getCultName('') })
          .unwrap()
          .then((rs: any) => {
            if (!isObjEmpty(rs)) {
              const detail = rs.purchaseContractDetail || []

              const prDetailIds = detail.map((d: any) => ({
                purchaseRequestDetailId: d.purchaseRequestDetailId,
                quantity: d.quantity
              }))

              MySwal.fire({
                title: t('Confirm'),
                text: t('confirmDeleteText'),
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
                  deletePurchaseContractApi(row.id).unwrap()
                    .then((rs: any) => {
                      if (rs.errors.length === 0) {
                        updateActionApi({
                          Action: 'DeleteContract',
                          Screen: 'PurchaseContract',
                          JData: JSON.stringify({
                            ...({ id: row.id, prDetailIds }),
                            details: []
                          })
                        })
                        notificationSuccess(t('deleteSuccess'))
                      } else {
                        rs.errors?.forEach((element: any) => {
                          notificationError(t(element?.errorMessage))
                        })
                      }
                    })
                    .catch(() => notificationError(t('deleteError')))
                } else if (result.dismiss === MySwal.DismissReason.cancel) {
                }
              })
            }
          })
          .catch(() => notificationError(t('getDataError')))
      } else if (args.item.id === 'ADD_APPENDIX') {
        if (setTypeModalHD) {
          setTypeModalHD((old: any) => ({ ...old, modal: { value: 'Appendix' } }))
        }
        getById(() => handleModalHD('modal'), (x: any) => setDataSetHD((old: any) => ({ ...old, modal: { ...x, purchaseContractDetail: [] } })), row.id)
      }
    }
  }

  const handleAdd = () => {
    handleModalHD('modal')
    if (setTypeModalHD) {
      setTypeModalHD((old: any) => ({ ...old, modal: { value: 'Add' } }))
    }
  }


  const buttonAction: IButtonToolbar[] = [
    {
      actionClick: handleAdd,
      title: t('Add'),
      icon: 'Plus',
      userAction: userAction.ADD,
      userSubject: userSubject.PurchaseContract
    }
  ]

  return (
    <Fragment>
      <HeaderExternalInterface
        breadCrumb={{ breadCrumbActive: t('purchaseContract') }}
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
          stateChildId={
            [
              {
                stateId: 'PurchaseContractDetailViewExternal',
                stateName: 'Detail',
                querySelectDefault: [{ key: 'contractId', ope: '==', value: dataSelected?.[0]?.id, predicate: ';' }],
                onColumnChange: (column, setColumn) => {
                  setColumn([
                    ...column, {
                      field: 'file',
                      width: 50,
                      template: (e:any) => {
                        const files = e.rowData?.file ? JSON.parse(e.rowData.file) : []
                        return (
                          <div
                            onClick={(f:any) => {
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
                              ({ files?.length ?? 0})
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
                // querySelectDefault: [{ key: 'contractId', ope: '==', value: dataSelected?.[0]?.id, predicate: ';' }]
              }
            ]
          }
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryOrderDefault={[]}
          queryKeyDataView={[para]}
          checkInit={checkInit}
          handleContextMenuClick={handleContextMenuClick}
          rowSelected={rowSelected}
          dataSelected={dataSelected}
          selectionSetting={{
            typeCheckbox: 'checkbox',
            isSelectMulti: true
          }}
          listContextHide={listContextHide}
          querySelectDefault={querySelectDefault}
          contextMenuOpen={contextMenuOpen}
          canContextMenuItems={canContextMenuItems}
          isSelectMulti={false}
          t={t}
          api={apiExternalInterface}
          toolbarTemplate={toolbarTemplate}
          paramToolbar={paramToolbar}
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
              const x: any = await api.reportApi.getDataStore({
                JData: JSON.stringify({
                  id: dataSelected.map(a => a.id).join()
                }),
                NameStoreProcedure: '[po].[SP_GET_Data_Contract_Print]'
              }).then((rs: any) => {
                const i = rs?.[0]
                i.details = JSON.parse(i.details)
                return i
              }).catch(() => {
                return {}
              })
              const dataPrint: any = await api.reportApi.getDataStore({
                JData: JSON.stringify({
                  organizationId: getCurrentOrganizationId(),
                  vendorId: x?.vendorId
                }),
                NameStoreProcedure: '[po].[SP_GET_Data_Print]'
              }).then((rs: any) => {
                return rs?.[0]
              }).catch(() => {
                return {}
              })

              return { ...x, ...dataPrint }
            }
          }}
        />
        <ModalAttachFile
          openSubModal={openSubModal}
          setOpenSubModal={setOpenSubModal}
          dataSubModal={dataSubModal}
          setDataDetail={() => {}}
          dataDetail={[]}
          windowSize={windowSize}
        />
      </div>
    </Fragment>
  )
})

export default Table