/* eslint-disable indent */
import React, { Fragment, useEffect, useState, useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { IContext, ReturnContext } from './useContext'
import { useReturnOrder } from './hooks'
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
import { ExternalInterfaceExtend, HeaderExternalInterface, IButtonToolbar, IToolbarTemplate, ToolbarTemplate } from '@esvndev/es-react-table-interface'
import initAbility from '@src/configs/acl/initialAbility'
const Table = React.memo(() => {
  const { t } = useTranslation()
  const { checkInit, deleteReturnOrderApi, getReturnOrderByIdApi } = useReturnOrder()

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
  } = useContext<IContext>(ReturnContext)

  const [dataSelected, setDataSelected] = useState<any>({})
  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const [status, setStatus] = useState<number | undefined>(undefined)
  const [vendorAssignedTo, setVendorAssignedTo] = useState<any>(undefined)
  const [returnDate, setReturnDate] = useState<Date[]>([])
  const querySelectDefault: IQueryFilter[] = []

  const optionStatus = getOption({ name: 'TRANG_THAI_DUYET' })
  const stageId = 'returnorder'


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
      type: 'listDate',
      placeholder: 'ReturnDate',
      data: returnDate,
      setData: setReturnDate,
      keyCode: 'returnDate',
      t
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'selectVendor',
      data: vendorAssignedTo,
      setData: setVendorAssignedTo,
      option: optionVendor,
      keyCode: 'vendorId',
      t
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  const rowSelected = (args: IRowSelected): void => {
    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected)
      getReturnOrderByIdApi(args.rowData?.id)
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

  const contextMenuOpen = (args: any) => {
    if (args.rowInfo?.rowData) {
      switch (args.rowInfo?.rowData.status) {
        case 0:
          setListContextHide({ list: listContext(['CANCEL', 'MANAGEMENT_PAYMENT'], userSubject.VendorReturn), type: 'HIDE' })
          break
        case 1:
          setListContextHide({ list: listContext(['CANCEL', 'MANAGEMENT_PAYMENT'], userSubject.VendorReturn), type: 'HIDE' })
          break
        case 2:
          setListContextHide({ list: listContext(['EDIT', 'HANDLE', 'DELETE', 'CANCEL'], userSubject.VendorReturn), type: 'HIDE' })
          break
        case 3:
          setListContextHide({ list: listContext(['CANCEL', 'HANDLE', 'EDIT', 'DELETE', 'MANAGEMENT_PAYMENT'], userSubject.VendorReturn), type: 'HIDE' })
          break
      }
    }
  }

  const handleAdd = () => {
    handleModal('modal')
    if (setTypeModal) {
      setTypeModal((o: any) => ({ ...o, modal: { value: 'Add' } }))
    }
  }

  useEffect(() => {
    if (window.name?.length > 0) {
      if (setTypeModal) {
        setTypeModal((old: any) => ({ ...old, modal: { value: 'View' } }))
      }
      getReturnOrderByIdApi(window.name)
        .unwrap()
        .then((rs: any) => {
          setDataSet((old: any) => ({ ...old, modalView: rs }))
          handleModal('modalView')
        })
        .catch(() => notificationError(t('getDataError')))
      window.name = ''
    }
  }, [])

  const handleContextMenuClick = (args: any) => {
    if (args.rowInfo?.rowData) {

      if (args.item.id === 'EDIT') {
        if (setTypeModal) {
          setTypeModal((old: any) => ({ ...old, modal: { value: 'Edit' } }))
        }
        getReturnOrderByIdApi(args.rowInfo.rowData.id)
          .unwrap()
          .then((rs: any) => {
            setDataSet((old: any) => ({ ...old, modal: rs }))
            handleModal('modal')
          })
          .catch(() => notificationError(t('getDataError')))
      } else if (args.item.id === 'VIEW') {
        if (setTypeModal) {
          setTypeModal((old: any) => ({ ...old, modal: { value: 'View' } }))
        }
        getReturnOrderByIdApi(args.rowInfo.rowData.id)
          .unwrap()
          .then((rs: any) => {
            setDataSet((old: any) => ({ ...old, modalView: rs }))
            handleModal('modalView')
          })
          .catch(() => notificationError(t('getDataError')))
      } else if (args.item.id === 'DUPLICATE') {
        if (setTypeModal) {
          setTypeModal((old: any) => ({ ...old, modal: { value: 'Duplicate' } }))
        }
        getReturnOrderByIdApi(args.rowInfo.rowData.id)
          .unwrap()
          .then((rs: any) => {
            setDataSet((old: any) => ({ ...old, modal: rs }))
            handleModal('modal')
          })
      } else if (args.item.id === 'HANDLE') {
        setTypeModal((old: any) => ({ ...old, modal: { value: 'Process' } }))
        getReturnOrderByIdApi(args.rowInfo.rowData.id)
          .unwrap()
          .then((rs: any) => {
            setDataSet((old: any) => ({ ...old, modal: rs }))
            handleModalPS()
          })
          .catch(() => notificationError(t('getDataError')))
      } else if (args.item.id === 'MANAGEMENT_PAYMENT') {
        getReturnOrderByIdApi(args.rowInfo.rowData.id)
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
    deleteReturnOrderApi(id).unwrap()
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
      userSubject: userSubject.VendorReturn
    }
  ]

  return (
    <Fragment>
      <HeaderExternalInterface
        breadCrumb={{ breadCrumbActive: t('Return Order') }}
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
            { stateId: 'ReturnOrderProductViewExternal', stateName: 'Detail' },
            { stateId: 'AttachFile', stateName: '' }
          ]}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryKeyDataView={[checkInit, status, vendorAssignedTo, returnDate]}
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
      </div>
      <ModalPayment
        dataItem={dataItem}
        openModal={openModalPayment ?? false}
        handleModal={handleModalPayment}
        optionCurrency={optionCurrency}
        setDataItem={setDataItem}
        windowSize={windowSize}
        type={5}
        totalAmountName='totalAmount'
      />
    </Fragment>
  )
})

export default Table