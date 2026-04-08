import { Fragment, useEffect, useState, useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { IContext, PurchaseItemContext } from './useContext'
import { messageBox, notificationError, notificationSuccess } from '@components/notifications'
import { IRowSelected } from '@src/domain/models/ITableGrid'
import { removeDuplicateArray } from '@src/utility/hooks/removeDuplicateArray'
import { isNumberEmptyOrZero, isStringNullOrEmpty } from '@src/utility/hooks/isNullOrUndefined'
import { usePurchaseOrder } from '../purchase-order/hooks'
import { apiExternalInterface } from '@src/utility/Common'
import { rplNumber } from '@src/utility/hooks/replaceNumberNullOrUndefined'
import { configNumber, findItem, generateUUID, getCurrentOrganizationId, getPermissionByUserSubject, localeLanguage, loginId, toLowerCase, typeDecimal } from '@src/utility/Utils'
import { userAction, userSubject } from '@src/configs/acl/ability'
import { CanPer } from '@src/utility/context/Can'
import { ExternalInterface, HeaderExternalInterface, IButtonToolbar, IToolbarTemplate, listFilterDate, ToolbarTemplate } from '@components/es-external-interface/src'
import { getOption } from '@src/utility/stores/getOption'
import SubModal from './modalSub'
import { usePurchaseRequestDetail } from './hooks'
import { connectString } from '@src/utility/context/map-object'
import { useContractType } from '../catalog/contract-type/hooks'
import { getDataManufacturer, getPimProductOriginData } from '../shared-modal/function/getData'
import { usePurchaseContract } from '../purchase-contract/hooks'
import { useDashboard } from '../dashboard/hook'
import { Input } from 'reactstrap'
import { ColumnsTable } from 'es-grid-template'
import { useProduct } from '@src/redux/pim/hook/product'
import { Paperclip, Trash2 } from 'becoxy-icons'
import initAbility from '@src/configs/acl/initialAbility'
import ModalSetFile from './modalSetFile'
import ModalRequestExport from './sub-modal/modal-request-export'

const Table = () => {
  const { t } = useTranslation()
  const { getListContractTypeApi } = useContractType()
  const { checkInit: checkInitRequestTech, updateActionApi } = useDashboard()
  const { checkInit: checkAddOrder } = usePurchaseOrder()
  const { checkInit: checkEdit } = usePurchaseRequestDetail()
  const { checkInit: checkAddContract } = usePurchaseContract()
  const { getProductPagingCompareApi } = useProduct()
  const {
    setDataItemAP, handleModalAP, setTypeModal, windowSize, setDataSetPO,
    setTypeModalPO, handleModalPO, handleModalDX,
    setTypeModalDX, setDataSetDX, setDataSetHD, setTypeModalHD, handleModalHD
  } = useContext<IContext>(PurchaseItemContext)
  const [dataSelected, setDataSelected] = useState<any[]>([])
  const [thisSelected, setThisSelected] = useState<any>({})
  const [openSubModal, setOpenSubModal] = useState<boolean>(false)
  const [typeSubModal, setTypeSubModal] = useState<string>('')
  const [para, setPara] = useState({
    statusPurchase: 0,
    statusPurpose: null,
    statusCreateOrder: null,
    requestDate: findItem(listFilterDate(), 'value', 3)
  })
  const [querySelectDefault, setquerySelectDefault] = useState<any[]>([])
  const optionStatusPurchase = getOption({ name: 'TRANG_THAI_DAT_HANG' })
  const stateId = userSubject.PurchaseItem
  const fullControl = getPermissionByUserSubject(userSubject.PurchaseItem).fullControl

  useEffect(() => {
    setDataSelected([])
  }, [checkAddOrder])

  useEffect(() => {
    const _: any[] = [
      { key: 'requestStatus', ope: '==', value: 2, predicate: ';' },
      { key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }
    ]
    let __ = findItem(listFilterDate(), 'value', 3)
    if (window.name?.length > 0) {
      const obj = JSON.parse(window.name ?? '{}')
      if (obj?.type === 'DashboardSeller_warning') {
        _.push({ key: 'asignedEmployeeId', ope: '==', value: null, predicate: ';', isFilterNull: true })
        __ = null
        window.name = ''
      }
    } else {
      if (!fullControl) {
        _.push({ key: 'textField15', ope: '==', value: loginId, predicate: ';' })
        _.push({ key: 'purchaseEmployeeId', ope: '==', value: loginId, predicate: ';' })
        _.push({ key: 'asignedEmployeeId', ope: '==', value: loginId, predicate: ';' })
        _.push({ key: 'createdBy', ope: '==', value: loginId, predicate: ';' })
      }
    }
    setPara({
      statusPurchase: 0,
      statusPurpose: null,
      statusCreateOrder: null,
      requestDate: __
    })
    setquerySelectDefault(_)
  }, [])

  const rowSelected = (args: IRowSelected) => {
    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected)
    }
  }

  const handleContextMenuClick = (args: any) => {
    if (args.rowInfo?.rowData) {
      if (args.item.id === 'APPROVAL') {
        if (setTypeModal) {
          setTypeModal('Approval')
        }
        setDataItemAP({ ...args.rowInfo.rowData })
        handleModalAP()
      }
    }
  }

  const paramToolbar: IToolbarTemplate[] = [
    {
      type: 'listDate',
      placeholder: 'requestDate',
      data: para.requestDate,
      setData: (a: any) => setPara({ ...para, requestDate: a }),
      keyCode: 'requestDate',
      t,
      position: 'left'
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'StatusPurchase',
      data: para.statusPurchase,
      setData: (a: any) => setPara({ ...para, statusPurchase: a }),
      option: optionStatusPurchase,
      keyCode: 'statusPurchase',
      t,
      position: 'left'
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  const handleSubModal = () => {
    setOpenSubModal(!openSubModal)
  }

  const handleWorkAssign = () => {
    if (dataSelected && dataSelected?.length > 0) {
      handleSubModal()
      setTypeSubModal('AssignedWork')
    } else {
      notificationError(t('requiredChooseRecords'))
    }
  }

  const handleRequestForDrawings = () => {
    if (dataSelected && dataSelected?.length > 0) {
      handleSubModal()
      setTypeSubModal('AssignedTechnical')
    } else {
      notificationError(t('requiredChooseRecords'))
    }
  }

  const handleUpdateStatusPurchase = () => {
    if (dataSelected && dataSelected?.length > 0) {
      handleSubModal()
      setTypeSubModal('UpdateStatusPurchase')
    } else {
      notificationError(t('requiredChooseRecords'))
    }
  }
  
  const handleAddFulfillmentRequest = () => {
    setDetailsIF(dataSelected.map((a:any) => {
      return {
        productId: a.productId,
        productCode: a.productCode,
        productName: a.productName,
        productImage: a.productImage,
        unitCode: a.unitCode,
        unitName: a.unitName,
        quantity: a?.quantityStandard > a?.availableStockQuantity ? a?.availableStockQuantity : a?.quantityStandard,
        orderCode: a?.socode,
        specificationCode1: a?.specificationCode,
        note: a?.note,
        purchaseRequestCode: a?.requestCode,
        purchaseRequestId: a?.requestId,
        purchaseRequestDetailId: a?.id
      }
    }))
    handleModalIF('modal')
    setTypeModalIR_F({ modal: 'Add' })
    
  }

  const handleAddPurchaseOrder = async () => {
    if (dataSelected && dataSelected?.length > 0) {
      let check: boolean = true
      const rsKoMuaDc = dataSelected.filter(a => a.statusPurchase === 3)
      const rsTondu = dataSelected.filter(a => a.statusPurchase === 4)
      if (rsKoMuaDc.length > 0 || rsTondu.length > 0) {
        messageBox({
          t,
          html: <div className='d-flex flex-column'>
            {rsTondu?.map(a => {
              return <div className='text-left mb-25'>Mã sản phẩm {a.productCode} của Đề nghị mua {a.requestCode} đã tồn đủ.</div>
            })}
            {rsKoMuaDc?.map(a => {
              return <div className='text-left mb-25'>Mã sản phẩm {a.productCode} của Đề nghị mua {a.requestCode} có trạng thái không mua được.</div>
            })}
          </div>,
          icon: 'warning',
          textConfirm: t('Confirm'),
          handle: () => {
            check = true
          },
          handleCancel: () => {
            check = false
          }
        })
      }
      if (!check) {
        return
      }
      // let text = ''
      const rspurchaseTypeId = removeDuplicateArray(dataSelected.filter((a: any) => !isStringNullOrEmpty(a.purchaseTypeId)).map((a: any) => {
        return { id: a.purchaseTypeId, name: a.purchaseType }
      }))
      const rspurchaseContentId = removeDuplicateArray(dataSelected.filter((a: any) => !isStringNullOrEmpty(a.purchaseContentId)).map((a: any) => {
        return { id: a.purchaseContentId, name: a.purchaseContent }
      }))

      const rsVendor = removeDuplicateArray(dataSelected.filter((a: any) => !isStringNullOrEmpty(a.vendorCode)).map((a: any) => {
        return { vendorCode: a.vendorCode, vendorName: a.vendorName, vendorId: a.vendorId }
      }))

      const x: any[] = await getProductPagingCompareApi({
        PageSize: 200,
        PageNumber: 1,
        ListCode: removeDuplicateArray(dataSelected?.map((a: any) => a.productCode)).join(',')
      }).unwrap()
        .then((rs: any) => {
          return rs?.items ?? []
        }).catch((ex: any) => {
          notificationError(ex)
          return []
        })
      if (check) {
        const detail = dataSelected.map((a: any) => {
          const product = x.find((b: any) => b.code === a.productCode)
          const qty = a.quantity - (a?.availableStockQuantity ?? 0) - (a.quantityPurchase ?? 0)
          const unitPrice  = 0 
          return {
            ...a,
            optionUnitQdRequest: product ? [{ value: product?.unitCode, label: product?.unitName, rate: 1, productId: product?.id }] : [],
            optionUnitRequest: product ? [...(product?.listProductUnit?.map((a: any) => ({ ...a, value: a.unitConvertCode, label: a.unitConvertName })) ?? []), { value: product?.unitCode, label: product?.unitName, rate: 1, productId: product?.id }] : [],
            productCodeRequest: a.productCode,
            productNameRequest: a.productName,
            unitCodeRequest: a.unitCode,
            unitNameRequest: a.unitName,
            unitPriceTarget: a.unitPrice,
            specificationCode: a.specificationCode,
            rowId: generateUUID(),
            mass: qty,
            quantity: qty,
            quantityRequest: qty,
            quantityRemaining: qty,
            availableStockQuantity: a?.availableStockQuantity,
            amount: rplNumber(qty) * rplNumber(a.choosePrice ?? unitPrice ?? 0),
            amountNoTax: rplNumber(qty) * rplNumber(a.choosePrice ?? unitPrice ?? 0),
            totalAmount: rplNumber(qty) * rplNumber(a.choosePrice ?? unitPrice ?? 0),
            unitPrice: a.choosePrice ?? unitPrice ?? 0,
            purchaseRequestCode: a.requestCode,
            purchaseRequestId: a.requestId,
            purchaseRequestDetailId: a.id,
            purchaseRequestDetailIdOrigin: a.purchaseRequestDetailId,
            currency: a?.currencyCode,
            boolField1: false,
            discountAmountDistribution: 0,
            discountAmountDistributionQd: 0,
            discountAmount: 0,
            totalDiscountAmount: 0,
            totalDiscountAmountQd: 0,
            classify: a?.classify,
            discountAmountQd: 0,
            amountTax: 0,
            soCode: a?.socode,
            soId: a?.soId,
            saleOrderNumber: a?.saleOrderNumber,
            amountTaxQd: 0,
            discountPercent: 0,
            requestDate: a.deliveryDate,
            textField1: JSON.stringify({
              unitName: a.unitName,
              unitCode: a.unitCode,
              unitRate: a.unitRate,
              subUnitCode: a.subUnitCode,
              subUnitName: a.subUnitName,
              quantity: a.quantity,
              subQuantity: a.subQuantity
            })
          }
        })
        const requestId = removeDuplicateArray(dataSelected.filter((a: any) => !isStringNullOrEmpty(a.requestId)).map((a: any) => a.requestId))
        const request = removeDuplicateArray(dataSelected.filter((a: any) => !isStringNullOrEmpty(a.requestId)).map((a: any) => {
          return { refId: a.requestId, refCode: a.requestCode, refResourceCode: userSubject.PurchaseRequest }
        }))

        setDataSetPO((old: any) => ({
          ...old,
          modal: {
            vendorCode: rsVendor?.[0]?.vendorCode,
            vendorId: rsVendor?.[0]?.vendorId,
            vendorName: rsVendor?.[0]?.vendorName,
            objectDeclareTax: dataSelected?.[0]?.objectDeclareTax,
            purchaseTypeId: rspurchaseTypeId?.[0]?.id,
            purchaseContent: rspurchaseContentId?.[0]?.id,
            details: detail,
            currencyCode: 'VND',
            exchangeRate: 1,
            calculation: '*',
            purchaseRequestCode: requestId.join(),
            refDocument: request
          }
        }))
        setTypeModalPO({ modal: { value: 'Add' } })
        handleModalPO('modal')
      }
    } else {
      notificationError(t('requiredChooseRecords'))
    }
  }
  const handleAddPurchaseContract = async () => {
    if (dataSelected && dataSelected?.length > 0) {
      let check: boolean = true
      const rsKoMuaDc = dataSelected.filter(a => a.statusPurchase === 3)
      const rsTondu = dataSelected.filter(a => a.statusPurchase === 4)
      if (rsKoMuaDc.length > 0 || rsTondu.length > 0) {
        messageBox({
          t,
          html: <div className='d-flex flex-column'>
            {rsTondu?.map(a => {
              return <div className='text-left mb-25'>Mã sản phẩm {a.productCode} của Đề nghị mua {a.requestCode} đã tồn đủ.</div>
            })}
            {rsKoMuaDc?.map(a => {
              return <div className='text-left mb-25'>Mã sản phẩm {a.productCode} của Đề nghị mua {a.requestCode} có trạng thái không mua được.</div>
            })}
          </div>,
          icon: 'warning',
          textConfirm: t('Confirm'),
          handle: () => {
            check = false
          }
        })
        if (!check) {
          return
        }
      }
      // let text = ''
      const rspurchaseTypeId = removeDuplicateArray(dataSelected.filter((a: any) => !isStringNullOrEmpty(a.purchaseTypeId)).map((a: any) => {
        return { id: a.purchaseTypeId, name: a.purchaseType }
      }))
      const rspurchaseContentId = removeDuplicateArray(dataSelected.filter((a: any) => !isStringNullOrEmpty(a.purchaseContentId)).map((a: any) => {
        return { id: a.purchaseContentId, name: a.purchaseContent }
      }))

      const rsVendor = removeDuplicateArray(dataSelected.filter((a: any) => !isStringNullOrEmpty(a.vendorCode)).map((a: any) => {
        return { vendorCode: a.vendorCode, vendorName: a.vendorName, vendorId: a.vendorId }
      }))

      const optionManufacturer = await getDataManufacturer({ setOption: () => { } })
      const optionOrigin = await getPimProductOriginData({ setOption: () => { } })

      const x: any[] = await getProductPagingCompareApi({
        PageSize: 200,
        PageNumber: 1,
        ListCode: removeDuplicateArray(dataSelected?.map((a: any) => a.productCode)).join(',')
      }).unwrap()
        .then((rs: any) => {
          return rs?.items ?? []
        }).catch((ex: any) => {
          notificationError(ex)
          return []
        })

      if (check) {
        const detail = dataSelected.map((a: any) => {
          const product = x.find((b: any) => b.code === a.productCode)
          const Manufacturer = optionManufacturer?.find(a => toLowerCase(a.id) === toLowerCase(product?.productBrandId))
          a.manufacturerId = Manufacturer?.id
          a.manufacturerCode = Manufacturer?.code
          a.manufacturerName = Manufacturer?.name
          const origin = optionOrigin?.find(a => toLowerCase(a.id) === toLowerCase(product?.originId))
          a.originId = origin?.id
          a.origin = origin?.code
          a.originName = origin?.name
          return {
            ...a,
            rowId: generateUUID(),
            quantity: a.quantity,
            quantityRequest: a.quantity,
            quantityRemaining: a.quantity,
            unitNameRequest: a.unitName,
            amount: rplNumber(a.quantity) * rplNumber(a.unitPrice ?? 0),
            amountNoTax: rplNumber(a.quantity) * rplNumber(a.unitPrice ?? 0),
            totalAmount: rplNumber(a.quantity) * rplNumber(a.unitPrice ?? 0),
            unitPrice: a.unitPrice ?? 0,
            purchaseRequestCode: a.requestCode,
            purchaseRequestId: a.requestId,
            purchaseRequestDetailId: a.id,
            purchaseRequestDetailIdOrigin: a.purchaseRequestDetailId,
            currency: a?.currencyCode,
            discountAmountDistribution: 0,
            discountAmountDistributionQd: 0,
            discountAmount: 0,
            totalDiscountAmount: 0,
            totalDiscountAmountQd: 0,
            discountAmountQd: 0,
            amountTax: 0,
            amountTaxQd: 0,
            discountPercent: 0,
            requestDate: a.deliveryDate,
            textField1: JSON.stringify({
              unitName: a.unitName,
              unitCode: a.unitCode,
              unitRate: a.unitRate,
              subUnitCode: a.subUnitCode,
              subUnitName: a.subUnitName,
              quantity: a.quantity,
              subQuantity: a.subQuantity
            })
          }
        })
        const requestId = removeDuplicateArray(dataSelected.filter((a: any) => !isStringNullOrEmpty(a.requestId)).map((a: any) => a.requestId))
        const request = removeDuplicateArray(dataSelected.filter((a: any) => !isStringNullOrEmpty(a.requestId)).map((a: any) => {
          return { refId: a.requestId, refCode: a.requestCode, refResourceCode: userSubject.PurchaseRequest }
        }))

        const render = async () => {
          const contractTypes = await getListContractTypeApi({ $status: 1 })
            .unwrap()
            .then((rs: any) => {
              return rs
            })
            .catch(() => {
              return []
            })
          const df = findItem(contractTypes, 'key', 'MB')
          setDataSetHD((old: any) => ({
            ...old,
            modal: {
              vendorCode: rsVendor?.[0]?.vendorCode,
              vendorId: rsVendor?.[0]?.vendorId,
              vendorName: rsVendor?.[0]?.vendorName,
              purchaseTypeId: rspurchaseTypeId?.[0]?.id,
              purchaseContent: rspurchaseContentId?.[0]?.id,
              purchaseContractDetail: detail,
              currencyCode: 'VND',
              exchangeRate: 1,
              calculation: '*',
              textField2: requestId.join(),
              refDocument: request,
              contractType: df?.type,
              contractTypeId: df?.value,
              contractTypeCode: df?.key,
              contractTypeName: df?.label
            }
          }))
          setTypeModalHD((old: any) => ({ ...old, modal: { value: 'AddPur' } }))

          handleModalHD('modal')
        }
        render()
      }
    } else {
      notificationError(t('requiredChooseRecords'))
    }
  }
  const handleAddPurchaseRecommend = () => {
    if (dataSelected && dataSelected?.length > 0) {
      for (let index = 0; index < dataSelected.length; index++) {
        if (dataSelected[index]?.quantityRecommende > 0) {
          notificationError(connectString(t, ['Mã sản phẩm  ', `${dataSelected[index]?.productCodeNcc}`, ' của Đề nghị mua ', `${dataSelected[index]?.requestCode}`, 'đã tạo đề xuất mua']))
          return
        }
      }
      const detail = dataSelected.map((a: any) => ({
        ...a,
        rowId: generateUUID(),
        subQuantity: a.quantity,
        amount: rplNumber(a.chooseQuantity ?? a.quantityApproved) * rplNumber(a.choosePrice ?? a.unitPrice),
        amountNoTax: rplNumber(a.chooseQuantity ?? a.quantityApproved) * rplNumber(a.choosePrice ?? a.unitPrice),
        totalAmount: rplNumber(a.chooseQuantity ?? a.quantityApproved) * rplNumber(a.choosePrice ?? a.unitPrice),
        unitPrice: a.choosePrice ?? a.unitPrice,
        purchaseRequestCode: a.requestCode,
        purchaseRequestId: a.requestId,
        purchaseRequestDetailId: a.id,
        purchaseRequestDetailIdOrigin: a.purchaseRequestDetailId,
        currency: a?.currencyCode,
        expectedDate: a.deliveryDate,
        discountAmountDistribution: 0,
        discountAmountDistributionQd: 0,
        discountAmount: 0,
        totalDiscountAmount: 0,
        totalDiscountAmountQd: 0,
        discountAmountQd: 0,
        amountTax: 0,
        amountTaxQd: 0,
        discountPercent: 0,
        // unitRate: []?.find((b: any) => b.code === a.unitCode)?.rate,
        subUnitCode: a.unitCode,
        subUnitName: a.unitName
      }))
      setDataSetDX((old: any) => ({
        ...old,
        modal: {
          details: detail,
          currencyCode: 'VND',
          exchangeRate: 1,
          calculation: '*'
        }
      }))
      setTypeModalDX({ modal: { value: 'Add' } })
      handleModalDX('modal')
    } else {
      notificationError(t('requiredChooseRecords'))
    }
  }

  const rowDataBound = (args: any) => {
    if (args) {
      if (args?.priorityLevel === 1) {
        return 'bg-red'
      }
      if (args?.isStatusCancel === 0 && !isNumberEmptyOrZero(args?.statusCancel)) {
        return 'bg-grey'
      }
    }
  }

  const buttonAction: IButtonToolbar[] = [
    {
      actionClick: handleRequestForDrawings,
      title: t('Request for drawings'),
      icon: 'Edit',
      userAction: userAction.EDIT,
      userSubject: userSubject.PurchaseItem,
      disabled: dataSelected.length === 0,
      visible: false
    },
    {
      actionClick: handleWorkAssign,
      title: t('WorkAssign'),
      icon: 'Edit',
      userAction: userAction.EDIT,
      userSubject: userSubject.PurchaseItem,
      disabled: dataSelected.length === 0
    },
    {
      actionClick: handleUpdateStatusPurchase,
      title: t('UpdateStatus'),
      icon: 'Edit',
      userAction: userAction.EDIT,
      userSubject: userSubject.PurchaseItem,
      disabled: dataSelected.length === 0
    },
    {
      actionClick: handleAddPurchaseRecommend,
      title: t('Purchase recommend'),
      icon: 'Plus',
      userAction: userAction.DELETE_VIEW,
      userSubject: userSubject.PurchaseItem,
      disabled: dataSelected.length === 0,
      visible: false
    },
    {
      actionClick: handleAddPurchaseOrder,
      title: t('addPurchaseOrder'),
      icon: 'Plus',
      userAction: userAction.ADD,
      userSubject: userSubject.PurchaseItem,
      disabled: dataSelected.length === 0
    },
    {
      actionClick: handleAddFulfillmentRequest,
      title: t('AddFulfillmentRequest'),
      icon: 'Plus',
      userAction: userAction.ADD,
      userSubject: userSubject.PurchaseItem,
      disabled: dataSelected.length === 0
    },
    {
      actionClick: handleAddPurchaseContract,
      title: t('addPurchaseContract'),
      icon: 'Plus',
      userAction: userAction.ADD,
      userSubject: userSubject.PurchaseItem,
      disabled: dataSelected.length === 0,
      visible: false
    },
    {
      actionClick: () => {
        messageBox({
          t,
          handle: () => {
            updateActionApi({
              Action: 'ResetStatus',
              Screen: 'PurchaseItem',
              JData: JSON.stringify(
                dataSelected.map((a:any) => a.id)
              )
            }).unwrap().then((rs: any) => {
              if (rs?.isValid) {
                notificationSuccess(t('Process Successful'))
              } else {
                notificationError(rs?.errors)
              }
            }).catch((s) => notificationError(s))
          },
          showConfirm: true,
          textConfirm: t('Confirm'),
          title: t('Confirm'),
          message: t('Do you really want to this reset status?')
        })
      },
      title: t('Reset status'),
      icon: 'RefreshCcw',
      userAction: userAction.EDIT,
      userSubject: userSubject.PurchaseItem,
      disabled: dataSelected.length === 0
    }
  ]


  const [openModal, setOpenModal] = useState<boolean>(false)
  const handleModal = () => {
    setOpenModal(!openModal)
  }
  const [detailsIF, setDetailsIF] = useState<any[]>([])
  const [dataItemIF] = useState<any>({})
  const [dataSetIF, setDataSetIF] = useState<any>({ modal: {} })
  const [typeModalIR_F, setTypeModalIR_F] = useState<any>({ modal: '' })
  const [openModalIF, setOpenModalIF] = useState<any>({ modal: false })
  const handleModalIF = (name: string) => {
    setOpenModalIF((prev: any) => ({ ...prev, [name]: !openModalIF[name] }))
  }

  return (
    <Fragment>
      <HeaderExternalInterface
        breadCrumb={{ breadCrumbActive: t('purchaseItem') }}
        buttons={buttonAction}
        CanPer={CanPer}
        t={t}
      />
      <ExternalInterface
        initAbility={initAbility}
        localeLanguage={localeLanguage}
        rowClassName={rowDataBound}
        height={windowSize.innerHeight - 180}
        stateId={stateId}
        viewIdTable={stateId}
        currentPageDefault={1}
        rowsPerPageDefault={100}
        queryKeyDataView={[para]}
        checkInit={checkEdit}
        checkInitSub={{
          checkInit1: checkAddOrder,
          checkInit3: checkInitRequestTech,
          checkInit2: checkAddContract
        }}
        handleContextMenuClick={handleContextMenuClick}
        rowSelected={rowSelected}
        dataSelected={dataSelected}
        querySelectDefault={querySelectDefault}
        typeCheckbox='checkbox'
        isSelectMulti={true}
        t={t}
        api={apiExternalInterface}
        toolbarTemplate={toolbarTemplate}
        paramToolbar={paramToolbar}
        allowResizing
        hasIndex={true}
        onColumnChange={(a: ColumnsTable, b: any) => {
          const x = a[a.findIndex(b => b.field === 'boolField1Name')]
          x.template = (e) => {
            const _f = isStringNullOrEmpty(e.rowData?.textField12) ? [] : JSON.parse(e.rowData?.textField12)
            return <div className='d-flex align-items-center'>
              <Input type="checkbox" className='ms-3 me-1' checked={e.rowData.boolField1} disabled />
              <div className='d-flex justify-content-center align-items-center cursor-pointer' onClick={(f) => {
                setThisSelected(e.rowData)
                f.stopPropagation()
                f.preventDefault()
                handleModal()
              }} >
                <Paperclip fontSize={16} />
                {_f.length > 0 ? ` (${_f.length})` : null}
              </div>
            </div>
          }
          b(a)
        }}
        format={{
          decimalSeparator: configNumber.decimalSeparatorDisplay,
          thousandSeparator: configNumber.thousandSeparatorDisplay,
          decimalScale: typeDecimal('quantity')
        }}
        ultilities={{
          showPrint: false
        }}
      />
      <ModalSetFile
        handleModal={handleModal}
        openModal={openModal}
        thisSelected={thisSelected}
      />
      <SubModal
        data={dataSelected}
        handleModal={() => setOpenSubModal(!openSubModal)}
        openModal={openSubModal}
        windowSize={windowSize}
        type={typeSubModal}
        setType={setTypeSubModal}
      />
      <ModalRequestExport
        dataItem_F={dataItemIF}
        dataSetIR_F={dataSetIF}
        handleModalIR_F={handleModalIF}
        openModalIR_F={openModalIF}
        setDataSetIR_F={setDataSetIF}
        setTypeModalIR_F={setTypeModalIR_F}
        typeModalIR_F={typeModalIR_F}
        details={detailsIF}
      />
    </Fragment>
  )
}

export default Table