import React, { Fragment, useEffect, useState, useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { IContext, PurchaseDiscountContext } from './useContext'
import { usePurchaseDiscount } from './hooks'
import { notificationError, notificationSuccess, messageBoxConfirmDelete } from '@components/notifications'
import { IRowSelected } from "@src/domain/models/ITableGrid"
import { CanPer } from '@utils/context/Can'
import { userAction, userSubject } from "@configs/acl/ability"
import { canContextMenuItems } from "./contextMenu"
import { apiExternalInterface, listContext } from '@src/utility/Common'
import { isObjEmpty, localeLanguage } from '@src/utility/Utils'
import ModalPayment from '../shared-modal/modalPaymentView/modalPayment'
import { IQueryFilter } from '@src/domain/models/IModel'
import { getOption } from '@src/utility/stores/getOption'
import { ExternalInterfaceExtend, HeaderExternalInterface, IButtonToolbar, IToolbarTemplate, ToolbarTemplate } from '@esvndev/es-react-table-interface/'
import initAbility from '@src/configs/acl/initialAbility'


const Table = React.memo(() => {
  const { t } = useTranslation()
  const { checkInit, deletePurchaseDiscountApi, getPurchaseDiscountByIdApi } = usePurchaseDiscount()

  const {
    handleModal,
    setTypeModal,
    setDataSet,
    windowSize,
    handleModalPS,
    optionVendor,
    handleModalPayment,
    openModalPayment,
    optionCurrency,
    dataItem,
    setDataItem
  } = useContext<IContext>(PurchaseDiscountContext)

  const [dataSelected, setDataSelected] = useState<any>({})
  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const [status, setStatus] = useState<number | undefined>(undefined)
  const [vendorAssignedTo, setVendorAssignedTo] = useState()
  const querySelectDefault: IQueryFilter[] = []
  const optionStatus = getOption({name: 'TRANG_THAI_DUYET'})
  const stageId = 'purchasediscount'


  const paramToolbar: IToolbarTemplate[] = [
    {
      width: 200,
      type: 'select',
      placeholder: 'SelectStatus',
      data: status,
      setData: setStatus,
      option: optionStatus,
      keyCode: 'status',
      t
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'selectVendor',
      data: vendorAssignedTo,
      setData: setVendorAssignedTo,
      option: optionVendor,
      keyCode: 'vendorAssignedTo',
      t
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  const contextMenuOpen = (args: any) => {
    if (args.rowInfo?.rowData) {
      switch (args.rowInfo?.rowData.status) {
      case 0:
        setListContextHide({ list: listContext(['CANCEL', 'MANAGEMENT_PAYMENT'], userSubject.PurchaseDiscount), type: 'HIDE' })
        break
      case 1:
        setListContextHide({ list: listContext(['CANCEL', 'MANAGEMENT_PAYMENT'], userSubject.PurchaseDiscount), type: 'HIDE' })
        break
      case 2:
        setListContextHide({ list: listContext(['EDIT', 'HANDLE', 'DELETE', 'CANCEL'], userSubject.PurchaseDiscount), type: 'HIDE' })
        break
      case 3:
        setListContextHide({ list: listContext(['CANCEL', 'HANDLE', 'EDIT', 'DELETE', 'MANAGEMENT_PAYMENT'], userSubject.PurchaseDiscount), type: 'HIDE' })
        break
      }
    }
  }

  const rowSelected = (args: IRowSelected): void => {
    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected)
      getPurchaseDiscountByIdApi(args.rowData?.id)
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

  const handleAdd = () => {
    handleModal('modal')
    if (setTypeModal) {
      setTypeModal((o: any) => ({ ...o, modal: { value: 'Add' } }))
    }
  }

  const handleView = (id: string) => {
    if (setTypeModal) {
      setTypeModal((old: any) => ({ ...old, modal: { value: 'View' } }))
    }
    getPurchaseDiscountByIdApi(id)
      .unwrap()
      .then((rs: any) => {
        setDataSet((old: any) => ({ ...old, modalView: rs }))
        handleModal('modalView')
      })
      .catch(() => notificationError(t('getDataError')))
  }

  useEffect(() => {
    if (window.name?.length > 0) {
      handleView(window.name)
      window.name = ''
    }
  }, [])

  const handleContextMenuClick = (args: any) => {
    if (args.rowInfo?.rowData) {
      if (args.item.id === 'EDIT') {
        if (setTypeModal) {
          setTypeModal((old: any) => ({ ...old, modal: { value: 'Edit' } }))
        }
        getPurchaseDiscountByIdApi(args.rowInfo.rowData.id)
          .unwrap()
          .then((rs: any) => {
            setDataSet((old: any) => ({ ...old, modal: rs }))
            handleModal('modal')
          })
          .catch(() => notificationError(t('getDataError')))
      } else if (args.item.id === 'VIEW') {
        handleView(args.rowInfo.rowData.id)
      } else if (args.item.id === 'DUPLICATE') {
        if (setTypeModal) {
          setTypeModal((old: any) => ({ ...old, modal: { value: 'Duplicate' } }))
        }
        getPurchaseDiscountByIdApi(args.rowInfo.rowData.id)
          .unwrap()
          .then((rs: any) => {
            setDataSet((old: any) => ({ ...old, modal: rs }))
            handleModal('modal')
          })
          .catch(() => notificationError(t('getDataError')))
      } else if (args.item.id === 'HANDLE') {
        setTypeModal((old: any) => ({ ...old, modal: { value: 'Process' } }))
        getPurchaseDiscountByIdApi(args.rowInfo.rowData.id)
          .unwrap()
          .then((rs: any) => {
            setDataSet((old: any) => ({ ...old, modal: rs }))
            handleModalPS()
          })
          .catch(() => notificationError(t('getDataError')))
      } else if (args.item.id === 'MANAGEMENT_PAYMENT') {
        getPurchaseDiscountByIdApi(args.rowInfo.rowData.id)
          .unwrap()
          .then((rs: any) => {
            setDataItem(rs)
            handleModalPayment()
          })
          .catch(() => notificationError(t('getDataError')))
      } else if (args.item.id === 'DELETE') {
        messageBoxConfirmDelete(t, handleDelete, args.rowInfo.rowData.id)
      }
    }
  }

  const handleDelete = (id: string) => {
    deletePurchaseDiscountApi(id).unwrap()
      .then((rs: any) => {
        if (rs.errors.length === 0) {
          notificationSuccess(t('deleteSuccess'))
        } else {
          notificationError(t(`${rs.errors[0].errorMessage}`))
        }
      })
      .catch(() => notificationError(t('deleteFail')))
  }


  const buttonAction: IButtonToolbar[] = [
    {
      actionClick: handleAdd, 
      title: t('Add'), 
      icon: 'Plus', 
      userAction: userAction.ADD,
      userSubject: userSubject.PurchaseDiscount
    }
  ]


  return (
    <Fragment>
      <HeaderExternalInterface
        breadCrumb={{breadCrumbActive: t('purchaseDiscount')}}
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
            {stateId: 'PurchaseDiscountProductViewExternal', stateName: 'Detail'},
            {stateId: 'AttachFile', stateName: ''}
          ]}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryOrderDefault= {[]}
          queryKeyDataView={[checkInit, status, vendorAssignedTo]}
          dataSourceFilter={[]}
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
        />
        <ModalPayment
          dataItem={dataItem}
          openModal={openModalPayment ?? false}
          handleModal={handleModalPayment}
          optionCurrency={optionCurrency}
          setDataItem={setDataItem}
          windowSize={windowSize}
          type={4}
          totalAmountName='totalAmount'
        />
      </div>
    </Fragment>
  )
})

export default Table