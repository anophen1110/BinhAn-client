import { Fragment, useEffect, useState } from 'react'
import { Modal, ModalBody, Button, Input } from 'reactstrap'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import ModalHeader from "@components/modal-header"
import { configNumber, generateUUID, getCurrentOrganizationId, getPermissionByUserSubject, localeLanguage, loginId, typeDecimal } from '@src/utility/Utils'
import { isStringNullOrEmpty } from '@src/utility/hooks/isNullOrUndefined'
import { Paperclip } from 'becoxy-icons'
import { ColumnsTable } from 'es-grid-template/lib/grid-component/type'
import { userSubject } from '@src/configs/acl/ability'
import { ExternalInterface } from '@esvndev/es-react-table-interface'
import initAbility from '@src/configs/acl/initialAbility'
import { listView } from '@src/views/shared-modal/function/state'
import { IRowSelected } from '@src/domain/models/ITableGrid'
import ModalSetFile from '@src/views/purchase-item/modalSetFile'
import { messageBox, notificationError } from '@components/notifications'
import { removeDuplicateArray } from '@src/utility/hooks/removeDuplicateArray'
import { rplNumber } from '@src/utility/hooks/replaceNumberNullOrUndefined'
import { useProduct } from '@src/redux/pim/hook/product'

const ModalPurchaseItem = (props: {
  details: any[]
  setDetails: any,
  openModal: any
  setOpenModal: any
  windowSize: any
  setValue: any
  getValues: any
}) => {
  const { details, setDetails, openModal, setOpenModal, windowSize, setValue, getValues } = props
  const { t } = useTranslation()
  const { getProductPagingCompareApi } = useProduct()

  const [querySelectDefault, setquerySelectDefault] = useState<any[]>([])
  const [thisSelected, setThisSelected] = useState<any>({})
  const [dataSelected, setDataSelected] = useState<any[]>([])

  const fullControl = getPermissionByUserSubject(userSubject.PurchaseItem).fullControl
  useEffect(() => {
    const _: any[] = [
      { key: 'requestStatus', ope: '==', value: 2, predicate: ';' },
      { key: 'statusPurchase', ope: '==', value: 0, predicate: ';' },
      { key: 'statusPurchase', ope: '==', value: 2, predicate: ';' },
      { key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }
    ]
    details.forEach(a => {
      if (!isStringNullOrEmpty(a?.purchaseRequestDetailId)) {
        _.push({ key: 'id', ope: '!=', value: a?.purchaseRequestDetailId, predicate: ';' })
      }
    })
    if (!fullControl) {
      _.push({ key: 'textField15', ope: '==', value: loginId, predicate: ';' })
      _.push({ key: 'purchaseEmployeeId', ope: '==', value: loginId, predicate: ';' })
      _.push({ key: 'asignedEmployeeId', ope: '==', value: loginId, predicate: ';' })
      _.push({ key: 'createdBy', ope: '==', value: loginId, predicate: ';' })
    }
    setquerySelectDefault(_)
  }, [details])


  const rowSelected = (args: IRowSelected) => {
    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected)
    }
  }
  const handleCancel = () => {
    setOpenModal(!openModal)
  }
  const handleModalClosed = () => {
    setDataSelected([])
  }
  const handleModalOpened = () => {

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
        const map_selected = dataSelected.map((a: any) => {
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
            discountAmountQd: 0,
            amountTax: 0,
            classify: a?.classify,
            soCode: a?.socode,
            soId: a?.soId,
            saleOrderNumber: a?.saleOrderNumber,
            amountTaxQd: 0,
            discountPercent: 0,
            files: null,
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

        const new_data = [...details.filter(a => !isStringNullOrEmpty(a?.productId)), ...map_selected]

        const requestId = removeDuplicateArray(new_data.filter((a: any) => !isStringNullOrEmpty(a.requestId)).map((a: any) => a.requestId))
        const request = removeDuplicateArray(new_data.filter((a: any) => !isStringNullOrEmpty(a.requestId)).map((a: any) => {
          return { refId: a.requestId, refCode: a.requestCode, refResourceCode: userSubject.PurchaseRequest }
        }))

        if (isStringNullOrEmpty(getValues('vendorId'))) {
          setValue('vendorId', rsVendor?.[0]?.vendorId)
          setValue('vendorCode', rsVendor?.[0]?.vendorCode)
          setValue('vendorName', rsVendor?.[0]?.vendorName)
        }
        if (isStringNullOrEmpty(getValues('purchaseTypeId'))) {
          setValue('purchaseTypeId', rspurchaseTypeId?.[0]?.id)
        }
        if (isStringNullOrEmpty(getValues('purchaseContent'))) {
          setValue('purchaseContent', rspurchaseContentId?.[0]?.id)
        }
        setValue('purchaseRequestCode', requestId.join())
        setValue('refDocument', request)
        setDetails(new_data)
        handleCancel()
      }
    } else {
      notificationError(t('requiredChooseRecords'))
    }
  }
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color='primary' onClick={() => {
          handleAddPurchaseOrder()
        }} className='update-btn update-todo-item me-1'>
          {t('Save')}
        </Button>
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }
  const [openModalSF, setOpenModalSF] = useState<boolean>(false)
  const handleModalSF = () => {
    setOpenModalSF(!openModalSF)
  }
  return (
    <Modal
      isOpen={openModal}
      toggle={handleCancel}
      contentClassName='p-0'
      className='modal-dialog-centered modal-fullsize modal-tabs'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop={'static'}
      keyboard={false}
    >
      <ModalHeader typeModal={'View'} handleModal={handleCancel} title={t('PurchaseItem')} />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMax={windowSize.innerHeight - 110}
        autoHeightMin={windowSize.innerHeight - 110}>
        <ModalBody className='p-1'>
          <ExternalInterface
            initAbility={initAbility}
            localeLanguage={localeLanguage}
            height={windowSize.innerHeight - 180}
            stateId={listView.PurchaseItem}
            viewIdTable={listView.PurchaseItem}
            currentPageDefault={1}
            rowsPerPageDefault={100}
            queryKeyDataView={[]}
            rowSelected={rowSelected}
            dataSelected={dataSelected}
            querySelectDefault={querySelectDefault}
            typeCheckbox='checkbox'
            isSelectMulti={true}
            t={t}
            allowResizing
            showUltilities={false}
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
                    handleModalSF()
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
            handleModal={handleModalSF}
            openModal={openModalSF}
            thisSelected={thisSelected}
          />
        </ModalBody>
      </Scrollbars>
      <div
        className='d-flex justify-content-end p-1'
        style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
      >
        {renderFooterButtons()}
      </div>
    </Modal>
  )
}

export default ModalPurchaseItem