import React, { Fragment, useEffect, useState, useContext } from 'react'
import { Button, Card, CardBody } from 'reactstrap'
import * as Icon from 'becoxy-icons'
import { useTranslation } from 'react-i18next'
import { IContext, ImportWarehouseContext } from './useContext'
import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import { IListOptionFilter, IRowSelected } from "@src/domain/models/ITableGrid"
import { useImportWarehouse } from './hooks'
import { notificationError, messageBoxConfirmDelete, notificationSuccess } from '@components/notifications'
import { useProduct } from '@src/redux/pim/hook/product'
import { apiExternalInterface } from '@src/utility/Common'
import { CanPer } from '@utils/context/Can'
import { userAction, userSubject } from "@configs/acl/ability"
import { canContextMenuItems } from "./contextMenu"
import { useImportWarehouseReceipt } from '../import-warehouse-receipt/hooks'
import { sumValue } from '@src/utility/hooks/sumValue'
import initAbility from '@src/configs/acl/initialAbility'
import { IContextMenu } from '@src/domain/models/IContextMenu'
import { ContextMenuItems } from '@src/domain/constants/constantContextMenu'
import { getCurrentOrganizationId, localeLanguage } from '@src/utility/Utils'
import { IQueryFilter } from '@src/domain/models/IModel'
import { getOption } from '@src/utility/stores/getOption'
import { ExternalInterfaceExtend, IToolbarTemplate, ToolbarTemplate } from '@components/es-external-interface/src'

const Table = React.memo(() => {
  const { t } = useTranslation()
  const { getInventoryDetailByListIdApi } = useProduct()
  const { getImportWarehouseByIdApi, checkInit, deleteImportWarehouseApi } = useImportWarehouse()
  const { checkInit: checkInitReceipt } = useImportWarehouseReceipt()

  const { setTypeModalIW, setDataSetIW, handleModalIW, windowSize, optionWarehouse } = useContext<IContext>(ImportWarehouseContext)

  const [status, setStatus] = useState<any>(null)
  const [warehouseId, setWarehouseId] = useState<any>(undefined)

  const [dataSourceFilter, setDataSourceFilter] = useState<IListOptionFilter[]>([])
  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const [dataSelected, setDataSelected] = useState<any>({})


  const querySelectDefault: IQueryFilter[] = [{ key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }]
  const stageId = 'ImportWarehouseRequest'
  const optionApprovedStatus = getOption({ name: 'TRANG_THAI_DUYET' })
  const ReceiptStatus = getOption({ name: 'TRANG_THAI_NHAN_HANG' })
  const paramToolbar: IToolbarTemplate[] = [
    {
      width: 200,
      type: 'select',
      placeholder: 'Status',
      data: status,
      setData: setStatus,
      option: optionApprovedStatus,
      keyCode: 'status',
      t
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'warehouse',
      data: warehouseId,
      setData: setWarehouseId,
      option: optionWarehouse,
      keyCode: 'warehouseId',
      t
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  useEffect(() => {
    setDataSourceFilter((old: IListOptionFilter[]) => [
      ...old,
      { key: 'type', data: [] },
      { key: 'status', data: optionApprovedStatus },
      { key: 'receiptStatus', data: ReceiptStatus.map((a: any) => ({ ...a, label: t(a.label) })) }
    ])
  }, [])

  useEffect(() => {
    if (checkInit === true && checkInitReceipt === true) {
    }
  }, [checkInit, status, checkInitReceipt, warehouseId])

  // const setInventoryDetail = (inventory: any, details: any) => {
  //   const importWarehouseProducts: any[] = []
  //   details?.map((x: any) => {
  //     const filterArr = inventory.filter((item: any) => item.productId === x.productId)
  //     const totalStockQuantity = sumValue(filterArr, 'stockQuantity', 0)
  //     x.stockQuantity = totalStockQuantity
  //     importWarehouseProducts.push(x)
  //   })
  //   return importWarehouseProducts
  // }

  const setInventory = (rsProduct: any, rs: any) => {
    const listDetail: any[] = []
    rs?.listDetail?.map((x: any) => {
      const filterArr = rsProduct.filter((item: any) => item.productId === x.productId)
      const totalStockQuantity = sumValue(filterArr, 'stockQuantity', 0)
      x.stockQuantity = totalStockQuantity
      x.initialQuantityRequest = x.quantityRequest
      listDetail.push(x)
    })
    return listDetail
  }

  const handleView = (id: string) => {
    if (setTypeModalIW) {
      setTypeModalIW((old: any) => ({ ...old, modal: { value: 'View' } }))
    }
    getImportWarehouseByIdApi(id)
      .unwrap()
      .then(async (rs: any) => {
        const listDetailProductCode = rs.listDetail?.map((x: any) => x.productId)?.toString()
        const x = await getInventoryDetailByListIdApi({
          $listProduct: listDetailProductCode
        })
          .unwrap()
          .then((rsProduct: any) => {
            return rsProduct ?? []
          })
          .catch(() => [])

        setDataSetIW((old: any) => ({ ...old, modalView: { ...rs, listDetail: setInventory(x, rs) } }))
        handleModalIW('modalView')
      })
      .catch(() => notificationError(t('getDataError')))
  }

  useEffect(() => {
    if (window.name?.length > 0) {
      handleView(window.name)
      window.name = ''
    }
  }, [])

  const listContext = (actions: string[]) => {
    const result = actions.map(x => {
      const perm = ContextMenuItems.find((a: IContextMenu) => a.key === x)
      if (perm) {
        return initAbility.can(userAction[perm?.action as keyof typeof userAction], userSubject.ImportWarehouse) && x
      } else {
        return false
      }
    })
    return result.filter(Boolean)
  }

  const rowSelected = (args: IRowSelected) => {
    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected)
    }

    if (!args.selected && !args.rightClick) {
      setDataSelected({})
    }
  }

  const contextMenuOpen = (args: any): void => {
    if (args.rowInfo.rowData) {
      switch (args.rowInfo.rowData.status) {
      case 0:
        setListContextHide({ list: listContext(['WAREHOUSE_RECEIPT']), type: 'HIDE' })
        break
      case 1:
        setListContextHide({ list: listContext(['WAREHOUSE_RECEIPT']), type: 'HIDE' })
        break
      case 2:
        setListContextHide({ list: listContext(['EDIT', 'HANDLE', 'DELETE']), type: 'HIDE' })
        break
      case 3:
        setListContextHide({ list: listContext(['WAREHOUSE_RECEIPT', 'EDIT', 'HANDLE', 'DELETE']), type: 'HIDE' })
        break
      }
    }
  }

  const handleContextMenuClick = (args: any) => {
    const row = args.rowInfo?.rowData
    if (row) {
      if (args.item.id === 'WAREHOUSE_RECEIPT') {
        if (setTypeModalIW) {
          setTypeModalIW((old: any) => ({ ...old, modal: { value: 'Edit' } }))
        }
        const render = async () => {
          const x = await getImportWarehouseByIdApi(row.id)
            .unwrap()
            .then((rs: any) => {
              return rs
            })
            .catch(() => notificationError(t('getDataError')))
          if (x) {
            const listDetailProductCode = x?.listDetail?.map((x: any) => x.productId)?.toString()
            const y = await getInventoryDetailByListIdApi({
              $listProduct: listDetailProductCode
            })
              .unwrap()
              .then((rsProduct: any) => {
                return rsProduct
              })
              .catch(() => [])
            setDataSetIW((old: any) => ({ ...old, modal: { ...x, listDetail: setInventory(y, x) } }))
            handleModalIW('modal')
          }
        }
        render()
      } else if (args.item.id === 'EDIT') {
        if (setTypeModalIW) {
          setTypeModalIW((old: any) => ({ ...old, modal: { value: 'Edit' } }))
        }
        const render = async () => {
          const x = await getImportWarehouseByIdApi(row.id)
            .unwrap()
            .then((rs: any) => {
              return rs
            })
            .catch(() => notificationError(t('getDataError')))
          if (x) {
            const listDetailProductCode = x?.listDetail?.map((x: any) => x.productId)?.toString()
            const y = await getInventoryDetailByListIdApi({
              $listProduct: listDetailProductCode
            })
              .unwrap()
              .then((rsProduct: any) => {
                return rsProduct
              })
              .catch(() => [])
            setDataSetIW((old: any) => ({ ...old, modal: { ...x, listDetail: setInventory(y, x) } }))
            handleModalIW('modal')
          }
        }
        render()
      } else if (args.item.id === 'HANDLE') {
        if (setTypeModalIW) {
          setTypeModalIW((old: any) => ({ ...old, process: { value: 'Edit' } }))
        }
        getImportWarehouseByIdApi(row.id)
          .unwrap()
          .then((rs: any) => {
            setDataSetIW((old: any) => ({ ...old, process: rs }))
            handleModalIW('process')
          })
          .catch(() => notificationError(t('getDataError')))
      } else if (args.item.id === 'VIEW' || args.item.id === 'DBCLICK') {
        handleView(row.id)
      } else if (args.item.id === 'DELETE') {
        messageBoxConfirmDelete(t, handleDelete, row.id)
      }
    }
  }

  const handleDelete = (id: string) => {
    deleteImportWarehouseApi(id).unwrap()
      .then((rs: any) => {
        if (rs.errors.length === 0) {
          notificationSuccess(t('deleteSuccess'))
        } else {
          notificationError(t(rs.errors[0].errorMessage))
        }
      })
      .catch(() => notificationError(t('deleteFail')))
  }

  const handleAdd = () => {
    handleModalIW('modal')
    if (setTypeModalIW) {
      setTypeModalIW((old: any) => ({ ...old, modal: { value: 'Add' } }))
    }
  }

  return (
    <Fragment>
      <div className='table-toolbar'>
        <Card className='table-bar bar__action'>
          <CardBody>
            <div className='d-flex justify-content-between align-items-center w-100'>
              <div className='bar__action-left'>
                <BreadCrumbsNotLink breadCrumbActive={t('ImportWarehouseRequest')} />
              </div>

              <div className='bar__action-right d-flex'>
                <CanPer I={userAction.ADD} a={userSubject.ImportWarehouse}>
                  <Button color='primary' onClick={handleAdd} className='me-1 d-flex'>
                    <Icon.Plus fontSize={14} className='me-50' />
                    {t('Add')}
                  </Button>
                </CanPer>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>

      <div style={{ height: `${windowSize.innerHeight - 180}px` }}>
        <ExternalInterfaceExtend
          localeLanguage={localeLanguage}
          stateId={stageId}
          height={windowSize.innerHeight - 180}
          viewIdTable={stageId}
          stateChildId={[
            { stateId: 'ImportWarehouseProductViewExternal', stateName: 'Detail', querySelectDefault: [{ key: 'importWarehouseId', ope: '==', value: dataSelected?.[0]?.id, predicate: ';' }] },
            { stateId: 'AttachFile', stateName: '' }
          ]}
          initAbility={initAbility}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryOrderDefault={[]}
          queryKeyDataView={[checkInit, status, warehouseId]}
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
        />
      </div>
    </Fragment>
  )
})

export default Table