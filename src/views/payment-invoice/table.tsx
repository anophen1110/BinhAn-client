import React, { Fragment, useState, useContext } from 'react'
import { Button, Card, CardBody } from 'reactstrap'
import * as Icon from 'becoxy-icons'
import { typePayment } from './columns'
import withReactContent from 'sweetalert2-react-content'
import Swal from 'sweetalert2'
import { useTranslation } from 'react-i18next'
import { IContext, PaymentInvoiceContext } from './useContext'
import { isObjEmpty, localeLanguage, numericFormatted } from '@utils/Utils'
import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import { apiExternalInterface, listContext } from '@src/utility/Common'
import { CanPer } from '@utils/context/Can'
import { userAction, userSubject } from "@configs/acl/ability"
import { canContextMenuItems } from "./contextMenu"
import { IRowSelected } from "@src/domain/models/ITableGrid"
import { getValue } from '@syncfusion/ej2-base'
import { notificationError, notificationSuccess } from '@components/notifications'
import { usePurchaseOrder } from '../purchase-order/hooks'
import { ExternalInterface, IToolbarTemplate, ToolbarTemplate } from '@esvndev/es-react-table-interface'
import initAbility from '@src/configs/acl/initialAbility'
import { getOption } from '@src/utility/stores/getOption'

const MySwal = withReactContent(Swal)

const Table = React.memo(() => {
  const stateId = userSubject.PaymentInvoice
  const { t } = useTranslation()
  const {
    handleModal,
    setTypeModal,
    setDataItem,
    windowSize,
    handleModalDetail,
    activeTabTable,
    setActiveTabTable
  } = useContext<IContext>(PaymentInvoiceContext)
  const {
    getPaymentInfomationByIdApi,
    deletePaymentInfomationApi,
    checkInit
  } = usePurchaseOrder()

  const [status, setStatus] = useState<number | null>(2)
  const [sumPaymentInvoice, setSumPaymentInvoice] = useState<any>({
    thu: 0,
    chi: 0,
    giamGia: 0,
    traHang: 0,
    huyDon: 0
  })
  console.log(setSumPaymentInvoice)

  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const [dataSelected, setDataSelected] = useState<any>({})

  const confirmStatus = getOption({ name: 'TRANG_THAI_DUYET' })
  const dataSourceFilter: any = [
    {
      key: 'status',
      data: confirmStatus
    },
    {
      key: 'type',
      data: typePayment
    }
  ]

  const rowSelected = (args: IRowSelected): void => {
    if (args.rowData) {
      setListContextHide({ list: listContext([], userSubject.PaymentInvoice), type: 'HIDE' })
    }

    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected)
    }
  }

  // const dataToRender = () => {
  //   const querySelect: any[] = [{ key: "paymentInfomationId", ope: "==", predicate: ";", value: null }]
  //   if (!isNullOrUndefined(status)) {
  //     querySelect.unshift({ key: "status", ope: "==", predicate: ";", value: status })
  //   }
  //   if (!isNullOrUndefined(activeTabTable)) {
  //     querySelect.unshift({ key: "type", ope: "==", predicate: ";", value: activeTabTable })
  //   }

  //   const filter = renderFilter(queryFilter, querySelect, listKey, [])
  //   getPaymentInfomationPagingApi({
  //     PageNumber: currentPage,
  //     PageSize: pageSize,
  //     Order: queryOrder,
  //     Filter: filter,
  //     Keyword: searchTerm,
  //     TypeSumAmount: 'Month'
  //   }).unwrap().then((rs: any) => {
  //     setTimeout(() => {
  //       setData(rs.items)
  //     }, 100)
  //     setTotalItem(rs.totalCount)
  //     setSumPaymentInvoice({
  //       thu: rs.items2.tongThu,
  //       chi: rs.items2.tongChi
  //     })
  //   }).catch((ex) => {
  //     console.log(ex)
  //   })
  // }

  const handleContextMenuClick = (args: any) => {
    if (args.rowInfo?.rowData) {

      if (args.item.id === 'COPY') {
        // open modal Edit
        if (setTypeModal) {
          setTypeModal('Copy')
        }
        setDataItem(args.rowInfo.rowData)
        handleModal()
      }
      if (args.item.id === 'EDIT') {
        // open modal Edit
        getPaymentInfomationByIdApi(args.rowInfo?.rowData.id)
          .unwrap()
          .then(rs => {
            if (isObjEmpty(rs)) {
              return notificationError(t('getDataError'))
            }
            setDataItem(rs)
            if (setTypeModal) {
              setTypeModal('Edit')
            }
            handleModal('modal')
          })
          .catch(() => {
            notificationError(t('getDataError'))
          })
      }
      if (args.item.id === 'VIEW') {
        getPaymentInfomationByIdApi(args.rowInfo?.rowData.id)
          .unwrap()
          .then(rs => {
            if (isObjEmpty(rs)) {
              return notificationError(t('getDataError'))
            }
            setDataItem(rs)
            if (setTypeModal) {
              setTypeModal('View')
            }
            handleModalDetail()
          })
          .catch(() => {
            notificationError(t('getDataError'))
          })

      }
      if (args.item.id === 'DELETE') {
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
            handleDelete(args.rowInfo.rowData.id)
          } else if (result.dismiss === MySwal.DismissReason.cancel) {
          }
        })
      }
    }
  }

  const handleDoubleClick = (args: any) => {
    if (args.rowData) {
      getPaymentInfomationByIdApi(args.rowData.id)
        .unwrap()
        .then(rs => {
          if (isObjEmpty(rs)) {
            return notificationError(t('getDataError'))
          }
          setDataItem(rs)
          setTypeModal('View')
          handleModalDetail()
        })
        .catch(() => {
          notificationError(t('getDataError'))
        })
    }
  }

  const handleAdd = () => {
    handleModal('modal')
    if (setTypeModal) {
      setTypeModal('Add')
    }
  }

  const handleDelete = (id: string) => {
    deletePaymentInfomationApi(id)
      .unwrap()
      .then((rs) => {
        if (rs.isValid) {
          notificationSuccess(t('deleteSuccess'))
        }
      })
  }

  const paramToolbar: IToolbarTemplate[] = [
    {
      width: 200,
      type: 'select',
      placeholder: 'Status',
      data: status,
      setData: setStatus,
      option: confirmStatus,
      keyCode: 'status',
      t,
      position: 'left'
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'TypeTicket',
      data: activeTabTable,
      setData: setActiveTabTable,
      option: typePayment,
      keyCode: 'type',
      t,
      position: 'left'
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  const rowDataBound = (args: any) => {
    if (args.row) {
      if (getValue('locked', args.data)) {
        args.row.classList.add('high-light')
      }
    }
  }

  return (
    <Fragment>
      <Card className='table-bar bar__action'>
        <CardBody>
          <div className='d-flex justify-content-between align-items-center w-100'>
            <div className='bar__action-left'>
              <BreadCrumbsNotLink breadCrumbActive={t('Payment management')} />
            </div>
            <div className='bar__action-right d-flex'>
              <CanPer I={userAction.ADD} a={userSubject.PaymentInvoice}>
                <Button color='primary' onClick={handleAdd} className='me-1 d-flex'>
                  <Icon.Plus fontSize={14} className='me-50' />
                  {t('Add')}
                </Button>
              </CanPer>
            </div>
          </div>
        </CardBody>
      </Card>
      <div className="bg-white border border-bottom-0 pt-25 pb-25">
        <div className='gap-1 px-50' style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
          <div className="py-25">
            <div className="d-flex justify-content-between border rounded py-75 px-1 item-active">
              <span className="">Tổng thu tháng này:</span>
              <span className="fw-bolder"><b>{numericFormatted({ value: sumPaymentInvoice.thu, type: 'overseaMoney', currency: 'VND' })}</b></span>
            </div>
          </div>
          <div className="py-25">
            <div className="d-flex justify-content-between border rounded py-75 px-1 item-active">
              <span className="">Tổng chi tháng này:</span>
              <span className="fw-bolder">{numericFormatted({ value: sumPaymentInvoice.chi, type: 'overseaMoney', currency: 'VND' })}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="table-edit">
        <ExternalInterface
          initAbility={initAbility}
          localeLanguage={localeLanguage}
          stateId={stateId}
          viewIdTable={stateId}
          height={windowSize.innerHeight - 180}
          allowResizing
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryKeyDataView={[checkInit, status, activeTabTable]}
          dataSourceFilter={dataSourceFilter}
          querySelectDefault={[]}
          handleContextMenuClick={handleContextMenuClick}
          handleDoubleContextMenuClick={handleDoubleClick}
          contextMenuOpen={rowSelected}
          canContextMenuItems={canContextMenuItems}
          listContextHide={listContextHide}
          isSelectMulti={false}
          rowSelected={rowSelected}
          dataSelected={dataSelected}
          t={t}
          api={apiExternalInterface}
          toolbarTemplate={toolbarTemplate}
          paramToolbar={paramToolbar}
          rowClassName={rowDataBound}
        />
      </div>

    </Fragment>
  )
})

export default Table