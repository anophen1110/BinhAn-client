import { Fragment, useEffect, useState, useContext } from 'react'
import { Button } from 'reactstrap'
import * as Icon from 'becoxy-icons'
import { useTranslation } from 'react-i18next'
import { configNumber, isObjEmpty, typeDecimal } from '@utils/Utils'
import { useImportWarehouseReceipt } from '@src/views/import-warehouse-receipt/hooks'
import { messageBoxConfirmDelete, notificationError, notificationSuccess } from '@components/notifications'
import { CanPer } from '@utils/context/Can'
import SidebarReceipt from '../sub-modal/sidebarReceipt'
import { IContext, ImportWarehouseContext } from '../useContext'
import { userAction, userSubject } from "@src/configs/acl/ability"
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { funcGetInventoryDetailByListId } from '@src/views/purchase-order/function/modal'
import { sumValue } from '@src/utility/hooks/sumValue'
import initAbility from '@src/configs/acl/initialAbility'
import { GridComponent } from 'es-grid-template'
import { IOnPastedProps } from 'es-grid-template/lib/grid-component/type'
import { renderColumnsImportReceipt } from '../columns'

const TabImportReceipt = () => {
  const { t } = useTranslation()
  const { 
    openModalIW,
    handleModalIW,
    typeModalIW,
    setTypeModalIW,
    dataSetIW,
    setDataSetIW
  } = useContext<IContext>(ImportWarehouseContext)

  const { getImportWarehouseReceiptPagingApi, deleteImportWarehouseReceiptApi, getImportWarehouseReceiptByIdApi, checkInit } = useImportWarehouseReceipt()

  const [listImportReceipt, setListImportReceipt] = useState<any[]>([])

  useEffect(() => {
    if (checkInit === true) {
      dataToRender()
    }
  }, [checkInit])

  const dataToRender = () => {
    if ((!isNullOrUndefined(dataSetIW.modal.id) || !isNullOrUndefined(dataSetIW.modalView.id)) && (dataSetIW.modal.status === 2 || dataSetIW.modalView.status === 2)) {
      getImportWarehouseReceiptPagingApi({
        Filter: '',
        Order: 'importDate;desc',
        PageNumber: 1,
        PageSize: 100,
        ImportWarehouseId: typeModalIW.modal.value !== 'View' ? dataSetIW.modal.id : dataSetIW.modalView.id
      }).unwrap().then((rs: any) => {
        setTimeout(() => {
          setListImportReceipt(rs.items)
        }, 100)
      }).catch(() => {
        notificationError(t('getDataError'))
      })
    }
  }

  const commandView: any = [initAbility.can(userAction.OPEN, userSubject.ImportWarehouse) && { id: 'VIEW', title: '', icon: <Icon.Eye fontSize={16} />, tooltip: t("View") }].filter(Boolean)

  const commandList: any = [
    initAbility.can(userAction.EDIT, userSubject.ImportWarehouse) && { id: 'EDIT', title: '', icon: <Icon.Edit fontSize={16} />, tooltip: t("Edit") },
    initAbility.can(userAction.DELETE, userSubject.ImportWarehouse) && { id: 'DELETE', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }
  ].filter(Boolean)

  const headerColumns = renderColumnsImportReceipt({
    typeModalIW,
    commandView,
    commandList
  })

  const handleAdd = () => {
    if (setTypeModalIW) {
      setTypeModalIW((old: any) => ({ ...old, sidebarReceipt: { value: 'Add' } }))
    }
    handleModalIW('sidebarReceipt')
  }

  const handleDelete = (id: string) => {
    deleteImportWarehouseReceiptApi(id)
      .unwrap()
      .then((rs: any) => {
        if (rs.isValid) {
          notificationSuccess(t('deleteSuccess'))
        } else {
          notificationError(t('deleteFail'))
        }
      })
      .catch(() => notificationError(t('deleteFail')))
  }

  const onCellPaste = async (props: IOnPastedProps, handleCallback: any) => {
    const newdata: any[] = props.pasteData ?? []
    handleCallback(newdata)
  }

  const commandClick = (item:any) => {
    if (item.id === 'DELETE') {      
      messageBoxConfirmDelete(t, handleDelete, item?.rowData.id)
    } else if (item.id === 'EDIT') {      
      const render = async () => {
        const importWarehouse = await getImportWarehouseReceiptByIdApi(item?.rowData.id)
          .unwrap()
          .then((rs: any) => {
            if (isObjEmpty(rs)) {
              notificationError(t('getDataError'))
              return null
            }
            return rs
          })
          .catch(() => {
            notificationError(t('getDataError'))
            return null
          })
        const listId = importWarehouse?.details?.map((x: any) => x.productId)
        const inventory = await funcGetInventoryDetailByListId(listId)
        
        setDataSetIW((old: any) => ({ ...old, sidebarReceipt: { ...importWarehouse, details: setInventory(inventory, importWarehouse) } }))
        if (setTypeModalIW) {
          setTypeModalIW((old: any) => ({ ...old, sidebarReceipt: { value: 'Edit' } }))
        }
        handleModalIW('sidebarReceipt')
      }
      render()

    } else if (item.id === 'VIEW') {
      const render = async () => {
        const importWarehouse = await getImportWarehouseReceiptByIdApi(item?.rowData.id)
          .unwrap()
          .then((rs: any) => {
            if (isObjEmpty(rs)) {
              notificationError(t('getDataError'))
              return null
            }
            return rs
          })
          .catch(() => {
            notificationError(t('getDataError'))
            return null
          })
        const listId = importWarehouse?.details?.map((x: any) => x.productId)
        const inventory = await funcGetInventoryDetailByListId(listId)
        
        setDataSetIW((old: any) => ({ ...old, sidebarReceipt: { ...importWarehouse, details: setInventory(inventory, importWarehouse) } }))
        if (setTypeModalIW) {
          setTypeModalIW((old: any) => ({ ...old, sidebarReceipt: { value: 'View' } }))
        }
        handleModalIW('sidebarReceipt')
      }
      render()
    }
  }

  const setInventory = (rsProduct: any, rs: any) => {
    const details: any[] = []
    rs?.details?.map((x: any) => {
      const filterArr = rsProduct.filter((item: any) => item.productId === x.productId)
      const totalStockQuantity = sumValue(filterArr, 'stockQuantity', 0)
      x.stockQuantity = totalStockQuantity
      x.initialQuantityImport = x.quantityImport
      details.push(x)
    })
    return details
  }

  return (
    <Fragment>
      {typeModalIW.modal.value !== 'View' && dataSetIW.modal.status === 2 &&
        <div className="w-100 border border-bottom-0 d-flex justify-content-end">
          <CanPer I={userAction.ADD} a={userSubject.ImportWarehouse}>
            <Button className="text-nowrap m-50" color="primary" onClick={handleAdd}>
              <Icon.Plus fontSize={14} className='me-25' />
              {t('Add')}
            </Button>
          </CanPer>
        </div>
      }
      <GridComponent
        id={'dataCEE'}
        key={'dataCEE'}
        dataSource={listImportReceipt}
        summary={true}
        minHeight={400}
        toolbarItems={[]}
        columns={headerColumns ?? []}
        commandClick={commandClick}
        onCellPaste={{
          onPasted: onCellPaste
        }}
        allowResizing
        t={t}
        format={{
          decimalSeparator: configNumber.decimalSeparatorDisplay,
          thousandSeparator: configNumber.thousandSeparatorDisplay,
          decimalScale: typeDecimal('quantity')
        }}
        editAble={false}
        showEmptyText={false}
      />
      {openModalIW.sidebarReceipt && <SidebarReceipt />}
    </Fragment>
  )
}

export default TabImportReceipt