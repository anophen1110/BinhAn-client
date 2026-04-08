import GridTableTemplate from "@components/grid-table-template-2"
import React, { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import {
  Button,
  Card,
  CardBody
} from "reactstrap"
import Swal from "sweetalert2"
import withReactContent from "sweetalert2-react-content"
import { RpThmhtmhContext } from "./useContext"
import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import * as Icon from "becoxy-icons"
import { useDebounce } from "@src/utility/hooks/useDebounce"
import { CanPer } from "@utils/context/Can"
import { userAction, userSubject } from "@configs/acl/ability"
import initAbility from "@configs/acl/initialAbility"
import { IRowSelected } from "@src/domain/models/ITableGrid"
import { headerColumns } from "./columns"
import { canContextMenuItems } from "./contextMenu"
import { useReport } from "../hooks"
import { notificationError, notificationSuccess } from "@components/notifications"
import { isObjEmpty } from "@src/utility/Utils"
import { useNavigate } from "react-router-dom"
import { IGridColumns } from "@src/domain/interfaces/IGridColumns"
import { renderFilter } from "@src/utility/Common"

const MySwal = withReactContent(Swal)

const Table = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { getReportPagingApi, checkInit, getReportByIdApi, deleteReportApi } = useReport()

  const { windowSize, handleOpenModal, setDataItem, setTypeModal, defaultValues } = useContext(RpThmhtmhContext)

  // ** States
  const [searchTerm, setSearchTerm] = useState("")
  const [totalCount, setTotalCount] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(20)
  const [data, setData] = useState([])
  const [listContextShow, setListContextShow] = useState<any>(undefined)
  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const [queryFilter, setQueryFilter] = useState([])
  const [queryOrder, setQueryOrder] = useState('CreatedDate;desc')
  // ** Effect
  const searchQuery = useDebounce(searchTerm, 500)
  const hasPerRead = initAbility.can(userAction.OPEN, userSubject.Report)

  
  const listKeyOr: any[] = ['paymentStatus', 'receiptStatus', 'purchaseTypeId', 'status']
  const listDateRange: any[] = headerColumns.filter((a: IGridColumns) => a?.typeFilter === 'DateRange').map((a: IGridColumns) => a?.field ?? '')
  useEffect(() => {
    if (checkInit === 1) {
      const querySelect: any[] = [{ key: 'reportTypeId', value: defaultValues?.reportTypeId, ope: '==', predicate: ';' }]
      
      const filter = renderFilter(queryFilter, querySelect, listKeyOr, listDateRange)
      getReportPagingApi({
        PageNumber: currentPage,
        PageSize: rowsPerPage,
        Filter: filter,
        Order: queryOrder === '' ? 'createdDate;desc' : queryOrder,
        Keyword: searchTerm
      })
        .unwrap()
        .then((rs: any) => {
          if (rs?.items) {
            setTimeout(() => {
              setData(rs.items)
              setTotalCount(rs.totalCount)
              console.log(rs)
            }, 100)
          }
        })
        .catch((ex: any) => {
          console.log(ex)
        })
    }
  }, [searchQuery, currentPage, rowsPerPage, queryFilter, queryOrder, checkInit])

  const listContext = (actions: string[]) => {
    const result = actions.map(x => {
      const mappedAction = {
        VIEW: "OPEN",
        DETAIL: "OPEN",
        EDIT: "EDIT"
      }[x] || x

      return initAbility.can(userAction[mappedAction as keyof typeof userAction], userSubject.RpBCTLDM) && x
    })

    return result.filter(Boolean)
  }

  const rowSelected = (args: IRowSelected) => {
    if (args.rowData) {
      setListContextShow({ list: listContext(['DELETE']), type: 'SHOW' })
      setListContextHide({ list: listContext(['DETAIL', 'VIEW', 'EDIT']), type: 'HIDE' })
    }
  }
  const navi = (report: any) => {
    navigate(`/report/rp-thmhtmh/${report.id}`, { state: { data: report } })
  }
  const handleContextMenuClick = (args: any) => {
    if (args.rowInfo?.rowData) {
      if (args.item.id === 'EDIT') {
        getReportByIdApi(args.rowInfo.rowData.id).unwrap()
          .then((rs: any) => {
            if (rs) {
              setDataItem(rs)
              if (setTypeModal) {
                setTypeModal('Edit')
              }
              handleOpenModal()
            }
          })
          .catch(() => notificationError(t('getDataError')))
      } else if (args.item.id === 'DETAIL') {
        navi(args.rowInfo.rowData.id)
      } else if (args.item.id === 'VIEW') {
        getReportByIdApi(args.rowInfo.rowData.id).unwrap()
          .then((rs: any) => {
            if (rs) {
              setDataItem(rs)
              if (setTypeModal) {
                setTypeModal('View')
              }
              handleOpenModal()
            }
          })
          .catch(() => notificationError(t('getDataError')))
      } else if (args.item.id === 'DELETE') {
        MySwal.fire({
          title: t("Confirm"),
          text: `${t("confirmDeleteText")}`,
          allowOutsideClick: false,
          showCancelButton: true,
          confirmButtonText: t("Delete"),
          cancelButtonText: t("Cancel"),
          customClass: {
            confirmButton: "btn btn-primary",
            cancelButton: "btn btn-outline-secondary ms-1"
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

  const handleDoubleClick = (data: any) => {
    if (!isObjEmpty(data) && data?.rowData) {
      navi(data?.rowData)
    }
  }

  const handleDelete = (id: string) => {
    deleteReportApi(id).unwrap()
      .then((rs: any) => {
        if (rs.errors.length === 0) {
          notificationSuccess(t('deleteSuccess'))
        } else {
          notificationError(t(rs.errors[0].errorMessage))
        }
      })
      .catch(() => { })
  }

  const handleAdd = () => {
    handleOpenModal()
    if (setTypeModal) {
      setTypeModal('Add')
    }
  }

  //view
  return (
    <Fragment>
      <div className="table-toolbar">
        <Card className="table-bar bar__action">
          <CardBody>
            <div className='d-flex justify-content-between align-items-center w-100'>
              <div className='bar__action-left'>
                <BreadCrumbsNotLink breadCrumbActive={t('THMHTMH')} breadCrumbParent={[{ title: t("Report"), link: '/report' }]} />
              </div>
              <div className='bar__action-right d-flex'>
                <CanPer I={userAction.ADD} a={userSubject.RpTHMHTMH}>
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
      <div className="table-edit" style={{ height: `${windowSize.innerHeight - 180}px` }}>
        <GridTableTemplate
          idTable="rp"
          height={windowSize.innerHeight - 315}
          dataTable={data}
          columns={headerColumns ?? []}
          showToolbar={true}
          allowFilter={true}
          allowSort={true}
          allowPaging={true}
          setCurrentPage={setCurrentPage}
          pageSize={rowsPerPage}
          setPageSize={setRowsPerPage}
          totalItem={totalCount}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          showContextMenu={true}
          contextMenuItems={canContextMenuItems}
          handleContextMenuClick={handleContextMenuClick}
          queryFilter={queryFilter}
          setQueryFilter={setQueryFilter}
          listDateRange={listDateRange}
          allowResizing={true}
          queryOrder={queryOrder}
          setQueryOrder={setQueryOrder}
          listContextShow={listContextShow}
          listContextHide={listContextHide}
          enablePersistence={false}
          rowSelected={rowSelected}
          typeSelect="Single"
          recordDoubleClick={hasPerRead}
          handleDoubleClick={handleDoubleClick}
        />
      </div>

    </Fragment>
  )
}

export default Table
